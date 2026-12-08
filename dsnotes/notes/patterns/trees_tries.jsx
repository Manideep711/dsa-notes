import { treeTraversalsPatternTab } from "./items/p15_tree_traversals";
import { treeDfsPatternTab } from "./items/p16_tree_dfs";
import { treeBfsPatternTab } from "./items/p17_tree_bfs";
import { triePatternTab } from "./items/p18_trie";

export const PAT_TREES_TRIES = {
  id: "patTreesTries",
  label: "Trees & Tries",
  abbr: "TR",
  description: "Tree Traversals, Tree DFS, Tree BFS (Level Order), and Trie Data Structure.",
  tabs: [
    treeTraversalsPatternTab,
    treeDfsPatternTab,
    treeBfsPatternTab,
    triePatternTab,
  ],
};
