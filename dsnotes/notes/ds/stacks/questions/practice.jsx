import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "Parentheses Matching & Balance Counting",
    summary: "Track unmatched opening/closing brackets using a stack or balance counters to validate, fix, or measure valid substrings.",
    problems: [
      {
        id: "stacks-p1",
        title: "Q. Valid parenthesis",
        url: "https://leetcode.com/problems/valid-parentheses/description/",
        complexity: "O(N) Time / O(N) Space",
        hint: "Push expected closing brackets (or opening brackets) onto a stack and check LIFO order on every closer.",
        approach: "Iterate over characters: push the matching closing bracket whenever an opening bracket appears. On a closing bracket, check that the stack is non-empty and its top matches the current character. Return stack.isEmpty() at the end.",
        code: `class Solution {
    public boolean isValid(String s) {
        Deque<Character> st = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(') st.push(')');
            else if (c == '{') st.push('}');
            else if (c == '[') st.push(']');
            else if (st.isEmpty() || st.pop() != c) return false;
        }
        return st.isEmpty();
    }
}`,
      },
      {
        id: "stacks-p2",
        title: "Q. Count the Reversals",
        url: "https://www.geeksforgeeks.org/problems/count-the-reversals0401/1",
        complexity: "O(N) Time / O(1) Space",
        hint: "Odd-length strings can never be balanced; after cancelling valid '{}' pairs, compute ceil(open/2) + ceil(close/2).",
        approach: "If length is odd, return -1. Cancel out balanced '{}' pairs by tracking unmatched open and close counts. Any remaining string has the form '}}}...{{{', needing (open + 1) / 2 + (close + 1) / 2 reversals.",
        code: `class Sol {
    int countRev(String s) {
        if (s.length() % 2 != 0) return -1;
        int open = 0, close = 0;
        for (char c : s.toCharArray()) {
            if (c == '{') {
                open++;
            } else {
                if (open > 0) open--;
                else close++;
            }
        }
        return (open + 1) / 2 + (close + 1) / 2;
    }
}`,
      },
      {
        id: "stacks-p3",
        title: "Q. Add minimum brackets to balance string",
        url: "https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Count unmatched '(' and unmatched ')' separately.",
        approach: "Maintain open = 0 and insertions = 0. Increment open on '('; on ')', decrement open if open > 0 else increment insertions. Return open + insertions.",
        code: `class Solution {
    public int minAddToMakeValid(String s) {
        int open = 0, insertions = 0;
        for (char c : s.toCharArray()) {
            if (c == '(') {
                open++;
            } else if (open > 0) {
                open--;
            } else {
                insertions++;
            }
        }
        return open + insertions;
    }
}`,
      },
      {
        id: "stacks-p4",
        title: "Q. Swap minimum brackets to balance string",
        url: "https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Each swap fixes up to two unmatched closing brackets at once.",
        approach: "Track unmatched '[' with a counter: increment on '[' and decrement on ']' only if > 0, else count unmatched ']'. Since one swap pairs two mismatches, the answer is (unmatchedClose + 1) / 2 (or equivalently (maxImbalance + 1) / 2).",
        code: `class Solution {
    public int minSwaps(String s) {
        int open = 0;
        for (char c : s.toCharArray()) {
            if (c == '[') open++;
            else if (open > 0) open--;
        }
        return (open + 1) / 2;
    }
}`,
      },
      {
        id: "stacks-p5",
        title: "Q. Swap adjacent brackets to balance string",
        url: "https://www.geeksforgeeks.org/problems/minimum-swaps-for-bracket-balancing2704/1",
        complexity: "O(N) Time / O(1) Space",
        hint: "Whenever ']' exceeds '[' (imbalance > 0), the next '[' must travel past those excess ']' via adjacent swaps.",
        approach: "Maintain open, close, imbalance = 0, and swaps = 0. On '[', increment open; if imbalance > 0, add imbalance to swaps and decrement imbalance. On ']', increment close and update imbalance = close - open.",
        code: `class Solution {
    static int minimumNumberOfSwaps(String S) {
        int open = 0, close = 0, swaps = 0, imbalance = 0;
        for (char c : S.toCharArray()) {
            if (c == '[') {
                open++;
                if (imbalance > 0) {
                    swaps += imbalance;
                    imbalance--;
                }
            } else {
                close++;
                imbalance = close - open;
            }
        }
        return swaps;
    }
}`,
      },
      {
        id: "stacks-p6",
        title: "Q. Longest Valid Parentheses",
        url: "https://leetcode.com/problems/longest-valid-parentheses/description/",
        complexity: "O(N) Time / O(N) Space",
        hint: "Store indices on the stack with -1 as an initial sentinel base.",
        approach: "Push -1 onto the stack. On '(', push its index. On ')', pop the top; if the stack becomes empty, push the current index as the new base, otherwise update maxLen = max(maxLen, i - st.peek()).",
        code: `class Solution {
    public int longestValidParentheses(String s) {
        Deque<Integer> st = new ArrayDeque<>();
        st.push(-1);
        int maxLen = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') {
                st.push(i);
            } else {
                st.pop();
                if (st.isEmpty()) {
                    st.push(i);
                } else {
                    maxLen = Math.max(maxLen, i - st.peek());
                }
            }
        }
        return maxLen;
    }
}`,
      },
    ],
  },
  {
    pattern: "Simulation & Collision Stack",
    summary: "Simulate pairwise interactions between adjacent surviving elements where only opposite-direction pairs collide.",
    problems: [
      {
        id: "stacks-p7",
        title: "Q. Asteroid Collision",
        url: "https://leetcode.com/problems/asteroid-collision/description/",
        complexity: "O(N) Time / O(N) Space",
        hint: "A collision only happens when the stack top is moving right (> 0) and the incoming asteroid is moving left (< 0).",
        approach: "For each asteroid, while the stack is non-empty, stack.peek() > 0, and incoming < 0, compare magnitudes. Pop smaller right-moving asteroids; if equal, pop and destroy both; if stack top is larger, destroy incoming. Push incoming if it survived.",
        code: `class Solution {
    public int[] asteroidCollision(int[] asteroids) {
        Deque<Integer> st = new ArrayDeque<>();
        for (int a : asteroids) {
            boolean alive = true;
            while (alive && !st.isEmpty() && st.peek() > 0 && a < 0) {
                if (st.peek() < -a) {
                    st.pop();
                } else if (st.peek() == -a) {
                    st.pop();
                    alive = false;
                } else {
                    alive = false;
                }
            }
            if (alive) st.push(a);
        }
        int[] res = new int[st.size()];
        for (int i = res.length - 1; i >= 0; i--) {
            res[i] = st.pop();
        }
        return res;
    }
}`,
      },
    ],
  },
  {
    pattern: "Monotonic Stack (Next Greater / Smaller)",
    summary: "Maintain a strictly increasing or decreasing stack of candidates so each element is pushed and popped at most once in O(N) total time.",
    problems: [
      {
        id: "stacks-p8",
        title: "Q. Stock Span Problem",
        url: "https://leetcode.com/problems/online-stock-span/description/",
        complexity: "O(1) Amortized Time / O(N) Space",
        hint: "Collapse consecutive smaller-or-equal prices on the stack by accumulating their spans.",
        approach: "Store [price, span] pairs in a decreasing monotonic stack. On next(price), initialize span = 1, pop all entries with top[0] <= price while adding top[1] to span, then push [price, span] and return span.",
        code: `class StockSpanner {
    private final Deque<int[]> st = new ArrayDeque<>();

    public int next(int price) {
        int span = 1;
        while (!st.isEmpty() && st.peek()[0] <= price) {
            span += st.pop()[1];
        }
        st.push(new int[]{price, span});
        return span;
    }
}`,
      },
      {
        id: "stacks-p9",
        title: "Q. Next Greater element",
        url: "https://www.geeksforgeeks.org/problems/next-larger-element-1587115620/1",
        complexity: "O(N) Time / O(N) Space",
        hint: "Traverse from right to left while maintaining a decreasing stack of future elements.",
        approach: "Iterate i from n - 1 down to 0. Pop elements from the stack that are <= arr[i]. The stack top (if non-empty) is the next greater element; otherwise -1. Push arr[i] onto the stack.",
        code: `class Solution {
    public ArrayList<Integer> nextLargerElement(int[] arr) {
        int n = arr.length;
        Integer[] res = new Integer[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.isEmpty() && st.peek() <= arr[i]) {
                st.pop();
            }
            res[i] = st.isEmpty() ? -1 : st.peek();
            st.push(arr[i]);
        }
        return new ArrayList<>(Arrays.asList(res));
    }
}`,
      },
      {
        id: "stacks-p10",
        title: "Q. Next Smaller element",
        url: "https://www.geeksforgeeks.org/problems/help-classmates--141631/1",
        complexity: "O(N) Time / O(N) Space",
        hint: "Mirror Next Greater Element: traverse right to left and pop elements >= arr[i].",
        approach: "Iterate i from n - 1 down to 0 with an increasing monotonic stack. Pop while stack.peek() >= arr[i], record stack.peek() (or -1 if empty) as the answer, and push arr[i].",
        code: `class Solution {
    public static int[] help_classmate(int arr[], int n) {
        int[] res = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.isEmpty() && st.peek() >= arr[i]) {
                st.pop();
            }
            res[i] = st.isEmpty() ? -1 : st.peek();
            st.push(arr[i]);
        }
        return res;
    }
}`,
      },
      {
        id: "stacks-p11",
        title: "Q. Next Greater / Smaller element in circular array",
        url: "https://leetcode.com/problems/next-greater-element-ii/description/",
        complexity: "O(N) Time / O(N) Space",
        hint: "Simulate a doubled array of length 2N using index i % n.",
        approach: "Traverse i from 2*n - 1 down to 0, accessing nums[i % n]. Pop elements <= nums[i % n] from the decreasing stack. When i < n, record stack.peek() (or -1) into res[i], then push nums[i % n].",
        code: `class Solution {
    public int[] nextGreaterElements(int[] nums) {
        int n = nums.length;
        int[] res = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 2 * n - 1; i >= 0; i--) {
            int val = nums[i % n];
            while (!st.isEmpty() && st.peek() <= val) {
                st.pop();
            }
            if (i < n) {
                res[i] = st.isEmpty() ? -1 : st.peek();
            }
            st.push(val);
        }
        return res;
    }
}`,
      },
    ],
  },
  {
    pattern: "Monotonic Stack (Histogram & 2D Matrix Area)",
    summary: "Find the previous and next smaller bar for each height in O(N) to compute maximum rectangular areas in 1D and 2D.",
    problems: [
      {
        id: "stacks-p12",
        title: "Q. Largest Rectangle in Histogram + Previous smaller element",
        url: "https://leetcode.com/problems/largest-rectangle-in-histogram/description/",
        complexity: "O(N) Time / O(N) Space",
        hint: "When a bar is popped from an increasing stack, the current index is its Next Smaller and the new stack top is its Previous Smaller.",
        approach: "Maintain an increasing stack of bar indices and iterate i from 0 to n (treating height[n] = 0 as a flush sentinel). While current height < height[st.peek()], pop h = heights[st.pop()], compute width = st.isEmpty() ? i : i - st.peek() - 1, and update maxArea.",
        code: `class Solution {
    public int largestRectangleArea(int[] heights) {
        int n = heights.length, maxArea = 0;
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i <= n; i++) {
            int curH = (i == n) ? 0 : heights[i];
            while (!st.isEmpty() && heights[st.peek()] > curH) {
                int h = heights[st.pop()];
                int w = st.isEmpty() ? i : i - st.peek() - 1;
                maxArea = Math.max(maxArea, h * w);
            }
            st.push(i);
        }
        return maxArea;
    }
}`,
      },
      {
        id: "stacks-p13",
        title: "Q. Max Rectangle",
        url: "https://leetcode.com/problems/maximal-rectangle/description/",
        complexity: "O(R * C) Time / O(C) Space",
        hint: "Build a running histogram height array row by row and run Largest Rectangle in Histogram on each row.",
        approach: "Maintain heights[c] for each column. For every row, update heights[c] = (matrix[r][c] == '1') ? heights[c] + 1 : 0, then compute the largest rectangle area in that histogram and take the global maximum.",
        code: `class Solution {
    public int maximalRectangle(char[][] matrix) {
        if (matrix.length == 0) return 0;
        int cols = matrix[0].length, maxArea = 0;
        int[] heights = new int[cols];
        for (char[] row : matrix) {
            for (int c = 0; c < cols; c++) {
                heights[c] = (row[c] == '1') ? heights[c] + 1 : 0;
            }
            maxArea = Math.max(maxArea, largestHistogram(heights));
        }
        return maxArea;
    }

    private int largestHistogram(int[] heights) {
        int n = heights.length, best = 0;
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i <= n; i++) {
            int cur = (i == n) ? 0 : heights[i];
            while (!st.isEmpty() && heights[st.peek()] > cur) {
                int h = heights[st.pop()];
                int w = st.isEmpty() ? i : i - st.peek() - 1;
                best = Math.max(best, h * w);
            }
            st.push(i);
        }
        return best;
    }
}`,
      },
    ],
  },
];

export const stacksPracticeTab = {
  id: "stacksPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "stacksPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
