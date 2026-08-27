// Core domain types for Nammude Kerala.
// Mirrors the logical collections defined in the project blueprint (section 26).

export type Role =
  | "citizen"
  | "volunteer"
  | "organization_staff"
  | "moderator"
  | "admin"
  | "partner_viewer";

export type Language = "en-IN" | "ml-IN";

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  displayName: string;
  phone?: string;
  role: Role;
  language: Language;
  status: "active" | "suspended" | "pending";
  organizationId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface VolunteerProfile {
  id: string;
  userId: string;
  skills: string[];
  serviceAreas: string[]; // district / area codes
  availability: {
    days: string[]; // e.g. ["mon","tue"]
    hours: string; // free text, e.g. "evenings"
  };
  transportCapable: boolean;
  verificationStatus: "unverified" | "pending" | "verified" | "trained";
  trainingBadgeIds: string[];
  activeTaskCount: number;
  completedTaskCount: number;
  totalImpactHours: number;
  createdAt: string;
  updatedAt: string;
}

export interface Organization {
  id: string;
  name: string;
  type: string;
  status: "pending" | "verified" | "rejected" | "suspended";
  serviceAreas: string[];
  contactEmail: string;
  contactPhone?: string;
  documentsNote?: string;
  createdAt: string;
  updatedAt: string;
}

export type RequestUrgency = "today" | "this_week" | "flexible";

export type RequestStatus =
  | "draft"
  | "submitted"
  | "review"
  | "assigned"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "rejected"
  | "expired"
  | "escalated";

export interface GeoLocation {
  lat: number;
  lng: number;
  visibility: "approximate" | "exact";
  area?: string; // district / locality label
}

export interface CommunityRequest {
  id: string;
  category: string;
  title: string;
  description: string;
  urgency: RequestUrgency;
  status: RequestStatus;
  requesterId: string;
  location: GeoLocation;
  accessibilityNotes?: string;
  evidenceUrls: string[];
  assignedVolunteerId?: string;
  assignedOrganizationId?: string;
  createdAt: string;
  updatedAt: string;
  history: { status: RequestStatus; at: string; byUserId: string; note?: string }[];
}

export type AssignmentState =
  | "offered"
  | "accepted"
  | "declined"
  | "in_progress"
  | "completed"
  | "cancelled";

export interface Assignment {
  id: string;
  requestId: string;
  volunteerId?: string;
  organizationId?: string;
  state: AssignmentState;
  matchScore?: number;
  matchReasons?: string[];
  offeredAt: string;
  respondedAt?: string;
  completedAt?: string;
  outcomeNote?: string;
}

export interface Report {
  id: string;
  targetType: "user" | "request" | "organization";
  targetId: string;
  reporterId: string;
  reason: string;
  details?: string;
  status: "open" | "reviewing" | "resolved" | "dismissed";
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  recipientId: string;
  type: string;
  payload: Record<string, unknown>;
  readAt?: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorId: string;
  action: string;
  entityType: string;
  entityId: string;
  reason?: string;
  timestamp: string;
}

export interface TrainingBadge {
  id: string;
  userId: string;
  issuer: string;
  skill: string;
  issuedAt: string;
  expiresAt?: string;
}

export interface Category {
  id: string;
  label: { "en-IN": string; "ml-IN": string };
  icon: string;
}

export interface DBSchema {
  users: User[];
  volunteerProfiles: VolunteerProfile[];
  organizations: Organization[];
  requests: CommunityRequest[];
  assignments: Assignment[];
  reports: Report[];
  notifications: Notification[];
  auditLogs: AuditLog[];
  trainingBadges: TrainingBadge[];
  categories: Category[];
}
