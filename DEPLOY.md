# Deployment Guide

This project has two parts that deploy separately:

- **Backend** (Flask API) -> **Render**
- **Frontend** (React/Vite) -> **Vercel**

The frontend fetches projects from the backend, so deploy the backend first
and use its URL when configuring the frontend.

---

## Prerequisites

- Code pushed to a GitHub repository.
- Free accounts on [Render](https://render.com) and [Vercel](https://vercel.com).

---

## Part A: Deploy the backend to Render

1. In the Render dashboard, click **New +** -> **Web Service** and connect your
   GitHub repo.
2. Configure the service:
   - **Root Directory:** `backend`
   - **Runtime:** Python 3
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `python seed.py && gunicorn main:app --bind 0.0.0.0:$PORT`
3. Click **Create Web Service** and wait for the first deploy to finish.
4. Copy the service URL (e.g. `https://portfolio-api.onrender.com`) and test it:
   open `https://<your-service>.onrender.com/projects` — you should see your
   projects as JSON.

### Why the start command looks like that

- `python seed.py` runs first to (re)create the SQLite table and load your
  projects. Render's free filesystem is ephemeral (wiped on each restart/deploy),
  so re-seeding on startup keeps the data present. Because `seed.py` wipes and
  reloads, this is safe to run every time.
- `gunicorn main:app` starts the production server. `main:app` means "import the
  `app` object from `main.py`." Gunicorn (not `app.run`) should serve the app in
  production.
- `--bind 0.0.0.0:$PORT` tells gunicorn to listen on the port Render assigns.

---

## Part B: Deploy the frontend to Vercel

1. In the Vercel dashboard, click **Add New...** -> **Project** and import the
   same GitHub repo.
2. Configure the project:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite (auto-detected)
   - Build Command and Output Directory are auto-filled (`npm run build` -> `dist`).
3. Add an **Environment Variable**:
   - **Key:** `VITE_API_URL`
   - **Value:** your Render backend URL from Part A (no trailing slash), e.g.
     `https://portfolio-api.onrender.com`
4. Click **Deploy**. Vercel gives you a URL like `https://your-name.vercel.app`.

`VITE_API_URL` is read in `frontend/src/config.js` at build time. If you change
it later, trigger a redeploy so Vite rebuilds with the new value.

---

## Updating the site after it's live

- **Change projects:** edit the `PROJECTS` list in `backend/seed.py`, commit, and
  push. Render redeploys and re-seeds automatically.
- **Change text/experience/skills:** edit `frontend/src/data.js`, commit, and push.
  Vercel redeploys automatically.

---

## Notes and gotchas

- **Cold starts:** Render free web services spin down after ~15 minutes of
  inactivity. The first request after idle can take 30-60 seconds to wake up.
- **CORS:** the backend currently allows all origins (`CORS(app)` in
  `backend/config.py`). To restrict it to just your Vercel domain, change it to
  `CORS(app, origins=["https://your-name.vercel.app"])`.
- **Data persistence:** because the SQLite DB is re-seeded on every deploy, it is
  only meant to hold data defined in `seed.py`. Do not rely on it to store
  anything added at runtime. For persistent storage, use a managed database
  (e.g. Render PostgreSQL) instead.
