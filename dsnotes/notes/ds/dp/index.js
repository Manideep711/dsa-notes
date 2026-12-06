import { dpConceptsTab } from "./concept/concepts";
import { dpKnapsackLcsTab } from "./concept/knapsack_lcs";

export const DP_DS = {
  id: "dp",
  label: "Dynamic Prog.",
  abbr: "DP",
  description: "Memoization, Tabulation, 1D DP, 0/1 Knapsack, Longest Common Subsequence, and O(n log n) LIS.",
  tabs: [
    dpConceptsTab,
    dpKnapsackLcsTab,
  ],
};
