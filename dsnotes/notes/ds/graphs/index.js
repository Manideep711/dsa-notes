import { graphBasicsTab } from "./concept/basics_traversal";
import { graphCyclesTopoTab } from "./concept/cycles_topo";
import { graphShortestPathTab } from "./concept/shortest_path";
import { graphDsuMstTab } from "./concept/dsu_mst";

export const GRAPHS_DS = {
  id: "graphs",
  label: "Graphs",
  abbr: "G",
  description: "Representations, BFS/DFS, Cycle Detection, Topological Sort, Shortest Paths, DSU, and MST.",
  tabs: [
    graphBasicsTab,
    graphCyclesTopoTab,
    graphShortestPathTab,
    graphDsuMstTab,
  ],
};
