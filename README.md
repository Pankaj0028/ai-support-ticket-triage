# AI Support Ticket Triage System

An AI-powered customer support ticket classification application built using **Python, FastAPI, Next.js, React, and SQLite**.

The application automatically categorizes customer support tickets into Bug, Billing, and Feature Request categories and provides a confidence score with an explanation.

## Features

- Automated customer support ticket classification.
- AI-based classification using Anthropic Claude API (when configured).
- Keyword-based fallback classification.
- Three ticket categories:
  - Bug
  - Billing
  - Feature Request
- Classification confidence score and rationale.
- REST API built with FastAPI.
- SQLite database for ticket storage.
- Next.js frontend integrated with the backend.
- API key authentication.

## Technology Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | REST API development |
| Next.js | Frontend framework |
| React | User interface |
| SQLite | Database |
| Anthropic Claude API | AI classification |
| Git & GitHub | Version control |

## Project Structure

```text
support-triage/
│
├── backend/
│   ├── main.py
│   ├── classifier.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── app/
│   │   ├── api/
│   │   │   └── tickets/
│   │   │       └── route.js
│   │   ├── layout.js
│   │   └── page.js
│   ├── package.json
│   └── .env.local
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Pankaj0028/ai-support-ticket-triage.git
cd ai-support-ticket-triage
```

### 2. Backend setup

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

Create a `.env` file inside the backend folder:

```env
API_KEY=dev-secret-123
ANTHROPIC_API_KEY=
ANTHROPIC_MODEL=claude-3-5-haiku-latest
```

Add your Anthropic API key if you want to enable Claude classification. Without it, the keyword fallback is used.

Start the backend:

```powershell
python -m uvicorn main:app --reload
```

Backend URL: `http://127.0.0.1:8000`

API documentation: `http://127.0.0.1:8000/docs`

### 3. Frontend setup

Open another terminal:

```powershell
cd frontend
npm install
```

Create `.env.local` inside the frontend folder:

```env
BACKEND_URL=http://127.0.0.1:8000
API_KEY=dev-secret-123
```

Start the frontend:

```powershell
npm run dev
```

Frontend URL: `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend health |
| POST | `/tickets` | Submit and classify a ticket |
| GET | `/tickets/{ticket_id}` | Retrieve a ticket |

## Example Ticket

**Input:**

```text
I was charged twice for my subscription.
```

**Expected classification:**

```json
{
  "category": "Billing",
  "confidence": 0.55,
  "rationale": "Keyword-based classification."
}
```

*The example confidence and rationale are illustrative; actual output depends on the configured classifier.*

## Future Improvements

- Train a dedicated machine-learning ticket classifier.
- Add ticket priority prediction.
- Add an admin dashboard and analytics.
- Support more ticket categories.
- Add user authentication and role-based access.
- Improve classification evaluation and confidence calibration.

## Author

**Pankaj Yogesh Gangurde**

Data Science Graduate | Python Developer | AI & Data Analytics

GitHub: [Pankaj0028](https://github.com/Pankaj0028)

---

**Project:** AI Support Ticket Triage System
