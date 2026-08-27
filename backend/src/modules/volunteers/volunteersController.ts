import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import * as volunteersService from "./volunteersService";

const profileSchema = z.object({
  skills: z.array(z.string()).max(20),
  serviceAreas: z.array(z.string()).min(1).max(10),
  availability: z.object({ days: z.array(z.string()), hours: z.string().max(80) }),
  transportCapable: z.boolean(),
});

export function getMine(req: Request, res: Response, next: NextFunction) {
  try {
    res.status(200).json({ profile: volunteersService.getOwnProfile(req.user!) ?? null });
  } catch (err) {
    next(err);
  }
}

export function upsertMine(req: Request, res: Response, next: NextFunction) {
  try {
    const input = profileSchema.parse(req.body);
    const profile = volunteersService.upsertProfile(req.user!, input);
    res.status(200).json({ profile });
  } catch (err) {
    next(err);
  }
}

export function list(req: Request, res: Response, next: NextFunction) {
  try {
    const { serviceArea, skill, verified } = req.query;
    const results = volunteersService.listVolunteers({
      serviceArea: typeof serviceArea === "string" ? serviceArea : undefined,
      skill: typeof skill === "string" ? skill : undefined,
      verified: verified === "true",
    });
    res.status(200).json({ volunteers: results });
  } catch (err) {
    next(err);
  }
}

export function setVerification(req: Request, res: Response, next: NextFunction) {
  try {
    const { status } = z
      .object({ status: z.enum(["unverified", "pending", "verified", "trained"]) })
      .parse(req.body);
    const profile = volunteersService.setVerificationStatus(req.user!, req.params.id, status);
    res.status(200).json({ profile });
  } catch (err) {
    next(err);
  }
}
