import { Router } from "express";
import { requireAuth, optionalAuth } from "../middleware/auth";
import { requireRole } from "../middleware/rbac";
import { writeRateLimit } from "../middleware/rateLimit";
import * as requestsController from "../modules/requests/requestsController";

const router = Router();

router.get("/requests", optionalAuth, requestsController.list);
router.get("/requests/:id", optionalAuth, requestsController.getOne);

router.post(
  "/requests",
  requireAuth,
  requireRole("citizen", "volunteer", "organization_staff"),
  writeRateLimit,
  requestsController.create
);
router.patch("/requests/:id", requireAuth, requestsController.update);
router.post("/requests/:id/cancel", requireAuth, requestsController.cancel);
router.post(
  "/requests/:id/review",
  requireAuth,
  requireRole("moderator", "admin"),
  requestsController.moveToReview
);
router.post(
  "/requests/:id/reject",
  requireAuth,
  requireRole("moderator", "admin"),
  requestsController.reject
);
router.get(
  "/requests/:id/matches",
  requireAuth,
  requireRole("moderator", "admin", "organization_staff"),
  requestsController.matches
);
router.post(
  "/requests/:id/assign",
  requireAuth,
  requireRole("moderator", "admin", "organization_staff"),
  requestsController.assign
);
router.post("/requests/:id/start", requireAuth, requestsController.start);
router.post("/requests/:id/complete", requireAuth, requestsController.complete);
router.post(
  "/requests/:id/escalate",
  requireAuth,
  requireRole("moderator", "admin", "organization_staff"),
  requestsController.escalate
);

router.get("/assignments/mine", requireAuth, requireRole("volunteer"), requestsController.myAssignments);
router.post("/assignments/:id/accept", requireAuth, requireRole("volunteer"), requestsController.acceptAssignment);
router.post("/assignments/:id/decline", requireAuth, requireRole("volunteer"), requestsController.declineAssignment);
router.post("/assignments/:id/complete", requireAuth, requireRole("volunteer"), requestsController.completeAssignment);

export default router;
