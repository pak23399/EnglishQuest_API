# EnglishQuest API (JavaScript / CommonJS)

This is a CommonJS (require/module.exports) rewrite of the backend using **Express + Prisma**.

## Requirements
- Node.js 18+
- Docker (recommended) OR an existing Postgres database

## 1) Setup env
Copy `.env.example` to `.env` and adjust if needed.

## 2) Start Postgres (recommended)
```bash
docker compose up -d
```

## 3) Generate Prisma client + push schema
⚠️ This schema was generated from Postgres and contains many `@db.Uuid` fields, so **SQLite is NOT compatible without editing the schema**.

```bash
npm run prisma:generate
npm run prisma:push
```

## 4) Seed demo data
```bash
npm run seed
```

## 5) Run API
```bash
npm run dev
```

API base: `http://localhost:3001`

Health check: `GET /health`

## Login for quick test
- email: `admin@test.com`
- password: `123456`

## Notes about SQLite
Because your schema contains many Postgres-specific field annotations (e.g. `@db.Uuid`), Prisma cannot switch provider to sqlite directly.
If you truly want SQLite, you must remove/adjust those annotations and defaults across models (recommended only for a simplified dev schema).
