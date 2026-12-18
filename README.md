# Mini Product Listing

A full-stack **Mini Product Listing** web application built with **Next.js App Router (JavaScript)**, **Tailwind CSS v4**, **Zustand**, and **PostgreSQL**.

## Features

- View products fetched from PostgreSQL (`GET /api/products`)
- Add new products with client- and server-side validation (`POST /api/products`)
- Real-time keyword search and dynamic category filtering via Zustand
- **Light / Dark / System** theme toggle persisted in `localStorage` with no flash on reload (`components/ThemeToggle.jsx`)
- Responsive layout (card list on mobile, table on tablet/desktop)

## Database Used

- **PostgreSQL** (via the `pg` driver in `lib/db.js` with parameterized queries `$1, $2, ...`).
- **SQLite Fallback Note:** If PostgreSQL cannot be installed locally, you can swap `lib/db.js` to use `better-sqlite3` with a local file (for example `mini_products.db`), adjust `SERIAL PRIMARY KEY` to `INTEGER PRIMARY KEY AUTOINCREMENT` and `NOW()` to `CURRENT_TIMESTAMP` in `db/schema.sql`, and change `$1, $2, $3` placeholders to `?` in `app/api/products/route.js`.

## Setup & Run Commands

1. **Install dependencies**

```bash
npm install
```

2. **Start PostgreSQL and seed `db/schema.sql`**

   *Using a local PostgreSQL installation:*

```bash
createdb mini_product_listing
psql -d mini_product_listing -f db/schema.sql
```

   *Or using Docker (PowerShell):*

```powershell
docker run -d --name mini-product-pg -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=mini_product_listing -p 5432:5432 postgres:16
Get-Content db\schema.sql -Raw | docker exec -i mini-product-pg psql -U postgres -d mini_product_listing
```

   *(On later restarts, just run `docker start mini-product-pg`.)*

3. **Configure environment variables**

Copy `.env.example` to `.env.local` and update the credentials if needed:

```bash
cp .env.example .env.local
```

Example `.env.local`:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/mini_product_listing
```

4. **Start the development server**

```bash
npm run dev
```

*(On Windows PowerShell, if `npm.ps1` is blocked by execution policy, run `npm.cmd run dev` instead.)*

Open [http://localhost:3000](http://localhost:3000) in your browser.

## AI Usage Disclosure

AI tools were used to assist with scaffolding, code structure, validation edge cases, and documentation for this project. All files and behaviors have been reviewed to ensure clarity and end-to-end correctness.

## Unfinished / Out of Scope

- **Bonus features not implemented:** Delete product button, sort by price, and a favourites list in a second Zustand store.
- **Intentionally excluded per brief:** Authentication/login, automated tests, and deployment configuration.

## What I Would Improve With More Time

1. Move search and category filtering to server-side SQL (`WHERE` + `ILIKE`) with pagination so large product catalogs scale cleanly.
2. Add delete and inline edit endpoints (`DELETE /api/products/[id]` and `PATCH /api/products/[id]`) along with price sorting.
3. Add a favourites toggle backed by a second Zustand store persisted to `localStorage`.
4. Add unit and integration tests for API validation and the Zustand filter store.
