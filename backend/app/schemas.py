from pydantic import BaseModel
from typing import Optional, List


class AccountSchema(BaseModel):
    id: str
    name: str
    official_name: Optional[str]
    type: str
    subtype: Optional[str]
    balance_current: Optional[float]
    balance_available: Optional[float]
    currency: str

    class Config:
        from_attributes = True


class TransactionSchema(BaseModel):
    id: str
    account_id: str
    name: str
    amount: float
    date: str
    category: Optional[str]
    category_detailed: Optional[str]
    merchant_name: Optional[str]
    currency: str

    class Config:
        from_attributes = True


class LinkTokenResponse(BaseModel):
    link_token: str


class ExchangeTokenRequest(BaseModel):
    public_token: str


class SpendingByCategory(BaseModel):
    category: str
    total: float


class MonthlySpending(BaseModel):
    month: str
    total: float
