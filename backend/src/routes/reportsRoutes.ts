import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/rbac";
import { reportRateLimit } from "../middleware/rateLimit";
import * as moderationController from "../modules/reports/moderationController";

const router = Router();
router.post("/reports", requireAuth, reportRateLimit, moderationController.create);
router.get("/reports", requireAuth, requireRole("moderator", "admin"), moderationController.list);
router.post("/reports/:id/resolve", requireAuth, requireRole("moderator", "admin"), moderationController.resolve);
router.post(
  "/moderation/users/:userId/suspend",
  requireAuth,
  requireRole("moderator", "admin"),
  moderationController.suspendUser
);
router.post(
  "/moderation/requests/:requestId/hide",
  requireAuth,
  requireRole("moderator", "admin"),
  moderationController.hideRequest
);

export default router;
