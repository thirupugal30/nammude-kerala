import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { env } from "./config/env";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler";

import authRoutes from "./routes/authRoutes";
import requestsRoutes from "./routes/requestsRoutes";
import volunteersRoutes from "./routes/volunteersRoutes";
import organizationsRoutes from "./routes/organizationsRoutes";
import reportsRoutes from "./routes/reportsRoutes";
import notificationsRoutes from "./routes/notificationsRoutes";
import adminRoutes from "./routes/adminRoutes";
import categoriesRoutes from "./routes/categoriesRoutes";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.clientUrl,
      credentials: true,
    })
  );
  app.use(express.json({ limit: "1mb" }));
  app.use(morgan(env.nodeEnv === "development" ? "dev" : "combined"));

  const globalLimiter = rateLimit({
    windowMs: env.rateLimit.windowMs,
    limit: env.rateLimit.max,
    standardHeaders: true,
    legacyHeaders: false,
  });
  app.use("/api", globalLimiter);

  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok", service: "nammude-kerala-api", time: new Date().toISOString() });
  });

  const v1 = express.Router();
  v1.use(authRoutes);
  v1.use(requestsRoutes);
  v1.use(volunteersRoutes);
  v1.use(organizationsRoutes);
  v1.use(reportsRoutes);
  v1.use(notificationsRoutes);
  v1.use(adminRoutes);
  v1.use(categoriesRoutes);

  app.use("/api/v1", v1);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
