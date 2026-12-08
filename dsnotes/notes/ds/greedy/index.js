import { greedyConceptsTab } from "./concept/concepts";
import { greedyIntervalsTab } from "./concept/intervals_jumps";
import { greedyQuestionsTab } from "./questions/iq";
import { greedyPracticeTab } from "./questions/practice";

export const GREEDY_DS = {
  id: "greedy",
  label: "Greedy Algos",
  abbr: "Gr",
  description: "Greedy Choice Property, Fractional Knapsack, Interval Scheduling, Jump Game, and Interview Questions.",
  tabs: [
    greedyConceptsTab,
    greedyIntervalsTab,
    greedyQuestionsTab,
    greedyPracticeTab,
  ],
};
