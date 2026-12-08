import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "Prime Factor Counting & Legendre's Formula",
    summary: "Count how many times a prime factor p divides n! by summing floor(n / p^k) instead of computing n! directly.",
    problems: [
      {
        id: "math-p1",
        title: "Q. find trailing zero in factorial of a number",
        url: "https://leetcode.com/problems/factorial-trailing-zeroes/",
        complexity: "O(log₅ N) Time / O(1) Space",
        hint: "A trailing zero comes from a factor of 10 = 2 × 5. Since factors of 2 always outnumber factors of 5 in n!, you only need to count the total factors of 5.",
        approach: "Repeatedly divide n by 5 and accumulate n / 5 into the answer. Each iteration counts multiples of 5, 25, 125, and so on without risking integer overflow from computing n!.",
        code: `class Solution {
    public int trailingZeroes(int n) {
        int count = 0;
        while (n > 0) {
            n /= 5;
            count += n;
        }
        return count;
    }
}`,
      },
    ],
  },
];

export const mathComplexityPracticeTab = {
  id: "mathComplexityPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "mathComplexityPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
