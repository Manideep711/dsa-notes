import { recursionTab } from "./concept/recursion";
import { backtrackingTab } from "./concept/backtracking";
import { btQuestionsTab } from "./questions/iq";
import { recursionBacktrackingPracticeTab } from "./questions/practice";

export const RECURSION_DS = {
  id: "recursion",
  label: "Recursion & Backtrack",
  abbr: "Rec",
  description: "Call Stack Anatomy, Include/Exclude Subsequences, Backtracking Templates, and Classic Interview Questions.",
  tabs: [
    recursionTab,
    backtrackingTab,
    btQuestionsTab,
    recursionBacktrackingPracticeTab,
  ],
};
