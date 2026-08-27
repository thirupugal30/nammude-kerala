import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/rbac";
import * as adminController from "../modules/users/adminController";

const router = Router();
router.get("/admin/metrics", requireAuth, requireRole("moderator", "admin"), adminController.metrics);
router.get("/admin/users", requireAuth, requireRole("moderator", "admin"), adminController.listUsers);
router.post("/admin/users/:userId/role", requireAuth, requireRole("admin"), adminController.setRole);
router.post(
  "/admin/users/:userId/reinstate",
  requireAuth,
  requireRole("moderator", "admin"),
  adminController.reinstate
);

export default router;
