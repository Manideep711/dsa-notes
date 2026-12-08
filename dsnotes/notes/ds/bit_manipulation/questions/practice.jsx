import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "XOR Cancellation & Bit Bucketing",
    summary: "Use a ^ a = 0 and a ^ 0 = a to cancel duplicate elements in O(1) space, or count bits mod k when elements repeat k times.",
    problems: [
      {
        id: "bit-p1",
        title: "Q. Find the Unique Number (all others appear twice) - [Single Number I]",
        url: "https://leetcode.com/problems/single-number/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "XOR is commutative and associative, and any number XORed with itself becomes 0.",
        approach: "Initialize ans = 0 and XOR every element of the array into ans. Every number appearing twice cancels out to 0, leaving only the unique number.",
        code: `class Solution {
    public int singleNumber(int[] nums) {
        int ans = 0;
        for (int num : nums) {
            ans ^= num;
        }
        return ans;
    }
}`,
      },
      {
        id: "bit-p2",
        title: "Q. Find Unique Number (all others appear thrice) [Single Number II]",
        url: "https://leetcode.com/problems/single-number-ii/description/",
        complexity: "O(32·N) Time / O(1) Space",
        hint: "If every other number appears 3 times, what is the sum of the i-th bit across all numbers modulo 3?",
        approach: "For each bit position b from 0 to 31, count how many numbers have bit b set. If count % 3 != 0, set bit b in the result. This handles negative numbers cleanly in 32-bit two's complement.",
        code: `class Solution {
    public int singleNumber(int[] nums) {
        int ans = 0;
        for (int b = 0; b < 32; b++) {
            int count = 0;
            for (int num : nums) {
                if (((num >> b) & 1) == 1) {
                    count++;
                }
            }
            if (count % 3 != 0) {
                ans |= (1 << b);
            }
        }
        return ans;
    }
}`,
      },
      {
        id: "bit-p3",
        title: "Q. Find 2 Unique Numbers (all others appear twice) [Single Number III]",
        url: "https://leetcode.com/problems/single-number-iii/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "XORing all elements gives a ^ b. Pick any set bit in a ^ b to partition the array into two groups so a and b land in different groups.",
        approach: "Compute xor = a ^ b by XORing all numbers, then isolate its lowest set bit using diffBit = xor & (-xor). Partition the array by checking (num & diffBit) != 0 and XOR each partition separately to recover a and b.",
        code: `class Solution {
    public int[] singleNumber(int[] nums) {
        int xor = 0;
        for (int num : nums) {
            xor ^= num;
        }
        int diffBit = xor & (-xor);
        int a = 0, b = 0;
        for (int num : nums) {
            if ((num & diffBit) != 0) {
                a ^= num;
            } else {
                b ^= num;
            }
        }
        return new int[] { a, b };
    }
}`,
      },
    ],
  },
  {
    pattern: "Bit Counting & Power Set Bitmasking",
    summary: "Compare bits with XOR + Kernighan's algorithm, or use integers 0..(2^n - 1) as bitmasks to enumerate all subsets.",
    problems: [
      {
        id: "bit-p4",
        title: "Q. Minimum Number of Bit Flips (Convert A → B)",
        url: "https://leetcode.com/problems/minimum-bit-flips-to-convert-number/description/",
        complexity: "O(log(max(A, B))) Time / O(1) Space",
        hint: "Which bitwise operation produces 1 only at positions where A and B differ?",
        approach: "Compute diff = start ^ goal so every differing bit becomes 1. Count the set bits in diff using Brian Kernighan's trick (diff &= diff - 1) until diff becomes 0.",
        code: `class Solution {
    public int minBitFlips(int start, int goal) {
        int diff = start ^ goal;
        int flips = 0;
        while (diff != 0) {
            diff &= (diff - 1);
            flips++;
        }
        return flips;
    }
}`,
      },
      {
        id: "bit-p5",
        title: "Q. Print All Subsets (Power Set)",
        url: "https://leetcode.com/problems/subsets/description/",
        complexity: "O(N · 2^N) Time / O(N · 2^N) Space",
        hint: "Each subset of an n-element array corresponds to an n-bit binary number where bit i tells whether nums[i] is included.",
        approach: "Iterate mask from 0 to (1 << n) - 1. For each mask, check each bit i from 0 to n - 1 and append nums[i] to the current subset if (mask & (1 << i)) != 0.",
        code: `import java.util.*;

class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        int n = nums.length;
        int total = 1 << n;
        List<List<Integer>> res = new ArrayList<>();
        for (int mask = 0; mask < total; mask++) {
            List<Integer> sub = new ArrayList<>();
            for (int i = 0; i < n; i++) {
                if ((mask & (1 << i)) != 0) {
                    sub.add(nums[i]);
                }
            }
            res.add(sub);
        }
        return res;
    }
}`,
      },
    ],
  },
];

export const bitManipulationPracticeTab = {
  id: "bitManipulationPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "bitManipulationPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
