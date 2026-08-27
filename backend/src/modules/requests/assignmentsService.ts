import { assignmentsRepo, requestsRepo, volunteerProfilesRepo } from "../../repositories";
import { AppError } from "../../utils/appError";
import { auditLog } from "../audit/auditService";
import { notify } from "../notifications/notificationsService";
import { AuthPayload } from "../../middleware/auth";
import { nowIso } from "../../utils/ids";

function requireOwnAssignment(actor: AuthPayload, assignmentId: string) {
  const assignment = assignmentsRepo.findById(assignmentId);
  if (!assignment) throw AppError.notFound("Assignment not found.");
  if (assignment.volunteerId !== actor.sub && !["moderator", "admin"].includes(actor.role)) {
    throw AppError.forbidden("This assignment does not belong to you.");
  }
  return assignment;
}

export function acceptAssignment(actor: AuthPayload, assignmentId: string) {
  const assignment = requireOwnAssignment(actor, assignmentId);
  if (assignment.state !== "offered") {
    throw AppError.conflict("Only an offered assignment can be accepted.");
  }
  const updated = assignmentsRepo.update(assignmentId, {
    state: "accepted",
    respondedAt: nowIso(),
  })!;

  const profile = volunteerProfilesRepo.findWhere((p) => p.userId === actor.sub)[0];
  if (profile) {
    volunteerProfilesRepo.update(profile.id, { activeTaskCount: profile.activeTaskCount + 1 });
  }

  auditLog(actor.sub, "assignment.accepted", "assignment", assignmentId);
  const request = requestsRepo.findById(assignment.requestId);
  if (request) notify(request.requesterId, "assignment.accepted", { requestId: request.id });

  return updated;
}

export function declineAssignment(actor: AuthPayload, assignmentId: string, reason?: string) {
  const assignment = requireOwnAssignment(actor, assignmentId);
  if (assignment.state !== "offered") {
    throw AppError.conflict("Only an offered assignment can be declined.");
  }
  const updated = assignmentsRepo.update(assignmentId, {
    state: "declined",
    respondedAt: nowIso(),
  })!;
  auditLog(actor.sub, "assignment.declined", "assignment", assignmentId, reason);
  return updated;
}

export function completeAssignment(actor: AuthPayload, assignmentId: string, outcomeNote?: string) {
  const assignment = requireOwnAssignment(actor, assignmentId);
  if (!["accepted", "in_progress"].includes(assignment.state)) {
    throw AppError.conflict("Only an active assignment can be completed.");
  }
  const updated = assignmentsRepo.update(assignmentId, {
    state: "completed",
    completedAt: nowIso(),
    outcomeNote,
  })!;

  const profile = volunteerProfilesRepo.findWhere((p) => p.userId === actor.sub)[0];
  if (profile) {
    volunteerProfilesRepo.update(profile.id, {
      activeTaskCount: Math.max(0, profile.activeTaskCount - 1),
      completedTaskCount: profile.completedTaskCount + 1,
    });
  }

  auditLog(actor.sub, "assignment.completed", "assignment", assignmentId, outcomeNote);
  return updated;
}
