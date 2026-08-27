import { volunteerProfilesRepo, usersRepo } from "../../repositories";
import { newId, nowIso } from "../../utils/ids";
import { AppError } from "../../utils/appError";
import { auditLog } from "../audit/auditService";
import { AuthPayload } from "../../middleware/auth";

export interface UpsertVolunteerProfileInput {
  skills: string[];
  serviceAreas: string[];
  availability: { days: string[]; hours: string };
  transportCapable: boolean;
}

export function getOwnProfile(actor: AuthPayload) {
  return volunteerProfilesRepo.findWhere((p) => p.userId === actor.sub)[0];
}

export function upsertProfile(actor: AuthPayload, input: UpsertVolunteerProfileInput) {
  if (actor.role !== "volunteer") throw AppError.forbidden("Only volunteers have volunteer profiles.");
  const existing = getOwnProfile(actor);
  if (existing) {
    const updated = volunteerProfilesRepo.update(existing.id, { ...input, updatedAt: nowIso() })!;
    auditLog(actor.sub, "volunteer.profile.updated", "volunteerProfile", existing.id);
    return updated;
  }
  const created = volunteerProfilesRepo.insert({
    id: newId("vol"),
    userId: actor.sub,
    ...input,
    verificationStatus: "pending",
    trainingBadgeIds: [],
    activeTaskCount: 0,
    completedTaskCount: 0,
    totalImpactHours: 0,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  });
  auditLog(actor.sub, "volunteer.profile.created", "volunteerProfile", created.id);
  return created;
}

export function listVolunteers(filters: { serviceArea?: string; skill?: string; verified?: boolean }) {
  let all = volunteerProfilesRepo.findAll();
  if (filters.serviceArea) all = all.filter((v) => v.serviceAreas.includes(filters.serviceArea!));
  if (filters.skill) all = all.filter((v) => v.skills.includes(filters.skill!));
  if (filters.verified) all = all.filter((v) => v.verificationStatus !== "unverified");
  return all.map((v) => ({ ...v, displayName: usersRepo.findById(v.userId)?.displayName ?? "Volunteer" }));
}

export function setVerificationStatus(
  actor: AuthPayload,
  volunteerProfileId: string,
  status: "unverified" | "pending" | "verified" | "trained"
) {
  if (!["moderator", "admin"].includes(actor.role)) throw AppError.forbidden();
  const profile = volunteerProfilesRepo.findById(volunteerProfileId);
  if (!profile) throw AppError.notFound("Volunteer profile not found.");
  const updated = volunteerProfilesRepo.update(volunteerProfileId, {
    verificationStatus: status,
    updatedAt: nowIso(),
  })!;
  auditLog(actor.sub, "volunteer.verification.changed", "volunteerProfile", volunteerProfileId, status);
  return updated;
}
