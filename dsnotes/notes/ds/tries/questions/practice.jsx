import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "Prefix Tree & String Matching",
    summary: "Store characters along tree edges so prefix lookups, word counts, and substring deduplication run in O(L) time.",
    problems: [
      {
        id: "tries-p1",
        title: "Q. Prefix Tries",
        url: "https://leetcode.com/problems/implement-trie-prefix-tree/",
        complexity: "O(L) Time per op / O(N * L) Space",
        hint: "Each node holds an array of 26 child pointers and an `isEnd` boolean flag.",
        approach: "Start at the root for `insert`, `search`, and `startsWith`, creating or traversing `children[c - 'a']` for each character. `search` requires `node.isEnd` to be true at the end, whereas `startsWith` only needs the path to exist.",
        code: `class Trie {
    static class Node {
        Node[] children = new Node[26];
        boolean isEnd;
    }

    private final Node root = new Node();

    public void insert(String word) {
        Node curr = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) {
                curr.children[idx] = new Node();
            }
            curr = curr.children[idx];
        }
        curr.isEnd = true;
    }

    public boolean search(String word) {
        Node node = findNode(word);
        return node != null && node.isEnd;
    }

    public boolean startsWith(String prefix) {
        return findNode(prefix) != null;
    }

    private Node findNode(String s) {
        Node curr = root;
        for (char c : s.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) return null;
            curr = curr.children[idx];
        }
        return curr;
    }
}`,
      },
      {
        id: "tries-p2",
        title: "Q. Counting Words With a Given Prefix",
        url: "https://leetcode.com/problems/counting-words-with-a-given-prefix/description/",
        complexity: "O(N * L) Time / O(N * L) Space",
        hint: "Store a `prefixCount` integer at every Trie node and increment it as you insert each word.",
        approach: "Insert all words into a Trie, incrementing `curr.prefixCount` at each visited node along the insertion path. To answer the query, walk the Trie along `pref` and return the final node's `prefixCount` (or 0 if any character is missing).",
        code: `class Solution {
    static class Node {
        Node[] children = new Node[26];
        int prefixCount;
    }

    public int prefixCount(String[] words, String pref) {
        Node root = new Node();
        for (String w : words) {
            Node curr = root;
            for (char c : w.toCharArray()) {
                int idx = c - 'a';
                if (curr.children[idx] == null) {
                    curr.children[idx] = new Node();
                }
                curr = curr.children[idx];
                curr.prefixCount++;
            }
        }
        Node curr = root;
        for (char c : pref.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) return 0;
            curr = curr.children[idx];
        }
        return curr.prefixCount;
    }
}`,
      },
      {
        id: "tries-p3",
        title: "Q. Longest String with All prefixes",
        url: "https://leetcode.com/problems/longest-common-prefix/description/",
        complexity: "O(N * L) Time / O(N * L) Space",
        hint: "Insert all strings into a Trie and walk down from the root while a node has exactly one child and isn't the end of a shorter word.",
        approach: "Build a Trie from all strings in `strs`, tracking how many non-null children each node has. Traverse from the root as long as the current node is not `isEnd` and has exactly one child; append each edge character to form the longest common prefix.",
        code: `class Solution {
    static class Node {
        Node[] children = new Node[26];
        int childCount;
        boolean isEnd;
    }

    public String longestCommonPrefix(String[] strs) {
        if (strs == null || strs.length == 0) return "";
        Node root = new Node();
        for (String s : strs) {
            if (s.isEmpty()) return "";
            Node curr = root;
            for (char c : s.toCharArray()) {
                int idx = c - 'a';
                if (curr.children[idx] == null) {
                    curr.children[idx] = new Node();
                    curr.childCount++;
                }
                curr = curr.children[idx];
            }
            curr.isEnd = true;
        }
        StringBuilder sb = new StringBuilder();
        Node curr = root;
        while (!curr.isEnd && curr.childCount == 1) {
            for (int i = 0; i < 26; i++) {
                if (curr.children[i] != null) {
                    sb.append((char) ('a' + i));
                    curr = curr.children[i];
                    break;
                }
            }
        }
        return sb.toString();
    }
}`,
      },
      {
        id: "tries-p4",
        title: "Q. Number of Distinct substrings in string",
        url: "https://leetcode.com/problems/number-of-distinct-substrings-in-a-string/description/",
        complexity: "O(N^2) Time / O(N^2) Space",
        hint: "Every suffix starting at index `i` represents all substrings starting at `i` when inserted into a Trie.",
        approach: "Insert every suffix `s[i..n-1]` into a Trie. Each time a new Trie node is allocated, it corresponds to a brand-new distinct substring that hasn't been seen before, so increment the counter.",
        code: `class Solution {
    static class Node {
        Node[] children = new Node[26];
    }

    public int countDistinct(String s) {
        Node root = new Node();
        int count = 0;
        for (int i = 0; i < s.length(); i++) {
            Node curr = root;
            for (int j = i; j < s.length(); j++) {
                int idx = s.charAt(j) - 'a';
                if (curr.children[idx] == null) {
                    curr.children[idx] = new Node();
                    count++;
                }
                curr = curr.children[idx];
            }
        }
        return count;
    }
}`,
      },
    ],
  },
  {
    pattern: "Bitwise XOR Trie",
    summary: "Insert 31-bit representations from MSB to LSB and greedily pick the opposite bit to maximize XOR.",
    problems: [
      {
        id: "tries-p5",
        title: "Q. Maximum XoR of two Numbers in an Array",
        url: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/",
        complexity: "O(N * 32) Time / O(N * 32) Space",
        hint: "To maximize XOR at bit `b`, you want the other number to have bit `1 - b`.",
        approach: "Insert every number's 31 bits (from bit 30 down to 0) into a binary Trie with `children[0]` and `children[1]`. Then for each number, walk from MSB to LSB choosing `1 - bit` whenever that branch exists to accumulate the maximum XOR.",
        code: `class Solution {
    static class BitNode {
        BitNode[] children = new BitNode[2];
    }

    public int findMaximumXOR(int[] nums) {
        BitNode root = new BitNode();
        for (int num : nums) {
            BitNode curr = root;
            for (int b = 30; b >= 0; b--) {
                int bit = (num >>> b) & 1;
                if (curr.children[bit] == null) {
                    curr.children[bit] = new BitNode();
                }
                curr = curr.children[bit];
            }
        }
        int maxXor = 0;
        for (int num : nums) {
            BitNode curr = root;
            int curXor = 0;
            for (int b = 30; b >= 0; b--) {
                int bit = (num >>> b) & 1;
                int want = 1 - bit;
                if (curr.children[want] != null) {
                    curXor |= (1 << b);
                    curr = curr.children[want];
                } else {
                    curr = curr.children[bit];
                }
            }
            maxXor = Math.max(maxXor, curXor);
        }
        return maxXor;
    }
}`,
      },
    ],
  },
];

export const triesPracticeTab = {
  id: "triesPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "triesPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
