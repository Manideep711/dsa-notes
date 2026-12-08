import { stringBasicsTab } from "./concept/basics";
import { stringMatchingTab } from "./concept/pattern_matching";
import { stringQuestionsTab } from "./questions/iq";
import { stringsPracticeTab } from "./questions/practice";

export const STRINGS_DS = {
  id: "strings",
  label: "Strings & KMP",
  abbr: "Str",
  description: "String Immutability, StringBuilder, Frequency Arrays, Rabin-Karp, KMP, and Interview Questions.",
  tabs: [
    stringBasicsTab,
    stringMatchingTab,
    stringQuestionsTab,
    stringsPracticeTab,
  ],
};
