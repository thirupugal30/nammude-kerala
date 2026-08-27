import { auditLogsRepo } from "../../repositories";
import { newId, nowIso } from "../../utils/ids";

/**
 * Every sensitive mutation (role change, moderation action, request status
 * transition, assignment decision) must call this. Never log secrets,
 * tokens, or private documents — only actor/action/entity metadata.
 */
export function auditLog(
  actorId: string,
  action: string,
  entityType: string,
  entityId: string,
  reason?: string
) {
  auditLogsRepo.insert({
    id: newId("audit"),
    actorId,
    action,
    entityType,
    entityId,
    reason,
    timestamp: nowIso(),
  });
}
