import { bstConceptsTab } from "./concept/concepts";
import { bstDeleteTab } from "./concept/delete";
import { bstValidateTab } from "./concept/validate";
import { bstTwoSumTab } from "./concept/twosum";
import { bstKthSmallestTab } from "./concept/kth_smallest";
import { bstLcaTab } from "./concept/lca";
import { bstIteratorTab } from "./concept/bst_iterator";
import { bstMaxSumTab } from "./concept/max_sum_bst";
import { bstAvlTab } from "./concept/avl";
import { bstTreeMapTab } from "./concept/treemap";
import { bstPracticeTab } from "./questions/practice";

export const BST_DS = {
  id: "bst",
  label: "BST",
  abbr: "B",
  description: "Binary Search Tree fundamentals — construction, insertion, validation, and optimal subtree queries.",
  tabs: [
    bstConceptsTab,
    bstDeleteTab,
    bstValidateTab,
    bstTwoSumTab,
    bstKthSmallestTab,
    bstLcaTab,
    bstIteratorTab,
    bstMaxSumTab,
    bstAvlTab,
    bstTreeMapTab,
    bstPracticeTab,
  ],
};
