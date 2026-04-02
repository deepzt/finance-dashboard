from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import LinkTokenResponse, ExchangeTokenRequest
from app.models import PlaidItem, Account, Transaction
from app.services import plaid_service

router = APIRouter(prefix="/plaid", tags=["plaid"])


@router.get("/link-token", response_model=LinkTokenResponse)
def get_link_token():
    try:
        token = plaid_service.create_link_token()
        return {"link_token": token}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/exchange-token")
def exchange_token(body: ExchangeTokenRequest, db: Session = Depends(get_db)):
    try:
        access_token, item_id = plaid_service.exchange_public_token(body.public_token)

        # Save item
        existing = db.query(PlaidItem).filter(PlaidItem.item_id == item_id).first()
        if not existing:
            db.add(PlaidItem(item_id=item_id, access_token=access_token))
            db.commit()

        # Sync accounts
        accounts = plaid_service.get_accounts(access_token)
        for acc in accounts:
            existing_acc = db.query(Account).filter(Account.id == acc["account_id"]).first()
            if not existing_acc:
                db.add(Account(
                    id=acc["account_id"],
                    name=acc["name"],
                    official_name=acc.get("official_name"),
                    type=str(acc["type"]),
                    subtype=str(acc.get("subtype", "")),
                    balance_current=acc["balances"].get("current"),
                    balance_available=acc["balances"].get("available"),
                    currency=acc["balances"].get("iso_currency_code", "USD"),
                    access_token=access_token,
                ))
        db.commit()

        # Sync transactions
        transactions = plaid_service.get_transactions(access_token)
        for txn in transactions:
            existing_txn = db.query(Transaction).filter(Transaction.id == txn["transaction_id"]).first()
            if not existing_txn:
                category = None
                category_detailed = None
                if txn.get("personal_finance_category"):
                    category = txn["personal_finance_category"].get("primary")
                    category_detailed = txn["personal_finance_category"].get("detailed")
                elif txn.get("category"):
                    category = txn["category"][0] if txn["category"] else None

                db.add(Transaction(
                    id=txn["transaction_id"],
                    account_id=txn["account_id"],
                    name=txn["name"],
                    amount=txn["amount"],
                    date=str(txn["date"]),
                    category=category,
                    category_detailed=category_detailed,
                    merchant_name=txn.get("merchant_name"),
                    currency=txn.get("iso_currency_code", "USD"),
                ))
        db.commit()

        return {"message": "Bank connected successfully"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/sync")
def sync_data(db: Session = Depends(get_db)):
    items = db.query(PlaidItem).all()
    if not items:
        raise HTTPException(status_code=404, detail="No linked accounts found")

    for item in items:
        accounts = plaid_service.get_accounts(item.access_token)
        for acc in accounts:
            existing = db.query(Account).filter(Account.id == acc["account_id"]).first()
            if existing:
                existing.balance_current = acc["balances"].get("current")
                existing.balance_available = acc["balances"].get("available")
        db.commit()

    return {"message": "Sync complete"}
