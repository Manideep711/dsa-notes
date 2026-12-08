import { dpConceptsTab } from "./concept/concepts";
import { dpKnapsackLcsTab } from "./concept/knapsack_lcs";
import { dpQuestionsTab } from "./questions/iq";
import { dpPracticeTab } from "./questions/practice";

export const DP_DS = {
  id: "dp",
  label: "Dynamic Prog.",
  abbr: "DP",
  description: "Memoization, Tabulation, 1D/2D DP, Knapsack, LCS, LIS, and Interview Questions.",
  tabs: [
    dpConceptsTab,
    dpKnapsackLcsTab,
    dpQuestionsTab,
    dpPracticeTab,
  ],
};
