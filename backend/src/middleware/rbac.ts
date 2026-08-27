import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/appError";
import { Role } from "../types";

/** Restricts a route to one or more roles. Always used after requireAuth. */
export function requireRole(...roles: Role[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) return next(AppError.unauthorized());
    if (!roles.includes(req.user.role as Role)) {
      return next(AppError.forbidden("This action requires a different role."));
    }
    next();
  };
}
