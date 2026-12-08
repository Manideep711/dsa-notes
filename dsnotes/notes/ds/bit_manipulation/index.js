import { bitBasicsTab } from "./concept/basics";
import { bitPatternsTab } from "./concept/patterns";
import { bitQuestionsTab } from "./questions/iq";
import { bitManipulationPracticeTab } from "./questions/practice";

export const BIT_DS = {
  id: "bitManipulation",
  label: "Bit Manipulation",
  abbr: "Bit",
  description: "Binary Arithmetic, Bitwise Tricks, XOR Cancellation, Bitmasking, and Interview Questions.",
  tabs: [
    bitBasicsTab,
    bitPatternsTab,
    bitQuestionsTab,
    bitManipulationPracticeTab,
  ],
};
