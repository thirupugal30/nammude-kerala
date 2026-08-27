#!/usr/bin/env bash
# Resets the local datastore to its clean seeded state (categories only).
set -e
cd "$(dirname "$0")/../backend"
rm -f data/db.json
npm run seed
echo "Database reset. Only system categories are present — no fake data."
