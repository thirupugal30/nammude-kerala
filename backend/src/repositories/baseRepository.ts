import { db } from "../config/db";
import { DBSchema } from "../types";

/**
 * Generic repository. Business rules never live here — only persistence.
 * Each domain repository wraps this with typed convenience methods.
 */
export function baseRepository<K extends keyof DBSchema, T extends { id: string }>(
  collection: K
) {
  return {
    findAll(): T[] {
      return db.read(collection) as unknown as T[];
    },
    findById(id: string): T | undefined {
      return (db.read(collection) as unknown as T[]).find((item) => item.id === id);
    },
    findWhere(predicate: (item: T) => boolean): T[] {
      return (db.read(collection) as unknown as T[]).filter(predicate);
    },
    insert(item: T): T {
      const items = db.read(collection) as unknown as T[];
      items.push(item);
      db.write(collection, items as unknown as DBSchema[K]);
      return item;
    },
    update(id: string, patch: Partial<T>): T | undefined {
      const items = db.read(collection) as unknown as T[];
      const idx = items.findIndex((item) => item.id === id);
      if (idx === -1) return undefined;
      items[idx] = { ...items[idx], ...patch };
      db.write(collection, items as unknown as DBSchema[K]);
      return items[idx];
    },
    remove(id: string): boolean {
      const items = db.read(collection) as unknown as T[];
      const next = items.filter((item) => item.id !== id);
      db.write(collection, next as unknown as DBSchema[K]);
      return next.length !== items.length;
    },
  };
}
