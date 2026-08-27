import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import * as requestsService from "./requestsService";
import * as assignmentsService from "./assignmentsService";
import { requestsRepo } from "../../repositories";

const locationSchema = z.object({
  lat: z.number(),
  lng: z.number(),
  visibility: z.enum(["approximate", "exact"]).default("approximate"),
  area: z.string().optional(),
});

const createRequestSchema = z.object({
  category: z.string().min(1),
  title: z.string().min(5).max(140),
  description: z.string().min(15).max(2000),
  urgency: z.enum(["today", "this_week", "flexible"]),
  location: locationSchema,
  accessibilityNotes: z.string().max(500).optional(),
  evidenceUrls: z.array(z.string().url()).max(5).optional(),
});

const updateRequestSchema = createRequestSchema.partial();

export function create(req: Request, res: Response, next: NextFunction) {
  try {
    const input = createRequestSchema.parse(req.body);
    const created = requestsService.createRequest(req.user!, input);
    res.status(201).json({ request: created });
  } catch (err) {
    next(err);
  }
}

export function list(req: Request, res: Response, next: NextFunction) {
  try {
    const { status, category, mine } = req.query;
    const results = requestsService.listRequests(req.user, {
      status: typeof status === "string" ? status : undefined,
      category: typeof category === "string" ? category : undefined,
      mine: mine === "true",
    });
    res.status(200).json({ requests: results, count: results.length });
  } catch (err) {
    next(err);
  }
}

export function getOne(req: Request, res: Response, next: NextFunction) {
  try {
    const result = requestsService.getRequest(req.user, req.params.id);
    res.status(200).json({ request: result });
  } catch (err) {
    next(err);
  }
}

export function update(req: Request, res: Response, next: NextFunction) {
  try {
    const input = updateRequestSchema.parse(req.body);
    const result = requestsService.updateRequest(req.user!, req.params.id, input);
    res.status(200).json({ request: result });
  } catch (err) {
    next(err);
  }
}

export function cancel(req: Request, res: Response, next: NextFunction) {
  try {
    const result = requestsService.cancelRequest(req.user!, req.params.id);
    res.status(200).json({ request: result });
  } catch (err) {
    next(err);
  }
}

export function moveToReview(req: Request, res: Response, next: NextFunction) {
  try {
    const result = requestsService.moveToReview(req.user!, req.params.id);
    res.status(200).json({ request: result });
  } catch (err) {
    next(err);
  }
}

export function reject(req: Request, res: Response, next: NextFunction) {
  try {
    const { reason } = z.object({ reason: z.string().min(3) }).parse(req.body);
    const result = requestsService.rejectRequest(req.user!, req.params.id, reason);
    res.status(200).json({ request: result });
  } catch (err) {
    next(err);
  }
}

export function matches(req: Request, res: Response, next: NextFunction) {
  try {
    const result = requestsService.suggestMatches(req.user!, req.params.id);
    res.status(200).json({ candidates: result });
  } catch (err) {
    next(err);
  }
}

export function assign(req: Request, res: Response, next: NextFunction) {
  try {
    const { volunteerId } = z.object({ volunteerId: z.string().min(1) }).parse(req.body);
    const result = requestsService.assignRequest(req.user!, req.params.id, volunteerId);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

export function start(req: Request, res: Response, next: NextFunction) {
  try {
    const result = requestsService.startProgress(req.user!, req.params.id);
    res.status(200).json({ request: result });
  } catch (err) {
    next(err);
  }
}

export function complete(req: Request, res: Response, next: NextFunction) {
  try {
    const { note } = z.object({ note: z.string().max(500).optional() }).parse(req.body ?? {});
    const result = requestsService.completeRequest(req.user!, req.params.id, note);
    res.status(200).json({ request: result });
  } catch (err) {
    next(err);
  }
}

export function escalate(req: Request, res: Response, next: NextFunction) {
  try {
    const { reason } = z.object({ reason: z.string().min(3) }).parse(req.body);
    const result = requestsService.escalateRequest(req.user!, req.params.id, reason);
    res.status(200).json({ request: result });
  } catch (err) {
    next(err);
  }
}

// Assignment endpoints (nested under /assignments in routes)
export function acceptAssignment(req: Request, res: Response, next: NextFunction) {
  try {
    const result = assignmentsService.acceptAssignment(req.user!, req.params.id);
    res.status(200).json({ assignment: result });
  } catch (err) {
    next(err);
  }
}

export function declineAssignment(req: Request, res: Response, next: NextFunction) {
  try {
    const { reason } = z.object({ reason: z.string().optional() }).parse(req.body ?? {});
    const result = assignmentsService.declineAssignment(req.user!, req.params.id, reason);
    res.status(200).json({ assignment: result });
  } catch (err) {
    next(err);
  }
}

export function completeAssignment(req: Request, res: Response, next: NextFunction) {
  try {
    const { outcomeNote } = z.object({ outcomeNote: z.string().max(500).optional() }).parse(req.body ?? {});
    const result = assignmentsService.completeAssignment(req.user!, req.params.id, outcomeNote);
    res.status(200).json({ assignment: result });
  } catch (err) {
    next(err);
  }
}

export function myAssignments(req: Request, res: Response, next: NextFunction) {
  try {
    const all = requestsRepo.findAll();
    res.status(200).json({ requests: all.filter((r) => r.assignedVolunteerId === req.user!.sub) });
  } catch (err) {
    next(err);
  }
}
