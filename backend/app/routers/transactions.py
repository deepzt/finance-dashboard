from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Optional
from app.database import get_db
from app.models import Transaction
from app.schemas import TransactionSchema, SpendingByCategory, MonthlySpending

router = APIRouter(prefix="/transactions", tags=["transactions"])


@router.get("/", response_model=List[TransactionSchema])
def get_transactions(
    db: Session = Depends(get_db),
    limit: int = Query(100, ge=1, le=500),
    offset: int = Query(0, ge=0),
    category: Optional[str] = None,
    account_id: Optional[str] = None,
):
    query = db.query(Transaction).order_by(Transaction.date.desc())
    if category:
        query = query.filter(Transaction.category == category)
    if account_id:
        query = query.filter(Transaction.account_id == account_id)
    return query.offset(offset).limit(limit).all()


@router.get("/spending-by-category", response_model=List[SpendingByCategory])
def get_spending_by_category(db: Session = Depends(get_db)):
    results = (
        db.query(Transaction.category, func.sum(Transaction.amount).label("total"))
        .filter(Transaction.amount > 0)
        .filter(Transaction.category.isnot(None))
        .group_by(Transaction.category)
        .order_by(func.sum(Transaction.amount).desc())
        .all()
    )
    return [{"category": r.category, "total": round(r.total, 2)} for r in results]


@router.get("/monthly-spending", response_model=List[MonthlySpending])
def get_monthly_spending(db: Session = Depends(get_db)):
    results = (
        db.query(
            func.substr(Transaction.date, 1, 7).label("month"),
            func.sum(Transaction.amount).label("total"),
        )
        .filter(Transaction.amount > 0)
        .group_by(func.substr(Transaction.date, 1, 7))
        .order_by(func.substr(Transaction.date, 1, 7))
        .all()
    )
    return [{"month": r.month, "total": round(r.total, 2)} for r in results]
