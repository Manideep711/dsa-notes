import { sortingDacTab } from "./concept/divide_conquer";
import { sortingLinearTab } from "./concept/cyclic_counting";

export const SORTING_DS = {
  id: "sorting",
  label: "Sorting Patterns",
  abbr: "Srt",
  description:
    "Sorting Comparison Table, Merge Sort & Count Inversions, Randomized Quick Sort, Counting & Radix Sort, and Cyclic Sort Pattern (LC 268, 442, 41).",
  tabs: [
    sortingDacTab,
    sortingLinearTab,
  ],
};
