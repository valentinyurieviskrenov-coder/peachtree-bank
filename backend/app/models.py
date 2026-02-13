from sqlalchemy import Column, Integer, String, Numeric, DateTime, Enum, ForeignKey, Float, func
from .database import Base
import enum

# --- User ---
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    password = Column(String)  

# --- Enum for transactions ---
class TransactionState(str, enum.Enum):
    sent = "sent"
    received = "received"
    payed = "payed"


class TransactionType(str, enum.Enum):
    card_payment = "Card Payment"
    online_transfer = "Online Transfer"
    transaction = "Transaction"


# --- Transaction ---
class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    from_account = Column(String, nullable=False)
    to_account = Column(String, nullable=False)
    amount = Column(Float, nullable=False) 
    date = Column(DateTime, nullable=False, server_default=func.now())
    state = Column(Enum(TransactionState, native_enum=False), default=TransactionState.sent, nullable=False)
    type = Column(Enum(TransactionType, native_enum=False), default=TransactionType.transaction, nullable=False)

    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
