import { llConceptsTab } from "./concept/concepts";
import { llPatternsTab } from "./concept/patterns";
import { llQuestionsTab } from "./questions/iq";
import { linkedListPracticeTab } from "./questions/practice";

export const LINKED_LIST_DS = {
  id: "linkedList",
  label: "Linked Lists",
  abbr: "LL",
  description: "Singly & Doubly Linked Lists, Dummy Head Sentinel, Reversal, Floyd's Cycle Detection, and Interview Questions.",
  tabs: [
    llConceptsTab,
    llPatternsTab,
    llQuestionsTab,
    linkedListPracticeTab,
  ],
};
