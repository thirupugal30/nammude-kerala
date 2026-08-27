import fs from "fs";
import path from "path";

/**
 * Firebase project: kerala-3ed3a
 *
 * Nammude Kerala uses Firebase Authentication as its managed identity
 * provider (blueprint section 22). The frontend signs users in against the
 * real Firebase project and sends the resulting ID token to the API.
 *
 * This backend verifies that ID token with firebase-admin IF a service
 * account key is present at FIREBASE_SERVICE_ACCOUNT_JSON. Firebase service
 * account keys are private credentials and are never generated or embedded
 * by this build — download yours from:
 *   Firebase Console → Project settings → Service accounts → Generate new
 *   private key
 * and save it as backend/serviceAccountKey.json (already gitignored).
 *
 * Until that file exists, requireAuth transparently falls back to the
 * self-contained JWT flow (src/modules/auth) so the app is runnable
 * out of the box with `npm run dev` and no external config.
 */

let adminApp: import("firebase-admin").app.App | null = null;
let initTried = false;

export function getFirebaseAdmin() {
  if (initTried) return adminApp;
  initTried = true;

  const keyPath = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!keyPath) return null;

  const resolved = path.resolve(process.cwd(), keyPath);
  if (!fs.existsSync(resolved)) return null;

  try {
    // Lazy require so the dependency is optional at runtime when unused.
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const admin = require("firebase-admin");
    const serviceAccount = JSON.parse(fs.readFileSync(resolved, "utf-8"));

    adminApp = admin.apps.length
      ? admin.app()
      : admin.initializeApp({
          credential: admin.credential.cert(serviceAccount),
          databaseURL: process.env.FIREBASE_DATABASE_URL,
          storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
        });

    // eslint-disable-next-line no-console
    console.log("[firebase-admin] Initialized using", resolved);
    return adminApp;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn("[firebase-admin] Failed to initialize, falling back to local JWT auth:", err);
    return null;
  }
}

export async function verifyFirebaseIdToken(idToken: string) {
  const admin = getFirebaseAdmin();
  if (!admin) return null;
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const firebaseAdmin = require("firebase-admin");
  return firebaseAdmin.auth().verifyIdToken(idToken);
}
