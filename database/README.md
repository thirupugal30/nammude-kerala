# Database

Local development uses a file-backed JSON datastore at `backend/data/db.json`,
created automatically on first run and seeded with system categories only via
`npm run seed` in `backend/`. See `../docs/DATABASE-SCHEMA.md` for the full
schema and Firestore migration notes.
