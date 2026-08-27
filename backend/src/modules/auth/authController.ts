import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import * as authService from "./authService";

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, "Password must be at least 8 characters."),
  displayName: z.string().min(2).max(80),
  role: z.enum(["citizen", "volunteer"]).optional(),
  language: z.enum(["en-IN", "ml-IN"]).optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function registerHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const input = registerSchema.parse(req.body);
    const result = await authService.register(input);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}

export async function loginHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const input = loginSchema.parse(req.body);
    const result = await authService.login(input);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

export async function meHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = (req as any).user.sub;
    res.status(200).json({ user: authService.getPublicUser(userId) });
  } catch (err) {
    next(err);
  }
}
