from pydantic import BaseModel
from datetime import datetime
from .models import TransactionState, TransactionType


# ---------- USER ----------
class UserCreate(BaseModel):
    username: str
    password: str


# ---------- TOKEN ----------
class Token(BaseModel):
    access_token: str
    token_type: str


# ---------- CREATE TRANSACTION ----------
class TransactionCreate(BaseModel):
    from_account: str
    to_account: str
    amount: float
    type: TransactionType


# ---------- UPDATE TRANSACTION ----------
class TransactionUpdate(BaseModel):
    state: TransactionState


# ---------- TRANSACTION OUTPUT ----------
class TransactionOut(BaseModel):
    id: int
    from_account: str
    to_account: str
    amount: float
    state: TransactionState
    type: TransactionType
    date: datetime

    class Config:
        orm_mode = True
