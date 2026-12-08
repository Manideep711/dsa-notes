import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "Binary Search on Value Space (Sorted Matrix)",
    summary: "When matrix rows/columns are sorted and you need the Kth smallest or median, binary search on the value range and count elements <= mid.",
    problems: [
      {
        id: "mat-p1",
        title: "Q. Median of a Sorted Matrix",
        url: "https://www.geeksforgeeks.org/problems/median-in-a-row-wise-sorted-matrix1527/1?itm_source=geeksforgeeks&itm_medium=article&itm_campaign=practice_card",
        complexity: "O(R · log C · log(Max - Min)) Time / O(1) Space",
        hint: "Each row is sorted, so for any candidate value mid, you can count how many elements in the matrix are <= mid using binary search per row.",
        approach: "Set low to the minimum first-column element and high to the maximum last-column element. Binary search for the smallest value whose count of elements <= mid is greater than (R * C) / 2.",
        code: `class Solution {
    int median(int[][] mat) {
        int r = mat.length, c = mat[0].length;
        int low = Integer.MAX_VALUE, high = Integer.MIN_VALUE;
        for (int i = 0; i < r; i++) {
            low = Math.min(low, mat[i][0]);
            high = Math.max(high, mat[i][c - 1]);
        }
        int desired = (r * c) / 2;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            int count = 0;
            for (int i = 0; i < r; i++) {
                count += upperBound(mat[i], mid);
            }
            if (count <= desired) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return low;
    }

    private int upperBound(int[] row, int target) {
        int lo = 0, hi = row.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (row[mid] <= target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}`,
      },
      {
        id: "mat-p2",
        title: "Q. Kth Smallest element of a Matrix",
        url: "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/",
        complexity: "O((R + C) · log(Max - Min)) Time / O(1) Space",
        hint: "Both rows and columns are sorted, so counting elements <= mid can be done in O(R + C) from the bottom-left corner.",
        approach: "Binary search between matrix[0][0] and matrix[n-1][n-1]. For each mid, walk from the bottom-left corner (r = n - 1, c = 0): if matrix[r][c] <= mid, add (r + 1) to count and move right; otherwise move up.",
        code: `class Solution {
    public int kthSmallest(int[][] matrix, int k) {
        int n = matrix.length;
        int low = matrix[0][0], high = matrix[n - 1][n - 1];
        while (low < high) {
            int mid = low + (high - low) / 2;
            if (countLessEqual(matrix, mid) < k) {
                low = mid + 1;
            } else {
                high = mid;
            }
        }
        return low;
    }

    private int countLessEqual(int[][] matrix, int mid) {
        int n = matrix.length, r = n - 1, c = 0, count = 0;
        while (r >= 0 && c < n) {
            if (matrix[r][c] <= mid) {
                count += (r + 1);
                c++;
            } else {
                r--;
            }
        }
        return count;
    }
}`,
      },
    ],
  },
  {
    pattern: "2D Binary Search & Staircase Search",
    summary: "Flatten strictly sorted matrices with index math (mid / cols, mid % cols), or start from top-right when rows and columns are independently sorted.",
    problems: [
      {
        id: "mat-p3",
        title: "Q. Search a 2d matrix",
        url: "https://leetcode.com/problems/search-a-2d-matrix/description/",
        complexity: "O(log(R · C)) Time / O(1) Space",
        hint: "Since the first element of each row is greater than the last element of the previous row, the matrix behaves like a single sorted 1D array.",
        approach: "Run a standard binary search on index range [0, R * C - 1]. Map each 1D index mid to 2D coordinates using row = mid / cols and col = mid % cols.",
        code: `class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {
        int rows = matrix.length, cols = matrix[0].length;
        int lo = 0, hi = rows * cols - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int val = matrix[mid / cols][mid % cols];
            if (val == target) return true;
            if (val < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return false;
    }
}`,
      },
      {
        id: "mat-p4",
        title: "Q. Search a 2d matrix 2",
        url: "https://leetcode.com/problems/search-a-2d-matrix-ii/",
        complexity: "O(R + C) Time / O(1) Space",
        hint: "Start at the top-right corner: moving left always decreases values, and moving down always increases values.",
        approach: "Initialize r = 0, c = cols - 1. At each step, if matrix[r][c] == target return true; if matrix[r][c] > target decrement c to eliminate the column; else increment r to eliminate the row.",
        code: `class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {
        int r = 0, c = matrix[0].length - 1;
        while (r < matrix.length && c >= 0) {
            if (matrix[r][c] == target) return true;
            if (matrix[r][c] > target) c--;
            else r++;
        }
        return false;
    }
}`,
      },
    ],
  },
  {
    pattern: "In-Place Transpose & 90° Rotation",
    summary: "Swap across the main diagonal (i, j) <-> (j, i) to transpose, then reverse rows (clockwise) or columns (anti-clockwise) for 90° rotations.",
    problems: [
      {
        id: "mat-p5",
        title: "Q. Transpose a Matrix",
        url: "https://www.geeksforgeeks.org/problems/transpose-of-matrix-1587115621/1",
        complexity: "O(N²) Time / O(1) Space",
        hint: "Only swap elements above the main diagonal (j > i) so you don't swap every pair twice back to the original.",
        approach: "Loop i from 0 to n - 1 and j from i + 1 to n - 1, swapping mat[i][j] with mat[j][i] in place.",
        code: `class Solution {
    public void transpose(int n, int[][] mat) {
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int tmp = mat[i][j];
                mat[i][j] = mat[j][i];
                mat[j][i] = tmp;
            }
        }
    }
}`,
      },
      {
        id: "mat-p6",
        title: "Q. Rotate image",
        url: "https://leetcode.com/problems/rotate-image/",
        complexity: "O(N²) Time / O(1) Space",
        hint: "A 90-degree clockwise rotation is equivalent to transposing the matrix and then reversing each row.",
        approach: "First transpose the n x n matrix in place by swapping (i, j) with (j, i) for j > i. Then use two pointers on each row to reverse it from left to right.",
        code: `class Solution {
    public void rotate(int[][] matrix) {
        int n = matrix.length;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int tmp = matrix[i][j];
                matrix[i][j] = matrix[j][i];
                matrix[j][i] = tmp;
            }
        }
        for (int i = 0; i < n; i++) {
            int l = 0, r = n - 1;
            while (l < r) {
                int tmp = matrix[i][l];
                matrix[i][l] = matrix[i][r];
                matrix[i][r] = tmp;
                l++;
                r--;
            }
        }
    }
}`,
      },
      {
        id: "mat-p7",
        title: "Q. Rotate by 90 degree",
        url: "https://www.geeksforgeeks.org/problems/rotate-by-90-degree0356/1",
        complexity: "O(N²) Time / O(1) Space",
        hint: "For anti-clockwise 90-degree rotation, transpose the matrix first and then reverse each column (or reverse each row before transposing).",
        approach: "Transpose the matrix in place across the main diagonal, then reverse every column by swapping top and bottom pointers while top < bottom.",
        code: `class Solution {
    static void rotateby90(int[][] mat) {
        int n = mat.length;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int tmp = mat[i][j];
                mat[i][j] = mat[j][i];
                mat[j][i] = tmp;
            }
        }
        for (int c = 0; c < n; c++) {
            int top = 0, bottom = n - 1;
            while (top < bottom) {
                int tmp = mat[top][c];
                mat[top][c] = mat[bottom][c];
                mat[bottom][c] = tmp;
                top++;
                bottom--;
            }
        }
    }
}`,
      },
    ],
  },
  {
    pattern: "Layer-by-Layer Boundary Traversal",
    summary: "Maintain four shrinking boundaries (top, bottom, left, right) and guard the bottom/left passes so single-row or single-column layers are not duplicated.",
    problems: [
      {
        id: "mat-p8",
        title: "Q. Spiral Matrix - 1",
        url: "https://leetcode.com/problems/spiral-matrix/",
        complexity: "O(R · C) Time / O(1) Extra Space",
        hint: "Use top, bottom, left, right pointers and check top <= bottom and left <= right before traversing left and up.",
        approach: "Repeatedly traverse top row (left to right, top++), right column (top to bottom, right--), bottom row if top <= bottom (right to left, bottom--), and left column if left <= right (bottom to top, left++).",
        code: `import java.util.*;

class Solution {
    public List<Integer> spiralOrder(int[][] matrix) {
        List<Integer> res = new ArrayList<>();
        int top = 0, bottom = matrix.length - 1;
        int left = 0, right = matrix[0].length - 1;
        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; c++) res.add(matrix[top][c]);
            top++;
            for (int r = top; r <= bottom; r++) res.add(matrix[r][right]);
            right--;
            if (top <= bottom) {
                for (int c = right; c >= left; c--) res.add(matrix[bottom][c]);
                bottom--;
            }
            if (left <= right) {
                for (int r = bottom; r >= top; r--) res.add(matrix[r][left]);
                left++;
            }
        }
        return res;
    }
}`,
      },
      {
        id: "mat-p9",
        title: "Q. Spiral Matrix - 2",
        url: "https://leetcode.com/problems/spiral-matrix-ii/description/",
        complexity: "O(N²) Time / O(1) Extra Space",
        hint: "Use the exact same four-boundary spiral loop, but write an incrementing counter 1..N² into matrix[r][c].",
        approach: "Allocate an n x n matrix and maintain top, bottom, left, right boundaries along with val = 1. Fill the outer ring in four directional passes and shrink the boundaries until val > n * n.",
        code: `class Solution {
    public int[][] generateMatrix(int n) {
        int[][] mat = new int[n][n];
        int top = 0, bottom = n - 1, left = 0, right = n - 1;
        int val = 1;
        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; c++) mat[top][c] = val++;
            top++;
            for (int r = top; r <= bottom; r++) mat[r][right] = val++;
            right--;
            if (top <= bottom) {
                for (int c = right; c >= left; c--) mat[bottom][c] = val++;
                bottom--;
            }
            if (left <= right) {
                for (int r = bottom; r >= top; r--) mat[r][left] = val++;
                left++;
            }
        }
        return mat;
    }
}`,
      },
    ],
  },
];

export const arraysMatrixPracticeTab = {
  id: "arraysMatrixPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "arraysMatrixPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
