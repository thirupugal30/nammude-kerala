import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/rbac";
import * as orgController from "../modules/organizations/organizationsController";

const router = Router();
router.post("/organizations", requireAuth, orgController.register);
router.get("/organizations", requireAuth, requireRole("moderator", "admin"), orgController.list);
router.get("/organizations/:id", requireAuth, orgController.getOne);
router.post(
  "/organizations/:id/status",
  requireAuth,
  requireRole("moderator", "admin"),
  orgController.setStatus
);

export default router;
