import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import * as adminService from "./adminService";

export function metrics(req: Request, res: Response, next: NextFunction) {
  try {
    res.status(200).json({ metrics: adminService.getMetrics(req.user!) });
  } catch (err) {
    next(err);
  }
}

export function listUsers(req: Request, res: Response, next: NextFunction) {
  try {
    const { role, status } = req.query;
    const users = adminService.listUsers(req.user!, {
      role: typeof role === "string" ? role : undefined,
      status: typeof status === "string" ? status : undefined,
    });
    res.status(200).json({ users });
  } catch (err) {
    next(err);
  }
}

export function setRole(req: Request, res: Response, next: NextFunction) {
  try {
    const { role } = z
      .object({
        role: z.enum(["citizen", "volunteer", "organization_staff", "moderator", "admin", "partner_viewer"]),
      })
      .parse(req.body);
    const user = adminService.setUserRole(req.user!, req.params.userId, role);
    res.status(200).json({ user });
  } catch (err) {
    next(err);
  }
}

export function reinstate(req: Request, res: Response, next: NextFunction) {
  try {
    const user = adminService.reinstateUser(req.user!, req.params.userId);
    res.status(200).json({ user });
  } catch (err) {
    next(err);
  }
}
