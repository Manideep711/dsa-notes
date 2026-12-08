import { twoPointersPatternTab } from "./items/p01_two_pointers";
import { fastSlowPatternTab } from "./items/p02_fast_slow";
import { slidingWindowPatternTab } from "./items/p03_sliding_window";
import { prefixSumPatternTab } from "./items/p04_prefix_sum";
import { mergeIntervalsPatternTab } from "./items/p05_merge_intervals";

export const PAT_ARRAYS_POINTERS = {
  id: "patArraysPointers",
  label: "Arrays & Pointers",
  abbr: "2P",
  description: "Two Pointers, Fast & Slow Pointers, Sliding Window, Prefix Sum, and Merge Intervals.",
  tabs: [
    twoPointersPatternTab,
    fastSlowPatternTab,
    slidingWindowPatternTab,
    prefixSumPatternTab,
    mergeIntervalsPatternTab,
  ],
};
