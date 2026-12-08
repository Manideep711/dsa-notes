import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "BST Structural Operations (Insert, Delete, LCA)",
    summary: "Use the BST ordering invariant (left < root < right) to route directly down a single O(H) path without exploring both subtrees.",
    problems: [
      {
        id: "bst-p1",
        title: "Introduction to Binary Search Tree",
        url: "https://leetcode.com/problems/insert-into-a-binary-search-tree/description/",
        complexity: "O(H) Time / O(H) Space",
        hint: "Follow val < root.val left and val > root.val right until hitting a null slot.",
        approach: "If root == null, return new TreeNode(val). If val < root.val, assign root.left = insertIntoBST(root.left, val); else assign root.right = insertIntoBST(root.right, val). Return root.",
        code: `class Solution {
    public TreeNode insertIntoBST(TreeNode root, int val) {
        if (root == null) return new TreeNode(val);
        if (val < root.val) root.left = insertIntoBST(root.left, val);
        else root.right = insertIntoBST(root.right, val);
        return root;
    }
}`,
      },
      {
        id: "bst-p2",
        title: "Delete a Node in BST",
        url: "https://leetcode.com/problems/delete-node-in-a-bst/description/",
        complexity: "O(H) Time / O(H) Space",
        hint: "When deleting a node with two children, replace its value with its inorder successor (minimum of right subtree) and delete that successor.",
        approach: "Search for key using BST ordering. When found: if left is null return right; if right is null return left; otherwise find the leftmost node in root.right, copy its value into root.val, and recursively delete that value from root.right.",
        code: `class Solution {
    public TreeNode deleteNode(TreeNode root, int key) {
        if (root == null) return null;
        if (key < root.val) {
            root.left = deleteNode(root.left, key);
        } else if (key > root.val) {
            root.right = deleteNode(root.right, key);
        } else {
            if (root.left == null) return root.right;
            if (root.right == null) return root.left;
            TreeNode succ = root.right;
            while (succ.left != null) succ = succ.left;
            root.val = succ.val;
            root.right = deleteNode(root.right, succ.val);
        }
        return root;
    }
}`,
      },
      {
        id: "bst-p3",
        title: "Q. LCA in BST",
        url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/description/",
        complexity: "O(H) Time / O(1) Space",
        hint: "The LCA is the first node where p and q split to opposite sides (or equals one of them).",
        approach: "Walk down from root: if both p.val and q.val are smaller than root.val, move left; if both are larger, move right; otherwise root is the split point (LCA).",
        code: `class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        while (root != null) {
            if (p.val < root.val && q.val < root.val) root = root.left;
            else if (p.val > root.val && q.val > root.val) root = root.right;
            else return root;
        }
        return null;
    }
}`,
      },
    ],
  },
  {
    pattern: "BST Range & Inorder Property (Sorted Order & Iterators)",
    summary: "Exploit the fact that an Inorder traversal of a BST yields values in strictly increasing order, or propagate (min, max) bounds top-down.",
    problems: [
      {
        id: "bst-p4",
        title: "Q. Validate BST",
        url: "https://leetcode.com/problems/validate-binary-search-tree/description/",
        complexity: "O(N) Time / O(H) Space",
        hint: "Checking only immediate children is insufficient; pass strict (min, max) bounds using long to avoid int overflow.",
        approach: "Recurse with (node, min, max) starting at (Long.MIN_VALUE, Long.MAX_VALUE). Return false if node.val <= min || node.val >= max. Recurse left with (min, node.val) and right with (node.val, max).",
        code: `class Solution {
    public boolean isValidBST(TreeNode root) {
        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    private boolean validate(TreeNode node, long min, long max) {
        if (node == null) return true;
        if (node.val <= min || node.val >= max) return false;
        return validate(node.left, min, node.val) && validate(node.right, node.val, max);
    }
}`,
      },
      {
        id: "bst-p5",
        title: "Q. Kth Smallest Element in BST",
        url: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/description/",
        complexity: "O(H + K) Time / O(H) Space",
        hint: "Run iterative inorder traversal and stop as soon as you pop the Kth node.",
        approach: "Use a Stack to simulate inorder traversal: push left spine, pop a node, decrement k; when k == 0 return its value, otherwise step to node.right.",
        code: `class Solution {
    public int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> st = new ArrayDeque<>();
        TreeNode cur = root;
        while (cur != null || !st.isEmpty()) {
            while (cur != null) {
                st.push(cur);
                cur = cur.left;
            }
            cur = st.pop();
            if (--k == 0) return cur.val;
            cur = cur.right;
        }
        return -1;
    }
}`,
      },
      {
        id: "bst-p6",
        title: "Q. Binary Search Tree Iterator",
        url: "https://leetcode.com/problems/binary-search-tree-iterator/description/",
        complexity: "O(1) Amortized next() / O(H) Space",
        hint: "Store only the current left spine on a stack; when popping a node, push the left spine of its right child.",
        approach: "Initialize by pushing all left children from root onto a stack. hasNext() returns !st.isEmpty(). next() pops the top node, pushes the left spine of top.right, and returns top.val.",
        code: `class BSTIterator {
    private final Deque<TreeNode> st = new ArrayDeque<>();

    public BSTIterator(TreeNode root) {
        pushLeft(root);
    }

    public int next() {
        TreeNode node = st.pop();
        pushLeft(node.right);
        return node.val;
    }

    public boolean hasNext() {
        return !st.isEmpty();
    }

    private void pushLeft(TreeNode node) {
        while (node != null) {
            st.push(node);
            node = node.left;
        }
    }
}`,
      },
      {
        id: "bst-p7",
        title: "Q. Two Sum in BST",
        url: "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/description/",
        complexity: "O(N) Time / O(H) Space",
        hint: "Pair a forward BST iterator (smallest-up) and a reverse BST iterator (largest-down) for O(H) space two-pointer search.",
        approach: "Create two controlled inorder iterators: one going left-to-right (next smallest) and one going right-to-left (next largest). Advance them like two-sum on a sorted array while leftVal < rightVal.",
        code: `class Solution {
    public boolean findTarget(TreeNode root, int k) {
        if (root == null) return false;
        BSTIter left = new BSTIter(root, false);
        BSTIter right = new BSTIter(root, true);
        int i = left.next(), j = right.next();
        while (i < j) {
            int sum = i + j;
            if (sum == k) return true;
            if (sum < k) i = left.next();
            else j = right.next();
        }
        return false;
    }

    private static class BSTIter {
        private final Deque<TreeNode> st = new ArrayDeque<>();
        private final boolean reverse;

        BSTIter(TreeNode root, boolean reverse) {
            this.reverse = reverse;
            pushAll(root);
        }

        int next() {
            TreeNode node = st.pop();
            pushAll(reverse ? node.left : node.right);
            return node.val;
        }

        private void pushAll(TreeNode node) {
            while (node != null) {
                st.push(node);
                node = reverse ? node.right : node.left;
            }
        }
    }
}`,
      },
    ],
  },
  {
    pattern: "Bottom-Up BST Subtree DP",
    summary: "Return a tuple (isBST, minVal, maxVal, sum) from each subtree in postorder to validate and aggregate BSTs inside any binary tree.",
    problems: [
      {
        id: "bst-p8",
        title: "Q. Maximum Sum BST in Binary Tree",
        url: "https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/description/",
        complexity: "O(N) Time / O(H) Space",
        hint: "A node forms a valid BST iff both children are valid BSTs and left.max < node.val < right.min.",
        approach: "Run postorder DFS returning [isBST (1/0), min, max, sum]. For null, return [1, +INF, -INF, 0]. If both children are valid and left[2] < node.val < right[1], compute sum = node.val + left[3] + right[3], update maxSum, and return valid bounds; else return [0, 0, 0, 0].",
        code: `class Solution {
    private int maxSum = 0;

    public int maxSumBST(TreeNode root) {
        dfs(root);
        return maxSum;
    }

    // returns {isBST (1 or 0), minVal, maxVal, sum}
    private int[] dfs(TreeNode node) {
        if (node == null) {
            return new int[]{1, Integer.MAX_VALUE, Integer.MIN_VALUE, 0};
        }
        int[] left = dfs(node.left);
        int[] right = dfs(node.right);
        if (left[0] == 1 && right[0] == 1 && left[2] < node.val && node.val < right[1]) {
            int sum = node.val + left[3] + right[3];
            maxSum = Math.max(maxSum, sum);
            int min = Math.min(node.val, left[1]);
            int max = Math.max(node.val, right[2]);
            return new int[]{1, min, max, sum};
        }
        return new int[]{0, 0, 0, 0};
    }
}`,
      },
    ],
  },
  {
    pattern: "TreeMap & Ordered Key-Value Queries",
    summary: "Use Java's TreeMap (Red-Black Tree) floorKey/floorEntry to answer predecessor/timestamp queries in O(log N).",
    problems: [
      {
        id: "bst-p9",
        title: "Q. Time based key value store",
        url: "https://leetcode.com/problems/time-based-key-value-store/description/",
        complexity: "O(log N) Time per op / O(N) Space",
        hint: "Map each key to a TreeMap<Integer, String> of timestamps and use floorEntry(timestamp).",
        approach: "Store Map<String, TreeMap<Integer, String>>. On set, insert (timestamp, value) into the key's TreeMap. On get, look up the TreeMap for key and call floorEntry(timestamp) to get the largest timestamp <= target in O(log N).",
        code: `class TimeMap {
    private final Map<String, TreeMap<Integer, String>> map = new HashMap<>();

    public void set(String key, String value, int timestamp) {
        map.computeIfAbsent(key, k -> new TreeMap<>()).put(timestamp, value);
    }

    public String get(String key, int timestamp) {
        TreeMap<Integer, String> tm = map.get(key);
        if (tm == null) return "";
        Map.Entry<Integer, String> entry = tm.floorEntry(timestamp);
        return entry == null ? "" : entry.getValue();
    }
}`,
      },
    ],
  },
];

export const bstPracticeTab = {
  id: "bstPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "bstPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
