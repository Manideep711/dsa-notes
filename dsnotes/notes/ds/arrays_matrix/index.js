import { arraysTab } from "./concept/arrays";
import { matrixTab } from "./concept/matrix";

export const ARRAYS_MATRIX_DS = {
  id: "arraysMatrix",
  label: "Arrays & Matrix",
  abbr: "Arr",
  description:
    "Kadane's Algorithm (LC 53), Dutch National Flag Sort 0/1/2 (LC 75), Boyer-Moore Majority Element (LC 169/229), Rotate Matrix 90° (LC 48), Spiral Matrix (LC 54), and Sorted 2D Matrix Search (LC 74/240).",
  tabs: [
    arraysTab,
    matrixTab,
  ],
};
