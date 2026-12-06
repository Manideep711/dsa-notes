import { llConceptsTab } from "./concept/concepts";
import { llPatternsTab } from "./concept/patterns";

export const LINKED_LIST_DS = {
  id: "linkedList",
  label: "Linked Lists",
  abbr: "LL",
  description: "Singly & Doubly Linked Lists, Dummy Head trick, Reversal, Fast/Slow Pointers, Floyd's Cycle Detection, and k-Group Reversal.",
  tabs: [
    llConceptsTab,
    llPatternsTab,
  ],
};
