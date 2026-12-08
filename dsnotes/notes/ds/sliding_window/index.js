import { slidingWindowTab } from "./concept/sliding_window";
import { twoPointersTab } from "./concept/two_pointers";
import { swQuestionsTab } from "./questions/iq";
import { slidingWindowPracticeTab } from "./questions/practice";

export const SLIDING_WINDOW_DS = {
  id: "slidingWindow",
  label: "Sliding Window & 2P",
  abbr: "SW",
  description: "Fixed & Variable Sliding Windows, Two-Pointer Geometry, and Classic Interview Questions.",
  tabs: [
    slidingWindowTab,
    twoPointersTab,
    swQuestionsTab,
    slidingWindowPracticeTab,
  ],
};
