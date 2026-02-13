from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.auth import router as auth_router
from app.transactions import router as tx_router

# We create the tables
Base.metadata.create_all(bind=engine)

app = FastAPI()

# CORS settings за frontend
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # we allow frontend origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router)
app.include_router(tx_router)

# Simple endpoint for verification
@app.get("/")
def read_root():
    return {"message": "Backend is running"}
