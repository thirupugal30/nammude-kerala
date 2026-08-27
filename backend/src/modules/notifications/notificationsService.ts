import { notificationsRepo } from "../../repositories";
import { newId, nowIso } from "../../utils/ids";
import { getIo } from "../../realtime";

export function notify(recipientId: string, type: string, payload: Record<string, unknown>) {
  const notification = notificationsRepo.insert({
    id: newId("notif"),
    recipientId,
    type,
    payload,
    createdAt: nowIso(),
  });

  // Persisted first (so a disconnected user never loses it), then pushed live.
  const io = getIo();
  if (io) {
    io.to(`user:${recipientId}`).emit("notification.created", notification);
  }
  return notification;
}

export function listForUser(userId: string) {
  return notificationsRepo
    .findWhere((n) => n.recipientId === userId)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function markRead(userId: string, notificationId: string) {
  const notification = notificationsRepo.findById(notificationId);
  if (!notification || notification.recipientId !== userId) return undefined;
  return notificationsRepo.update(notificationId, { readAt: new Date().toISOString() });
}
