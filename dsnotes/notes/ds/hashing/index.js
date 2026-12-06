import { hashConceptsTab } from "./concept/concepts";
import { prefixSumsTab } from "./concept/prefix_sums";

export const HASHING_DS = {
  id: "hashing",
  label: "Hashing & Prefix",
  abbr: "Hm",
  description:
    "Hash functions, collisions & separate chaining, load factor & rehashing, Java HashMap/HashSet & equals/hashCode contract, plus Prefix Sum + HashMap patterns (LC 560, LC 974, LC 128).",
  tabs: [hashConceptsTab, prefixSumsTab],
};
