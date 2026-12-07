import { complexityTab } from "./concept/complexity";
import { numberTheoryTab } from "./concept/number_theory";

export const MATH_COMPLEXITY_DS = {
  id: "mathComplexity",
  label: "Math & Big-O",
  abbr: "O()",
  description:
    "Big-O / Ω / Θ, Complexity Hierarchy, Constraint Cheat Sheet, Auxiliary vs Input Space, Euclidean GCD/LCM, Sieve of Eratosthenes, and Binary Exponentiation.",
  tabs: [
    complexityTab,
    numberTheoryTab,
  ],
};
