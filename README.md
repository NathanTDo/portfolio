# Portfolio

Umbrella folder for my personal portfolio website.

## Structure

```
portfolio/
├── portfolio-backend/    # Django + DRF API      (http://localhost:8000)
└── portfolio-frontend/   # Next.js + React + TS  (http://localhost:3000)
```

Each subfolder is an independent project with its own git repo, README, and deploy target.

## Run everything locally

**Terminal 1 — backend:**

```bash
cd portfolio-backend
source .venv/bin/activate
python manage.py runserver
```

**Terminal 2 — frontend:**

```bash
cd portfolio-frontend
npm run dev
```

Then open http://localhost:3000.

## First-time setup

See the READMEs inside each subfolder:

- [`portfolio-backend/README.md`](./portfolio-backend/README.md)
- [`portfolio-frontend/README.md`](./portfolio-frontend/README.md)
