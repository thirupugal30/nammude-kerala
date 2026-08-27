import { Router } from "express";
import { authRateLimit } from "../middleware/rateLimit";
import { requireAuth } from "../middleware/auth";
import * as authController from "../modules/auth/authController";

const router = Router();
router.post("/auth/register", authRateLimit, authController.registerHandler);
router.post("/auth/login", authRateLimit, authController.loginHandler);
router.get("/auth/me", requireAuth, authController.meHandler);

export default router;
