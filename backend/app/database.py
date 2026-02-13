from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# --- Database URL ---
SQLALCHEMY_DATABASE_URL = "sqlite:///./bank.db"  # SQLite local base

# --- Engine ---
engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False}  # necessary for SQLite
)

# --- Session ---
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# --- Base class for models ---
Base = declarative_base()

# --- Dependency за FastAPI ---
def get_db():
    """
    Yield a database session, automatically closed after use
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
