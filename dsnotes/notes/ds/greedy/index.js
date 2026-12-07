import { greedyConceptsTab } from "./concept/concepts";
import { greedyIntervalsTab } from "./concept/intervals_jumps";

export const GREEDY_DS = {
  id: "greedy",
  label: "Greedy Algos",
  abbr: "Gr",
  description: "Greedy Choice Property, Fractional Knapsack, Interval Scheduling, and Jump Game I & II.",
  tabs: [
    greedyConceptsTab,
    greedyIntervalsTab,
  ],
};
