from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from .database import get_db
from .models import Account
from .schemas import AccountOut

router = APIRouter(prefix="/accounts", tags=["accounts"])


@router.get("/", response_model=List[AccountOut])
def get_accounts(db: Session = Depends(get_db)):
    return db.query(Account).all()
