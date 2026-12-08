import { greedyPatternTab } from "./items/p22_greedy";
import { dp1dPatternTab } from "./items/p23_dp_1d";
import { dp2dPatternTab } from "./items/p24_dp_2d";
import { backtrackingPatternTab } from "./items/p25_backtracking";

export const PAT_DP_GREEDY_BT = {
  id: "patDpGreedyBt",
  label: "DP, Greedy & Backtracking",
  abbr: "DP",
  description: "Greedy Approach, 1D Dynamic Programming, 2D Grid DP, and Backtracking.",
  tabs: [
    greedyPatternTab,
    dp1dPatternTab,
    dp2dPatternTab,
    backtrackingPatternTab,
  ],
};
