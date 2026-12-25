# Spoorthi K P — Full-Stack Portfolio on Netlify (Frontend + Backend)

A full-stack portfolio built directly from Spoorthi K P's resume — dark obsidian + electric-lime aesthetic, light mode toggle, **interactive 3D Room diorama**, **Admin Dashboard**, and **direct Client Registration API** running **both frontend and backend on Netlify** (plus an optional self-hosted Express + PostgreSQL/MongoDB/Docker backend in `server/`).

## Services Offered (Direct Registration — No LinkedIn Needed)
- **Custom Software Development**
- **Full Stack Web Development** (`React.js`, `Node.js`, `MongoDB`, `PostgreSQL`, `LangGraph`, `Docker`)
- **Database Development**

## Netlify Full-Stack Architecture (Recommended)
Both your frontend and backend deploy together in **one Netlify site**:
- **Frontend (`public/`):** Copied during build from `index.html`, `styles.css`, `data.js`, `app.js`, `admin.html`, `404.html`. Backend code and secrets are never published.
- **Backend (`netlify/functions/`):**
  - `GET /api/health` (`health.mts`) — live status & storage check
  - `POST /api/registrations` (`registrations.mts`) — validates & persists each client brief as a unique key in **Netlify Blobs** (`client-registrations` store; Deploy Previews stay isolated from production)
  - `GET / PATCH / DELETE /api/registrations` — protected by `x-admin-key` matching `ADMIN_API_KEY`
- **Admin Dashboard:** Open `https://<your-site>.netlify.app/admin.html`, enter `/api/registrations` and your `ADMIN_API_KEY` to view, filter, update statuses, reply via WhatsApp/Email, delete, and export CSV.

### Deploy on Netlify (2 Minutes)
1. Upload/push this repository to **GitHub** (`.gitignore` excludes `.env`, `node_modules/`, `public/`, `.netlify/`, and `server/data/*.json`).
2. In **Netlify → Add new site → Import an existing project**, pick your GitHub repo (`netlify.toml` configures everything automatically).
3. Go to **Site configuration → Environment variables** and add:
   - Key: `ADMIN_API_KEY`
   - Value: a strong secret password (Scopes: **Functions**)
4. Click **Trigger deploy** → your frontend + backend + `/admin.html` are live together on Netlify!

## Optional Self-Hosted Backend (`server/`)
Use `server/` if you prefer running Node.js + Express + PostgreSQL, MongoDB, or Docker on your own host:
```bash
cd server
docker compose up --build   # API + PostgreSQL on http://localhost:8765
```
Or with Node.js only (JSON file fallback): `cd server && copy .env.example .env && npm install && npm start`.
