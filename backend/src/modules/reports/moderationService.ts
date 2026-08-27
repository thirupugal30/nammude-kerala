import { reportsRepo, requestsRepo, usersRepo } from "../../repositories";
import { newId, nowIso } from "../../utils/ids";
import { AppError } from "../../utils/appError";
import { auditLog } from "../audit/auditService";
import { AuthPayload } from "../../middleware/auth";

export interface CreateReportInput {
  targetType: "user" | "request" | "organization";
  targetId: string;
  reason: string;
  details?: string;
}

export function createReport(actor: AuthPayload, input: CreateReportInput) {
  const report = reportsRepo.insert({
    id: newId("rep"),
    targetType: input.targetType,
    targetId: input.targetId,
    reporterId: actor.sub,
    reason: input.reason,
    details: input.details,
    status: "open",
    createdAt: nowIso(),
    updatedAt: nowIso(),
  });
  auditLog(actor.sub, "report.created", input.targetType, input.targetId, input.reason);
  return report;
}

export function listReports(actor: AuthPayload, filters: { status?: string }) {
  if (!["moderator", "admin"].includes(actor.role)) throw AppError.forbidden();
  let all = reportsRepo.findAll();
  if (filters.status) all = all.filter((r) => r.status === filters.status);
  return all.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function resolveReport(
  actor: AuthPayload,
  id: string,
  outcome: "resolved" | "dismissed",
  note?: string
) {
  if (!["moderator", "admin"].includes(actor.role)) throw AppError.forbidden();
  const report = reportsRepo.findById(id);
  if (!report) throw AppError.notFound("Report not found.");
  const updated = reportsRepo.update(id, { status: outcome, updatedAt: nowIso() })!;
  auditLog(actor.sub, `report.${outcome}`, "report", id, note);
  return updated;
}

export function suspendUser(actor: AuthPayload, userId: string, reason: string) {
  if (!["moderator", "admin"].includes(actor.role)) throw AppError.forbidden();
  const user = usersRepo.findById(userId);
  if (!user) throw AppError.notFound("User not found.");
  const updated = usersRepo.update(userId, { status: "suspended", updatedAt: nowIso() })!;
  auditLog(actor.sub, "user.suspended", "user", userId, reason);
  return updated;
}

export function hideRequest(actor: AuthPayload, requestId: string, reason: string) {
  if (!["moderator", "admin"].includes(actor.role)) throw AppError.forbidden();
  const request = requestsRepo.findById(requestId);
  if (!request) throw AppError.notFound("Request not found.");
  const updated = requestsRepo.update(requestId, { status: "rejected", updatedAt: nowIso() })!;
  auditLog(actor.sub, "request.hidden", "request", requestId, reason);
  return updated;
}
