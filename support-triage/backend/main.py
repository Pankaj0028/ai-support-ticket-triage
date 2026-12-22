import logging, os, secrets, sqlite3
from contextlib import closing
from fastapi import Depends, FastAPI, Header, HTTPException
from pydantic import BaseModel, Field, field_validator
from classifier import classify

DB = os.getenv("DB_PATH", "tickets.db")
app = FastAPI()

def db():
    con = sqlite3.connect(DB)
    con.execute("""CREATE TABLE IF NOT EXISTS tickets(
        id INTEGER PRIMARY KEY, query TEXT NOT NULL, category TEXT,
        confidence REAL, rationale TEXT, status TEXT NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP)""")
    return con

def auth(x_api_key: str = Header(default="")):
    expected = os.getenv("API_KEY", "")
    if not expected or not secrets.compare_digest(x_api_key.encode(), expected.encode()):
        raise HTTPException(401, "Invalid API key")

class TicketIn(BaseModel):
    query: str = Field(max_length=2000)

    @field_validator("query")
    @classmethod
    def not_blank(cls, v: str) -> str:
        if len(v.strip()) < 3:
            raise ValueError("Query is too short")
        return v.strip()

@app.post("/tickets", status_code=201, dependencies=[Depends(auth)])
def create_ticket(body: TicketIn):
    # Save first so a model failure never loses the customer's message.
    with closing(db()) as con, con:
        tid = con.execute("INSERT INTO tickets(query,status) VALUES(?, 'pending')",
                          (body.query,)).lastrowid
    try:
        r = classify(body.query)
        status = "classified" if r.confidence >= 0.7 else "needs_review"
        fields = r.model_dump()
    except Exception:
        logging.exception("classification failed for ticket %s", tid)
        status = "needs_review"
        fields = {"category": None, "confidence": None, "rationale": None}
    with closing(db()) as con, con:
        con.execute("UPDATE tickets SET category=?,confidence=?,rationale=?,status=? WHERE id=?",
                    (fields["category"], fields["confidence"], fields["rationale"], status, tid))
    return {"id": tid, "status": status, **fields}
