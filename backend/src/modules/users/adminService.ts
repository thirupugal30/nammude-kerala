import { usersRepo, requestsRepo, volunteerProfilesRepo, organizationsRepo, reportsRepo } from "../../repositories";
import { AppError } from "../../utils/appError";
import { auditLog } from "../audit/auditService";
import { AuthPayload } from "../../middleware/auth";
import { Role } from "../../types";

export function getMetrics(actor: AuthPayload) {
  if (!["moderator", "admin"].includes(actor.role)) throw AppError.forbidden();

  const requests = requestsRepo.findAll();
  const volunteers = volunteerProfilesRepo.findAll();
  const organizations = organizationsRepo.findAll();
  const reports = reportsRepo.findAll();

  return {
    openRequests: requests.filter((r) => ["submitted", "review"].includes(r.status)).length,
    assignedRequests: requests.filter((r) => r.status === "assigned").length,
    inProgressRequests: requests.filter((r) => r.status === "in_progress").length,
    completedRequests: requests.filter((r) => r.status === "completed").length,
    verificationQueue: volunteers.filter((v) => v.verificationStatus === "pending").length,
    moderationQueue: reports.filter((r) => r.status === "open").length,
    availableVolunteers: volunteers.filter((v) => v.activeTaskCount === 0 && v.verificationStatus !== "unverified")
      .length,
    pendingOrganizations: organizations.filter((o) => o.status === "pending").length,
    totalUsers: usersRepo.findAll().length,
  };
}

export function listUsers(actor: AuthPayload, filters: { role?: string; status?: string }) {
  if (!["moderator", "admin"].includes(actor.role)) throw AppError.forbidden();
  let all = usersRepo.findAll().map(({ passwordHash, ...u }) => u);
  if (filters.role) all = all.filter((u) => u.role === filters.role);
  if (filters.status) all = all.filter((u) => u.status === filters.status);
  return all;
}

export function setUserRole(actor: AuthPayload, userId: string, role: Role) {
  if (actor.role !== "admin") throw AppError.forbidden("Only an admin can change roles.");
  const user = usersRepo.findById(userId);
  if (!user) throw AppError.notFound("User not found.");
  const updated = usersRepo.update(userId, { role, updatedAt: new Date().toISOString() })!;
  auditLog(actor.sub, "user.role.changed", "user", userId, role);
  const { passwordHash, ...safe } = updated;
  return safe;
}

export function reinstateUser(actor: AuthPayload, userId: string) {
  if (!["moderator", "admin"].includes(actor.role)) throw AppError.forbidden();
  const user = usersRepo.findById(userId);
  if (!user) throw AppError.notFound("User not found.");
  const updated = usersRepo.update(userId, { status: "active", updatedAt: new Date().toISOString() })!;
  auditLog(actor.sub, "user.reinstated", "user", userId);
  const { passwordHash, ...safe } = updated;
  return safe;
}
