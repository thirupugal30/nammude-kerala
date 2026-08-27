import { organizationsRepo, usersRepo } from "../../repositories";
import { newId, nowIso } from "../../utils/ids";
import { AppError } from "../../utils/appError";
import { auditLog } from "../audit/auditService";
import { AuthPayload } from "../../middleware/auth";

export interface RegisterOrgInput {
  name: string;
  type: string;
  serviceAreas: string[];
  contactEmail: string;
  contactPhone?: string;
  documentsNote?: string;
}

export function registerOrganization(actor: AuthPayload, input: RegisterOrgInput) {
  const org = organizationsRepo.insert({
    id: newId("org"),
    name: input.name,
    type: input.type,
    status: "pending",
    serviceAreas: input.serviceAreas,
    contactEmail: input.contactEmail,
    contactPhone: input.contactPhone,
    documentsNote: input.documentsNote,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  });
  usersRepo.update(actor.sub, { organizationId: org.id, role: "organization_staff" });
  auditLog(actor.sub, "organization.registered", "organization", org.id);
  return org;
}

export function listOrganizations(filters: { status?: string }) {
  let all = organizationsRepo.findAll();
  if (filters.status) all = all.filter((o) => o.status === filters.status);
  return all;
}

export function getOrganization(id: string) {
  const org = organizationsRepo.findById(id);
  if (!org) throw AppError.notFound("Organization not found.");
  return org;
}

export function setOrganizationStatus(
  actor: AuthPayload,
  id: string,
  status: "pending" | "verified" | "rejected" | "suspended"
) {
  if (!["moderator", "admin"].includes(actor.role)) throw AppError.forbidden();
  const org = organizationsRepo.findById(id);
  if (!org) throw AppError.notFound("Organization not found.");
  const updated = organizationsRepo.update(id, { status, updatedAt: nowIso() })!;
  auditLog(actor.sub, "organization.status.changed", "organization", id, status);
  return updated;
}
