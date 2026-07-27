# What's Next

What's Next is a full-stack starter for discovering movies, events, experiences, and future plans.

This repository currently contains only the initial local development setup. It uses static/mock data and does not include external APIs, a database, authentication, payments, Redis, or booking logic.

## Tech Stack

- Frontend: Next.js, TypeScript, Tailwind CSS
- Backend: FastAPI, Python

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:3000`.

## Run Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The backend runs at `http://localhost:8000`.

## Git Workflow

1. Create a branch for each change.
2. Keep commits focused and descriptive.
3. Run the frontend and backend locally before opening a pull request.
4. Open a pull request for review before merging into the main branch.
