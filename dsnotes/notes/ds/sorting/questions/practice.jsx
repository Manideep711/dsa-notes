import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "Cyclic Sort (Index-Value Placement)",
    summary: "When array values lie in [0..n] or [1..n], swap each number to its target index in O(N) time and O(1) space, then scan for the out-of-place index.",
    problems: [
      {
        id: "srt-p1",
        title: "Q. Missing Number",
        url: "https://leetcode.com/problems/missing-number/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Place each number v < n at index v by swapping, then the first index i where nums[i] != i is the missing number.",
        approach: "Run Cyclic Sort: while nums[i] < n and nums[i] != nums[nums[i]], swap nums[i] with nums[nums[i]]. After sorting, scan i from 0 to n - 1 and return the first i with nums[i] != i (or n if all match).",
        code: `class Solution {
    public int missingNumber(int[] nums) {
        int i = 0, n = nums.length;
        while (i < n) {
            int correct = nums[i];
            if (correct < n && nums[i] != nums[correct]) {
                int tmp = nums[i];
                nums[i] = nums[correct];
                nums[correct] = tmp;
            } else {
                i++;
            }
        }
        for (int idx = 0; idx < n; idx++) {
            if (nums[idx] != idx) return idx;
        }
        return n;
    }
}`,
      },
      {
        id: "srt-p2",
        title: "Q. Find the duplicate number",
        url: "https://leetcode.com/problems/find-the-duplicate-number/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "When values are in [1..n] and you try to place nums[i] at index nums[i] - 1, a collision (nums[i] == nums[nums[i] - 1]) reveals the duplicate; or use Floyd's Cycle Detection if the array cannot be modified.",
        approach: "Using Floyd's Tortoise and Hare (which also keeps nums unmodified): treat the array as a linked list where i -> nums[i]. Find the intersection inside the cycle with slow/fast pointers, then reset slow to 0 and advance both by 1 to find the cycle entry.",
        code: `class Solution {
    public int findDuplicate(int[] nums) {
        int slow = nums[0], fast = nums[0];
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);

        slow = nums[0];
        while (slow != fast) {
            slow = nums[slow];
            fast = nums[fast];
        }
        return slow;
    }
}`,
      },
      {
        id: "srt-p3",
        title: "Q. First missing positive",
        url: "https://leetcode.com/problems/first-missing-positive/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Ignore numbers <= 0 or > n, and use Cyclic Sort to place each valid positive number x at index x - 1.",
        approach: "For each index i, while 1 <= nums[i] <= n and nums[i] != nums[nums[i] - 1], swap nums[i] with nums[nums[i] - 1]. Then scan from 0 to n - 1 and return the first i + 1 where nums[i] != i + 1 (or n + 1).",
        code: `class Solution {
    public int firstMissingPositive(int[] nums) {
        int i = 0, n = nums.length;
        while (i < n) {
            int val = nums[i];
            if (val >= 1 && val <= n && nums[i] != nums[val - 1]) {
                int tmp = nums[i];
                nums[i] = nums[val - 1];
                nums[val - 1] = tmp;
            } else {
                i++;
            }
        }
        for (int idx = 0; idx < n; idx++) {
            if (nums[idx] != idx + 1) return idx + 1;
        }
        return n + 1;
    }
}`,
      },
    ],
  },
];

export const sortingPracticeTab = {
  id: "sortingPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "sortingPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
