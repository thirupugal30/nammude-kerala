import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../utils/appError";
import { usersRepo } from "../repositories";
import { verifyFirebaseIdToken } from "../config/firebaseAdmin";
import { newId, nowIso } from "../utils/ids";

export interface AuthPayload {
  sub: string;
  role: string;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: AuthPayload;
    }
  }
}

/**
 * Resolves a bearer token to a local user record.
 *
 * Two token flavors are accepted, transparently:
 *  1. A Firebase ID token (when backend/serviceAccountKey.json is present —
 *     see src/config/firebaseAdmin.ts). On first sight of a Firebase user,
 *     a matching local profile is auto-provisioned as role "citizen" so the
 *     rest of the app (RBAC, requests, matching) has a stable user id to key
 *     off of.
 *  2. This project's own signed JWT (src/modules/auth) — always available,
 *     so the app runs standalone without any Firebase project configured.
 */
async function resolveUser(token: string) {
  try {
    const decoded = await verifyFirebaseIdToken(token);
    if (decoded) {
      let user = usersRepo.findWhere(
        (u) => u.email.toLowerCase() === (decoded.email ?? "").toLowerCase()
      )[0];
      if (!user && decoded.email) {
        user = usersRepo.insert({
          id: newId("user"),
          email: decoded.email.toLowerCase(),
          passwordHash: "firebase-managed",
          displayName: decoded.name ?? decoded.email.split("@")[0],
          role: "citizen",
          language: "en-IN",
          status: "active",
          createdAt: nowIso(),
          updatedAt: nowIso(),
        });
      }
      return user;
    }
  } catch {
    // Not a valid Firebase token — fall through to local JWT.
  }

  try {
    const payload = jwt.verify(token, env.jwtSecret) as AuthPayload;
    return usersRepo.findById(payload.sub);
  } catch {
    return undefined;
  }
}

export function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) return next(AppError.unauthorized());
  const token = header.slice("Bearer ".length);

  resolveUser(token)
    .then((user) => {
      if (!user) return next(AppError.unauthorized("Invalid or expired session."));
      if (user.status === "suspended") return next(AppError.forbidden("This account has been suspended."));
      req.user = { sub: user.id, role: user.role };
      next();
    })
    .catch(() => next(AppError.unauthorized()));
}

export function optionalAuth(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) return next();
  const token = header.slice("Bearer ".length);

  resolveUser(token)
    .then((user) => {
      if (user && user.status !== "suspended") {
        req.user = { sub: user.id, role: user.role };
      }
      next();
    })
    .catch(() => next());
}
