import { api } from "./apiClient";

export interface Category {
  id: string;
  label: { "en-IN": string; "ml-IN": string };
  icon: string;
}

export interface CommunityRequest {
  id: string;
  category: string;
  title: string;
  description: string;
  urgency: "today" | "this_week" | "flexible";
  status: string;
  requesterId: string;
  location: { lat: number; lng: number; visibility: string; area?: string };
  evidenceUrls: string[];
  assignedVolunteerId?: string;
  createdAt: string;
  updatedAt: string;
  history: { status: string; at: string; byUserId: string; note?: string }[];
}

export const authApi = {
  register: (input: { email: string; password: string; displayName: string; role?: string }) =>
    api.post("/auth/register", input).then((r) => r.data),
  login: (input: { email: string; password: string }) =>
    api.post("/auth/login", input).then((r) => r.data),
  me: () => api.get("/auth/me").then((r) => r.data),
};

export const categoriesApi = {
  list: () => api.get<{ categories: Category[] }>("/categories").then((r) => r.data.categories),
};

export const requestsApi = {
  list: (params?: { status?: string; category?: string; mine?: boolean }) =>
    api
      .get<{ requests: CommunityRequest[]; count: number }>("/requests", { params })
      .then((r) => r.data),
  get: (id: string) => api.get<{ request: CommunityRequest }>(`/requests/${id}`).then((r) => r.data.request),
  create: (input: Record<string, unknown>) =>
    api.post<{ request: CommunityRequest }>("/requests", input).then((r) => r.data.request),
  cancel: (id: string) => api.post(`/requests/${id}/cancel`).then((r) => r.data),
  matches: (id: string) => api.get(`/requests/${id}/matches`).then((r) => r.data.candidates),
  assign: (id: string, volunteerId: string) =>
    api.post(`/requests/${id}/assign`, { volunteerId }).then((r) => r.data),
  start: (id: string) => api.post(`/requests/${id}/start`).then((r) => r.data),
  complete: (id: string, note?: string) => api.post(`/requests/${id}/complete`, { note }).then((r) => r.data),
};

export const volunteersApi = {
  getMine: () => api.get("/volunteers/me").then((r) => r.data.profile),
  upsertMine: (input: Record<string, unknown>) => api.put("/volunteers/me", input).then((r) => r.data.profile),
  myAssignments: () => api.get("/assignments/mine").then((r) => r.data.requests),
  accept: (assignmentId: string) => api.post(`/assignments/${assignmentId}/accept`).then((r) => r.data),
  decline: (assignmentId: string) => api.post(`/assignments/${assignmentId}/decline`).then((r) => r.data),
  complete: (assignmentId: string, outcomeNote?: string) =>
    api.post(`/assignments/${assignmentId}/complete`, { outcomeNote }).then((r) => r.data),
};

export const notificationsApi = {
  list: () => api.get("/notifications").then((r) => r.data.notifications),
  markRead: (id: string) => api.post(`/notifications/${id}/read`).then((r) => r.data),
};

export const adminApi = {
  metrics: () => api.get("/admin/metrics").then((r) => r.data.metrics),
  users: (params?: { role?: string; status?: string }) =>
    api.get("/admin/users", { params }).then((r) => r.data.users),
};

export const organizationsApi = {
  register: (input: Record<string, unknown>) => api.post("/organizations", input).then((r) => r.data.organization),
};

export const reportsApi = {
  create: (input: { targetType: string; targetId: string; reason: string; details?: string }) =>
    api.post("/reports", input).then((r) => r.data.report),
};
