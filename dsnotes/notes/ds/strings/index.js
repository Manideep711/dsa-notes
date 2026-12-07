import { stringBasicsTab } from "./concept/basics";
import { stringMatchingTab } from "./concept/pattern_matching";

export const STRINGS_DS = {
  id: "strings",
  label: "Strings & KMP",
  abbr: "Str",
  description:
    "String immutability & StringBuilder, frequency arrays, palindrome expansion, Rabin-Karp rolling hash, and O(n + m) KMP pattern matching.",
  tabs: [stringBasicsTab, stringMatchingTab],
};
