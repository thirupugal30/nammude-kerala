import dotenv from "dotenv";

dotenv.config();

function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 4000),
  clientUrl: process.env.CLIENT_URL ?? "http://localhost:5173",
  jwtSecret: required("JWT_SECRET", "dev-only-change-me-in-production"),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "7d",
  dbFile: process.env.DB_FILE ?? "./data/db.json",
  firebase: {
    serviceAccountJsonPath: process.env.FIREBASE_SERVICE_ACCOUNT_JSON ?? "./serviceAccountKey.json",
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    databaseUrl: process.env.FIREBASE_DATABASE_URL,
  },
  rateLimit: {
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS ?? 15 * 60 * 1000),
    max: Number(process.env.RATE_LIMIT_MAX ?? 120),
  },
};
