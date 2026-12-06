import { recursionTab } from "./concept/recursion";
import { backtrackingTab } from "./concept/backtracking";

export const RECURSION_DS = {
  id: "recursion",
  label: "Recursion & Backtrack",
  abbr: "Rec",
  description: "Call Stack anatomy, Leap of Faith, Include/Exclude Subsequences, Permutations, N-Queens, Rat in a Maze, and Word Search.",
  tabs: [
    recursionTab,
    backtrackingTab,
  ],
};
