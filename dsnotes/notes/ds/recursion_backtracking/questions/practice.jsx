import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "Foundational Recursion",
    summary: "Break a problem into a smaller subproblem of the exact same shape plus a clear base case.",
    problems: [
      {
        id: "recursion_backtracking-p1",
        title: "Q. Factorial of a number",
        url: "https://www.geeksforgeeks.org/problems/factorial5739/1",
        complexity: "O(N) Time / O(N) Space",
        hint: "Use the recurrence n! = n * (n - 1)! with base case 0! = 1.",
        approach: "Return 1 when n <= 1; otherwise return n * factorial(n - 1). Each call waits on one smaller call until n reaches 1.",
        code: `class Solution {
    static int factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }
}`,
      },
      {
        id: "recursion_backtracking-p2",
        title: "Q. Fibonacci number",
        url: "https://leetcode.com/problems/fibonacci-number/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "The recurrence fib(n) = fib(n - 1) + fib(n - 2) can be computed iteratively or via memoized recursion.",
        approach: "Handle n <= 1 directly. For n >= 2, maintain the last two Fibonacci values a and b and advance n - 1 times to compute fib(n) in O(N) time without exponential recomputation.",
        code: `class Solution {
    public int fib(int n) {
        if (n <= 1) return n;
        int a = 0, b = 1;
        for (int i = 2; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
}`,
      },
      {
        id: "recursion_backtracking-p3",
        title: "Q. Find Index",
        url: "https://www.geeksforgeeks.org/problems/find-index4752/1",
        complexity: "O(N) Time / O(N) Space",
        hint: "Recurse from index 0: record the first match on the way down and the last match on the way up (or pass an ans array).",
        approach: "Pass an int[]{ -1, -1 } result array into a recursive helper. If arr[idx] == key, set res[0] if still -1 and always update res[1] = idx, then recurse to idx + 1.",
        code: `class Solution {
    static int[] findIndex(int arr[], int key) {
        int[] res = new int[]{-1, -1};
        helper(arr, key, 0, res);
        return res;
    }

    private static void helper(int[] arr, int key, int idx, int[] res) {
        if (idx == arr.length) return;
        if (arr[idx] == key) {
            if (res[0] == -1) res[0] = idx;
            res[1] = idx;
        }
        helper(arr, key, idx + 1, res);
    }
}`,
      },
      {
        id: "recursion_backtracking-p4",
        title: "Q. Count and say",
        url: "https://leetcode.com/problems/count-and-say/description/",
        complexity: "O(N * L) Time / O(L) Space",
        hint: "Build term n by run-length encoding the string returned by countAndSay(n - 1).",
        approach: "Base case n == 1 returns \"1\". Recursively get prev = countAndSay(n - 1), then group consecutive identical characters in prev, appending count + char to a StringBuilder.",
        code: `class Solution {
    public String countAndSay(int n) {
        if (n == 1) return "1";
        String prev = countAndSay(n - 1);
        StringBuilder sb = new StringBuilder();
        int i = 0;
        while (i < prev.length()) {
            char c = prev.charAt(i);
            int count = 0;
            while (i < prev.length() && prev.charAt(i) == c) {
                count++;
                i++;
            }
            sb.append(count).append(c);
        }
        return sb.toString();
    }
}`,
      },
      {
        id: "recursion_backtracking-p5",
        title: "Q. Josephus problem - Find the Winner of the Circular Game",
        url: "https://leetcode.com/problems/find-the-winner-of-the-circular-game/description/",
        complexity: "O(N) Time / O(N) Space",
        hint: "After removing the kth person, the remaining n - 1 people form a shifted subproblem: f(n, k) = (f(n - 1, k) + k) % n.",
        approach: "Use 0-based indexing: winner(1, k) = 0, and winner(n, k) = (winner(n - 1, k) + k) % n. Add 1 at the end to convert back to 1-based friend numbering.",
        code: `class Solution {
    public int findTheWinner(int n, int k) {
        return josephus(n, k) + 1;
    }

    private int josephus(int n, int k) {
        if (n == 1) return 0;
        return (josephus(n - 1, k) + k) % n;
    }
}`,
      },
    ],
  },
  {
    pattern: "Subsets & Combinations",
    summary: "Explore choose / skip or start-index loops to build subsets, combinations, or valid strings without revisiting earlier indices.",
    problems: [
      {
        id: "recursion_backtracking-p6",
        title: "Q. Subsets -1",
        url: "https://leetcode.com/problems/subsets/description/",
        complexity: "O(N * 2^N) Time / O(N) Space",
        hint: "At each call, add the current path to the result, then loop i from start to n - 1 to pick the next element.",
        approach: "Run DFS with a start index. Record a copy of cur at every node, then for i from start to nums.length - 1, add nums[i], recurse with i + 1, and remove the last element.",
        code: `class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        backtrack(nums, 0, new ArrayList<>(), res);
        return res;
    }

    private void backtrack(int[] nums, int start, List<Integer> cur, List<List<Integer>> res) {
        res.add(new ArrayList<>(cur));
        for (int i = start; i < nums.length; i++) {
            cur.add(nums[i]);
            backtrack(nums, i + 1, cur, res);
            cur.remove(cur.size() - 1);
        }
    }
}`,
      },
      {
        id: "recursion_backtracking-p7",
        title: "Q. Subsets -2",
        url: "https://leetcode.com/problems/subsets-ii/description/",
        complexity: "O(N * 2^N) Time / O(N) Space",
        hint: "Sort nums first, then skip duplicate values at the same recursion depth (i > start && nums[i] == nums[i - 1]).",
        approach: "Sort nums so duplicates are adjacent. In the backtracking loop starting at start, if i > start && nums[i] == nums[i - 1], continue to avoid generating duplicate subsets.",
        code: `class Solution {
    public List<List<Integer>> subsetsWithDup(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        backtrack(nums, 0, new ArrayList<>(), res);
        return res;
    }

    private void backtrack(int[] nums, int start, List<Integer> cur, List<List<Integer>> res) {
        res.add(new ArrayList<>(cur));
        for (int i = start; i < nums.length; i++) {
            if (i > start && nums[i] == nums[i - 1]) continue;
            cur.add(nums[i]);
            backtrack(nums, i + 1, cur, res);
            cur.remove(cur.size() - 1);
        }
    }
}`,
      },
      {
        id: "recursion_backtracking-p8",
        title: "Q. Combination Sum -1",
        url: "https://leetcode.com/problems/combination-sum/description/",
        complexity: "O(2^T) Time / O(T) Space",
        hint: "Since each candidate can be reused unlimited times, recurse with index i (not i + 1) when picking candidates[i].",
        approach: "Sort candidates (optional for early pruning). At each step, if rem == 0 add cur to res; for i from start to n - 1, if candidates[i] <= rem, add it, recurse with (i, rem - candidates[i]), and pop.",
        code: `class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        Arrays.sort(candidates);
        List<List<Integer>> res = new ArrayList<>();
        backtrack(candidates, 0, target, new ArrayList<>(), res);
        return res;
    }

    private void backtrack(int[] cand, int start, int rem, List<Integer> cur, List<List<Integer>> res) {
        if (rem == 0) {
            res.add(new ArrayList<>(cur));
            return;
        }
        for (int i = start; i < cand.length; i++) {
            if (cand[i] > rem) break;
            cur.add(cand[i]);
            backtrack(cand, i, rem - cand[i], cur, res);
            cur.remove(cur.size() - 1);
        }
    }
}`,
      },
      {
        id: "recursion_backtracking-p9",
        title: "Q. Combination Sum -2",
        url: "https://leetcode.com/problems/combination-sum-ii/description/",
        complexity: "O(2^N) Time / O(N) Space",
        hint: "Sort candidates, use i + 1 for the next call (each element used once), and skip i > start && cand[i] == cand[i - 1].",
        approach: "Sort candidates. At each level, skip duplicate values at the same depth (i > start && cand[i] == cand[i - 1]), break early if cand[i] > rem, and recurse with i + 1.",
        code: `class Solution {
    public List<List<Integer>> combinationSum2(int[] candidates, int target) {
        Arrays.sort(candidates);
        List<List<Integer>> res = new ArrayList<>();
        backtrack(candidates, 0, target, new ArrayList<>(), res);
        return res;
    }

    private void backtrack(int[] cand, int start, int rem, List<Integer> cur, List<List<Integer>> res) {
        if (rem == 0) {
            res.add(new ArrayList<>(cur));
            return;
        }
        for (int i = start; i < cand.length; i++) {
            if (i > start && cand[i] == cand[i - 1]) continue;
            if (cand[i] > rem) break;
            cur.add(cand[i]);
            backtrack(cand, i + 1, rem - cand[i], cur, res);
            cur.remove(cur.size() - 1);
        }
    }
}`,
      },
      {
        id: "recursion_backtracking-p10",
        title: "Q. Letter Combination of a Phone Number",
        url: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/description/",
        complexity: "O(4^N * N) Time / O(N) Space",
        hint: "Map digits '2'-'9' to their letters and branch over each letter at index idx.",
        approach: "If digits is empty return an empty list. Otherwise use a String[] keypad mapping and backtrack over idx from 0 to digits.length(), appending each mapped character to a StringBuilder.",
        code: `class Solution {
    private static final String[] KEYS = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};

    public List<String> letterCombinations(String digits) {
        List<String> res = new ArrayList<>();
        if (digits == null || digits.isEmpty()) return res;
        backtrack(digits, 0, new StringBuilder(), res);
        return res;
    }

    private void backtrack(String digits, int idx, StringBuilder sb, List<String> res) {
        if (idx == digits.length()) {
            res.add(sb.toString());
            return;
        }
        String letters = KEYS[digits.charAt(idx) - '0'];
        for (int i = 0; i < letters.length(); i++) {
            sb.append(letters.charAt(i));
            backtrack(digits, idx + 1, sb, res);
            sb.deleteCharAt(sb.length() - 1);
        }
    }
}`,
      },
      {
        id: "recursion_backtracking-p11",
        title: "Q. Generate Parentheses",
        url: "https://leetcode.com/problems/generate-parentheses/description/",
        complexity: "O(4^N / sqrt(N)) Time / O(N) Space",
        hint: "Add '(' whenever open < n, and add ')' only when close < open.",
        approach: "Track counts open and close in a StringBuilder. When sb.length() == 2 * n, add the string. Otherwise branch by adding '(' if open < n and ')' if close < open, backtracking after each.",
        code: `class Solution {
    public List<String> generateParenthesis(int n) {
        List<String> res = new ArrayList<>();
        backtrack(n, 0, 0, new StringBuilder(), res);
        return res;
    }

    private void backtrack(int n, int open, int close, StringBuilder sb, List<String> res) {
        if (sb.length() == 2 * n) {
            res.add(sb.toString());
            return;
        }
        if (open < n) {
            sb.append('(');
            backtrack(n, open + 1, close, sb, res);
            sb.deleteCharAt(sb.length() - 1);
        }
        if (close < open) {
            sb.append(')');
            backtrack(n, open, close + 1, sb, res);
            sb.deleteCharAt(sb.length() - 1);
        }
    }
}`,
      },
    ],
  },
  {
    pattern: "Permutations & Partitioning",
    summary: "Track used elements (or slice substrings at valid cut points) when order matters or every prefix must satisfy a condition.",
    problems: [
      {
        id: "recursion_backtracking-p12",
        title: "Q. Permutations -1",
        url: "https://leetcode.com/problems/permutations/description/",
        complexity: "O(N * N!) Time / O(N) Space",
        hint: "Maintain a boolean[] used array so each recursion level can pick any unused element.",
        approach: "When cur.size() == nums.length, add a copy to res. Otherwise iterate i from 0 to n - 1; if !used[i], mark used[i] = true, append nums[i], recurse, then unmark and pop.",
        code: `class Solution {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        backtrack(nums, new boolean[nums.length], new ArrayList<>(), res);
        return res;
    }

    private void backtrack(int[] nums, boolean[] used, List<Integer> cur, List<List<Integer>> res) {
        if (cur.size() == nums.length) {
            res.add(new ArrayList<>(cur));
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            cur.add(nums[i]);
            backtrack(nums, used, cur, res);
            cur.remove(cur.size() - 1);
            used[i] = false;
        }
    }
}`,
      },
      {
        id: "recursion_backtracking-p13",
        title: "Q. Permutations -2",
        url: "https://leetcode.com/problems/permutations-ii/description/",
        complexity: "O(N * N!) Time / O(N) Space",
        hint: "Sort nums first and skip i if nums[i] == nums[i - 1] and !used[i - 1] (so duplicates are only picked in left-to-right order).",
        approach: "Sort nums. In the loop, skip if used[i] is true, or if i > 0 && nums[i] == nums[i - 1] && !used[i - 1]. This guarantees identical elements are used in one canonical order per position.",
        code: `class Solution {
    public List<List<Integer>> permuteUnique(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        backtrack(nums, new boolean[nums.length], new ArrayList<>(), res);
        return res;
    }

    private void backtrack(int[] nums, boolean[] used, List<Integer> cur, List<List<Integer>> res) {
        if (cur.size() == nums.length) {
            res.add(new ArrayList<>(cur));
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;
            used[i] = true;
            cur.add(nums[i]);
            backtrack(nums, used, cur, res);
            cur.remove(cur.size() - 1);
            used[i] = false;
        }
    }
}`,
      },
      {
        id: "recursion_backtracking-p14",
        title: "Q. Pallindrome Partitioning",
        url: "https://leetcode.com/problems/palindrome-partitioning/description/",
        complexity: "O(N * 2^N) Time / O(N) Space",
        hint: "From index start, try every end >= start where s[start..end] is a palindrome, then recurse from end + 1.",
        approach: "At index start, if start == s.length() add cur to res. Otherwise for end from start to s.length() - 1, if isPalindrome(s, start, end), add s.substring(start, end + 1), recurse at end + 1, and pop.",
        code: `class Solution {
    public List<List<String>> partition(String s) {
        List<List<String>> res = new ArrayList<>();
        backtrack(s, 0, new ArrayList<>(), res);
        return res;
    }

    private void backtrack(String s, int start, List<String> cur, List<List<String>> res) {
        if (start == s.length()) {
            res.add(new ArrayList<>(cur));
            return;
        }
        for (int end = start; end < s.length(); end++) {
            if (isPal(s, start, end)) {
                cur.add(s.substring(start, end + 1));
                backtrack(s, end + 1, cur, res);
                cur.remove(cur.size() - 1);
            }
        }
    }

    private boolean isPal(String s, int l, int r) {
        while (l < r) {
            if (s.charAt(l++) != s.charAt(r--)) return false;
        }
        return true;
    }
}`,
      },
    ],
  },
  {
    pattern: "Grid & Constraint Backtracking",
    summary: "Place items or walk paths step by step, checking constraints in O(1) and undoing state changes when backtracking.",
    problems: [
      {
        id: "recursion_backtracking-p15",
        title: "Q. N Queens problem",
        url: "https://leetcode.com/problems/n-queens/description/",
        complexity: "O(N!) Time / O(N^2) Space",
        hint: "Place one queen per row and track occupied columns, main diagonals (r - c + n), and anti-diagonals (r + c) in boolean arrays.",
        approach: "Recurse row by row from 0 to n. For each column c, check cols[c], diag1[r - c + n], and diag2[r + c] in O(1). Place 'Q', mark arrays, recurse to r + 1, and unmark on backtrack.",
        code: `class Solution {
    public List<List<String>> solveNQueens(int n) {
        List<List<String>> res = new ArrayList<>();
        char[][] board = new char[n][n];
        for (char[] row : board) Arrays.fill(row, '.');
        boolean[] cols = new boolean[n];
        boolean[] d1 = new boolean[2 * n];
        boolean[] d2 = new boolean[2 * n];
        backtrack(0, n, board, cols, d1, d2, res);
        return res;
    }

    private void backtrack(int r, int n, char[][] board, boolean[] cols, boolean[] d1, boolean[] d2, List<List<String>> res) {
        if (r == n) {
            List<String> sol = new ArrayList<>();
            for (char[] row : board) sol.add(new String(row));
            res.add(sol);
            return;
        }
        for (int c = 0; c < n; c++) {
            if (cols[c] || d1[r - c + n] || d2[r + c]) continue;
            cols[c] = d1[r - c + n] = d2[r + c] = true;
            board[r][c] = 'Q';
            backtrack(r + 1, n, board, cols, d1, d2, res);
            board[r][c] = '.';
            cols[c] = d1[r - c + n] = d2[r + c] = false;
        }
    }
}`,
      },
      {
        id: "recursion_backtracking-p16",
        title: "Q. Sudoku Solver",
        url: "https://leetcode.com/problems/sudoku-solver/description/",
        complexity: "O(9^M) Time / O(1) Space",
        hint: "Find the next '.' cell, try digits '1'..'9' that don't conflict with row, col, or 3x3 box, and return true as soon as solved.",
        approach: "Scan cells (r, c); on the first '.', try digits '1'..'9' where isValid(board, r, c, ch) holds. Place ch, recurse, and return true if solved; otherwise reset to '.' and return false.",
        code: `class Solution {
    public void solveSudoku(char[][] board) {
        solve(board);
    }

    private boolean solve(char[][] board) {
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r][c] == '.') {
                    for (char ch = '1'; ch <= '9'; ch++) {
                        if (isValid(board, r, c, ch)) {
                            board[r][c] = ch;
                            if (solve(board)) return true;
                            board[r][c] = '.';
                        }
                    }
                    return false;
                }
            }
        }
        return true;
    }

    private boolean isValid(char[][] b, int r, int c, char ch) {
        for (int i = 0; i < 9; i++) {
            if (b[r][i] == ch || b[i][c] == ch) return false;
            int br = 3 * (r / 3) + i / 3, bc = 3 * (c / 3) + i % 3;
            if (b[br][bc] == ch) return false;
        }
        return true;
    }
}`,
      },
      {
        id: "recursion_backtracking-p17",
        title: "Q. Rat in a Maze",
        url: "https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1",
        complexity: "O(4^(N^2)) Time / O(N^2) Space",
        hint: "Explore D, L, R, U in lexicographical order, marking visited cells temporarily as 0 (or in a visited matrix).",
        approach: "If mat[0][0] == 0 return empty list. DFS from (0, 0) trying directions D, L, R, U in sorted order. Mark mat[r][c] = 0 while exploring neighbors, then restore mat[r][c] = 1 on backtrack.",
        code: `class Solution {
    public ArrayList<String> ratInMaze(int[][] maze) {
        ArrayList<String> res = new ArrayList<>();
        int n = maze.length;
        if (maze[0][0] == 0 || maze[n - 1][n - 1] == 0) return res;
        dfs(maze, 0, 0, n, new StringBuilder(), res);
        return res;
    }

    private void dfs(int[][] m, int r, int c, int n, StringBuilder path, ArrayList<String> res) {
        if (r == n - 1 && c == n - 1) {
            res.add(path.toString());
            return;
        }
        int[] dr = {1, 0, 0, -1};
        int[] dc = {0, -1, 1, 0};
        char[] dir = {'D', 'L', 'R', 'U'};
        m[r][c] = 0;
        for (int d = 0; d < 4; d++) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && m[nr][nc] == 1) {
                path.append(dir[d]);
                dfs(m, nr, nc, n, path, res);
                path.deleteCharAt(path.length() - 1);
            }
        }
        m[r][c] = 1;
    }
}`,
      },
      {
        id: "recursion_backtracking-p18",
        title: "Q. Knights tour problem",
        url: "https://www.geeksforgeeks.org/problems/the-knights-tour-problem/1",
        complexity: "O(8^(N^2)) Time / O(N^2) Space",
        hint: "Start at (0, 0) with step = 0 and try all 8 knight moves; stop as soon as step == n * n - 1.",
        approach: "Initialize an n x n board with -1 and set board[0][0] = 0. Recursively try the 8 knight offsets (dr, dc). If a move lands in-bounds on -1, assign step + 1 and recurse; reset to -1 if it fails.",
        code: `class Solution {
    private static final int[] DR = {2, 1, -1, -2, -2, -1, 1, 2};
    private static final int[] DC = {1, 2, 2, 1, -1, -2, -2, -1};

    public ArrayList<ArrayList<Integer>> knightTour(int n) {
        int[][] board = new int[n][n];
        for (int[] row : board) Arrays.fill(row, -1);
        board[0][0] = 0;
        ArrayList<ArrayList<Integer>> res = new ArrayList<>();
        if (!solve(board, 0, 0, 1, n)) return res;
        for (int[] row : board) {
            ArrayList<Integer> list = new ArrayList<>();
            for (int v : row) list.add(v);
            res.add(list);
        }
        return res;
    }

    private boolean solve(int[][] b, int r, int c, int step, int n) {
        if (step == n * n) return true;
        for (int d = 0; d < 8; d++) {
            int nr = r + DR[d], nc = c + DC[d];
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && b[nr][nc] == -1) {
                b[nr][nc] = step;
                if (solve(b, nr, nc, step + 1, n)) return true;
                b[nr][nc] = -1;
            }
        }
        return false;
    }
}`,
      },
      {
        id: "recursion_backtracking-p19",
        title: "Q. Word Search ",
        url: "https://leetcode.com/problems/word-search/description/",
        complexity: "O(M * N * 4^L) Time / O(L) Space",
        hint: "Start DFS from every cell matching word[0], temporarily marking board[r][c] = '#' to avoid reusing the same cell.",
        approach: "For each cell (r, c), run dfs(board, word, r, c, 0). If idx == word.length() return true. Check bounds and character match, mark cell '#', recurse in 4 directions for idx + 1, and restore the original char.",
        code: `class Solution {
    public boolean exist(char[][] board, String word) {
        for (int r = 0; r < board.length; r++) {
            for (int c = 0; c < board[0].length; c++) {
                if (dfs(board, word, r, c, 0)) return true;
            }
        }
        return false;
    }

    private boolean dfs(char[][] b, String w, int r, int c, int idx) {
        if (idx == w.length()) return true;
        if (r < 0 || r >= b.length || c < 0 || c >= b[0].length || b[r][c] != w.charAt(idx)) {
            return false;
        }
        char saved = b[r][c];
        b[r][c] = '#';
        boolean found = dfs(b, w, r + 1, c, idx + 1)
                || dfs(b, w, r - 1, c, idx + 1)
                || dfs(b, w, r, c + 1, idx + 1)
                || dfs(b, w, r, c - 1, idx + 1);
        b[r][c] = saved;
        return found;
    }
}`,
      },
    ],
  },
  {
    pattern: "Divide & Conquer",
    summary: "Split the array into two halves, recursively solve each half, and combine the results (merging or counting cross-half pairs) in linear time.",
    problems: [
      {
        id: "recursion_backtracking-p20",
        title: "Q. Merge Sort",
        url: "https://www.geeksforgeeks.org/problems/merge-sort/1",
        complexity: "O(N log N) Time / O(N) Space",
        hint: "Recursively sort [l, mid] and [mid + 1, r], then merge the two sorted halves using a temporary array.",
        approach: "If l >= r return. Compute mid = l + (r - l) / 2, call mergeSort on [l, mid] and [mid + 1, r], and merge both sorted ranges into a temporary array before copying back to arr[l..r].",
        code: `class Solution {
    void mergeSort(int arr[], int l, int r) {
        if (l >= r) return;
        int mid = l + (r - l) / 2;
        mergeSort(arr, l, mid);
        mergeSort(arr, mid + 1, r);
        merge(arr, l, mid, r);
    }

    private void merge(int[] arr, int l, int mid, int r) {
        int[] tmp = new int[r - l + 1];
        int i = l, j = mid + 1, k = 0;
        while (i <= mid && j <= r) {
            tmp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];
        }
        while (i <= mid) tmp[k++] = arr[i++];
        while (j <= r) tmp[k++] = arr[j++];
        System.arraycopy(tmp, 0, arr, l, tmp.length);
    }
}`,
      },
      {
        id: "recursion_backtracking-p21",
        title: "Q. Quick Sort",
        url: "https://www.geeksforgeeks.org/problems/quick-sort/1",
        complexity: "O(N log N) avg, O(N^2) worst Time / O(log N) Space",
        hint: "Pick a pivot (e.g., arr[high]), partition elements <= pivot to the left, then recursively sort both sides of the pivot.",
        approach: "In partition(arr, low, high), use arr[high] as pivot and maintain index i = low - 1 for elements <= pivot. Swap arr[j] <= pivot with arr[++i], finally place pivot at i + 1, and recurse on [low, p - 1] and [p + 1, high].",
        code: `class Solution {
    static void quickSort(int arr[], int low, int high) {
        if (low < high) {
            int p = partition(arr, low, high);
            quickSort(arr, low, p - 1);
            quickSort(arr, p + 1, high);
        }
    }

    static int partition(int arr[], int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                int tmp = arr[i];
                arr[i] = arr[j];
                arr[j] = tmp;
            }
        }
        int tmp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = tmp;
        return i + 1;
    }
}`,
      },
      {
        id: "recursion_backtracking-p22",
        title: "Q. Count Inversion",
        url: "https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1",
        complexity: "O(N log N) Time / O(N) Space",
        hint: "During Merge Sort, whenever arr[j] < arr[i], all remaining elements arr[i..mid] in the left half form inversions with arr[j].",
        approach: "Run Merge Sort on the array. Inside merge, whenever arr[i] > arr[j], add (mid - i + 1) to the inversion count before taking arr[j]. Sum inversions from left, right, and merge steps.",
        code: `class Solution {
    static int inversionCount(int arr[]) {
        return mergeSort(arr, 0, arr.length - 1);
    }

    private static int mergeSort(int[] arr, int l, int r) {
        if (l >= r) return 0;
        int mid = l + (r - l) / 2;
        int count = mergeSort(arr, l, mid) + mergeSort(arr, mid + 1, r);
        count += merge(arr, l, mid, r);
        return count;
    }

    private static int merge(int[] arr, int l, int mid, int r) {
        int[] tmp = new int[r - l + 1];
        int i = l, j = mid + 1, k = 0, inv = 0;
        while (i <= mid && j <= r) {
            if (arr[i] <= arr[j]) {
                tmp[k++] = arr[i++];
            } else {
                inv += (mid - i + 1);
                tmp[k++] = arr[j++];
            }
        }
        while (i <= mid) tmp[k++] = arr[i++];
        while (j <= r) tmp[k++] = arr[j++];
        System.arraycopy(tmp, 0, arr, l, tmp.length);
        return inv;
    }
}`,
      },
    ],
  },
];

export const recursionBacktrackingPracticeTab = {
  id: "recursion_backtrackingPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "recursion_backtrackingPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
