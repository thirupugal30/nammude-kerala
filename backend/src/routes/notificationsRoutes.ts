import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import * as notificationsController from "../modules/notifications/notificationsController";

const router = Router();
router.get("/notifications", requireAuth, notificationsController.list);
router.post("/notifications/:id/read", requireAuth, notificationsController.markRead);

export default router;
