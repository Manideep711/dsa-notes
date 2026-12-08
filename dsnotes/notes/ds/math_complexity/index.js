import { complexityTab } from "./concept/complexity";
import { numberTheoryTab } from "./concept/number_theory";
import { collectionsTab } from "./concept/collections";
import { mathComplexityPracticeTab } from "./questions/practice";

export const MATH_COMPLEXITY_DS = {
  id: "mathComplexity",
  label: "Math & Big-O",
  abbr: "O()",
  description: "Time & Space Complexity, Constraint Cheat Sheet, GCD/LCM, Sieve, Modular Math, and Java Collections.",
  tabs: [
    complexityTab,
    numberTheoryTab,
    collectionsTab,
    mathComplexityPracticeTab,
  ],
};
