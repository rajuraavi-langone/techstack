# StackSoul

Full-stack web application for StackSoul IT training programs (AWS, DevOps, Azure, Java, Python, Full Stack Development, and SAP ABAP).

## Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router, Framer Motion, Lucide Icons
- **Backend:** Python, FastAPI, Pydantic, Uvicorn

## Getting Started

### Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser. Vite proxies `/api/*` requests to `http://localhost:8000`.

## Deployment

- **Frontend:** Deploy `frontend/` to Vercel (`npm run build`, output `dist`, set `VITE_API_BASE_URL`).
- **Backend:** Deploy `backend/` with `uvicorn main:app --host 0.0.0.0 --port $PORT` and set `ALLOWED_ORIGINS`.
