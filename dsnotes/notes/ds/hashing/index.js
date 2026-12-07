import { hashConceptsTab } from "./concept/concepts";
import { prefixSumsTab } from "./concept/prefix_sums";
import { hashQuestionsTab } from "./questions/iq";

export const HASHING_DS = {
  id: "hashing",
  label: "Hashing & Prefix",
  abbr: "Hm",
  description: "Hash Functions, Collisions, Load Factor, Prefix Sums, and Interview Questions.",
  tabs: [
    hashConceptsTab,
    prefixSumsTab,
    hashQuestionsTab,
  ],
};
