import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "1D Linear & House Robber",
    summary: "Compute state `dp[i]` from the previous one or two states, often reducible to O(1) space.",
    problems: [
      {
        id: "dp-p1",
        title: "Q. Fibonacci Number",
        url: "https://leetcode.com/problems/fibonacci-number/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Each state only depends on the last two values, `prev2` and `prev1`.",
        approach: "Handle `n <= 1` as base cases. Iterate from `2` to `n`, updating `curr = prev1 + prev2` and shifting the two rolling variables forward.",
        code: `class Solution {
    public int fib(int n) {
        if (n <= 1) return n;
        int prev2 = 0, prev1 = 1;
        for (int i = 2; i <= n; i++) {
            int curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}`,
      },
      {
        id: "dp-p2",
        title: "Q. Climbing Stairs",
        url: "https://leetcode.com/problems/climbing-stairs/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "To reach step `i`, you can arrive either from `i - 1` (1 step) or `i - 2` (2 steps).",
        approach: "Use the recurrence `ways[i] = ways[i - 1] + ways[i - 2]` with `ways[0] = 1` and `ways[1] = 1`. Roll two variables up to `n` in O(1) space.",
        code: `class Solution {
    public int climbStairs(int n) {
        if (n <= 2) return n;
        int prev2 = 1, prev1 = 2;
        for (int i = 3; i <= n; i++) {
            int curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}`,
      },
      {
        id: "dp-p3",
        title: "Q. Counting Bits",
        url: "https://leetcode.com/problems/counting-bits/description/",
        complexity: "O(N) Time / O(N) Space",
        hint: "Right-shifting `i` by 1 (`i >> 1`) drops its least significant bit, whose count is already computed.",
        approach: "Allocate `dp[n + 1]` with `dp[0] = 0`. For each `i` from `1` to `n`, set `dp[i] = dp[i >> 1] + (i & 1)`.",
        code: `class Solution {
    public int[] countBits(int n) {
        int[] dp = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            dp[i] = dp[i >> 1] + (i & 1);
        }
        return dp;
    }
}`,
      },
      {
        id: "dp-p4",
        title: "Q. Min Cost Climbing Stairs",
        url: "https://leetcode.com/problems/min-cost-climbing-stairs/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "You can start at index 0 or index 1 for free, and pay `cost[i]` when stepping onto `i`.",
        approach: "Track `prev2` and `prev1` as the minimum cost to reach the previous two steps. For each step `i >= 2`, compute `curr = Math.min(prev1 + cost[i - 1], prev2 + cost[i - 2])`.",
        code: `class Solution {
    public int minCostClimbingStairs(int[] cost) {
        int prev2 = 0, prev1 = 0;
        for (int i = 2; i <= cost.length; i++) {
            int curr = Math.min(prev1 + cost[i - 1], prev2 + cost[i - 2]);
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}`,
      },
      {
        id: "dp-p5",
        title: "Q. House Robber 1",
        url: "https://leetcode.com/problems/house-robber/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "At each house `i`, either rob it (adding `prev2`) or skip it (keeping `prev1`).",
        approach: "Maintain `prev2` (best up to `i - 2`) and `prev1` (best up to `i - 1`). For every `num` in `nums`, update `curr = Math.max(prev1, prev2 + num)` and shift.",
        code: `class Solution {
    public int rob(int[] nums) {
        int prev2 = 0, prev1 = 0;
        for (int num : nums) {
            int curr = Math.max(prev1, prev2 + num);
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}`,
      },
      {
        id: "dp-p6",
        title: "Q. House Robber 2",
        url: "https://leetcode.com/problems/house-robber-ii/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Because houses are in a circle, you cannot rob both house `0` and house `n - 1`.",
        approach: "Handle `n == 1` separately. Otherwise run the linear House Robber helper twice: once on `[0, n - 2]` and once on `[1, n - 1]`, and return the maximum.",
        code: `class Solution {
    public int rob(int[] nums) {
        int n = nums.length;
        if (n == 1) return nums[0];
        return Math.max(robRange(nums, 0, n - 2), robRange(nums, 1, n - 1));
    }

    private int robRange(int[] nums, int l, int r) {
        int prev2 = 0, prev1 = 0;
        for (int i = l; i <= r; i++) {
            int curr = Math.max(prev1, prev2 + nums[i]);
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}`,
      },
    ],
  },
  {
    pattern: "Subsequence Sum & 0/1 Knapsack",
    summary: "Decide to pick or skip each item at most once; iterate capacity/sum backwards in 1D DP.",
    problems: [
      {
        id: "dp-p7",
        title: "Q. Check if there exist a subsequence with sum K",
        url: "https://www.geeksforgeeks.org/problems/check-if-there-exists-a-subsequence-with-sum-k/0",
        complexity: "O(N * K) Time / O(K) Space",
        hint: "Use a boolean array `dp[s]` meaning whether sum `s` is achievable with the items seen so far.",
        approach: "Initialize `dp[0] = true`. For each element `x` in `arr`, iterate `s` backwards from `K` down to `x` and set `dp[s] |= dp[s - x]`. Return `dp[K]`.",
        code: `class Solution {
    public static boolean checkSubsequenceSum(int N, int[] arr, int K) {
        boolean[] dp = new boolean[K + 1];
        dp[0] = true;
        for (int x : arr) {
            for (int s = K; s >= x; s--) {
                dp[s] = dp[s] || dp[s - x];
            }
        }
        return dp[K];
    }
}`,
      },
      {
        id: "dp-p8",
        title: "Q. Perfect Sum Problem",
        url: "https://www.geeksforgeeks.org/problems/perfect-sum-problem5633/0",
        complexity: "O(N * target) Time / O(target) Space",
        hint: "Be careful with `0`s in the array: a `0` doubles the number of subsets for sum `0`!",
        approach: "Initialize `dp[0] = 1`. For each element `x` in `nums`, iterate `s` backwards from `target` down to `x` (including `s = 0` when `x == 0`) and add `dp[s - x]` to `dp[s]`.",
        code: `class Solution {
    public int perfectSum(int[] nums, int target) {
        int[] dp = new int[target + 1];
        dp[0] = 1;
        for (int x : nums) {
            for (int s = target; s >= x; s--) {
                dp[s] += dp[s - x];
            }
        }
        return dp[target];
    }
}`,
      },
      {
        id: "dp-p9",
        title: "Q. 01 Knapsack Problem",
        url: "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1",
        complexity: "O(N * W) Time / O(W) Space",
        hint: "Looping capacity `w` from `W` down to `wt[i]` ensures each item is used at most once.",
        approach: "Maintain `dp[w]` as the maximum value achievable with capacity `w`. For each item `i`, scan `w` backwards from `W` down to `wt[i]` and update `dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]])`.",
        code: `class Solution {
    static int knapsack(int W, int[] val, int[] wt) {
        int[] dp = new int[W + 1];
        for (int i = 0; i < val.length; i++) {
            for (int w = W; w >= wt[i]; w--) {
                dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);
            }
        }
        return dp[W];
    }
}`,
      },
    ],
  },
  {
    pattern: "Unbounded Knapsack & Coin Change",
    summary: "When items can be reused unlimited times, iterate capacity/amount forwards so transitions can reuse the same item.",
    problems: [
      {
        id: "dp-p10",
        title: "Q. Coin Change 1",
        url: "https://leetcode.com/problems/coin-change/description/",
        complexity: "O(N * amount) Time / O(amount) Space",
        hint: "Initialize `dp` to `amount + 1` (infinity) and `dp[0] = 0`, then minimize over all coins.",
        approach: "For each amount `a` from `1` to `amount`, try every coin `c <= a` and update `dp[a] = Math.min(dp[a], 1 + dp[a - c])`. Return `-1` if `dp[amount] > amount`.",
        code: `import java.util.*;

class Solution {
    public int coinChange(int[] coins, int amount) {
        int INF = amount + 1;
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, INF);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++) {
            for (int c : coins) {
                if (c <= a) {
                    dp[a] = Math.min(dp[a], 1 + dp[a - c]);
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
      },
      {
        id: "dp-p11",
        title: "Q. Coin Change 2",
        url: "https://leetcode.com/problems/coin-change-ii/description/",
        complexity: "O(N * amount) Time / O(amount) Space",
        hint: "Looping coins in the outer loop and `amount` forwards in the inner loop counts combinations (not permutations).",
        approach: "Set `dp[0] = 1`. For each coin `c`, iterate `a` forwards from `c` to `amount` and add `dp[a - c]` to `dp[a]`.",
        code: `class Solution {
    public int change(int amount, int[] coins) {
        int[] dp = new int[amount + 1];
        dp[0] = 1;
        for (int c : coins) {
            for (int a = c; a <= amount; a++) {
                dp[a] += dp[a - c];
            }
        }
        return dp[amount];
    }
}`,
      },
      {
        id: "dp-p12",
        title: "Q. Rod Cutting Problem",
        url: "https://www.geeksforgeeks.org/problems/rod-cutting0840/1",
        complexity: "O(N^2) Time / O(N) Space",
        hint: "Cutting a rod of length `N` into pieces of length `1..N` is identical to Unbounded Knapsack with capacity `N`.",
        approach: "Let `dp[len]` be the max revenue for a rod of length `len`. For each piece length `cut = 1..n` (with value `price[cut - 1]`), iterate `len` forwards from `cut` to `n` and maximize `dp[len]`.",
        code: `class Solution {
    public int cutRod(int[] price) {
        int n = price.length;
        int[] dp = new int[n + 1];
        for (int cut = 1; cut <= n; cut++) {
            for (int len = cut; len <= n; len++) {
                dp[len] = Math.max(dp[len], price[cut - 1] + dp[len - cut]);
            }
        }
        return dp[n];
    }
}`,
      },
    ],
  },
  {
    pattern: "2D Grid & String LCS",
    summary: "Compare two strings or walk a 2D grid using `dp[i][j]` built from `(i - 1, j)` and `(i, j - 1)`.",
    problems: [
      {
        id: "dp-p13",
        title: "Q. Longest Common Subsequence",
        url: "https://leetcode.com/problems/longest-common-subsequence/description/",
        complexity: "O(M * N) Time / O(M * N) Space",
        hint: "If `text1[i - 1] == text2[j - 1]`, extend `dp[i - 1][j - 1]` by 1; otherwise take the max of skipping either character.",
        approach: "Build a `(m + 1) x (n + 1)` table where `dp[i][j]` is the LCS of `text1[0..i-1]` and `text2[0..j-1]`. Fill row by row and return `dp[m][n]`.",
        code: `class Solution {
    public int longestCommonSubsequence(String text1, String text2) {
        int m = text1.length(), n = text2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                    dp[i][j] = 1 + dp[i - 1][j - 1];
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }
        return dp[m][n];
    }
}`,
      },
      {
        id: "dp-p14",
        title: "Q. Longest Palindromic Subsequence",
        url: "https://leetcode.com/problems/longest-palindromic-subsequence/description/",
        complexity: "O(N^2) Time / O(N^2) Space",
        hint: "The longest palindromic subsequence of `s` is simply `LCS(s, reverse(s))`.",
        approach: "Reverse `s` to form `rev` and run the standard 2D LCS DP between `s` and `rev`.",
        code: `class Solution {
    public int longestPalindromeSubseq(String s) {
        String rev = new StringBuilder(s).reverse().toString();
        int n = s.length();
        int[][] dp = new int[n + 1][n + 1];
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n; j++) {
                if (s.charAt(i - 1) == rev.charAt(j - 1)) {
                    dp[i][j] = 1 + dp[i - 1][j - 1];
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }
        return dp[n][n];
    }
}`,
      },
      {
        id: "dp-p15",
        title: "Q. Unique Paths 1",
        url: "https://leetcode.com/problems/unique-paths/description/",
        complexity: "O(M * N) Time / O(N) Space",
        hint: "Every cell `(r, c)` can only be reached from `(r - 1, c)` or `(r, c - 1)`.",
        approach: "Use a 1D rolling array `dp` of size `n` initialized to `1` (first row). For each subsequent row, update `dp[c] += dp[c - 1]` from `c = 1` to `n - 1`.",
        code: `import java.util.*;

class Solution {
    public int uniquePaths(int m, int n) {
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        for (int r = 1; r < m; r++) {
            for (int c = 1; c < n; c++) {
                dp[c] += dp[c - 1];
            }
        }
        return dp[n - 1];
    }
}`,
      },
      {
        id: "dp-p16",
        title: "Q. Unique Paths 2",
        url: "https://leetcode.com/problems/unique-paths-ii/description/",
        complexity: "O(M * N) Time / O(N) Space",
        hint: "Whenever `obstacleGrid[r][c] == 1`, set `dp[c] = 0` because no path can pass through an obstacle.",
        approach: "Initialize `dp[0] = obstacleGrid[0][0] == 1 ? 0 : 1`. For each cell `(r, c)`, if it has an obstacle set `dp[c] = 0`; otherwise if `c > 0`, add `dp[c - 1]` to `dp[c]`.",
        code: `class Solution {
    public int uniquePathsWithObstacles(int[][] obstacleGrid) {
        int m = obstacleGrid.length, n = obstacleGrid[0].length;
        int[] dp = new int[n];
        dp[0] = obstacleGrid[0][0] == 1 ? 0 : 1;
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (obstacleGrid[r][c] == 1) {
                    dp[c] = 0;
                } else if (c > 0) {
                    dp[c] += dp[c - 1];
                }
            }
        }
        return dp[n - 1];
    }
}`,
      },
    ],
  },
  {
    pattern: "Longest Increasing Subsequence (LIS)",
    summary: "Maintain `dp[i]` as the best sequence ending at index `i`, or use patience-sorting binary search for O(N log N).",
    problems: [
      {
        id: "dp-p17",
        title: "Q. Longest Increasing Subsequence",
        url: "https://leetcode.com/problems/longest-increasing-subsequence/description/",
        complexity: "O(N log N) Time / O(N) Space",
        hint: "Maintain a `tails` array where `tails[len - 1]` is the smallest possible tail of an increasing subsequence of length `len`.",
        approach: "For each `num`, binary search for the first index in `tails[0..size)` that is `>= num` and replace it (or append if `num` is larger than all tails). The final `size` is the LIS length.",
        code: `class Solution {
    public int lengthOfLIS(int[] nums) {
        int[] tails = new int[nums.length];
        int size = 0;
        for (int x : nums) {
            int l = 0, r = size;
            while (l < r) {
                int mid = l + (r - l) / 2;
                if (tails[mid] < x) l = mid + 1;
                else r = mid;
            }
            tails[l] = x;
            if (l == size) size++;
        }
        return size;
    }
}`,
      },
      {
        id: "dp-p18",
        title: "Q. Maximum Length of pair chain",
        url: "https://leetcode.com/problems/maximum-length-of-pair-chain/description/",
        complexity: "O(N log N) Time / O(1) Space",
        hint: "Unlike general LIS, you can reorder pairs freely — sorting by second element turns it into Activity Selection!",
        approach: "Sort `pairs` ascending by `pair[1]`. Greedily pick a pair whenever `pair[0] > prevEnd`, updating `prevEnd = pair[1]` and incrementing the chain length.",
        code: `import java.util.*;

class Solution {
    public int findLongestChain(int[][] pairs) {
        Arrays.sort(pairs, (a, b) -> Integer.compare(a[1], b[1]));
        int count = 0, prevEnd = Integer.MIN_VALUE;
        for (int[] p : pairs) {
            if (p[0] > prevEnd) {
                count++;
                prevEnd = p[1];
            }
        }
        return count;
    }
}`,
      },
    ],
  },
];

export const dpPracticeTab = {
  id: "dpPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "dpPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
