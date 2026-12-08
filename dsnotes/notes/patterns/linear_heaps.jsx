import { stacksPatternTab } from "./items/p10_stacks";
import { queuesPatternTab } from "./items/p11_queues";
import { heapsPatternTab } from "./items/p12_heaps";
import { kwayMergePatternTab } from "./items/p13_kway_merge";
import { topKPatternTab } from "./items/p14_top_k";

export const PAT_LINEAR_HEAPS = {
  id: "patLinearHeaps",
  label: "Stacks, Queues & Heaps",
  abbr: "HP",
  description: "Stacks & Monotonic Stack, Queues, Min/Max Heaps, K-way Merge, and Top K Elements.",
  tabs: [
    stacksPatternTab,
    queuesPatternTab,
    heapsPatternTab,
    kwayMergePatternTab,
    topKPatternTab,
  ],
};
