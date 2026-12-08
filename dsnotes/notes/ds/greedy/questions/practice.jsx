import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "Intervals & Scheduling",
    summary: "Sort intervals by end time (or jobs by profit) so you leave maximum room for future choices.",
    problems: [
      {
        id: "greedy-p1",
        title: "Q. Activity Selection Problem",
        url: "https://www.geeksforgeeks.org/problems/activity-selection-1587115620/1",
        complexity: "O(N log N) Time / O(N) Space",
        hint: "Always pick the activity that finishes earliest to maximize remaining time.",
        approach: "Pair each activity's start and end times and sort by end time ascending. Greedily select an activity whenever its start time is strictly greater than the last selected activity's end time.",
        code: `import java.util.*;

class Solution {
    public int activitySelection(int[] start, int[] finish) {
        int n = start.length;
        int[][] acts = new int[n][2];
        for (int i = 0; i < n; i++) {
            acts[i][0] = start[i];
            acts[i][1] = finish[i];
        }
        Arrays.sort(acts, (a, b) -> Integer.compare(a[1], b[1]));
        int count = 0, lastEnd = -1;
        for (int[] a : acts) {
            if (a[0] > lastEnd) {
                count++;
                lastEnd = a[1];
            }
        }
        return count;
    }
}`,
      },
      {
        id: "greedy-p2",
        title: "Q. Non Overlapping Intervals",
        url: "https://leetcode.com/problems/non-overlapping-intervals/description/",
        complexity: "O(N log N) Time / O(1) Space",
        hint: "Removing the fewest intervals is equivalent to keeping the maximum number of non-overlapping intervals.",
        approach: "Sort intervals by end coordinate ascending. Keep an interval if its `start >= prevEnd`; otherwise increment the removal count.",
        code: `import java.util.*;

class Solution {
    public int eraseOverlapIntervals(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));
        int removals = 0;
        int prevEnd = intervals[0][1];
        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] < prevEnd) {
                removals++;
            } else {
                prevEnd = intervals[i][1];
            }
        }
        return removals;
    }
}`,
      },
      {
        id: "greedy-p3",
        title: "Q. Minimum Number of Arrows to burst balloons",
        url: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/description/",
        complexity: "O(N log N) Time / O(1) Space",
        hint: "Sort balloons by their right edge and shoot an arrow at the earliest right edge.",
        approach: "Sort by `x_end` using `Integer.compare` (to avoid overflow on subtraction). Shoot the first arrow at `points[0][1]`, and only shoot a new arrow when a balloon starts strictly after the current arrow position.",
        code: `import java.util.*;

class Solution {
    public int findMinArrowShots(int[][] points) {
        Arrays.sort(points, (a, b) -> Integer.compare(a[1], b[1]));
        int arrows = 1;
        int arrowPos = points[0][1];
        for (int i = 1; i < points.length; i++) {
            if (points[i][0] > arrowPos) {
                arrows++;
                arrowPos = points[i][1];
            }
        }
        return arrows;
    }
}`,
      },
      {
        id: "greedy-p4",
        title: "Q. Job Sequencing problem",
        url: "https://www.geeksforgeeks.org/problems/job-sequencing-problem-1587115620/1",
        complexity: "O(N log N + N * D) Time / O(D) Space",
        hint: "Process the highest-profit jobs first and schedule each as close to its deadline as possible.",
        approach: "Sort jobs by profit descending and find the maximum deadline `D`. For each job, scan backwards from `job.deadline` down to `1` for the latest free slot; if found, mark it occupied and add the profit.",
        code: `import java.util.*;

class Solution {
    public ArrayList<Integer> jobSequencing(int[] deadline, int[] profit) {
        int n = deadline.length;
        int[][] jobs = new int[n][2];
        int maxD = 0;
        for (int i = 0; i < n; i++) {
            jobs[i][0] = deadline[i];
            jobs[i][1] = profit[i];
            maxD = Math.max(maxD, deadline[i]);
        }
        Arrays.sort(jobs, (a, b) -> Integer.compare(b[1], a[1]));
        boolean[] slot = new boolean[maxD + 1];
        int count = 0, totalProfit = 0;
        for (int[] job : jobs) {
            for (int t = job[0]; t >= 1; t--) {
                if (!slot[t]) {
                    slot[t] = true;
                    count++;
                    totalProfit += job[1];
                    break;
                }
            }
        }
        return new ArrayList<>(Arrays.asList(count, totalProfit));
    }
}`,
      },
    ],
  },
  {
    pattern: "Two-Pointer & Pairing Greedy",
    summary: "Sort or index-scan two groups and match the leftmost available pair within distance constraints.",
    problems: [
      {
        id: "greedy-p5",
        title: "Q. Assign mice to Holes",
        url: "https://www.geeksforgeeks.org/problems/assign-mice-holes3053/0",
        complexity: "O(N log N) Time / O(1) Space",
        hint: "If two mice cross paths to reach holes, uncrossing them never increases the maximum distance.",
        approach: "Sort both `M` (mice positions) and `H` (hole positions) in ascending order. Pair `M[i]` with `H[i]` for every `i` and take the maximum of `|M[i] - H[i]|`.",
        code: `import java.util.*;

class Solution {
    static int assignMiceHoles(int N, int[] M, int[] H) {
        Arrays.sort(M);
        Arrays.sort(H);
        int maxTime = 0;
        for (int i = 0; i < N; i++) {
            maxTime = Math.max(maxTime, Math.abs(M[i] - H[i]));
        }
        return maxTime;
    }
}`,
      },
      {
        id: "greedy-p6",
        title: "Q. Police and Thieves",
        url: "https://www.geeksforgeeks.org/problems/police-and-thieves--141631/1",
        complexity: "O(N) Time / O(N) Space",
        hint: "Collect indices of policemen and thieves separately, then match them with two pointers.",
        approach: "Store all `'P'` indices in one list and all `'T'` indices in another. Advance pointers `i` and `j`: if `|p[i] - t[j]| <= k`, record a catch and advance both; otherwise advance whichever index is smaller.",
        code: `import java.util.*;

class Solution {
    public int catchThieves(char[] arr, int k) {
        List<Integer> police = new ArrayList<>();
        List<Integer> thieves = new ArrayList<>();
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == 'P') police.add(i);
            else if (arr[i] == 'T') thieves.add(i);
        }
        int i = 0, j = 0, caught = 0;
        while (i < police.size() && j < thieves.size()) {
            int p = police.get(i), t = thieves.get(j);
            if (Math.abs(p - t) <= k) {
                caught++;
                i++;
                j++;
            } else if (p < t) {
                i++;
            } else {
                j++;
            }
        }
        return caught;
    }
}`,
      },
    ],
  },
  {
    pattern: "Value-Density & Capacity Greedy",
    summary: "Sort items by value-per-unit or smallest remaining deficit to maximize total gain within capacity.",
    problems: [
      {
        id: "greedy-p7",
        title: "Q. Fractional Knapsack",
        url: "https://www.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1",
        complexity: "O(N log N) Time / O(N) Space",
        hint: "Unlike 0/1 Knapsack, you can take fractions, so sorting by `value / weight` is always optimal.",
        approach: "Pair each item's value and weight, then sort descending by `(double) val / wt`. Take whole items while capacity allows, and take a fractional piece of the first item that exceeds remaining capacity.",
        code: `import java.util.*;

class Solution {
    double fractionalKnapsack(int[] val, int[] wt, int capacity) {
        int n = val.length;
        int[][] items = new int[n][2];
        for (int i = 0; i < n; i++) {
            items[i][0] = val[i];
            items[i][1] = wt[i];
        }
        Arrays.sort(items, (a, b) -> Double.compare(
            (double) b[0] / b[1], (double) a[0] / a[1]
        ));
        double total = 0.0;
        for (int[] item : items) {
            if (capacity == 0) break;
            int take = Math.min(capacity, item[1]);
            total += take * ((double) item[0] / item[1]);
            capacity -= take;
        }
        return total;
    }
}`,
      },
      {
        id: "greedy-p8",
        title: "Q. Maximum units on a truck",
        url: "https://leetcode.com/problems/maximum-units-on-a-truck/description/",
        complexity: "O(N log N) Time / O(1) Space",
        hint: "Every box takes 1 slot on the truck, so prioritize box types with the most units per box.",
        approach: "Sort `boxTypes` descending by `unitsPerBox` (`box[1]`). Greedily load `min(truckSize, numberOfBoxes)` from each type until the truck is full.",
        code: `import java.util.*;

class Solution {
    public int maximumUnits(int[][] boxTypes, int truckSize) {
        Arrays.sort(boxTypes, (a, b) -> Integer.compare(b[1], a[1]));
        int units = 0;
        for (int[] box : boxTypes) {
            if (truckSize == 0) break;
            int take = Math.min(truckSize, box[0]);
            units += take * box[1];
            truckSize -= take;
        }
        return units;
    }
}`,
      },
      {
        id: "greedy-p9",
        title: "Q. Maximum Bags with full capacity of rocks",
        url: "https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/description/",
        complexity: "O(N log N) Time / O(N) Space",
        hint: "Fill the bags that need the fewest additional rocks first.",
        approach: "Compute `need[i] = capacity[i] - rocks[i]` for every bag and sort `need` ascending. Greedily subtract `need[i]` from `additionalRocks` while `additionalRocks >= need[i]` and count full bags.",
        code: `import java.util.*;

class Solution {
    public int maximumBags(int[] capacity, int[] rocks, int additionalRocks) {
        int n = capacity.length;
        int[] need = new int[n];
        for (int i = 0; i < n; i++) {
            need[i] = capacity[i] - rocks[i];
        }
        Arrays.sort(need);
        int full = 0;
        for (int req : need) {
            if (additionalRocks >= req) {
                additionalRocks -= req;
                full++;
            } else {
                break;
            }
        }
        return full;
    }
}`,
      },
    ],
  },
  {
    pattern: "Array & Jump Greedy",
    summary: "Track the farthest reachable index in a single pass instead of simulating every jump.",
    problems: [
      {
        id: "greedy-p10",
        title: "Q. Jump Game 1",
        url: "https://leetcode.com/problems/jump-game/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Maintain `maxReach`, the farthest index reachable so far; if `i > maxReach`, you are stuck.",
        approach: "Iterate `i` from `0` to `n - 1`. If `i > maxReach`, return `false`; otherwise update `maxReach = Math.max(maxReach, i + nums[i])`. If the loop completes, return `true`.",
        code: `class Solution {
    public boolean canJump(int[] nums) {
        int maxReach = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > maxReach) return false;
            maxReach = Math.max(maxReach, i + nums[i]);
        }
        return true;
    }
}`,
      },
      {
        id: "greedy-p11",
        title: "Q. Jump Game 2",
        url: "https://leetcode.com/problems/jump-game-ii/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Think of each jump as a BFS level: `currentEnd` marks the end of the current level, and `farthest` tracks the next level.",
        approach: "Scan `i` from `0` to `n - 2`, updating `farthest = Math.max(farthest, i + nums[i])`. Whenever `i == currentEnd`, you must take a jump (`jumps++`) and advance `currentEnd = farthest`.",
        code: `class Solution {
    public int jump(int[] nums) {
        int jumps = 0, currentEnd = 0, farthest = 0;
        for (int i = 0; i < nums.length - 1; i++) {
            farthest = Math.max(farthest, i + nums[i]);
            if (i == currentEnd) {
                jumps++;
                currentEnd = farthest;
            }
        }
        return jumps;
    }
}`,
      },
    ],
  },
];

export const greedyPracticeTab = {
  id: "greedyPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "greedyPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
