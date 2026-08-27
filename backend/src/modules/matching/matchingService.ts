import { volunteerProfilesRepo, usersRepo } from "../../repositories";
import { CommunityRequest, VolunteerProfile } from "../../types";

/**
 * Deterministic matching engine — section 17 of the blueprint.
 *
 *   score = (skill x 35) + (distance x 25) + (availability x 20)
 *         + (verification x 10) + (workload balance x 10)
 *
 * Hard filters run BEFORE scoring. The raw score is never shown to end
 * users as a judgment of a person — only human-readable reasons are
 * surfaced (e.g. "matching skill", "inside service area").
 *
 * This is intentionally simple and auditable. No AI/ML is used for this
 * high-risk decision, per the blueprint's explicit instruction.
 */

export interface MatchCandidate {
  volunteerId: string;
  displayName: string;
  score: number;
  reasons: string[];
}

const CATEGORY_TO_SKILL: Record<string, string[]> = {
  elderly_assistance: ["caregiving", "companionship", "elderly_assistance"],
  medicine_pickup: ["errands", "transport", "medicine_pickup"],
  food_assistance: ["food_distribution", "errands"],
  transport_assistance: ["transport", "driving"],
  community_issue: ["community_liaison"],
  accessibility_support: ["accessibility_support", "caregiving"],
  volunteer_opportunity: [],
  environment: ["environment"],
  waste: ["waste_management"],
  road_access_issue: ["community_liaison"],
  water_flooding_report: ["community_liaison", "environment"],
};

function passesHardFilters(request: CommunityRequest, volunteer: VolunteerProfile): boolean {
  const user = usersRepo.findById(volunteer.userId);
  if (!user || user.status !== "active") return false;
  if (volunteer.verificationStatus === "unverified") return false;
  if (request.location.area && volunteer.serviceAreas.length > 0) {
    if (!volunteer.serviceAreas.includes(request.location.area)) return false;
  }
  return true;
}

function skillScore(request: CommunityRequest, volunteer: VolunteerProfile): { score: number; reason?: string } {
  const relevantSkills = CATEGORY_TO_SKILL[request.category] ?? [];
  if (relevantSkills.length === 0) return { score: 20 };
  const hasMatch = relevantSkills.some((skill) => volunteer.skills.includes(skill));
  return hasMatch ? { score: 35, reason: "Matching skill for this category" } : { score: 5 };
}

function availabilityScore(volunteer: VolunteerProfile): { score: number; reason?: string } {
  if (volunteer.availability.days.length >= 5) {
    return { score: 20, reason: "Available most days" };
  }
  if (volunteer.availability.days.length > 0) {
    return { score: 12, reason: "Available on select days" };
  }
  return { score: 4 };
}

function verificationScore(volunteer: VolunteerProfile): { score: number; reason?: string } {
  switch (volunteer.verificationStatus) {
    case "trained":
      return { score: 10, reason: "Trained volunteer" };
    case "verified":
      return { score: 8, reason: "Verified volunteer" };
    case "pending":
      return { score: 3 };
    default:
      return { score: 0 };
  }
}

function workloadScore(volunteer: VolunteerProfile): { score: number; reason?: string } {
  if (volunteer.activeTaskCount === 0) return { score: 10, reason: "Currently has capacity" };
  if (volunteer.activeTaskCount <= 2) return { score: 6 };
  return { score: 1 };
}

function areaScore(request: CommunityRequest, volunteer: VolunteerProfile): { score: number; reason?: string } {
  if (request.location.area && volunteer.serviceAreas.includes(request.location.area)) {
    return { score: 25, reason: "Inside declared service area" };
  }
  return { score: 10 };
}

export function findMatches(request: CommunityRequest, limit = 5): MatchCandidate[] {
  const candidates = volunteerProfilesRepo
    .findAll()
    .filter((v) => passesHardFilters(request, v));

  const scored = candidates.map((volunteer) => {
    const skill = skillScore(request, volunteer);
    const distance = areaScore(request, volunteer);
    const availability = availabilityScore(volunteer);
    const verification = verificationScore(volunteer);
    const workload = workloadScore(volunteer);

    const reasons = [skill.reason, distance.reason, availability.reason, verification.reason, workload.reason].filter(
      (r): r is string => Boolean(r)
    );

    const user = usersRepo.findById(volunteer.userId);

    return {
      volunteerId: volunteer.userId,
      displayName: user?.displayName ?? "Volunteer",
      score: skill.score + distance.score + availability.score + verification.score + workload.score,
      reasons,
    };
  });

  return scored.sort((a, b) => b.score - a.score).slice(0, limit);
}
