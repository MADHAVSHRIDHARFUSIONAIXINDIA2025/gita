# GITA Website — Next.js + Express + MySQL

## Prerequisites

- Node.js 18+
- MySQL 8+ (or compatible)

## Steps

### 1. Clone / open project

Work from the `gita-website` folder.

### 2. Environment

```bash
copy .env.example .env
```

Edit `.env`: set `DATABASE_*` and optionally `NEXT_PUBLIC_SITE_URL`, `API_BASE_URL`, `PORT`, `CORS_ORIGIN`.

**Note:** Values that used to live in `config.php` (site name, base URL, feature flags, etc.) belong in the `app_config` table after you run the schema + seed. Database **login** secrets stay only in `.env`.

### 3. Database

```bash
mysql -u root -p < database.sql
```

Create MySQL user matching `.env` (example):

```sql
CREATE USER 'gita_app'@'localhost' IDENTIFIED BY 'your_secure_password';
GRANT ALL PRIVILEGES ON gita_db.* TO 'gita_app'@'localhost';
FLUSH PRIVILEGES;
```

### 4. Seed `app_config`

From `gita-website`:

```bash
npm run seed
```

Or from `gita-website/server`:

```bash
npm run seed
```

### 5. Install dependencies

**Terminal 1 — Next.js**

```bash
cd gita-website
npm install
npm run dev
```

Open http://localhost:3000

**Terminal 2 — Express**

```bash
cd gita-website/server
npm install
node index.js
```

Open http://localhost:5000/api/health — expect `{"ok":true,"service":"express"}`.

## Project layout

- `app/` — Next.js 14 App Router (layout, page, `globals.css`, `api/`)
- `components/` — `sections/`, `overlays/`, `shared/` (to be filled from `Gita.html`)
- `lib/` — `db.ts`, `constants.ts`
- `public/assets/` — images, fonts (mirror paths from HTML)
- `server/` — Express API (`index.js`, `routes/`, `controllers/`)
- `database.sql` — schema including `app_config` for former PHP config

## Next migration steps (see master plan)

- STEP 3 — Copy full CSS from `Gita.html` into `app/globals.css`
- STEP 4+ — Components, interactivity, contact API, SEO
