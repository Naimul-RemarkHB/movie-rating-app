# Movie Rating App

Quickstart (backend):

1. Copy backend/.env.example to backend/.env and set DATABASE_URL to your Postgres database.
2. Run SQL in backend/migrations/001_create_movies_and_ratings.sql to create tables (or use a migration tool).
3. cd backend && npm install
4. npm run dev

Quickstart (frontend):

1. cd frontend && npm install
2. npm start (frontend configured to use port 3000; backend default port 4000)

Tests:

- Backend tests use Jest + Supertest and expect DATABASE_URL pointing to a test database.
