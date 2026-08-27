import { Request, Response, NextFunction } from "express";
import * as notificationsService from "./notificationsService";

export function list(req: Request, res: Response, next: NextFunction) {
  try {
    res.status(200).json({ notifications: notificationsService.listForUser(req.user!.sub) });
  } catch (err) {
    next(err);
  }
}

export function markRead(req: Request, res: Response, next: NextFunction) {
  try {
    const result = notificationsService.markRead(req.user!.sub, req.params.id);
    res.status(200).json({ notification: result });
  } catch (err) {
    next(err);
  }
}
