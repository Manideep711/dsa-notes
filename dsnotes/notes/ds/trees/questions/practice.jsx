import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "Core Traversals (BFS & Recursive / Iterative DFS)",
    summary: "Master level-order BFS with a Queue and Preorder/Inorder/Postorder DFS both recursively and iteratively using a Stack.",
    problems: [
      {
        id: "trees-p1",
        title: "Q. Tree Traversal BFS",
        url: "https://www.geeksforgeeks.org/problems/level-order-traversal/1?itm_source=geeksforgeeks&itm_medium=article&itm_campaign=bottom_sticky_on_article",
        complexity: "O(N) Time / O(N) Space",
        hint: "Use a Queue to visit nodes level by level, capturing queue.size() at the start of each level.",
        approach: "Push root into a Queue. While the queue is non-empty, loop over the current level's size, polling each node, recording its value, and enqueuing its non-null left and right children.",
        code: `class Solution {
    public ArrayList<ArrayList<Integer>> levelOrder(Node root) {
        ArrayList<ArrayList<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<Node> q = new LinkedList<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int size = q.size();
            ArrayList<Integer> level = new ArrayList<>();
            for (int i = 0; i < size; i++) {
                Node cur = q.poll();
                level.add(cur.data);
                if (cur.left != null) q.offer(cur.left);
                if (cur.right != null) q.offer(cur.right);
            }
            res.add(level);
        }
        return res;
    }
}`,
      },
      {
        id: "trees-p2",
        title: "Q. Tree Traversal DFS - Recursive",
        url: "https://www.geeksforgeeks.org/problems/preorder-traversal/1",
        complexity: "O(N) Time / O(H) Space",
        hint: "Preorder visits Root -> Left -> Right; Inorder and Postorder simply shift where Root is recorded.",
        approach: "Recursively traverse: if node == null return. Add node.data before recursing on left and right for Preorder (or between for Inorder, after for Postorder).",
        code: `class Solution {
    public ArrayList<Integer> preorder(Node root) {
        ArrayList<Integer> res = new ArrayList<>();
        dfs(root, res);
        return res;
    }

    private void dfs(Node node, ArrayList<Integer> res) {
        if (node == null) return;
        res.add(node.data);
        dfs(node.left, res);
        dfs(node.right, res);
    }
}`,
      },
      {
        id: "trees-p3",
        title: "Q. Preorder Iterative",
        url: "https://leetcode.com/problems/binary-tree-preorder-traversal/description/",
        complexity: "O(N) Time / O(H) Space",
        hint: "Use a Stack and push right child before left child so left is popped first.",
        approach: "Push root onto a Stack. While non-empty, pop node, add node.val to result, then push node.right (if non-null) followed by node.left (if non-null).",
        code: `class Solution {
    public List<Integer> preorderTraversal(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        if (root == null) return res;
        Deque<TreeNode> st = new ArrayDeque<>();
        st.push(root);
        while (!st.isEmpty()) {
            TreeNode cur = st.pop();
            res.add(cur.val);
            if (cur.right != null) st.push(cur.right);
            if (cur.left != null) st.push(cur.left);
        }
        return res;
    }
}`,
      },
      {
        id: "trees-p4",
        title: "Q. Inorder Iterative",
        url: "https://leetcode.com/problems/binary-tree-inorder-traversal/description/",
        complexity: "O(N) Time / O(H) Space",
        hint: "Keep pushing left children until null, then pop, record, and step right.",
        approach: "Maintain cur = root and an explicit Stack. While cur != null || !st.isEmpty(), push cur and move cur = cur.left until null; then pop, add val to result, and set cur = popped.right.",
        code: `class Solution {
    public List<Integer> inorderTraversal(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        Deque<TreeNode> st = new ArrayDeque<>();
        TreeNode cur = root;
        while (cur != null || !st.isEmpty()) {
            while (cur != null) {
                st.push(cur);
                cur = cur.left;
            }
            cur = st.pop();
            res.add(cur.val);
            cur = cur.right;
        }
        return res;
    }
}`,
      },
      {
        id: "trees-p5",
        title: "Q. Postorder Iterative",
        url: "https://leetcode.com/problems/binary-tree-postorder-traversal/description/",
        complexity: "O(N) Time / O(H) Space",
        hint: "Run a modified Preorder (Root -> Right -> Left) and reverse the result, or track the last visited node.",
        approach: "Using the single-stack last-visited pointer: go left as far as possible. Peek at the top; if it has an unvisited right child, move cur = top.right; otherwise pop, record its value, and mark lastVisited = popped.",
        code: `class Solution {
    public List<Integer> postorderTraversal(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        Deque<TreeNode> st = new ArrayDeque<>();
        TreeNode cur = root, lastVisited = null;
        while (cur != null || !st.isEmpty()) {
            if (cur != null) {
                st.push(cur);
                cur = cur.left;
            } else {
                TreeNode peek = st.peek();
                if (peek.right != null && lastVisited != peek.right) {
                    cur = peek.right;
                } else {
                    res.add(peek.val);
                    lastVisited = st.pop();
                }
            }
        }
        return res;
    }
}`,
      },
    ],
  },
  {
    pattern: "Bottom-Up Tree DP (Depth, Diameter, Balance & Counts)",
    summary: "Compute subtree heights, sums, or validity bottom-up in postorder so each node is visited once in O(N).",
    problems: [
      {
        id: "trees-p6",
        title: "Q. Maximum Depth of Binary Tree",
        url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/description/",
        complexity: "O(N) Time / O(H) Space",
        hint: "The depth of a node is 1 + max(depth(left), depth(right)).",
        approach: "Base case: return 0 if root == null. Recursively compute left and right depths and return 1 + Math.max(left, right).",
        code: `class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
}`,
      },
      {
        id: "trees-p7",
        title: "Q. Maximum Depth of N-Ary Tree",
        url: "https://leetcode.com/problems/maximum-depth-of-n-ary-tree/description/",
        complexity: "O(N) Time / O(H) Space",
        hint: "Take the maximum depth across all children of the current node and add 1.",
        approach: "If root == null return 0. Loop over root.children to find the maximum child depth, then return 1 + maxChildDepth.",
        code: `class Solution {
    public int maxDepth(Node root) {
        if (root == null) return 0;
        int best = 0;
        for (Node child : root.children) {
            best = Math.max(best, maxDepth(child));
        }
        return 1 + best;
    }
}`,
      },
      {
        id: "trees-p8",
        title: "Q. Diameter of Binary Tree",
        url: "https://leetcode.com/problems/diameter-of-binary-tree/description/",
        complexity: "O(N) Time / O(H) Space",
        hint: "The longest path passing through a node equals leftHeight + rightHeight.",
        approach: "Run a postorder height function that returns 1 + max(lh, rh) while updating a global diameter = max(diameter, lh + rh) at every node.",
        code: `class Solution {
    private int diameter = 0;

    public int diameterOfBinaryTree(TreeNode root) {
        height(root);
        return diameter;
    }

    private int height(TreeNode node) {
        if (node == null) return 0;
        int lh = height(node.left);
        int rh = height(node.right);
        diameter = Math.max(diameter, lh + rh);
        return 1 + Math.max(lh, rh);
    }
}`,
      },
      {
        id: "trees-p9",
        title: "Q. Diameter of N-ary Tree",
        url: "https://leetcode.com/problems/diameter-of-n-ary-tree/description/",
        complexity: "O(N) Time / O(H) Space",
        hint: "Track the top two deepest child heights at each node; their sum is the longest path through that node.",
        approach: "For each node, recursively compute the height of every child, keeping the largest (max1) and second largest (max2). Update global diameter = max(diameter, max1 + max2), and return 1 + max1.",
        code: `class Solution {
    private int diameter = 0;

    public int diameter(Node root) {
        height(root);
        return diameter;
    }

    private int height(Node node) {
        if (node == null) return 0;
        int max1 = 0, max2 = 0;
        for (Node child : node.children) {
            int h = height(child);
            if (h > max1) {
                max2 = max1;
                max1 = h;
            } else if (h > max2) {
                max2 = h;
            }
        }
        diameter = Math.max(diameter, max1 + max2);
        return 1 + max1;
    }
}`,
      },
      {
        id: "trees-p10",
        title: "Q. Balanced Binary Tree",
        url: "https://leetcode.com/problems/balanced-binary-tree/description/",
        complexity: "O(N) Time / O(H) Space",
        hint: "Return -1 as an early-exit sentinel whenever a subtree's |lh - rh| > 1.",
        approach: "Compute heights bottom-up: if either child returns -1 or |lh - rh| > 1, immediately return -1. Otherwise return 1 + max(lh, rh). The tree is balanced iff height(root) != -1.",
        code: `class Solution {
    public boolean isBalanced(TreeNode root) {
        return checkHeight(root) != -1;
    }

    private int checkHeight(TreeNode node) {
        if (node == null) return 0;
        int lh = checkHeight(node.left);
        if (lh == -1) return -1;
        int rh = checkHeight(node.right);
        if (rh == -1) return -1;
        if (Math.abs(lh - rh) > 1) return -1;
        return 1 + Math.max(lh, rh);
    }
}`,
      },
      {
        id: "trees-p11",
        title: "Q. Sum of Binary Tree",
        url: "https://www.geeksforgeeks.org/problems/sum-of-binary-tree/1?itm_source=geeksforgeeks&itm_medium=article&itm_campaign=bottom_sticky_on_article",
        complexity: "O(N) Time / O(H) Space",
        hint: "Sum = root.data + sumBT(root.left) + sumBT(root.right).",
        approach: "If root == null return 0. Recursively sum the left and right subtrees and add root.data.",
        code: `class Solution {
    static int sumBT(Node root) {
        if (root == null) return 0;
        return root.data + sumBT(root.left) + sumBT(root.right);
    }
}`,
      },
      {
        id: "trees-p12",
        title: "Q. Count number of node in compete Binary Tree",
        url: "https://www.geeksforgeeks.org/problems/count-number-of-nodes-in-a-binary-tree/1",
        complexity: "O((log N)^2) Time / O(log N) Space",
        hint: "If leftmost depth equals rightmost depth, the subtree is a perfect binary tree of size (1 << h) - 1.",
        approach: "Compute leftHeight by walking left pointers and rightHeight by walking right pointers. If lh == rh, return (1 << lh) - 1 directly; otherwise recurse with 1 + countNodes(left) + countNodes(right).",
        code: `class Solution {
    public static int countNodes(Node root) {
        if (root == null) return 0;
        int lh = 0, rh = 0;
        Node l = root, r = root;
        while (l != null) { lh++; l = l.left; }
        while (r != null) { rh++; r = r.right; }
        if (lh == rh) return (1 << lh) - 1;
        return 1 + countNodes(root.left) + countNodes(root.right);
    }
}`,
      },
    ],
  },
  {
    pattern: "Level-Order & Coordinate Views (BFS / Vertical / Boundary)",
    summary: "Augment BFS or DFS with level parity, horizontal distance (col), or depth (row) to extract views and boundary traversals.",
    problems: [
      {
        id: "trees-p13",
        title: "Q. ZigZag Level Order Traversal of Binary Tree",
        url: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/description/",
        complexity: "O(N) Time / O(N) Space",
        hint: "Run standard BFS and flip insertion direction (or reverse the level list) on alternate levels.",
        approach: "Perform BFS level by level with a boolean leftToRight flag. Insert into a pre-sized/LinkedList at index i (if leftToRight) or front (if reversed), then toggle leftToRight after each level.",
        code: `class Solution {
    public List<List<Integer>> zigzagLevelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new LinkedList<>();
        q.offer(root);
        boolean leftToRight = true;
        while (!q.isEmpty()) {
            int size = q.size();
            LinkedList<Integer> level = new LinkedList<>();
            for (int i = 0; i < size; i++) {
                TreeNode cur = q.poll();
                if (leftToRight) level.addLast(cur.val);
                else level.addFirst(cur.val);
                if (cur.left != null) q.offer(cur.left);
                if (cur.right != null) q.offer(cur.right);
            }
            res.add(level);
            leftToRight = !leftToRight;
        }
        return res;
    }
}`,
      },
      {
        id: "trees-p14",
        title: "Q. Cousins in Binary Tree",
        url: "https://leetcode.com/problems/cousins-in-binary-tree/description/",
        complexity: "O(N) Time / O(N) Space",
        hint: "Two nodes are cousins if they appear on the same BFS level but do not share the same parent.",
        approach: "Run BFS level by level. At each node, check if its left and right children are x and y (same parent -> return false). Track foundX and foundY within the current level; if both are found at the end of a level, return true; if only one is found, return false.",
        code: `class Solution {
    public boolean isCousins(TreeNode root, int x, int y) {
        Queue<TreeNode> q = new LinkedList<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int size = q.size();
            boolean foundX = false, foundY = false;
            for (int i = 0; i < size; i++) {
                TreeNode cur = q.poll();
                if (cur.val == x) foundX = true;
                if (cur.val == y) foundY = true;
                if (cur.left != null && cur.right != null) {
                    if ((cur.left.val == x && cur.right.val == y) ||
                        (cur.left.val == y && cur.right.val == x)) {
                        return false;
                    }
                }
                if (cur.left != null) q.offer(cur.left);
                if (cur.right != null) q.offer(cur.right);
            }
            if (foundX && foundY) return true;
            if (foundX || foundY) return false;
        }
        return false;
    }
}`,
      },
      {
        id: "trees-p15",
        title: "Q. Left and Right View of Binary Tree",
        url: "https://leetcode.com/problems/binary-tree-right-side-view/description/",
        complexity: "O(N) Time / O(H) Space",
        hint: "In DFS (Root -> Right -> Left), the first node visited at each depth is the Right View.",
        approach: "Recurse Root -> Right -> Left passing depth. Whenever depth == res.size(), add node.val to res. (For Left View, simply visit Left before Right.)",
        code: `class Solution {
    public List<Integer> rightSideView(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        dfs(root, 0, res);
        return res;
    }

    private void dfs(TreeNode node, int depth, List<Integer> res) {
        if (node == null) return;
        if (depth == res.size()) res.add(node.val);
        dfs(node.right, depth + 1, res);
        dfs(node.left, depth + 1, res);
    }
}`,
      },
      {
        id: "trees-p16",
        title: "Q. Top and Bottom View of Binary Tree",
        url: "https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1?itm_source=geeksforgeeks&itm_medium=article&itm_campaign=bottom_sticky_on_article",
        complexity: "O(N log N) Time / O(N) Space",
        hint: "BFS with horizontal distance (hd): for Top View keep the first node seen per hd; for Bottom View overwrite with the latest node per hd.",
        approach: "Run BFS storing (node, hd) pairs and a TreeMap<Integer, Integer>. For Top View, putIfAbsent(hd, node.data); for Bottom View, put(hd, node.data). Left child has hd - 1, right child has hd + 1.",
        code: `class Solution {
    static ArrayList<Integer> topView(Node root) {
        ArrayList<Integer> res = new ArrayList<>();
        if (root == null) return res;
        TreeMap<Integer, Integer> map = new TreeMap<>();
        Queue<Object[]> q = new LinkedList<>();
        q.offer(new Object[]{root, 0});
        while (!q.isEmpty()) {
            Object[] cur = q.poll();
            Node node = (Node) cur[0];
            int hd = (int) cur[1];
            map.putIfAbsent(hd, node.data);
            if (node.left != null) q.offer(new Object[]{node.left, hd - 1});
            if (node.right != null) q.offer(new Object[]{node.right, hd + 1});
        }
        res.addAll(map.values());
        return res;
    }
}`,
      },
      {
        id: "trees-p17",
        title: "Q. Vertical Order Traversal of Binary Tree",
        url: "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/description/",
        complexity: "O(N log N) Time / O(N) Space",
        hint: "Group nodes by (col, row) and use a Min-Heap at each (col, row) to break ties by node value.",
        approach: "Traverse the tree recording (col, row, val) into a TreeMap<Integer, TreeMap<Integer, PriorityQueue<Integer>>>. Iterate through sorted columns and rows, draining each PriorityQueue into the column's list.",
        code: `class Solution {
    public List<List<Integer>> verticalTraversal(TreeNode root) {
        TreeMap<Integer, TreeMap<Integer, PriorityQueue<Integer>>> map = new TreeMap<>();
        dfs(root, 0, 0, map);
        List<List<Integer>> res = new ArrayList<>();
        for (TreeMap<Integer, PriorityQueue<Integer>> rows : map.values()) {
            List<Integer> colList = new ArrayList<>();
            for (PriorityQueue<Integer> pq : rows.values()) {
                while (!pq.isEmpty()) colList.add(pq.poll());
            }
            res.add(colList);
        }
        return res;
    }

    private void dfs(TreeNode node, int row, int col,
                     TreeMap<Integer, TreeMap<Integer, PriorityQueue<Integer>>> map) {
        if (node == null) return;
        map.computeIfAbsent(col, k -> new TreeMap<>())
           .computeIfAbsent(row, k -> new PriorityQueue<>())
           .offer(node.val);
        dfs(node.left, row + 1, col - 1, map);
        dfs(node.right, row + 1, col + 1, map);
    }
}`,
      },
      {
        id: "trees-p18",
        title: "Q. Boundary Traversal of Binary Tree",
        url: "https://www.geeksforgeeks.org/problems/boundary-traversal-of-binary-tree/1",
        complexity: "O(N) Time / O(H) Space",
        hint: "Split into three clean passes: left boundary (excluding leaves), all leaves (left to right), and right boundary reversed (excluding leaves).",
        approach: "Add root if it's not a leaf. Walk the left boundary (prefer left, else right) skipping leaves. Collect all leaves via DFS. Walk the right boundary (prefer right, else left) skipping leaves, then append them in reverse order.",
        code: `class Solution {
    ArrayList<Integer> boundaryTraversal(Node root) {
        ArrayList<Integer> res = new ArrayList<>();
        if (root == null) return res;
        if (!isLeaf(root)) res.add(root.data);
        addLeftBoundary(root.left, res);
        addLeaves(root, res);
        addRightBoundary(root.right, res);
        return res;
    }

    private boolean isLeaf(Node n) {
        return n.left == null && n.right == null;
    }

    private void addLeftBoundary(Node cur, ArrayList<Integer> res) {
        while (cur != null) {
            if (!isLeaf(cur)) res.add(cur.data);
            cur = (cur.left != null) ? cur.left : cur.right;
        }
    }

    private void addLeaves(Node cur, ArrayList<Integer> res) {
        if (cur == null) return;
        if (isLeaf(cur)) {
            res.add(cur.data);
            return;
        }
        addLeaves(cur.left, res);
        addLeaves(cur.right, res);
    }

    private void addRightBoundary(Node cur, ArrayList<Integer> res) {
        ArrayList<Integer> tmp = new ArrayList<>();
        while (cur != null) {
            if (!isLeaf(cur)) tmp.add(cur.data);
            cur = (cur.right != null) ? cur.right : cur.left;
        }
        for (int i = tmp.size() - 1; i >= 0; i--) res.add(tmp.get(i));
    }
}`,
      },
    ],
  },
  {
    pattern: "Tree Construction & Ancestor Queries",
    summary: "Reconstruct unique trees from traversal pairs using HashMap index lookups, and find Lowest Common Ancestors in one DFS.",
    problems: [
      {
        id: "trees-p19",
        title: "Q. Construct tree using inorder and postorder.",
        url: "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/description/",
        complexity: "O(N) Time / O(N) Space",
        hint: "The last element of postorder is the root; build the right subtree BEFORE the left subtree as postIdx decrements.",
        approach: "Store inorder value-to-index mappings in a HashMap and maintain postIdx = n - 1. Recursively pick postorder[postIdx--] as root, find its split index in inorder, build root.right for [mid + 1, end], then build root.left for [start, mid - 1].",
        code: `class Solution {
    private int postIdx;
    private final Map<Integer, Integer> inMap = new HashMap<>();

    public TreeNode buildTree(int[] inorder, int[] postorder) {
        postIdx = postorder.length - 1;
        for (int i = 0; i < inorder.length; i++) inMap.put(inorder[i], i);
        return build(postorder, 0, inorder.length - 1);
    }

    private TreeNode build(int[] postorder, int left, int right) {
        if (left > right) return null;
        int val = postorder[postIdx--];
        TreeNode root = new TreeNode(val);
        int mid = inMap.get(val);
        root.right = build(postorder, mid + 1, right);
        root.left = build(postorder, left, mid - 1);
        return root;
    }
}`,
      },
      {
        id: "trees-p20",
        title: "Q. Lowest Common Ancestor of Binary Tree (LCA)",
        url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/description/",
        complexity: "O(N) Time / O(H) Space",
        hint: "If p and q are found in different subtrees of a node, that node is their LCA.",
        approach: "Base case: if root == null || root == p || root == q, return root. Recurse on left and right. If both return non-null, return root; otherwise return whichever side is non-null.",
        code: `class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);
        if (left != null && right != null) return root;
        return left != null ? left : right;
    }
}`,
      },
    ],
  },
];

export const treesPracticeTab = {
  id: "treesPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "treesPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
