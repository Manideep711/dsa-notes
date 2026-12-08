import { bsConceptsTab } from "./concept/concepts";
import { bsAnswerTab } from "./concept/bs_on_answer";
import { bsQuestionsTab } from "./questions/iq";
import { binarySearchPracticeTab } from "./questions/practice";

export const BINARY_SEARCH_DS = {
  id: "binarySearch",
  label: "Binary Search",
  abbr: "BS",
  description: "Overflow-safe Binary Search, Lower/Upper Bounds, Rotated Arrays, BS on Answer, and Interview Questions.",
  tabs: [
    bsConceptsTab,
    bsAnswerTab,
    bsQuestionsTab,
    binarySearchPracticeTab,
  ],
};
