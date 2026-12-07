import { stackConceptsTab } from "./concept/concepts";
import { stackMonotonicTab } from "./concept/monotonic";
import { stackQuestionsTab } from "./questions/iq";

export const STACKS_DS = {
  id: "stacks",
  label: "Stacks",
  abbr: "St",
  description: "LIFO fundamentals, Parentheses balancing, Monotonic Stack, Histogram, and Interview Questions.",
  tabs: [
    stackConceptsTab,
    stackMonotonicTab,
    stackQuestionsTab,
  ],
};
