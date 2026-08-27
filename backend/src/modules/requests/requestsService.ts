import { requestsRepo, assignmentsRepo, usersRepo } from "../../repositories";
import { newId, nowIso } from "../../utils/ids";
import { AppError } from "../../utils/appError";
import { auditLog } from "../audit/auditService";
import { notify } from "../notifications/notificationsService";
import { findMatches } from "../matching/matchingService";
import { getIo } from "../../realtime";
import { AuthPayload } from "../../middleware/auth";
import { CommunityRequest, RequestStatus, RequestUrgency, GeoLocation } from "../../types";

export interface CreateRequestInput {
  category: string;
  title: string;
  description: string;
  urgency: RequestUrgency;
  location: GeoLocation;
  accessibilityNotes?: string;
  evidenceUrls?: string[];
}

const ALLOWED_TRANSITIONS: Record<RequestStatus, RequestStatus[]> = {
  draft: ["submitted", "cancelled"],
  submitted: ["review", "cancelled"],
  review: ["assigned", "rejected", "cancelled", "escalated"],
  assigned: ["in_progress", "cancelled", "escalated"],
  in_progress: ["completed", "escalated", "cancelled"],
  completed: [],
  cancelled: [],
  rejected: [],
  expired: [],
  escalated: ["assigned", "rejected", "cancelled"],
};

function emitRequestEvent(event: string, request: CommunityRequest) {
  const io = getIo();
  if (io) io.emit(event, request);
}

function transition(
  request: CommunityRequest,
  next: RequestStatus,
  actorId: string,
  note?: string
): CommunityRequest {
  const allowed = ALLOWED_TRANSITIONS[request.status] ?? [];
  if (!allowed.includes(next)) {
    throw AppError.conflict(`Cannot move request from "${request.status}" to "${next}".`);
  }
  const updated = requestsRepo.update(request.id, {
    status: next,
    updatedAt: nowIso(),
    history: [...request.history, { status: next, at: nowIso(), byUserId: actorId, note }],
  })!;
  auditLog(actorId, `request.${next}`, "request", request.id, note);
  emitRequestEvent("request.updated", updated);
  return updated;
}

export function createRequest(actor: AuthPayload, input: CreateRequestInput): CommunityRequest {
  if (!["citizen", "volunteer", "organization_staff"].includes(actor.role)) {
    throw AppError.forbidden("This role cannot create community requests.");
  }
  if (input.title.trim().length < 5) throw AppError.badRequest("Title is too short.");
  if (input.description.trim().length < 15) throw AppError.badRequest("Description is too short.");

  const now = nowIso();
  const request: CommunityRequest = {
    id: newId("req"),
    category: input.category,
    title: input.title.trim(),
    description: input.description.trim(),
    urgency: input.urgency,
    status: "submitted",
    requesterId: actor.sub,
    location: { ...input.location, visibility: input.location.visibility ?? "approximate" },
    accessibilityNotes: input.accessibilityNotes,
    evidenceUrls: input.evidenceUrls ?? [],
    createdAt: now,
    updatedAt: now,
    history: [{ status: "submitted", at: now, byUserId: actor.sub }],
  };

  requestsRepo.insert(request);
  auditLog(actor.sub, "request.created", "request", request.id);
  emitRequestEvent("request.created", request);

  return request;
}

export function listRequests(actor: AuthPayload | undefined, filters: { status?: string; category?: string; mine?: boolean }) {
  let all = requestsRepo.findAll();

  // Public/anonymous and citizen views never see draft/cancelled internals of others.
  if (filters.mine && actor) {
    all = all.filter((r) => r.requesterId === actor.sub);
  } else {
    all = all.filter((r) => !["draft"].includes(r.status));
  }

  if (filters.status) all = all.filter((r) => r.status === filters.status);
  if (filters.category) all = all.filter((r) => r.category === filters.category);

  return all
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .map((r) => redactLocation(r, actor));
}

function redactLocation(request: CommunityRequest, actor?: AuthPayload): CommunityRequest {
  const isParticipant =
    actor &&
    (actor.sub === request.requesterId ||
      actor.sub === request.assignedVolunteerId ||
      ["moderator", "admin"].includes(actor.role));

  if (isParticipant) return request;

  return {
    ...request,
    location: { ...request.location, lat: 0, lng: 0, visibility: "approximate" },
  };
}

export function getRequest(actor: AuthPayload | undefined, id: string): CommunityRequest {
  const request = requestsRepo.findById(id);
  if (!request) throw AppError.notFound("Request not found.");
  return redactLocation(request, actor);
}

export function updateRequest(actor: AuthPayload, id: string, patch: Partial<CreateRequestInput>) {
  const request = requestsRepo.findById(id);
  if (!request) throw AppError.notFound("Request not found.");
  const isOwner = request.requesterId === actor.sub;
  const isStaff = ["moderator", "admin", "organization_staff"].includes(actor.role);
  if (!isOwner && !isStaff) throw AppError.forbidden("You cannot edit someone else's request.");
  if (!["draft", "submitted", "review"].includes(request.status) && isOwner && !isStaff) {
    throw AppError.conflict("This request can no longer be edited.");
  }

  const updated = requestsRepo.update(id, { ...patch, updatedAt: nowIso() })!;
  auditLog(actor.sub, "request.edited", "request", id);
  emitRequestEvent("request.updated", updated);
  return updated;
}

export function cancelRequest(actor: AuthPayload, id: string) {
  const request = requestsRepo.findById(id);
  if (!request) throw AppError.notFound("Request not found.");
  const isOwner = request.requesterId === actor.sub;
  const isStaff = ["moderator", "admin"].includes(actor.role);
  if (!isOwner && !isStaff) throw AppError.forbidden("You cannot cancel someone else's request.");
  return transition(request, "cancelled", actor.sub);
}

export function moveToReview(actor: AuthPayload, id: string) {
  const request = requestsRepo.findById(id);
  if (!request) throw AppError.notFound("Request not found.");
  if (!["moderator", "admin"].includes(actor.role)) throw AppError.forbidden();
  return transition(request, "review", actor.sub);
}

export function rejectRequest(actor: AuthPayload, id: string, reason: string) {
  const request = requestsRepo.findById(id);
  if (!request) throw AppError.notFound("Request not found.");
  if (!["moderator", "admin"].includes(actor.role)) throw AppError.forbidden();
  const updated = transition(request, "rejected", actor.sub, reason);
  notify(request.requesterId, "request.rejected", { requestId: id, reason });
  return updated;
}

export function suggestMatches(actor: AuthPayload, id: string) {
  const request = requestsRepo.findById(id);
  if (!request) throw AppError.notFound("Request not found.");
  if (!["moderator", "admin", "organization_staff"].includes(actor.role)) throw AppError.forbidden();
  return findMatches(request);
}

export function assignRequest(actor: AuthPayload, id: string, volunteerId: string) {
  const request = requestsRepo.findById(id);
  if (!request) throw AppError.notFound("Request not found.");
  if (!["moderator", "admin", "organization_staff"].includes(actor.role)) throw AppError.forbidden();

  const volunteer = usersRepo.findById(volunteerId);
  if (!volunteer || volunteer.role !== "volunteer") {
    throw AppError.badRequest("Target user is not an eligible volunteer.");
  }

  const [match] = findMatches(request, 50).filter((m) => m.volunteerId === volunteerId);

  const assignment = assignmentsRepo.insert({
    id: newId("asg"),
    requestId: id,
    volunteerId,
    state: "offered",
    matchScore: match?.score,
    matchReasons: match?.reasons ?? [],
    offeredAt: nowIso(),
  });

  const updated = transition(
    { ...request, assignedVolunteerId: volunteerId },
    "assigned",
    actor.sub
  );
  requestsRepo.update(id, { assignedVolunteerId: volunteerId });

  auditLog(actor.sub, "assignment.offered", "assignment", assignment.id);
  notify(volunteerId, "assignment.offered", { requestId: id, assignmentId: assignment.id });

  return { request: updated, assignment };
}

export function startProgress(actor: AuthPayload, id: string) {
  const request = requestsRepo.findById(id);
  if (!request) throw AppError.notFound("Request not found.");
  if (request.assignedVolunteerId !== actor.sub && !["moderator", "admin"].includes(actor.role)) {
    throw AppError.forbidden();
  }
  return transition(request, "in_progress", actor.sub);
}

export function completeRequest(actor: AuthPayload, id: string, note?: string) {
  const request = requestsRepo.findById(id);
  if (!request) throw AppError.notFound("Request not found.");
  if (request.assignedVolunteerId !== actor.sub && !["moderator", "admin"].includes(actor.role)) {
    throw AppError.forbidden();
  }
  const updated = transition(request, "completed", actor.sub, note);
  notify(request.requesterId, "request.completed", { requestId: id });
  return updated;
}

export function escalateRequest(actor: AuthPayload, id: string, reason: string) {
  const request = requestsRepo.findById(id);
  if (!request) throw AppError.notFound("Request not found.");
  if (!["moderator", "admin", "organization_staff"].includes(actor.role)) throw AppError.forbidden();
  return transition(request, "escalated", actor.sub, reason);
}
