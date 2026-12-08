import { binarySearchPatternTab } from "./items/p06_binary_search";
import { sortingPatternTab } from "./items/p07_sorting";
import { hashMapsPatternTab } from "./items/p08_hashmaps";
import { bitwisePatternTab } from "./items/p09_bitwise";

export const PAT_SEARCH_SORT_BITS = {
  id: "patSearchSortBits",
  label: "Search, Sort & Bits",
  abbr: "BS",
  description: "Binary Search, Sorting Algorithms, HashMaps, and Bitwise Operations.",
  tabs: [
    binarySearchPatternTab,
    sortingPatternTab,
    hashMapsPatternTab,
    bitwisePatternTab,
  ],
};
