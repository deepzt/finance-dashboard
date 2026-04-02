from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models import Account
from app.schemas import AccountSchema

router = APIRouter(prefix="/accounts", tags=["accounts"])


@router.get("/", response_model=List[AccountSchema])
def get_accounts(db: Session = Depends(get_db)):
    return db.query(Account).all()
