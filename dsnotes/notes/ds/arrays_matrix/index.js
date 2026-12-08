import { arraysTab } from "./concept/arrays";
import { matrixTab } from "./concept/matrix";
import { arraysQuestionsTab } from "./questions/iq";
import { arraysMatrixPracticeTab } from "./questions/practice";

export const ARRAYS_MATRIX_DS = {
  id: "arraysMatrix",
  label: "Arrays & Matrix",
  abbr: "Arr",
  description: "Kadane's, Dutch National Flag, Boyer-Moore Voting, Matrix Rotations, Spiral Traversal, and Interview Questions.",
  tabs: [
    arraysTab,
    matrixTab,
    arraysQuestionsTab,
    arraysMatrixPracticeTab,
  ],
};
