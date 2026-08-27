import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/rbac";
import * as volunteersController from "../modules/volunteers/volunteersController";

const router = Router();
router.get("/volunteers", requireAuth, requireRole("moderator", "admin", "organization_staff"), volunteersController.list);
router.get("/volunteers/me", requireAuth, requireRole("volunteer"), volunteersController.getMine);
router.put("/volunteers/me", requireAuth, requireRole("volunteer"), volunteersController.upsertMine);
router.post(
  "/volunteers/:id/verification",
  requireAuth,
  requireRole("moderator", "admin"),
  volunteersController.setVerification
);

export default router;
