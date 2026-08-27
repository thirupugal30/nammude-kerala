import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import * as orgService from "./organizationsService";

const registerSchema = z.object({
  name: z.string().min(2).max(120),
  type: z.string().min(2).max(60),
  serviceAreas: z.array(z.string()).min(1),
  contactEmail: z.string().email(),
  contactPhone: z.string().max(20).optional(),
  documentsNote: z.string().max(500).optional(),
});

export function register(req: Request, res: Response, next: NextFunction) {
  try {
    const input = registerSchema.parse(req.body);
    const org = orgService.registerOrganization(req.user!, input);
    res.status(201).json({ organization: org });
  } catch (err) {
    next(err);
  }
}

export function list(req: Request, res: Response, next: NextFunction) {
  try {
    const { status } = req.query;
    const orgs = orgService.listOrganizations({ status: typeof status === "string" ? status : undefined });
    res.status(200).json({ organizations: orgs });
  } catch (err) {
    next(err);
  }
}

export function getOne(req: Request, res: Response, next: NextFunction) {
  try {
    res.status(200).json({ organization: orgService.getOrganization(req.params.id) });
  } catch (err) {
    next(err);
  }
}

export function setStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const { status } = z
      .object({ status: z.enum(["pending", "verified", "rejected", "suspended"]) })
      .parse(req.body);
    const org = orgService.setOrganizationStatus(req.user!, req.params.id, status);
    res.status(200).json({ organization: org });
  } catch (err) {
    next(err);
  }
}
