# Support triage: a vertical slice

## Run
    cd backend && pip install -r requirements.txt
    API_KEY=dev-secret uvicorn main:app --port 8000   # add ANTHROPIC_API_KEY for the real model

    cd frontend && cp .env.example .env.local && npm install && npm run dev

Without ANTHROPIC_API_KEY a keyword mock is used; its results always go to review.

## Architecture and data flow
    Browser form -> Next.js /api/tickets (adds key) -> FastAPI POST /tickets
      -> check key, validate -> SQLite insert (pending) -> LLM classify
      -> validate JSON -> update row -> response -> UI

## Where it would fail first
1. The LLM call: slow, rate limited, down, or returning bad JSON. Mitigation: 10 s timeout, one retry, schema check, ticket saved first and sent to review.
2. Concurrency: the request waits on the model, holding a worker thread. Next step: queue classification.
3. SQLite write contention, and no shared storage across instances. Next step: Postgres.
4. A crash mid-request leaves a row pending. Next step: a sweeper that reprocesses it.

## What we gave up
- Auth: one shared service key. The public form itself is open; no users or roles.
- Rate limiting: none, so anyone can run up model cost. Add per-IP limits before exposing it.
- Latency vs accuracy: a small, fast model in one synchronous call; no second pass or larger-model fallback.
- Confidence: self-reported by the model, not calibrated. The 0.7 threshold is a guess to tune on labelled tickets.
- Prompt injection: delimiting and schema validation limit it but do not prevent a wrong label.
- No duplicate protection on retries, no PII redaction, no migrations, no evaluation set.
