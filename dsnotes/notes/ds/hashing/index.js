import { hashConceptsTab } from "./concept/concepts";
import { hashMapImplTab } from "./concept/hashmap_impl";
import { prefixSumsTab } from "./concept/prefix_sums";
import { hashQuestionsTab } from "./questions/iq";
import { hashingPracticeTab } from "./questions/practice";

export const HASHING_DS = {
  id: "hashing",
  label: "Hashing & Prefix",
  abbr: "Hm",
  description: "Hash Functions, Custom HashMap From Scratch, Prefix Sums, and Interview Questions.",
  tabs: [
    hashConceptsTab,
    hashMapImplTab,
    prefixSumsTab,
    hashQuestionsTab,
    hashingPracticeTab,
  ],
};
