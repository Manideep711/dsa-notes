import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "Classic Bounds & Math Search",
    summary: "Use binary search on sorted arrays or monotonic integer ranges by adjusting bounds carefully when a candidate matches or overshoots.",
    problems: [
      {
        id: "binary_search-p1",
        title: "Q. First and Last Position of element in sorted array",
        url: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/description/",
        complexity: "O(log N) Time / O(1) Space",
        hint: "Run binary search twice: once to bias left when nums[mid] == target (first index), and once to bias right (last index).",
        approach: "Maintain a helper binary search that records ans = mid whenever nums[mid] == target, then continues searching left (hi = mid - 1) for the first occurrence or right (lo = mid + 1) for the last occurrence. Return {-1, -1} if not found.",
        code: `class Solution {
    public int[] searchRange(int[] nums, int target) {
        return new int[]{findBound(nums, target, true), findBound(nums, target, false)};
    }

    private int findBound(int[] nums, int target, boolean first) {
        int lo = 0, hi = nums.length - 1, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) {
                ans = mid;
                if (first) hi = mid - 1;
                else lo = mid + 1;
            } else if (nums[mid] < target) {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return ans;
    }
}`,
      },
      {
        id: "binary_search-p2",
        title: "Q. Find smallest letter greater than target",
        url: "https://leetcode.com/problems/find-smallest-letter-greater-than-target/description/",
        complexity: "O(log N) Time / O(1) Space",
        hint: "You need a strict upper bound (> target), with wrap-around to letters[0] if no such letter exists.",
        approach: "Binary search for the leftmost index where letters[mid] > target. Whenever letters[mid] > target, store it and move hi = mid - 1; otherwise move lo = mid + 1. If lo reaches letters.length, wrap around using lo % letters.length.",
        code: `class Solution {
    public char nextGreatestLetter(char[] letters, char target) {
        int lo = 0, hi = letters.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (letters[mid] > target) {
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        return letters[lo % letters.length];
    }
}`,
      },
      {
        id: "binary_search-p3",
        title: "Q. Single Element in a Sorted Array ",
        url: "https://leetcode.com/problems/single-element-in-a-sorted-array/description/",
        complexity: "O(log N) Time / O(1) Space",
        hint: "Before the single element, pairs start at even indices (0, 2, 4...); after it, pairs start at odd indices.",
        approach: "Force mid to be even (if mid is odd, decrement it). If nums[mid] == nums[mid + 1], the single element must lie to the right (lo = mid + 2); otherwise it lies at mid or to the left (hi = mid).",
        code: `class Solution {
    public int singleNonDuplicate(int[] nums) {
        int lo = 0, hi = nums.length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (mid % 2 == 1) mid--;
            if (nums[mid] == nums[mid + 1]) {
                lo = mid + 2;
            } else {
                hi = mid;
            }
        }
        return nums[lo];
    }
}`,
      },
      {
        id: "binary_search-p4",
        title: "Q. Finding square root ",
        url: "https://leetcode.com/problems/sqrtx/description/",
        complexity: "O(log X) Time / O(1) Space",
        hint: "Search in [1, x] for the largest integer mid such that mid * mid <= x (watch out for integer overflow).",
        approach: "Use binary search on [1, x] with long arithmetic or mid <= x / mid to avoid overflow. When mid <= x / mid, record ans = mid and search right (lo = mid + 1); otherwise search left (hi = mid - 1).",
        code: `class Solution {
    public int mySqrt(int x) {
        if (x < 2) return x;
        int lo = 1, hi = x / 2, ans = 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (mid <= x / mid) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return ans;
    }
}`,
      },
      {
        id: "binary_search-p5",
        title: "Q. Count Squares ",
        url: "https://www.geeksforgeeks.org/problems/count-squares3649/1",
        complexity: "O(log N) Time / O(1) Space",
        hint: "We need the count of positive integers k such that k^2 < N, which is equivalent to floor(sqrt(N - 1)).",
        approach: "Binary search for the largest integer k in [1, N - 1] with k * k < N (using long to avoid overflow). That largest k is also the exact count of perfect squares strictly less than N.",
        code: `class Solution {
    static int countSquares(int N) {
        if (N <= 1) return 0;
        long lo = 1, hi = N - 1, ans = 0;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (mid * mid < N) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return (int) ans;
    }
}`,
      },
    ],
  },
  {
    pattern: "Mountain & Bitonic Arrays",
    summary: "Compare arr[mid] with arr[mid + 1] to tell whether you are on the strictly increasing or decreasing slope and locate the peak.",
    problems: [
      {
        id: "binary_search-p6",
        title: "Q. Valid Mountain Array",
        url: "https://leetcode.com/problems/valid-mountain-array/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Walk up from the left until the slope stops increasing, then verify the peak isn't at either end and walk down to the last index.",
        approach: "Check n >= 3. Advance pointer i while arr[i] < arr[i + 1]. If i == 0 or i == n - 1, return false. Then advance i while arr[i] > arr[i + 1] and return whether i == n - 1.",
        code: `class Solution {
    public boolean validMountainArray(int[] arr) {
        int n = arr.length;
        if (n < 3) return false;
        int i = 0;
        while (i + 1 < n && arr[i] < arr[i + 1]) i++;
        if (i == 0 || i == n - 1) return false;
        while (i + 1 < n && arr[i] > arr[i + 1]) i++;
        return i == n - 1;
    }
}`,
      },
      {
        id: "binary_search-p7",
        title: "Q. Peak Index in Mountain Array",
        url: "https://leetcode.com/problems/peak-index-in-a-mountain-array/",
        complexity: "O(log N) Time / O(1) Space",
        hint: "If arr[mid] < arr[mid + 1], you are on the ascending slope so the peak is strictly to the right.",
        approach: "Binary search with lo = 0, hi = arr.length - 1 while lo < hi. If arr[mid] < arr[mid + 1], set lo = mid + 1; otherwise set hi = mid. When lo == hi, return lo.",
        code: `class Solution {
    public int peakIndexInMountainArray(int[] arr) {
        int lo = 0, hi = arr.length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (arr[mid] < arr[mid + 1]) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        return lo;
    }
}`,
      },
      {
        id: "binary_search-p8",
        title: "Q. find in mountain array",
        url: "https://leetcode.com/problems/find-in-mountain-array/",
        complexity: "O(log N) Time / O(1) Space",
        hint: "First binary search for the peak index, then binary search the ascending left half and (if not found) the descending right half.",
        approach: "Find the peak index using arr.get(mid) < arr.get(mid + 1). Run order-agnostic binary search on [0, peak] (ascending) to return the smallest index first; if absent, run it on [peak + 1, n - 1] (descending).",
        code: `class Solution {
    public int findInMountainArray(int target, MountainArray mountainArr) {
        int n = mountainArr.length();
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (mountainArr.get(mid) < mountainArr.get(mid + 1)) lo = mid + 1;
            else hi = mid;
        }
        int peak = lo;
        int idx = binarySearch(mountainArr, target, 0, peak, true);
        if (idx != -1) return idx;
        return binarySearch(mountainArr, target, peak + 1, n - 1, false);
    }

    private int binarySearch(MountainArray arr, int target, int lo, int hi, boolean asc) {
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int val = arr.get(mid);
            if (val == target) return mid;
            if (asc) {
                if (val < target) lo = mid + 1;
                else hi = mid - 1;
            } else {
                if (val > target) lo = mid + 1;
                else hi = mid - 1;
            }
        }
        return -1;
    }
}`,
      },
    ],
  },
  {
    pattern: "Rotated Sorted Arrays",
    summary: "At least one half of a rotated sorted array is always sorted; identify the sorted half or compare mid with hi to discard half the search space.",
    problems: [
      {
        id: "binary_search-p9",
        title: "Q. Search in rotated sorted array",
        url: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
        complexity: "O(log N) Time / O(1) Space",
        hint: "Check if nums[lo] <= nums[mid] to see if the left half is sorted, then check if target lies in that sorted range.",
        approach: "In each step, if nums[mid] == target return mid. If nums[lo] <= nums[mid], the left half is sorted: narrow to [lo, mid - 1] if target is in [nums[lo], nums[mid]), else [mid + 1, hi]. Otherwise the right half is sorted and handled symmetrically.",
        code: `class Solution {
    public int search(int[] nums, int target) {
        int lo = 0, hi = nums.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) return mid;
            if (nums[lo] <= nums[mid]) {
                if (target >= nums[lo] && target < nums[mid]) hi = mid - 1;
                else lo = mid + 1;
            } else {
                if (target > nums[mid] && target <= nums[hi]) lo = mid + 1;
                else hi = mid - 1;
            }
        }
        return -1;
    }
}`,
      },
      {
        id: "binary_search-p10",
        title: "Q. Search in rotated sorted array - 2",
        url: "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/description/",
        complexity: "O(log N) avg, O(N) worst Time / O(1) Space",
        hint: "When nums[lo] == nums[mid] == nums[hi], you cannot tell which half is sorted—just shrink lo++ and hi--.",
        approach: "Same as Search in Rotated Sorted Array I, except before checking which half is sorted, if nums[lo] == nums[mid] && nums[mid] == nums[hi], increment lo and decrement hi to skip duplicates.",
        code: `class Solution {
    public boolean search(int[] nums, int target) {
        int lo = 0, hi = nums.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) return true;
            if (nums[lo] == nums[mid] && nums[mid] == nums[hi]) {
                lo++;
                hi--;
            } else if (nums[lo] <= nums[mid]) {
                if (target >= nums[lo] && target < nums[mid]) hi = mid - 1;
                else lo = mid + 1;
            } else {
                if (target > nums[mid] && target <= nums[hi]) lo = mid + 1;
                else hi = mid - 1;
            }
        }
        return false;
    }
}`,
      },
      {
        id: "binary_search-p11",
        title: "Q. Find minimum in rotated sorted array",
        url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
        complexity: "O(log N) Time / O(1) Space",
        hint: "Compare nums[mid] with nums[hi]: if nums[mid] > nums[hi], the pivot/minimum must be strictly to the right of mid.",
        approach: "Maintain lo = 0, hi = nums.length - 1. While lo < hi, if nums[mid] > nums[hi] set lo = mid + 1; else set hi = mid. When the loop terminates, nums[lo] is the minimum.",
        code: `class Solution {
    public int findMin(int[] nums) {
        int lo = 0, hi = nums.length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] > nums[hi]) lo = mid + 1;
            else hi = mid;
        }
        return nums[lo];
    }
}`,
      },
      {
        id: "binary_search-p12",
        title: "Q. find k rotation",
        url: "https://www.geeksforgeeks.org/problems/rotation4723/1",
        complexity: "O(log N) Time / O(1) Space",
        hint: "The number of right rotations equals the index of the minimum element in the rotated sorted array.",
        approach: "Use binary search comparing arr.get(mid) with arr.get(hi) to find the index of the minimum element. If arr[mid] > arr[hi], move lo = mid + 1; else move hi = mid. Return lo.",
        code: `class Solution {
    public int findKRotation(List<Integer> arr) {
        int lo = 0, hi = arr.size() - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (arr.get(mid) > arr.get(hi)) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}`,
      },
      {
        id: "binary_search-p13",
        title: "Q. Find minimum in rotated sorted array - 2",
        url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/",
        complexity: "O(log N) avg, O(N) worst Time / O(1) Space",
        hint: "When nums[mid] == nums[hi], you can safely discard hi (hi--) without losing the minimum.",
        approach: "Compare nums[mid] with nums[hi]. If nums[mid] > nums[hi], set lo = mid + 1. If nums[mid] < nums[hi], set hi = mid. If equal, decrement hi by 1 and continue.",
        code: `class Solution {
    public int findMin(int[] nums) {
        int lo = 0, hi = nums.length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] > nums[hi]) {
                lo = mid + 1;
            } else if (nums[mid] < nums[hi]) {
                hi = mid;
            } else {
                hi--;
            }
        }
        return nums[lo];
    }
}`,
      },
    ],
  },
  {
    pattern: "Binary Search on Answer",
    summary: "When the answer is monotonic (if X is feasible, all >= X or <= X are feasible), binary search the answer space and validate with a greedy helper.",
    problems: [
      {
        id: "binary_search-p14",
        title: "Q. Allocated minimum number of pages",
        url: "https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1",
        complexity: "O(N log(Sum)) Time / O(1) Space",
        hint: "If every student can read at most M pages, can we allocate all books to <= k students? Search M in [max(arr), sum(arr)].",
        approach: "If k > arr.length, return -1. Binary search M between max(arr) and sum(arr). Greedily assign contiguous books to the current student until adding the next book exceeds M, then start a new student. If students <= k, try smaller M.",
        code: `class Solution {
    public static int findPages(int[] arr, int k) {
        if (k > arr.length) return -1;
        int lo = 0, hi = 0;
        for (int pages : arr) {
            lo = Math.max(lo, pages);
            hi += pages;
        }
        int ans = hi;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (canAllocate(arr, k, mid)) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        return ans;
    }

    private static boolean canAllocate(int[] arr, int k, int maxPages) {
        int students = 1, cur = 0;
        for (int pages : arr) {
            if (cur + pages > maxPages) {
                students++;
                cur = pages;
                if (students > k) return false;
            } else {
                cur += pages;
            }
        }
        return true;
    }
}`,
      },
      {
        id: "binary_search-p15",
        title: "Q. Aggressive cows",
        url: "https://www.geeksforgeeks.org/problems/aggressive-cows/1",
        complexity: "O(N log N + N log(MaxDist)) Time / O(1) Space",
        hint: "Sort the stalls first, then binary search the minimum distance D in [1, max - min] to maximize D.",
        approach: "Sort stalls. Binary search D in [1, stalls[n - 1] - stalls[0]]. Greedily place the first cow at stalls[0] and each next cow at the earliest stall at least D away from the previous cow. If >= k cows fit, record D and search higher.",
        code: `class Solution {
    public static int aggressiveCows(int[] stalls, int k) {
        Arrays.sort(stalls);
        int lo = 1, hi = stalls[stalls.length - 1] - stalls[0];
        int ans = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (canPlace(stalls, k, mid)) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return ans;
    }

    private static boolean canPlace(int[] stalls, int k, int dist) {
        int cows = 1, last = stalls[0];
        for (int i = 1; i < stalls.length; i++) {
            if (stalls[i] - last >= dist) {
                cows++;
                last = stalls[i];
                if (cows == k) return true;
            }
        }
        return false;
    }
}`,
      },
      {
        id: "binary_search-p16",
        title: "Q. Koko Eating bananas",
        url: "https://leetcode.com/problems/koko-eating-bananas/description/",
        complexity: "O(N log(MaxPile)) Time / O(1) Space",
        hint: "Binary search the eating speed k in [1, max(piles)]; total hours for speed k is sum of ceil(pile / k).",
        approach: "Set lo = 1 and hi = max(piles). For each mid speed, sum (pile + mid - 1L) / mid across all piles using long to prevent overflow. If total hours <= h, record mid and try a slower speed (hi = mid - 1); otherwise lo = mid + 1.",
        code: `class Solution {
    public int minEatingSpeed(int[] piles, int h) {
        int lo = 1, hi = 0;
        for (int p : piles) hi = Math.max(hi, p);
        int ans = hi;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            long hours = 0;
            for (int p : piles) hours += (p + (long) mid - 1) / mid;
            if (hours <= h) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        return ans;
    }
}`,
      },
      {
        id: "binary_search-p17",
        title: "Q. Capacity To Ship Packages Within D Days",
        url: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/description/",
        complexity: "O(N log(Sum)) Time / O(1) Space",
        hint: "Search ship capacity C in [max(weights), sum(weights)] and greedily pack weights in order.",
        approach: "Initialize lo = max(weights) and hi = sum(weights). For each mid capacity, count how many days are needed by accumulating weights until adding the next exceeds mid. If days <= D, record mid and try smaller capacity.",
        code: `class Solution {
    public int shipWithinDays(int[] weights, int days) {
        int lo = 0, hi = 0;
        for (int w : weights) {
            lo = Math.max(lo, w);
            hi += w;
        }
        int ans = hi;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (neededDays(weights, mid) <= days) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        return ans;
    }

    private int neededDays(int[] weights, int cap) {
        int days = 1, cur = 0;
        for (int w : weights) {
            if (cur + w > cap) {
                days++;
                cur = w;
            } else {
                cur += w;
            }
        }
        return days;
    }
}`,
      },
    ],
  },
  {
    pattern: "Binary Search on Two Sorted Arrays",
    summary: "Binary search the partition cut on the smaller array so the left halves together contain the exact target count of elements.",
    problems: [
      {
        id: "binary_search-p18",
        title: "Q. Median of two sorted arrays",
        url: "https://leetcode.com/problems/median-of-two-sorted-arrays/",
        complexity: "O(log(min(M, N))) Time / O(1) Space",
        hint: "Partition the smaller array at i and the larger at j = (m + n + 1) / 2 - i so that l1 <= r2 and l2 <= r1.",
        approach: "Ensure nums1 is the smaller array. Binary search i in [0, m], setting j = (m + n + 1) / 2 - i. Use +/- Infinity sentinels for out-of-bounds edges. When l1 <= r2 and l2 <= r1, compute median from max(l1, l2) (and min(r1, r2) if even total).",
        code: `class Solution {
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        if (nums1.length > nums2.length) return findMedianSortedArrays(nums2, nums1);
        int m = nums1.length, n = nums2.length;
        int lo = 0, hi = m;
        while (lo <= hi) {
            int i = lo + (hi - lo) / 2;
            int j = (m + n + 1) / 2 - i;
            int l1 = (i == 0) ? Integer.MIN_VALUE : nums1[i - 1];
            int r1 = (i == m) ? Integer.MAX_VALUE : nums1[i];
            int l2 = (j == 0) ? Integer.MIN_VALUE : nums2[j - 1];
            int r2 = (j == n) ? Integer.MAX_VALUE : nums2[j];
            if (l1 <= r2 && l2 <= r1) {
                if ((m + n) % 2 == 1) return Math.max(l1, l2);
                return (Math.max(l1, l2) + Math.min(r1, r2)) / 2.0;
            } else if (l1 > r2) {
                hi = i - 1;
            } else {
                lo = i + 1;
            }
        }
        return 0.0;
    }
}`,
      },
      {
        id: "binary_search-p19",
        title: "Q. Kth element of two sorted arrays",
        url: "https://www.geeksforgeeks.org/problems/k-th-element-of-two-sorted-array1317/1",
        complexity: "O(log(min(M, N))) Time / O(1) Space",
        hint: "Choose i elements from a[] and j = k - i elements from b[], clamping i to [max(0, k - n), min(k, m)].",
        approach: "Ensure array a is shorter than b. Binary search i in [max(0, k - n), min(k, m)] with j = k - i. When l1 <= r2 and l2 <= r1, the kth element is max(l1, l2).",
        code: `class Solution {
    public int kthElement(int a[], int b[], int k) {
        if (a.length > b.length) return kthElement(b, a, k);
        int m = a.length, n = b.length;
        int lo = Math.max(0, k - n), hi = Math.min(k, m);
        while (lo <= hi) {
            int i = lo + (hi - lo) / 2;
            int j = k - i;
            int l1 = (i == 0) ? Integer.MIN_VALUE : a[i - 1];
            int r1 = (i == m) ? Integer.MAX_VALUE : a[i];
            int l2 = (j == 0) ? Integer.MIN_VALUE : b[j - 1];
            int r2 = (j == n) ? Integer.MAX_VALUE : b[j];
            if (l1 <= r2 && l2 <= r1) {
                return Math.max(l1, l2);
            } else if (l1 > r2) {
                hi = i - 1;
            } else {
                lo = i + 1;
            }
        }
        return -1;
    }
}`,
      },
    ],
  },
];

export const binarySearchPracticeTab = {
  id: "binary_searchPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "binary_searchPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
