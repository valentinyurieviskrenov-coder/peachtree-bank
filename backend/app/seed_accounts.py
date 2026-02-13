from sqlalchemy.orm import Session
from .models import Account, AccountType


def seed_accounts(db: Session):

    default_accounts = [
        ("Valentin Iskrenov", AccountType.from_account),
        ("Ivan Ivanov", AccountType.from_account),

        ("Amazon Online Store", AccountType.to_account),
        ("H&M Online Store", AccountType.to_account),
        ("Texaco", AccountType.to_account),
        ("Whole Foods", AccountType.to_account),
        ("Jerry Hildreth", AccountType.to_account),
    ]

    for name, acc_type in default_accounts:

        exists = (
            db.query(Account)
            .filter(Account.name == name, Account.type == acc_type)
            .first()
        )

        if not exists:
            db.add(Account(name=name, type=acc_type))

    db.commit()
