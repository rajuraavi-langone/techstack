# Aravind Trainings — Redesigned Web Application

Modern, responsive IT training institute website built with **React, Vite, Tailwind CSS, Lucide React, Framer Motion**, and a **FastAPI** REST backend.

## Project Structure

- `frontend/` — React + TypeScript + Vite + Tailwind CSS application (ready for Vercel deployment)
- `backend/` — FastAPI REST API for course enquiries, corporate training requests, and student reviews

## Local Development

### 1. Start the FastAPI Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000` (health check: `GET /api/health`).

### 2. Start the React + Vite Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite proxies `/api/*` requests to `http://localhost:8000` during local development.

## Deployment

- **Frontend (Vercel):** Set the root directory to `frontend/`, build command `npm run build`, output directory `dist`. Configure `VITE_API_BASE_URL` to your deployed FastAPI URL.
- **Backend (Render / Railway / Fly.io):** Deploy `backend/` with `uvicorn main:app --host 0.0.0.0 --port $PORT` and set `ALLOWED_ORIGINS` to your Vercel domain.
