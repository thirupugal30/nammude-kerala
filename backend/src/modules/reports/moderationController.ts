import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import * as moderationService from "./moderationService";

const createReportSchema = z.object({
  targetType: z.enum(["user", "request", "organization"]),
  targetId: z.string().min(1),
  reason: z.string().min(3).max(200),
  details: z.string().max(1000).optional(),
});

export function create(req: Request, res: Response, next: NextFunction) {
  try {
    const input = createReportSchema.parse(req.body);
    const report = moderationService.createReport(req.user!, input);
    res.status(201).json({ report });
  } catch (err) {
    next(err);
  }
}

export function list(req: Request, res: Response, next: NextFunction) {
  try {
    const { status } = req.query;
    const reports = moderationService.listReports(req.user!, {
      status: typeof status === "string" ? status : undefined,
    });
    res.status(200).json({ reports });
  } catch (err) {
    next(err);
  }
}

export function resolve(req: Request, res: Response, next: NextFunction) {
  try {
    const { outcome, note } = z
      .object({ outcome: z.enum(["resolved", "dismissed"]), note: z.string().optional() })
      .parse(req.body);
    const report = moderationService.resolveReport(req.user!, req.params.id, outcome, note);
    res.status(200).json({ report });
  } catch (err) {
    next(err);
  }
}

export function suspendUser(req: Request, res: Response, next: NextFunction) {
  try {
    const { reason } = z.object({ reason: z.string().min(3) }).parse(req.body);
    const user = moderationService.suspendUser(req.user!, req.params.userId, reason);
    res.status(200).json({ user });
  } catch (err) {
    next(err);
  }
}

export function hideRequest(req: Request, res: Response, next: NextFunction) {
  try {
    const { reason } = z.object({ reason: z.string().min(3) }).parse(req.body);
    const request = moderationService.hideRequest(req.user!, req.params.requestId, reason);
    res.status(200).json({ request });
  } catch (err) {
    next(err);
  }
}
