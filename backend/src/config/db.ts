import fs from "fs";
import path from "path";
import { env } from "./env";
import { DBSchema } from "../types";

/**
 * Persistence layer.
 *
 * The blueprint specifies Firestore/managed DB. This build environment has no
 * network access to a Firebase project, so we ship a small file-backed JSON
 * store that implements the SAME repository interface (see src/repositories).
 * Swapping this module for a Firestore-backed implementation later does not
 * require touching services, controllers, or routes — only the repository
 * layer. See docs/DATABASE-SCHEMA.md for the migration notes.
 */

const emptyState: DBSchema = {
  users: [],
  volunteerProfiles: [],
  organizations: [],
  requests: [],
  assignments: [],
  reports: [],
  notifications: [],
  auditLogs: [],
  trainingBadges: [],
  categories: [],
};

const dbPath = path.resolve(process.cwd(), env.dbFile);

function ensureFile() {
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify(emptyState, null, 2), "utf-8");
  }
}

ensureFile();

let cache: DBSchema = JSON.parse(fs.readFileSync(dbPath, "utf-8"));

function persist() {
  fs.writeFileSync(dbPath, JSON.stringify(cache, null, 2), "utf-8");
}

export const db = {
  read<K extends keyof DBSchema>(collection: K): DBSchema[K] {
    return cache[collection];
  },
  write<K extends keyof DBSchema>(collection: K, data: DBSchema[K]): void {
    cache[collection] = data;
    persist();
  },
  raw(): DBSchema {
    return cache;
  },
  reset(): void {
    cache = JSON.parse(JSON.stringify(emptyState));
    persist();
  },
};
