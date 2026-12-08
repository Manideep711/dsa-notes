import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "Degree & Graph Basics",
    summary: "Count vertex degrees to solve star-graph and importance-assignment problems without full traversal.",
    problems: [
      {
        id: "graphs-p1",
        title: "Q. Find the center of star graph",
        url: "https://leetcode.com/problems/find-center-of-star-graph/description/?envType=daily-question&envId=2024-06-27",
        complexity: "O(1) Time / O(1) Space",
        hint: "The center node appears in every edge, so it must appear in both of the first two edges.",
        approach: "Compare the endpoints of `edges[0]` and `edges[1]`. Whichever vertex from `edges[0]` matches either endpoint of `edges[1]` is the center.",
        code: `class Solution {
    public int findCenter(int[][] edges) {
        int a = edges[0][0], b = edges[0][1];
        if (a == edges[1][0] || a == edges[1][1]) return a;
        return b;
    }
}`,
      },
      {
        id: "graphs-p2",
        title: "Q. Maximum Total Importance of Roads",
        url: "https://leetcode.com/problems/maximum-total-importance-of-roads/description/?envType=daily-question&envId=2024-06-28",
        complexity: "O(N log N + E) Time / O(N) Space",
        hint: "A city's value contributes once for each road connected to it, so higher-degree cities should get larger values.",
        approach: "Compute `deg[i]` for every city, sort the degrees ascending, and assign values `1..n` in that order, summing `(long) deg[i] * (i + 1)`.",
        code: `import java.util.*;

class Solution {
    public long maximumImportance(int n, int[][] roads) {
        long[] deg = new long[n];
        for (int[] r : roads) {
            deg[r[0]]++;
            deg[r[1]]++;
        }
        Arrays.sort(deg);
        long ans = 0;
        for (int i = 0; i < n; i++) {
            ans += deg[i] * (i + 1);
        }
        return ans;
    }
}`,
      },
    ],
  },
  {
    pattern: "BFS / DFS & Grid Traversal",
    summary: "Explore connected components level-by-level with a Queue (BFS) or depth-first with recursion (DFS).",
    problems: [
      {
        id: "graphs-p3",
        title: "Q. DFS Traversal in Graph",
        url: "https://www.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1",
        complexity: "O(V + E) Time / O(V) Space",
        hint: "Mark each node visited as soon as you enter it, then recursively visit unvisited neighbors.",
        approach: "Maintain a `boolean[] vis` array and an output list. Starting from vertex `0`, mark visited, append to result, and recurse on each unvisited neighbor in `adj.get(u)`.",
        code: `import java.util.*;

class Solution {
    public ArrayList<Integer> dfs(ArrayList<ArrayList<Integer>> adj) {
        ArrayList<Integer> res = new ArrayList<>();
        boolean[] vis = new boolean[adj.size()];
        dfsHelper(0, adj, vis, res);
        return res;
    }

    private void dfsHelper(int u, ArrayList<ArrayList<Integer>> adj,
                           boolean[] vis, ArrayList<Integer> res) {
        vis[u] = true;
        res.add(u);
        for (int v : adj.get(u)) {
            if (!vis[v]) dfsHelper(v, adj, vis, res);
        }
    }
}`,
      },
      {
        id: "graphs-p4",
        title: "Q. BFS Traversal in Graph",
        url: "https://www.geeksforgeeks.org/problems/bfs-traversal-of-graph/1",
        complexity: "O(V + E) Time / O(V) Space",
        hint: "Mark nodes visited when pushing into the queue (not when popping) to avoid duplicate pushes.",
        approach: "Push `0` into a `Queue<Integer>` and set `vis[0] = true`. Repeatedly poll `u`, append to result, and enqueue all unvisited neighbors `v` while marking `vis[v] = true`.",
        code: `import java.util.*;

class Solution {
    public ArrayList<Integer> bfs(ArrayList<ArrayList<Integer>> adj) {
        ArrayList<Integer> res = new ArrayList<>();
        boolean[] vis = new boolean[adj.size()];
        Queue<Integer> q = new LinkedList<>();
        q.offer(0);
        vis[0] = true;
        while (!q.isEmpty()) {
            int u = q.poll();
            res.add(u);
            for (int v : adj.get(u)) {
                if (!vis[v]) {
                    vis[v] = true;
                    q.offer(v);
                }
            }
        }
        return res;
    }
}`,
      },
      {
        id: "graphs-p5",
        title: "Q. Flood fill using BFS",
        url: "https://leetcode.com/problems/flood-fill/description/",
        complexity: "O(M * N) Time / O(M * N) Space",
        hint: "If the starting pixel already has `color`, return immediately to avoid an infinite loop.",
        approach: "Save `orig = image[sr][sc]`. If `orig == color`, return `image`. Otherwise run BFS from `(sr, sc)`, recoloring 4-directional neighbors whose value equals `orig`.",
        code: `import java.util.*;

class Solution {
    public int[][] floodFill(int[][] image, int sr, int sc, int color) {
        int orig = image[sr][sc];
        if (orig == color) return image;
        int m = image.length, n = image[0].length;
        Queue<int[]> q = new LinkedList<>();
        q.offer(new int[]{sr, sc});
        image[sr][sc] = color;
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            for (int[] d : dirs) {
                int nr = cur[0] + d[0], nc = cur[1] + d[1];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && image[nr][nc] == orig) {
                    image[nr][nc] = color;
                    q.offer(new int[]{nr, nc});
                }
            }
        }
        return image;
    }
}`,
      },
      {
        id: "graphs-p6",
        title: "Q. Number of Islands",
        url: "https://leetcode.com/problems/number-of-islands/description/",
        complexity: "O(M * N) Time / O(M * N) Space",
        hint: "Each unvisited `'1'` starts a new island; sink the entire connected component with DFS.",
        approach: "Scan every cell `(r, c)`. Whenever `grid[r][c] == '1'`, increment `islands` and run DFS to flip all connected `'1'`s to `'0'`.",
        code: `class Solution {
    public int numIslands(char[][] grid) {
        int m = grid.length, n = grid[0].length, islands = 0;
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == '1') {
                    islands++;
                    sink(grid, r, c, m, n);
                }
            }
        }
        return islands;
    }

    private void sink(char[][] grid, int r, int c, int m, int n) {
        if (r < 0 || r >= m || c < 0 || c >= n || grid[r][c] != '1') return;
        grid[r][c] = '0';
        sink(grid, r + 1, c, m, n);
        sink(grid, r - 1, c, m, n);
        sink(grid, r, c + 1, m, n);
        sink(grid, r, c - 1, m, n);
    }
}`,
      },
      {
        id: "graphs-p7",
        title: "Q. Rotting Oranges | Multisource BFS",
        url: "https://leetcode.com/problems/rotting-oranges/description/",
        complexity: "O(M * N) Time / O(M * N) Space",
        hint: "Push ALL initially rotten oranges into the queue at time 0 so they rot neighbors simultaneously.",
        approach: "Count `fresh` oranges and enqueue all `2`s. Run level-order BFS: each level increments `minutes` and rots adjacent `1`s while decrementing `fresh`. Return `minutes` if `fresh == 0`, else `-1`.",
        code: `import java.util.*;

class Solution {
    public int orangesRotting(int[][] grid) {
        int m = grid.length, n = grid[0].length, fresh = 0;
        Queue<int[]> q = new LinkedList<>();
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == 2) q.offer(new int[]{r, c});
                else if (grid[r][c] == 1) fresh++;
            }
        }
        if (fresh == 0) return 0;
        int minutes = 0;
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        while (!q.isEmpty() && fresh > 0) {
            int sz = q.size();
            minutes++;
            for (int i = 0; i < sz; i++) {
                int[] cur = q.poll();
                for (int[] d : dirs) {
                    int nr = cur[0] + d[0], nc = cur[1] + d[1];
                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                        grid[nr][nc] = 2;
                        fresh--;
                        q.offer(new int[]{nr, nc});
                    }
                }
            }
        }
        return fresh == 0 ? minutes : -1;
    }
}`,
      },
      {
        id: "graphs-p8",
        title: "Q. Word Ladder -1",
        url: "https://leetcode.com/problems/word-ladder/description/",
        complexity: "O(N * L * 26) Time / O(N) Space",
        hint: "Treat each word as a node and try changing each character `'a'..'z'` to generate neighbors in O(26 * L).",
        approach: "Put `wordList` into a `HashSet` for O(1) lookup. Run BFS from `beginWord` at distance `1`; for each polled word, mutate each position `'a'..'z'`, and if the new word is in the set, remove it and enqueue it.",
        code: `import java.util.*;

class Solution {
    public int ladderLength(String beginWord, String endWord, List<String> wordList) {
        Set<String> dict = new HashSet<>(wordList);
        if (!dict.contains(endWord)) return 0;
        Queue<String> q = new LinkedList<>();
        q.offer(beginWord);
        int steps = 1;
        while (!q.isEmpty()) {
            int sz = q.size();
            for (int i = 0; i < sz; i++) {
                String word = q.poll();
                if (word.equals(endWord)) return steps;
                char[] arr = word.toCharArray();
                for (int j = 0; j < arr.length; j++) {
                    char orig = arr[j];
                    for (char ch = 'a'; ch <= 'z'; ch++) {
                        arr[j] = ch;
                        String next = new String(arr);
                        if (dict.remove(next)) {
                            q.offer(next);
                        }
                    }
                    arr[j] = orig;
                }
            }
            steps++;
        }
        return 0;
    }
}`,
      },
      {
        id: "graphs-p9",
        title: "Q. Word Ladder -2",
        url: "https://leetcode.com/problems/word-ladder-ii/description/",
        complexity: "O(N * L * 26 + Paths) Time / O(N * L) Space",
        hint: "Use BFS to build a shortest-path DAG (distance/parent map), then DFS backwards from `endWord` to `beginWord`.",
        approach: "Run level-by-level BFS from `beginWord` to record the shortest distance to every reachable word and its predecessors. Once `endWord` is reached, backtrack from `endWord` to `beginWord` following only `dist[prev] == dist[curr] - 1`.",
        code: `import java.util.*;

class Solution {
    public List<List<String>> findLadders(String beginWord, String endWord, List<String> wordList) {
        List<List<String>> res = new ArrayList<>();
        Set<String> dict = new HashSet<>(wordList);
        if (!dict.contains(endWord)) return res;

        Map<String, Integer> dist = new HashMap<>();
        Queue<String> q = new LinkedList<>();
        q.offer(beginWord);
        dist.put(beginWord, 0);
        dict.remove(beginWord);

        while (!q.isEmpty()) {
            String word = q.poll();
            int d = dist.get(word);
            if (word.equals(endWord)) break;
            char[] arr = word.toCharArray();
            for (int i = 0; i < arr.length; i++) {
                char orig = arr[i];
                for (char ch = 'a'; ch <= 'z'; ch++) {
                    arr[i] = ch;
                    String next = new String(arr);
                    if (dict.remove(next)) {
                        dist.put(next, d + 1);
                        q.offer(next);
                    }
                }
                arr[i] = orig;
            }
        }
        if (!dist.containsKey(endWord)) return res;
        LinkedList<String> path = new LinkedList<>();
        path.add(endWord);
        backtrack(endWord, beginWord, dist, path, res);
        return res;
    }

    private void backtrack(String cur, String beginWord, Map<String, Integer> dist,
                           LinkedList<String> path, List<List<String>> res) {
        if (cur.equals(beginWord)) {
            res.add(new ArrayList<>(path));
            return;
        }
        int d = dist.get(cur);
        char[] arr = cur.toCharArray();
        for (int i = 0; i < arr.length; i++) {
            char orig = arr[i];
            for (char ch = 'a'; ch <= 'z'; ch++) {
                arr[i] = ch;
                String prev = new String(arr);
                if (dist.getOrDefault(prev, -1) == d - 1) {
                    path.addFirst(prev);
                    backtrack(prev, beginWord, dist, path, res);
                    path.removeFirst();
                }
            }
            arr[i] = orig;
        }
    }
}`,
      },
      {
        id: "graphs-p10",
        title: "Q.  Evaluate Division",
        url: "https://leetcode.com/problems/evaluate-division/description/",
        complexity: "O(Q * (V + E)) Time / O(V + E) Space",
        hint: "Model `a / b = k` as a directed edge `a -> b` with weight `k` and `b -> a` with weight `1 / k`.",
        approach: "Build a weighted adjacency map `Map<String, Map<String, Double>>`. For each query `(src, dst)`, run DFS/BFS multiplying edge weights along the path, or return `-1.0` if either variable is missing or disconnected.",
        code: `import java.util.*;

class Solution {
    public double[] calcEquation(List<List<String>> equations, double[] values,
                                 List<List<String>> queries) {
        Map<String, Map<String, Double>> g = new HashMap<>();
        for (int i = 0; i < equations.size(); i++) {
            String u = equations.get(i).get(0), v = equations.get(i).get(1);
            g.computeIfAbsent(u, k -> new HashMap<>()).put(v, values[i]);
            g.computeIfAbsent(v, k -> new HashMap<>()).put(u, 1.0 / values[i]);
        }
        double[] ans = new double[queries.size()];
        for (int i = 0; i < queries.size(); i++) {
            String s = queries.get(i).get(0), t = queries.get(i).get(1);
            ans[i] = dfs(s, t, g, new HashSet<>());
        }
        return ans;
    }

    private double dfs(String u, String t, Map<String, Map<String, Double>> g, Set<String> vis) {
        if (!g.containsKey(u) || !g.containsKey(t)) return -1.0;
        if (u.equals(t)) return 1.0;
        vis.add(u);
        for (Map.Entry<String, Double> e : g.get(u).entrySet()) {
            if (!vis.contains(e.getKey())) {
                double sub = dfs(e.getKey(), t, g, vis);
                if (sub != -1.0) return e.getValue() * sub;
            }
        }
        return -1.0;
    }
}`,
      },
      {
        id: "graphs-p11",
        title: "Q. Get Watched Videos by your friends",
        url: "https://leetcode.com/problems/get-watched-videos-by-your-friends/description/",
        complexity: "O(V + E + M log M) Time / O(V + M) Space",
        hint: "Use BFS of exactly `level` steps to find all friends at distance `level`, then count and sort their videos.",
        approach: "Run BFS starting at `id` for `level` layers using a `visited` array. Collect video frequencies from all nodes remaining in the queue at layer `level`, then sort keys by `(freq, lexicographical)`.",
        code: `import java.util.*;

class Solution {
    public List<String> watchedVideosByFriends(List<List<String>> watchedVideos,
                                               int[][] friends, int id, int level) {
        int n = friends.length;
        boolean[] vis = new boolean[n];
        Queue<Integer> q = new LinkedList<>();
        q.offer(id);
        vis[id] = true;
        for (int l = 0; l < level; l++) {
            int sz = q.size();
            for (int i = 0; i < sz; i++) {
                int u = q.poll();
                for (int v : friends[u]) {
                    if (!vis[v]) {
                        vis[v] = true;
                        q.offer(v);
                    }
                }
            }
        }
        Map<String, Integer> freq = new HashMap<>();
        while (!q.isEmpty()) {
            for (String vid : watchedVideos.get(q.poll())) {
                freq.put(vid, freq.getOrDefault(vid, 0) + 1);
            }
        }
        List<String> res = new ArrayList<>(freq.keySet());
        res.sort((a, b) -> {
            int cmp = Integer.compare(freq.get(a), freq.get(b));
            return cmp != 0 ? cmp : a.compareTo(b);
        });
        return res;
    }
}`,
      },
      {
        id: "graphs-p12",
        title: "Q. Minimum Time to Collect All Apples in a Tree",
        url: "https://leetcode.com/problems/minimum-time-to-collect-all-apples-in-a-tree/description/",
        complexity: "O(N) Time / O(N) Space",
        hint: "An edge `(u, child)` must be traversed twice (down and back up) iff `child`'s subtree contains at least one apple.",
        approach: "Build an undirected adjacency list and run DFS from `0` passing `parent`. For each child, recursively get its subtree time; if `childTime > 0 || hasApple.get(child)`, add `childTime + 2`.",
        code: `import java.util.*;

class Solution {
    public int minTime(int n, int[][] edges, List<Boolean> hasApple) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        return dfs(0, -1, adj, hasApple);
    }

    private int dfs(int u, int parent, List<List<Integer>> adj, List<Boolean> hasApple) {
        int time = 0;
        for (int v : adj.get(u)) {
            if (v == parent) continue;
            int sub = dfs(v, u, adj, hasApple);
            if (sub > 0 || hasApple.get(v)) {
                time += sub + 2;
            }
        }
        return time;
    }
}`,
      },
    ],
  },
  {
    pattern: "Cycle Detection, Bipartite & Topological Sort",
    summary: "Track parent pointers (undirected), recursion stack (directed), 2-coloring (bipartite), or in-degrees (Kahn's).",
    problems: [
      {
        id: "graphs-p13",
        title: "Q. Cycle detection in undirected graph using BFS",
        url: "https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1",
        complexity: "O(V + E) Time / O(V) Space",
        hint: "In an undirected graph, visiting an already-visited neighbor `v` that is NOT your immediate `parent` means a cycle exists.",
        approach: "Loop over all components `0..V-1`. Run BFS storing `{node, parent}` pairs; if a visited neighbor `v != parent` is encountered, return `true`.",
        code: `import java.util.*;

class Solution {
    public boolean isCycle(int V, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < V; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        boolean[] vis = new boolean[V];
        for (int i = 0; i < V; i++) {
            if (!vis[i] && bfsCycle(i, adj, vis)) return true;
        }
        return false;
    }

    private boolean bfsCycle(int start, List<List<Integer>> adj, boolean[] vis) {
        Queue<int[]> q = new LinkedList<>();
        q.offer(new int[]{start, -1});
        vis[start] = true;
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            int u = cur[0], parent = cur[1];
            for (int v : adj.get(u)) {
                if (!vis[v]) {
                    vis[v] = true;
                    q.offer(new int[]{v, u});
                } else if (v != parent) {
                    return true;
                }
            }
        }
        return false;
    }
}`,
      },
      {
        id: "graphs-p14",
        title: "Q. Cycle Detection In Directed Graphs using DFS",
        url: "https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1",
        complexity: "O(V + E) Time / O(V) Space",
        hint: "A visited node only indicates a cycle in a directed graph if it is still on the current recursion path (`inStack`).",
        approach: "Use two boolean arrays: `vis` and `inStack`. During DFS, set both `true` on entry, check `inStack[v]` for neighbors, and reset `inStack[u] = false` on exit.",
        code: `import java.util.*;

class Solution {
    public boolean isCyclic(int V, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < V; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) adj.get(e[0]).add(e[1]);
        boolean[] vis = new boolean[V];
        boolean[] inStack = new boolean[V];
        for (int i = 0; i < V; i++) {
            if (!vis[i] && dfs(i, adj, vis, inStack)) return true;
        }
        return false;
    }

    private boolean dfs(int u, List<List<Integer>> adj, boolean[] vis, boolean[] inStack) {
        vis[u] = true;
        inStack[u] = true;
        for (int v : adj.get(u)) {
            if (!vis[v] && dfs(v, adj, vis, inStack)) return true;
            else if (inStack[v]) return true;
        }
        inStack[u] = false;
        return false;
    }
}`,
      },
      {
        id: "graphs-p15",
        title: "Q. Kahn's Algorithm for Toposort",
        url: "https://www.geeksforgeeks.org/problems/topological-sort/1",
        complexity: "O(V + E) Time / O(V + E) Space",
        hint: "Repeatedly peel off vertices with `inDegree == 0` and decrement their neighbors' in-degrees.",
        approach: "Compute `indegree[v]` for all edges `u -> v`. Push all `0`-indegree vertices into a queue, then poll each `u`, append to result, and decrement `indegree[v]`; enqueue `v` when its in-degree hits `0`.",
        code: `import java.util.*;

class Solution {
    public static ArrayList<Integer> topoSort(int V, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < V; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[V];
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            indeg[e[1]]++;
        }
        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < V; i++) {
            if (indeg[i] == 0) q.offer(i);
        }
        ArrayList<Integer> res = new ArrayList<>();
        while (!q.isEmpty()) {
            int u = q.poll();
            res.add(u);
            for (int v : adj.get(u)) {
                if (--indeg[v] == 0) q.offer(v);
            }
        }
        return res;
    }
}`,
      },
      {
        id: "graphs-p16",
        title: "Q. Is Graph Bipartite?",
        url: "https://leetcode.com/problems/is-graph-bipartite/description/",
        complexity: "O(V + E) Time / O(V) Space",
        hint: "A graph is bipartite iff it can be 2-colored such that no edge connects two nodes of the same color.",
        approach: "Maintain `color[n]` initialized to `-1`. For every uncolored component, start BFS assigning `0` and `1` alternately; if a neighbor already has the same color as `u`, return `false`.",
        code: `import java.util.*;

class Solution {
    public boolean isBipartite(int[][] graph) {
        int n = graph.length;
        int[] color = new int[n];
        Arrays.fill(color, -1);
        for (int i = 0; i < n; i++) {
            if (color[i] != -1) continue;
            Queue<Integer> q = new LinkedList<>();
            q.offer(i);
            color[i] = 0;
            while (!q.isEmpty()) {
                int u = q.poll();
                for (int v : graph[u]) {
                    if (color[v] == -1) {
                        color[v] = 1 - color[u];
                        q.offer(v);
                    } else if (color[v] == color[u]) {
                        return false;
                    }
                }
            }
        }
        return true;
    }
}`,
      },
      {
        id: "graphs-p17",
        title: "Strongly Connected Components | Kosaraju's Algorithm",
        url: "https://www.geeksforgeeks.org/problems/strongly-connected-components-kosarajus-algo/1",
        complexity: "O(V + E) Time / O(V + E) Space",
        hint: "Sort vertices by DFS finish time, reverse all edges, then run DFS in reverse finish-time order.",
        approach: "Pass 1: Run DFS on the original graph pushing nodes onto a stack on finish. Pass 2: Transpose the graph, pop nodes from the stack, and count how many DFS calls are needed to visit all components.",
        code: `import java.util.*;

class Solution {
    public int kosaraju(ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        boolean[] vis = new boolean[V];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < V; i++) {
            if (!vis[i]) dfs1(i, adj, vis, stack);
        }
        ArrayList<ArrayList<Integer>> rev = new ArrayList<>();
        for (int i = 0; i < V; i++) rev.add(new ArrayList<>());
        for (int u = 0; u < V; u++) {
            for (int v : adj.get(u)) rev.get(v).add(u);
        }
        Arrays.fill(vis, false);
        int scc = 0;
        while (!stack.isEmpty()) {
            int u = stack.pop();
            if (!vis[u]) {
                scc++;
                dfs2(u, rev, vis);
            }
        }
        return scc;
    }

    private void dfs1(int u, ArrayList<ArrayList<Integer>> adj, boolean[] vis, Deque<Integer> st) {
        vis[u] = true;
        for (int v : adj.get(u)) if (!vis[v]) dfs1(v, adj, vis, st);
        st.push(u);
    }

    private void dfs2(int u, ArrayList<ArrayList<Integer>> rev, boolean[] vis) {
        vis[u] = true;
        for (int v : rev.get(u)) if (!vis[v]) dfs2(v, rev, vis);
    }
}`,
      },
    ],
  },
  {
    pattern: "Shortest Path Algorithms",
    summary: "Pick BFS for unit weights, Dijkstra for non-negative weights, Bellman-Ford for negative edges/K stops, and Floyd-Warshall for all-pairs.",
    problems: [
      {
        id: "graphs-p18",
        title: "Q. When to apply BFS | Shortest Path using BFS",
        url: "https://www.geeksforgeeks.org/problems/shortest-path-in-undirected-graph-having-unit-distance/1",
        complexity: "O(V + E) Time / O(V) Space",
        hint: "When every edge has weight 1, the first time BFS reaches a node is guaranteed to be its shortest path.",
        approach: "Initialize `dist[]` to `-1` and `dist[src] = 0`. Run BFS from `src`, setting `dist[v] = dist[u] + 1` whenever `dist[v] == -1`.",
        code: `import java.util.*;

class Solution {
    public int[] shortestPath(ArrayList<ArrayList<Integer>> adj, int src) {
        int n = adj.size();
        int[] dist = new int[n];
        Arrays.fill(dist, -1);
        Queue<Integer> q = new LinkedList<>();
        dist[src] = 0;
        q.offer(src);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : adj.get(u)) {
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    q.offer(v);
                }
            }
        }
        return dist;
    }
}`,
      },
      {
        id: "graphs-p19",
        title: "Q. Dijkstra Algorithm | Shortest Path",
        url: "https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1",
        complexity: "O((V + E) log V) Time / O(V + E) Space",
        hint: "Use a Min-Heap ordered by current distance and skip stale entries where `d > dist[u]`.",
        approach: "Initialize `dist[src] = 0` and push `{0, src}` into a `PriorityQueue`. Poll the smallest `{d, u}`, skip if `d > dist[u]`, and relax each neighbor `v` if `d + w < dist[v]`.",
        code: `import java.util.*;

class Solution {
    public int[] dijkstra(int V, int[][] edges, int src) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < V; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(new int[]{e[1], e[2]});
            adj.get(e[1]).add(new int[]{e[0], e[2]});
        }
        int[] dist = new int[V];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[src] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.offer(new int[]{0, src});
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], u = cur[1];
            if (d > dist[u]) continue;
            for (int[] edge : adj.get(u)) {
                int v = edge[0], w = edge[1];
                if (d + w < dist[v]) {
                    dist[v] = d + w;
                    pq.offer(new int[]{dist[v], v});
                }
            }
        }
        return dist;
    }
}`,
      },
      {
        id: "graphs-p20",
        title: "Q. Bellmanford Algorithm | Shortest Path",
        url: "https://www.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1",
        complexity: "O(V * E) Time / O(V) Space",
        hint: "Relax all edges `V - 1` times; if any edge can still be relaxed on the `V`-th pass, a negative cycle exists.",
        approach: "Set `dist[src] = 0` and all others to `1e8`. Perform `V - 1` passes relaxing `dist[u] + w < dist[v]`, then one extra pass to detect negative cycles (returning `{-1}`).",
        code: `import java.util.*;

class Solution {
    public int[] bellmanFord(int V, int[][] edges, int src) {
        int INF = 100000000;
        int[] dist = new int[V];
        Arrays.fill(dist, INF);
        dist[src] = 0;
        for (int i = 0; i < V - 1; i++) {
            for (int[] e : edges) {
                int u = e[0], v = e[1], w = e[2];
                if (dist[u] != INF && dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                }
            }
        }
        for (int[] e : edges) {
            if (dist[e[0]] != INF && dist[e[0]] + e[2] < dist[e[1]]) {
                return new int[]{-1};
            }
        }
        return dist;
    }
}`,
      },
      {
        id: "graphs-p21",
        title: "Q. Floyd Warshall Algorithm | Shortest Path",
        url: "https://www.geeksforgeeks.org/problems/implementing-floyd-warshall2042/1?category%255B%255D=Graph",
        complexity: "O(V^3) Time / O(1) Extra Space",
        hint: "Try every vertex `k` as an intermediate stop between every pair `(i, j)`.",
        approach: "Run three nested loops with `k` on the outside: `dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j])`, guarding against `INF` overflow.",
        code: `class Solution {
    public void floydWarshall(int[][] dist) {
        int n = dist.length;
        int INF = 100000000;
        for (int k = 0; k < n; k++) {
            for (int i = 0; i < n; i++) {
                for (int j = 0; j < n; j++) {
                    if (dist[i][k] < INF && dist[k][j] < INF) {
                        dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);
                    }
                }
            }
        }
    }
}`,
      },
      {
        id: "graphs-p22",
        title: "Q. Network Delay Time",
        url: "https://leetcode.com/problems/network-delay-time/description/",
        complexity: "O((V + E) log V) Time / O(V + E) Space",
        hint: "The time for all nodes to receive the signal is the maximum shortest-path distance from `k`.",
        approach: "Run Dijkstra from node `k` (1-indexed). After the priority queue finishes, find the maximum value in `dist[1..n]`; return `-1` if any node remains unreachable.",
        code: `import java.util.*;

class Solution {
    public int networkDelayTime(int[][] times, int n, int k) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] t : times) adj.get(t[0]).add(new int[]{t[1], t[2]});
        int[] dist = new int[n + 1];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[k] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.offer(new int[]{0, k});
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], u = cur[1];
            if (d > dist[u]) continue;
            for (int[] e : adj.get(u)) {
                if (d + e[1] < dist[e[0]]) {
                    dist[e[0]] = d + e[1];
                    pq.offer(new int[]{dist[e[0]], e[0]});
                }
            }
        }
        int max = 0;
        for (int i = 1; i <= n; i++) {
            if (dist[i] == Integer.MAX_VALUE) return -1;
            max = Math.max(max, dist[i]);
        }
        return max;
    }
}`,
      },
      {
        id: "graphs-p23",
        title: "Q. Cheapest Flights Within K Stops",
        url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/description/",
        complexity: "O(K * E) Time / O(V) Space",
        hint: "Running `k + 1` Bellman-Ford rounds using a snapshot `temp` array naturally enforces at most `k + 1` edges.",
        approach: "Initialize `dist[src] = 0`. Repeat `k + 1` times: clone `dist` into `next`, relax every flight `(u, v, price)` using `dist[u] + price < next[v]`, and set `dist = next`.",
        code: `import java.util.*;

class Solution {
    public int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {
        int INF = Integer.MAX_VALUE / 2;
        int[] dist = new int[n];
        Arrays.fill(dist, INF);
        dist[src] = 0;
        for (int i = 0; i <= k; i++) {
            int[] next = dist.clone();
            for (int[] f : flights) {
                if (dist[f[0]] < INF && dist[f[0]] + f[2] < next[f[1]]) {
                    next[f[1]] = dist[f[0]] + f[2];
                }
            }
            dist = next;
        }
        return dist[dst] >= INF ? -1 : dist[dst];
    }
}`,
      },
      {
        id: "graphs-p24",
        title: "Q. Minimum Cost to Convert String I",
        url: "https://leetcode.com/problems/minimum-cost-to-convert-string-i/description/",
        complexity: "O(26^3 + N) Time / O(26^2) Space",
        hint: "There are only 26 lowercase letters — precompute all-pairs shortest conversion costs with Floyd-Warshall.",
        approach: "Build a `26 x 26` cost matrix keeping the minimum direct cost for duplicate rules, run Floyd-Warshall, and sum `dist[source[i]][target[i]]` across the string.",
        code: `import java.util.*;

class Solution {
    public long minimumCost(String source, String target, char[] original,
                            char[] changed, int[] cost) {
        long INF = Long.MAX_VALUE / 4;
        long[][] dist = new long[26][26];
        for (int i = 0; i < 26; i++) {
            Arrays.fill(dist[i], INF);
            dist[i][i] = 0;
        }
        for (int i = 0; i < original.length; i++) {
            int u = original[i] - 'a', v = changed[i] - 'a';
            dist[u][v] = Math.min(dist[u][v], cost[i]);
        }
        for (int k = 0; k < 26; k++) {
            for (int i = 0; i < 26; i++) {
                for (int j = 0; j < 26; j++) {
                    if (dist[i][k] + dist[k][j] < dist[i][j]) {
                        dist[i][j] = dist[i][k] + dist[k][j];
                    }
                }
            }
        }
        long total = 0;
        for (int i = 0; i < source.length(); i++) {
            int u = source.charAt(i) - 'a', v = target.charAt(i) - 'a';
            if (dist[u][v] >= INF) return -1;
            total += dist[u][v];
        }
        return total;
    }
}`,
      },
    ],
  },
  {
    pattern: "Union-Find (DSU) & Minimum Spanning Tree",
    summary: "Merge connected components in near-O(1) amortized time with path compression & rank, or grow an MST greedily.",
    problems: [
      {
        id: "graphs-p25",
        title: "Q. Redundant Connection",
        url: "https://leetcode.com/problems/redundant-connection/description/",
        complexity: "O(N * alpha(N)) Time / O(N) Space",
        hint: "The first edge whose endpoints already share the same DSU root creates the cycle.",
        approach: "Initialize DSU for nodes `1..n`. Iterate through `edges` in order; if `find(u) == find(v)`, return that edge immediately; otherwise `union(u, v)`.",
        code: `class Solution {
    public int[] findRedundantConnection(int[][] edges) {
        int n = edges.length;
        int[] parent = new int[n + 1];
        for (int i = 1; i <= n; i++) parent[i] = i;
        for (int[] e : edges) {
            int pu = find(parent, e[0]), pv = find(parent, e[1]);
            if (pu == pv) return e;
            parent[pu] = pv;
        }
        return new int[0];
    }

    private int find(int[] parent, int x) {
        return parent[x] == x ? x : (parent[x] = find(parent, parent[x]));
    }
}`,
      },
      {
        id: "graphs-p26",
        title: "Q. Satisfiability of Equality Equations",
        url: "https://leetcode.com/problems/satisfiability-of-equality-equations/description/",
        complexity: "O(N * alpha(26)) Time / O(1) Space",
        hint: "Process all `==` equations first to union variables, then verify all `!=` equations.",
        approach: "Create a 26-element DSU for `'a'..'z'`. First pass: union `a` and `b` for every `a==b`. Second pass: if any `a!=b` has `find(a) == find(b)`, return `false`.",
        code: `class Solution {
    public boolean equationsPossible(String[] equations) {
        int[] parent = new int[26];
        for (int i = 0; i < 26; i++) parent[i] = i;
        for (String eq : equations) {
            if (eq.charAt(1) == '=') {
                int a = find(parent, eq.charAt(0) - 'a');
                int b = find(parent, eq.charAt(3) - 'a');
                parent[a] = b;
            }
        }
        for (String eq : equations) {
            if (eq.charAt(1) == '!') {
                if (find(parent, eq.charAt(0) - 'a') == find(parent, eq.charAt(3) - 'a')) {
                    return false;
                }
            }
        }
        return true;
    }

    private int find(int[] parent, int x) {
        return parent[x] == x ? x : (parent[x] = find(parent, parent[x]));
    }
}`,
      },
      {
        id: "graphs-p27",
        title: "Q. Number of Operations to Make Network Connected",
        url: "https://leetcode.com/problems/number-of-operations-to-make-network-connected/description/",
        complexity: "O(N + E * alpha(N)) Time / O(N) Space",
        hint: "You need at least `n - 1` cables total; otherwise `components - 1` cables must be moved.",
        approach: "If `connections.length < n - 1`, return `-1`. Otherwise union all edges while tracking `components` (initially `n`, decremented on each successful merge) and return `components - 1`.",
        code: `class Solution {
    public int makeConnected(int n, int[][] connections) {
        if (connections.length < n - 1) return -1;
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int components = n;
        for (int[] c : connections) {
            int pa = find(parent, c[0]), pb = find(parent, c[1]);
            if (pa != pb) {
                parent[pa] = pb;
                components--;
            }
        }
        return components - 1;
    }

    private int find(int[] parent, int x) {
        return parent[x] == x ? x : (parent[x] = find(parent, parent[x]));
    }
}`,
      },
      {
        id: "graphs-p28",
        title: "Q. Most Stones Removed with Same Row or Column",
        url: "https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/description/",
        complexity: "O(N * alpha(N)) Time / O(N) Space",
        hint: "Every connected component of stones can be reduced down to 1 remaining stone.",
        approach: "Treat each stone's row `r` and shifted column `c + 10001` as DSU nodes and union them. Count unique roots among all stones; the answer is `stones.length - uniqueComponents`.",
        code: `import java.util.*;

class Solution {
    public int removeStones(int[][] stones) {
        Map<Integer, Integer> parent = new HashMap<>();
        for (int[] s : stones) {
            int r = s[0], c = s[1] + 10001;
            parent.putIfAbsent(r, r);
            parent.putIfAbsent(c, c);
            int pr = find(parent, r), pc = find(parent, c);
            if (pr != pc) parent.put(pr, pc);
        }
        Set<Integer> roots = new HashSet<>();
        for (int[] s : stones) roots.add(find(parent, s[0]));
        return stones.length - roots.size();
    }

    private int find(Map<Integer, Integer> parent, int x) {
        if (parent.get(x) != x) parent.put(x, find(parent, parent.get(x)));
        return parent.get(x);
    }
}`,
      },
      {
        id: "graphs-p29",
        title: "Q. Accounts Merge",
        url: "https://leetcode.com/problems/accounts-merge/description/",
        complexity: "O(N * K log(N * K)) Time / O(N * K) Space",
        hint: "Map each email to the first account index that owns it, and union account indices when an email repeats.",
        approach: "Use DSU over account indices `0..n-1`. Map every email to its first seen account index and union subsequent accounts sharing that email. Group emails by `find(i)`, sort each list, and prepend the owner name.",
        code: `import java.util.*;

class Solution {
    public List<List<String>> accountsMerge(List<List<String>> accounts) {
        int n = accounts.size();
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;

        Map<String, Integer> emailToAcc = new HashMap<>();
        for (int i = 0; i < n; i++) {
            for (int j = 1; j < accounts.get(i).size(); j++) {
                String email = accounts.get(i).get(j);
                if (emailToAcc.containsKey(email)) {
                    int p1 = find(parent, i), p2 = find(parent, emailToAcc.get(email));
                    parent[p1] = p2;
                } else {
                    emailToAcc.put(email, i);
                }
            }
        }
        Map<Integer, TreeSet<String>> merged = new HashMap<>();
        for (Map.Entry<String, Integer> e : emailToAcc.entrySet()) {
            int root = find(parent, e.getValue());
            merged.computeIfAbsent(root, k -> new TreeSet<>()).add(e.getKey());
        }
        List<List<String>> res = new ArrayList<>();
        for (Map.Entry<Integer, TreeSet<String>> e : merged.entrySet()) {
            List<String> list = new ArrayList<>();
            list.add(accounts.get(e.getKey()).get(0));
            list.addAll(e.getValue());
            res.add(list);
        }
        return res;
    }

    private int find(int[] parent, int x) {
        return parent[x] == x ? x : (parent[x] = find(parent, parent[x]));
    }
}`,
      },
      {
        id: "graphs-p30",
        title: "Q. Prim's Algorithm for minimum spanning tree",
        url: "https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1",
        complexity: "O((V + E) log V) Time / O(V + E) Space",
        hint: "Grow the MST one vertex at a time by always picking the cheapest edge to an unvisited vertex.",
        approach: "Start at vertex `0` with a Min-Heap storing `{weight, node}`. Pop the minimum-weight node; if unvisited, mark it visited, add `weight` to `mstSum`, and push all unvisited neighbors.",
        code: `import java.util.*;

class Solution {
    static int spanningTree(int V, int E, List<List<int[]>> adj) {
        boolean[] vis = new boolean[V];
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.offer(new int[]{0, 0});
        int mstSum = 0;
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int w = cur[0], u = cur[1];
            if (vis[u]) continue;
            vis[u] = true;
            mstSum += w;
            for (int[] edge : adj.get(u)) {
                if (!vis[edge[0]]) {
                    pq.offer(new int[]{edge[1], edge[0]});
                }
            }
        }
        return mstSum;
    }
}`,
      },
    ],
  },
];

export const graphsPracticeTab = {
  id: "graphsPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "graphsPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
