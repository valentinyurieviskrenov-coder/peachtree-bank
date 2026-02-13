from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from .database import get_db
from .models import Transaction, TransactionState, TransactionType, User
from .auth import get_current_user
from .schemas import TransactionCreate, TransactionOut

from pydantic import BaseModel


router = APIRouter(prefix="/transactions", tags=["transactions"])


# ---------- UPDATE STATE MODEL ----------
class TransactionStateUpdate(BaseModel):
    state: TransactionState


# =====================================================
# CREATE TRANSACTION
# =====================================================
@router.post("/", response_model=TransactionOut, status_code=status.HTTP_201_CREATED)
def create_transaction(
    tx: TransactionCreate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):

    new_tx = Transaction(
        from_account=tx.from_account,
        to_account=tx.to_account,
        amount=tx.amount,
        type=tx.type,   # ⭐ ДОБАВЕНО
        user_id=user.id
    )

    db.add(new_tx)
    db.commit()
    db.refresh(new_tx)

    return new_tx


# =====================================================
# GET ALL TRANSACTIONS
# =====================================================
@router.get("/", response_model=List[TransactionOut])
def get_transactions(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    return (
        db.query(Transaction)
        .filter(Transaction.user_id == user.id)
        .order_by(Transaction.date.desc())
        .all()
    )


# =====================================================
# GET TRANSACTION BY ID
# =====================================================
@router.get("/{transaction_id}", response_model=TransactionOut)
def get_transaction_by_id(
    transaction_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):

    tx = (
        db.query(Transaction)
        .filter(Transaction.id == transaction_id, Transaction.user_id == user.id)
        .first()
    )

    if not tx:
        raise HTTPException(status_code=404, detail="Transaction not found")

    return tx


# =====================================================
# UPDATE STATE
# =====================================================
@router.patch("/{transaction_id}", response_model=TransactionOut)
def update_transaction_state(
    transaction_id: int,
    payload: TransactionStateUpdate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):

    tx = (
        db.query(Transaction)
        .filter(Transaction.id == transaction_id, Transaction.user_id == user.id)
        .first()
    )

    if not tx:
        raise HTTPException(status_code=404, detail="Transaction not found")

    tx.state = payload.state
    db.commit()
    db.refresh(tx)

    return tx
