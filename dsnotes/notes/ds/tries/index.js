import { trieConceptsTab } from "./concept/concepts";
import { triePatternsTab } from "./concept/patterns";
import { trieQuestionsTab } from "./questions/iq";
import { triesPracticeTab } from "./questions/practice";

export const TRIES_DS = {
  id: "tries",
  label: "Tries",
  abbr: "Tr",
  description: "Prefix Trees for O(L) string search, prefix counting, distinct substrings, Bitwise Max XOR, and Interview Questions.",
  tabs: [
    trieConceptsTab,
    triePatternsTab,
    trieQuestionsTab,
    triesPracticeTab,
  ],
};
