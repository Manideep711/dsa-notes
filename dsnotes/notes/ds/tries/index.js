import { trieConceptsTab } from "./concept/concepts";
import { triePatternsTab } from "./concept/patterns";

export const TRIES_DS = {
  id: "tries",
  label: "Tries",
  abbr: "Tr",
  description: "Prefix Trees for O(L) string search, prefix counting, distinct substrings, and Bitwise Max XOR.",
  tabs: [
    trieConceptsTab,
    triePatternsTab,
  ],
};
