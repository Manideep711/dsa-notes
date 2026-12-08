import { graphBasicsTab } from "./concept/basics_traversal";
import { graphCyclesTopoTab } from "./concept/cycles_topo";
import { graphShortestPathTab } from "./concept/shortest_path";
import { graphDsuMstTab } from "./concept/dsu_mst";
import { graphGridQuestionsTab } from "./questions/grid_bfs";
import { graphAdvancedQuestionsTab } from "./questions/advanced_iq";
import { graphDsuQuestionsTab } from "./questions/dsu_shortest_iq";
import { graphsPracticeTab } from "./questions/practice";

export const GRAPHS_DS = {
  id: "graphs",
  label: "Graphs",
  abbr: "G",
  description: "Representations, BFS/DFS, Cycle Detection, Topological Sort, Shortest Paths, DSU, MST, and Interview Questions.",
  tabs: [
    graphBasicsTab,
    graphCyclesTopoTab,
    graphShortestPathTab,
    graphDsuMstTab,
    graphGridQuestionsTab,
    graphAdvancedQuestionsTab,
    graphDsuQuestionsTab,
    graphsPracticeTab,
  ],
};
