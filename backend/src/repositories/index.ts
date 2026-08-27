import { baseRepository } from "./baseRepository";
import {
  User,
  VolunteerProfile,
  Organization,
  CommunityRequest,
  Assignment,
  Report,
  Notification,
  AuditLog,
  TrainingBadge,
  Category,
} from "../types";

export const usersRepo = baseRepository<"users", User>("users");
export const volunteerProfilesRepo = baseRepository<"volunteerProfiles", VolunteerProfile>(
  "volunteerProfiles"
);
export const organizationsRepo = baseRepository<"organizations", Organization>("organizations");
export const requestsRepo = baseRepository<"requests", CommunityRequest>("requests");
export const assignmentsRepo = baseRepository<"assignments", Assignment>("assignments");
export const reportsRepo = baseRepository<"reports", Report>("reports");
export const notificationsRepo = baseRepository<"notifications", Notification>("notifications");
export const auditLogsRepo = baseRepository<"auditLogs", AuditLog>("auditLogs");
export const trainingBadgesRepo = baseRepository<"trainingBadges", TrainingBadge>(
  "trainingBadges"
);
export const categoriesRepo = baseRepository<"categories", Category>("categories");
