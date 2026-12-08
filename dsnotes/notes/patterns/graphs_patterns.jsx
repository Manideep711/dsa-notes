import { graphBfsDfsPatternTab } from "./items/p19_graph_bfs_dfs";
import { dijkstraPatternTab } from "./items/p20_dijkstra";
import { topoSortPatternTab } from "./items/p21_topo_sort";

export const PAT_GRAPHS = {
  id: "patGraphs",
  label: "Graph Patterns",
  abbr: "GR",
  description: "Graph Representation & BFS/DFS, Dijkstra Shortest Path, and Topological Sort (Kahn's).",
  tabs: [
    graphBfsDfsPatternTab,
    dijkstraPatternTab,
    topoSortPatternTab,
  ],
};
