# Wedding Data Manager (WDM) – Technical Documentation

---

## 📖 Overview (End‑User Focus)

**What is WDM?**
A web‑based platform that lets visitors submit wedding‑related information (date, venue, couple details, etc.). Submissions are reviewed by an admin and, once approved, become publicly visible on the site.

**Key Benefits**
- **Multilingual** – English and Arabic support with right‑to‑left (RTL) layout for Arabic.
- **Simple Submission Flow** – One‑page form, instant feedback, and email confirmation.
- **Public Gallery** – Approved weddings are displayed in a searchable, responsive gallery.
- **Admin Dashboard** – Secure login, approval workflow, and data export.

---

## 🎯 Core Features (End‑User)

| Feature | Description |
|---|---|
| **Language Switcher** | Toggle between English and Arabic; UI automatically flips to RTL for Arabic. |
| **Submission Form** | Collects wedding date, location, couple names, photos, and optional notes. |
| **Live Validation** | Real‑time field validation with clear error messages. |
| **Confirmation Email** | Sends a templated email after successful submission. |
| **Public Gallery** | Paginated, filterable list of approved weddings. |
| **Admin Login** | Protected route (`/admin`) with seeded default admin credentials. |
| **Approval Workflow** | Admin can approve/reject submissions; rejected entries are not shown publicly. |
| **Export CSV** | Admin can export approved entries for offline use. |

---

## 🛠️ Technical Overview (Project Manager)

### Architecture Diagram
> *(Insert diagram image in `docs/architecture.png` – generated separately)*

- **Frontend** – Next.js (React) with TypeScript, i18n (`next‑i18next`), and RTL CSS handling.
- **Backend** – Node.js (Express) API server.
- **Database** – SQLite (file‑based, easy to seed and migrate).
- **Deployment** – Docker‑compose (frontend + backend) or Vercel for the frontend + separate Node host.

### Tech Stack
| Layer | Technology |
|---|---|
| **UI** | Next.js 14, React 18, TypeScript, TailwindCSS (optional) |
| **State Management** | React Context for language & auth |
| **i18n** | `next-i18next` with locale files under `public/locales/` |
| **Styling** | Vanilla CSS + CSS variables for dark/RTL themes |
| **Backend** | Node.js 20, Express, `sqlite3` npm package |
| **Auth** | Simple session cookies (HttpOnly) – can be swapped for JWT later |
| **Testing** | Jest + React Testing Library (frontend), Supertest (backend) |
| **CI/CD** | GitHub Actions – lint, test, build, Docker publish |

### Directory Layout (excerpt)
```
/AntiGravity
├─ client/                # Next.js app
│   ├─ src/app/[lang]/    # Pages per locale (en, ar)
│   ├─ src/components/    # LanguageSwitcher, Form, Gallery
│   └─ public/locales/    # i18n JSON files
├─ server/                # Express API
│   ├─ src/                # routes, controllers, db
│   └─ db/                 # SQLite file & migrations
└─ docs/                  # This documentation, architecture diagram
```

### API Endpoints
| Method | Path | Description |
|---|---|---|
| `GET` | `/api/weddings` | Returns list of approved weddings (public). |
| `POST` | `/api/weddings` | Accepts new submission (public). |
| `GET` | `/api/admin/weddings` | Auth‑required list of *all* submissions. |
| `PATCH` | `/api/admin/weddings/:id` | Approve or reject a submission. |
| `DELETE` | `/api/admin/weddings/:id` | Remove a submission. |
| `POST` | `/api/admin/login` | Admin authentication (session cookie). |
| `GET` | `/api/admin/export` | CSV export of approved weddings. |

### Database Schema (SQLite)
```sql
CREATE TABLE admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL
);

CREATE TABLE weddings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  couple_name TEXT NOT NULL,
  wedding_date TEXT NOT NULL,
  venue TEXT NOT NULL,
  notes TEXT,
  photos TEXT, -- JSON array of file paths
  status TEXT NOT NULL CHECK(status IN ('pending','approved','rejected')),
  submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```
*The admin table is seeded with username `admin` and a bcrypt‑hashed password defined in `seed.js`.*

### Internationalization & RTL
- Locale files (`en.json`, `ar.json`) contain all UI strings.
- `next-i18next` automatically loads the correct file based on URL (`/en`, `/ar`).
- CSS uses `[dir="rtl"]` selector to flip layout; a small utility toggles `dir` attribute on `<html>`.

### Security Considerations
- **Input Sanitisation** – Server validates all fields; file uploads are stored with random UUID names.
- **Rate Limiting** – Express‑rate‑limit on submission endpoint (max 5/min per IP).
- **Session Security** – HttpOnly, SameSite=Strict cookies; CSRF token on admin POST/PATCH.
- **Data Backups** – SQLite file should be backed up nightly; Docker volume can be persisted.

### Deployment Checklist
1. **Build Frontend** – `npm run build` (produces `.next` folder).
2. **Dockerfile** – Multi‑stage: build Next.js, then serve with `node server.js` for API.
3. **Environment Variables** – `NEXT_PUBLIC_API_URL`, `ADMIN_PASSWORD_HASH`.
4. **Run** – `docker-compose up -d` (exposes 3000 for client, 4000 for API).
5. **SSL** – Terminate TLS at reverse proxy (NGINX/Traefik) in production.
6. **Monitoring** – Use `pm2` or Docker healthchecks; log to stdout for container logs.

---

## 📚 How to Use (End‑User Quick‑Start)
1. Open `http://<host>/en` or `.../ar`.
2. Click **Submit Wedding** and fill the form.
3. Submit – you’ll receive a confirmation email.
4. Once approved by the admin, your wedding appears in the **Gallery**.

## 👩‍💼 Admin Guide (Project Manager)
1. Navigate to `http://<host>/admin`.
2. Log in with the seeded credentials (change password ASAP).
3. Review pending submissions, approve/reject, and export data as needed.
4. To add new locales, create a JSON file under `public/locales/<code>/` and update `next-i18next.config.js`.

---

*Document version: 1.0 – 2025‑11‑24*
