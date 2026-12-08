import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "FIFO Queue Simulation & Counting",
    summary: "Simulate round-robin queue turns directly or collapse rotations into O(N) counting passes.",
    problems: [
      {
        id: "queues-p1",
        title: "Q. Number of Students Unable to Eat Lunch",
        url: "https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Because students rotate endlessly, the exact order in the queue doesn't matter—only whether any student wants the current top sandwich.",
        approach: "Count the number of students preferring 0 and 1. Iterate through the sandwiches array: if the count for the current sandwich type is 0, no student can ever eat it, so return the remaining student count; otherwise decrement that count.",
        code: `class Solution {
    public int countStudents(int[] students, int[] sandwiches) {
        int[] count = new int[2];
        for (int s : students) count[s]++;
        for (int i = 0; i < sandwiches.length; i++) {
            int type = sandwiches[i];
            if (count[type] == 0) {
                return sandwiches.length - i;
            }
            count[type]--;
        }
        return 0;
    }
}`,
      },
      {
        id: "queues-p2",
        title: "Q. Time Needed to Buy Tickets",
        url: "https://leetcode.com/problems/time-needed-to-buy-tickets/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Calculate how many passes each person makes before person k finishes buying their last ticket.",
        approach: "Person k needs tickets[k] rounds. People at index i <= k can buy at most min(tickets[i], tickets[k]) tickets, while people at index i > k can buy at most min(tickets[i], tickets[k] - 1) tickets before person k finishes. Sum these contributions.",
        code: `class Solution {
    public int timeRequiredToBuy(int[] tickets, int k) {
        int time = 0;
        int target = tickets[k];
        for (int i = 0; i < tickets.length; i++) {
            if (i <= k) {
                time += Math.min(tickets[i], target);
            } else {
                time += Math.min(tickets[i], target - 1);
            }
        }
        return time;
    }
}`,
      },
    ],
  },
];

export const queuesPracticeTab = {
  id: "queuesPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "queuesPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
