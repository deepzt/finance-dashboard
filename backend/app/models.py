from sqlalchemy import Column, String, Float, DateTime, Integer, Text
from sqlalchemy.sql import func
from app.database import Base


class Account(Base):
    __tablename__ = "accounts"

    id = Column(String, primary_key=True)        # Plaid account_id
    name = Column(String, nullable=False)
    official_name = Column(String)
    type = Column(String)
    subtype = Column(String)
    balance_current = Column(Float)
    balance_available = Column(Float)
    currency = Column(String, default="USD")
    access_token = Column(String, nullable=False)
    created_at = Column(DateTime, server_default=func.now())


class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(String, primary_key=True)        # Plaid transaction_id
    account_id = Column(String, nullable=False)
    name = Column(String, nullable=False)
    amount = Column(Float, nullable=False)
    date = Column(String, nullable=False)
    category = Column(String)
    category_detailed = Column(String)
    merchant_name = Column(String)
    currency = Column(String, default="USD")
    created_at = Column(DateTime, server_default=func.now())


class PlaidItem(Base):
    __tablename__ = "plaid_items"

    id = Column(Integer, primary_key=True, autoincrement=True)
    item_id = Column(String, unique=True, nullable=False)
    access_token = Column(String, nullable=False)
    institution_name = Column(String)
    created_at = Column(DateTime, server_default=func.now())
