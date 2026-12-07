import { sortingDacTab } from "./concept/divide_conquer";
import { sortingLinearTab } from "./concept/cyclic_counting";
import { sortingQuestionsTab } from "./questions/iq";

export const SORTING_DS = {
  id: "sorting",
  label: "Sorting Patterns",
  abbr: "Srt",
  description: "Comparison & Non-Comparison Sorting, Merge/Quick Sort, Cyclic Sort, and Interview Questions.",
  tabs: [
    sortingDacTab,
    sortingLinearTab,
    sortingQuestionsTab,
  ],
};
