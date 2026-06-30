# Vivek Khurana — Portfolio

Personal portfolio website. React + Tailwind frontend, FastAPI backend (clean config/models/routes
structure), MongoDB Atlas for storing contact form submissions.

```
portfolio/
├── frontend/                 React + Vite + Tailwind (deploy to Vercel)
│   └── src/components/*.jsx  All components are .jsx
└── backend/                  FastAPI + MongoDB Atlas (deploy to Render)
    └── app/
        ├── main.py           App entry point — wires everything together
        ├── config/
        │   ├── settings.py   ALL environment variables are read here
        │   └── database.py   MongoDB connection setup (Motor)
        ├── models/
        │   └── contact.py    Pydantic models for the contact form
        └── routes/
            ├── health.py     GET /api/health
            └── contact.py    POST /api/contact
```

---

## 1. Before you start — fill in your real data

- `frontend/src/components/Projects.jsx` — replace the `github: '#'` placeholders for both
  projects with your real GitHub repo links.
- `frontend/src/components/Hero.jsx` and `Footer.jsx` — replace `https://github.com/` with your
  real GitHub profile URL.
- Add your actual `resume.pdf` into `frontend/public/` (a note file is already there explaining
  exactly where).

---

## 2. Local development

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env            # fill in your real MONGODB_URI (read the comments inside)
uvicorn app.main:app --reload
```

Backend runs at `http://localhost:8000`. Check `http://localhost:8000/api/health` — it should
return `{"status":"ok","db_connected":true}` once `MONGODB_URI` is set correctly.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env            # VITE_API_BASE_URL=http://localhost:8000 for local dev
npm run dev
```

Frontend runs at `http://localhost:5173`.

---

## 3. MongoDB Atlas setup

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Under **Database Access**, create a user with a username/password.
3. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere) so Render can connect.
4. Under **Connect → Drivers → Python**, copy the connection string and paste it into
   `MONGODB_URI` in your backend `.env` (replace `<username>` and `<password>` — URL-encode any
   special characters in your password).

---

## 4. Deploy the backend to Render

1. Push this repo to GitHub.
2. Go to [render.com](https://render.com) → **New → Web Service** → connect your repo.
3. Set **Root Directory** to `backend`. Render auto-detects `render.yaml`; if it doesn't, set
   manually:
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Add environment variables in the Render dashboard (copy from `backend/.env.example`):
   - `MONGODB_URI` → your Atlas connection string
   - `DB_NAME` → `portfolio_db`
   - `ALLOWED_ORIGINS` → your Vercel frontend URL (update after step 5 below)
5. Deploy. Copy the live backend URL, e.g. `https://vivek-portfolio-backend.onrender.com`.

**Note:** Render's free tier spins down after ~15 minutes of inactivity. The first request after
idle time takes 30–50 seconds to wake up — this is expected, not a bug.

---

## 5. Deploy the frontend to Vercel

1. Go to [vercel.com](https://vercel.com) → **New Project** → import your repo.
2. Set **Root Directory** to `frontend`. Vercel auto-detects Vite.
3. Add environment variable:
   - `VITE_API_BASE_URL` → your Render backend URL from step 4
4. Deploy. Copy your live frontend URL, e.g. `https://vivek-portfolio.vercel.app`.
5. Go back to Render → update `ALLOWED_ORIGINS` to include this real Vercel URL → redeploy the
   backend so CORS allows requests from it.

---

## 6. Tech stack

- **Frontend:** React 18, Vite, Tailwind CSS, Framer Motion, lucide-react — all components `.jsx`
- **Backend:** FastAPI, Motor (async MongoDB driver), Pydantic — organized into config/models/routes
- **Database:** MongoDB Atlas
- **Hosting:** Vercel (frontend), Render (backend)
