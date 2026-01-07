from sqlalchemy import create_engine, text
from core.config import DATABASE_URL

engine = create_engine(DATABASE_URL, pool_pre_ping=True)

def get_connection():
    with engine.connect() as conn:
        yield conn
