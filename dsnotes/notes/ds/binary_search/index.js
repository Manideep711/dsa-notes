import { bsConceptsTab } from "./concept/concepts";
import { bsAnswerTab } from "./concept/bs_on_answer";

export const BINARY_SEARCH_DS = {
  id: "binarySearch",
  label: "Binary Search",
  abbr: "BS",
  description:
    "Overflow-safe mid, Lower/Upper Bound, Rotated Sorted Array, Bitonic Peak, Binary Search on Answer, and Median of Two Sorted Arrays.",
  tabs: [
    bsConceptsTab,
    bsAnswerTab,
  ],
};
