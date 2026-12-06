import { stackConceptsTab } from "./concept/concepts";
import { stackMonotonicTab } from "./concept/monotonic";

export const STACKS_DS = {
  id: "stacks",
  label: "Stacks",
  abbr: "St",
  description: "LIFO fundamentals, Parentheses balancing, Monotonic Stack, Next Greater Element, and Histogram.",
  tabs: [
    stackConceptsTab,
    stackMonotonicTab,
  ],
};
