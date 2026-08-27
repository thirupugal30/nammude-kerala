/**
 * Seeds SAFE, non-personal system configuration only: categories.
 * Per the blueprint's "NO DUMMY DATA" rule, this script never creates
 * fake users, requests, volunteers, or organizations.
 */
import { categoriesRepo } from "../repositories";
import { newId } from "../utils/ids";
import { Category } from "../types";

const categories: Omit<Category, "id">[] = [
  { label: { "en-IN": "Elderly assistance", "ml-IN": "വയോജന സഹായം" }, icon: "heart-handshake" },
  { label: { "en-IN": "Medicine pickup", "ml-IN": "മരുന്ന് എത്തിക്കൽ" }, icon: "pill" },
  { label: { "en-IN": "Food assistance", "ml-IN": "ഭക്ഷണ സഹായം" }, icon: "utensils" },
  { label: { "en-IN": "Transport assistance", "ml-IN": "യാത്രാ സഹായം" }, icon: "car" },
  { label: { "en-IN": "Community issue", "ml-IN": "സാമൂഹിക പ്രശ്നം" }, icon: "megaphone" },
  { label: { "en-IN": "Accessibility support", "ml-IN": "പ്രാപ്യത സഹായം" }, icon: "accessibility" },
  { label: { "en-IN": "Volunteer opportunity", "ml-IN": "സന്നദ്ധ അവസരം" }, icon: "hand-heart" },
  { label: { "en-IN": "Environment", "ml-IN": "പരിസ്ഥിതി" }, icon: "leaf" },
  { label: { "en-IN": "Waste", "ml-IN": "മാലിന്യം" }, icon: "trash-2" },
  { label: { "en-IN": "Road / access issue", "ml-IN": "റോഡ് പ്രശ്നം" }, icon: "road" },
  { label: { "en-IN": "Water / flooding report", "ml-IN": "വെള്ളപ്പൊക്ക റിപ്പോർട്ട്" }, icon: "waves" },
];

function run() {
  const existing = categoriesRepo.findAll();
  if (existing.length > 0) {
    console.log(`Categories already seeded (${existing.length}). Skipping.`);
    return;
  }
  categories.forEach((c) => categoriesRepo.insert({ id: newId("cat"), ...c }));
  console.log(`Seeded ${categories.length} categories. Database otherwise starts empty.`);
}

run();
