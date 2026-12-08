import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "Fixed-Size Sliding Window",
    summary: "Maintain a window of constant length k by adding the incoming right element and removing the outgoing left element in O(1) per step.",
    problems: [
      {
        id: "sliding_window-p1",
        title: "Q. Maximum Sum Subarray of Size K",
        url: "https://www.geeksforgeeks.org/problems/max-sum-subarray-of-size-k5313/1",
        complexity: "O(N) Time / O(1) Space",
        hint: "Keep a running sum; once the window reaches size k, update the max and subtract arr[i - k + 1] before sliding.",
        approach: "Expand right pointer j, adding arr[j] to sum. When j - i + 1 == k, update maxSum = Math.max(maxSum, sum), subtract arr[i], and increment i.",
        code: `class Solution {
    public int maximumSumSubarray(int[] arr, int k) {
        int i = 0, sum = 0, maxSum = Integer.MIN_VALUE;
        for (int j = 0; j < arr.length; j++) {
            sum += arr[j];
            if (j - i + 1 == k) {
                maxSum = Math.max(maxSum, sum);
                sum -= arr[i];
                i++;
            }
        }
        return maxSum;
    }
}`,
      },
      {
        id: "sliding_window-p2",
        title: "Q. First Negative Number in Each Subarray of Size K",
        url: "https://www.geeksforgeeks.org/problems/first-negative-integer-in-every-window-of-size-k3345/1",
        complexity: "O(N) Time / O(K) Space",
        hint: "Store indices of negative elements in a queue; the front is always the first negative in the current window.",
        approach: "Push index j into a deque if arr[j] < 0. Once j - i + 1 == k, record arr[dq.peekFirst()] (or 0 if empty), and if dq.peekFirst() == i, pop it before incrementing i.",
        code: `class Solution {
    static List<Integer> firstNegInt(int arr[], int k) {
        List<Integer> res = new ArrayList<>();
        Deque<Integer> dq = new ArrayDeque<>();
        int i = 0;
        for (int j = 0; j < arr.length; j++) {
            if (arr[j] < 0) dq.offerLast(j);
            if (j - i + 1 == k) {
                res.add(dq.isEmpty() ? 0 : arr[dq.peekFirst()]);
                if (!dq.isEmpty() && dq.peekFirst() == i) dq.pollFirst();
                i++;
            }
        }
        return res;
    }
}`,
      },
      {
        id: "sliding_window-p3",
        title: "Q. Chocolate Distribution Problem",
        url: "https://www.geeksforgeeks.org/problems/chocolate-distribution-problem3825/1",
        complexity: "O(N log N) Time / O(1) Space",
        hint: "Sort the packet sizes first so that any m packets with minimum difference must be contiguous.",
        approach: "Sort the ArrayList. Slide a fixed window of size m across the sorted array and minimize arr.get(i + m - 1) - arr.get(i).",
        code: `class Solution {
    public int findMinDiff(ArrayList<Integer> arr, int m) {
        Collections.sort(arr);
        int ans = Integer.MAX_VALUE;
        for (int i = 0; i + m - 1 < arr.size(); i++) {
            ans = Math.min(ans, arr.get(i + m - 1) - arr.get(i));
        }
        return ans;
    }
}`,
      },
      {
        id: "sliding_window-p4",
        title: "Q. Count Occurrences of Anagrams",
        url: "https://www.geeksforgeeks.org/problems/count-occurences-of-anagrams5839/1",
        complexity: "O(N) Time / O(1) Space",
        hint: "Maintain a frequency array of size 26 and a count of distinct characters still needed to match pat.",
        approach: "Count frequencies of pat and set needed = distinct characters in pat. As j enters the window, decrement freq[txt[j]] (if it hits 0, decrement needed). When window size equals pat.length(), if needed == 0 increment ans, then restore txt[i] as i slides forward.",
        code: `class Solution {
    int search(String pat, String txt) {
        int[] freq = new int[26];
        int needed = 0;
        for (char c : pat.toCharArray()) {
            if (freq[c - 'a'] == 0) needed++;
            freq[c - 'a']++;
        }
        int i = 0, ans = 0, k = pat.length();
        for (int j = 0; j < txt.length(); j++) {
            int r = txt.charAt(j) - 'a';
            freq[r]--;
            if (freq[r] == 0) needed--;
            if (j - i + 1 == k) {
                if (needed == 0) ans++;
                int l = txt.charAt(i) - 'a';
                if (freq[l] == 0) needed++;
                freq[l]++;
                i++;
            }
        }
        return ans;
    }
}`,
      },
      {
        id: "sliding_window-p5",
        title: "Q. Sliding Window Maximum",
        url: "https://leetcode.com/problems/sliding-window-maximum/description/",
        complexity: "O(N) Time / O(K) Space",
        hint: "Use a monotonically decreasing deque of indices so the front always holds the maximum in the current window.",
        approach: "For each index j, pop indices from the back while nums[dq.peekLast()] <= nums[j], then push j. Remove the front if it equals j - k (out of window). Once j >= k - 1, record nums[dq.peekFirst()].",
        code: `class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
        int[] ans = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();
        for (int j = 0; j < n; j++) {
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[j]) {
                dq.pollLast();
            }
            dq.offerLast(j);
            if (dq.peekFirst() <= j - k) {
                dq.pollFirst();
            }
            if (j >= k - 1) {
                ans[j - k + 1] = nums[dq.peekFirst()];
            }
        }
        return ans;
    }
}`,
      },
    ],
  },
  {
    pattern: "Variable-Size Sliding Window",
    summary: "Expand the right pointer to satisfy a condition, then shrink the left pointer as much as possible (for shortest) or until valid again (for longest).",
    problems: [
      {
        id: "sliding_window-p6",
        title: "Q. Smallest subarray with sum greater than x",
        url: "https://www.geeksforgeeks.org/problems/smallest-subarray-with-sum-greater-than-x5651/1?itm_source=geeksforgeeks&itm_medium=article&itm_campaign=bottom_sticky_on_article",
        complexity: "O(N) Time / O(1) Space",
        hint: "All array elements are positive, so once sum > x, shrink from the left to find the minimal length ending at j.",
        approach: "Add arr[j] to sum. While sum > x, update minLen = Math.min(minLen, j - i + 1), subtract arr[i], and advance i. Return 0 if no valid subarray was found.",
        code: `class Solution {
    public static int smallestSubWithSum(int x, int[] arr) {
        int i = 0, sum = 0, minLen = Integer.MAX_VALUE;
        for (int j = 0; j < arr.length; j++) {
            sum += arr[j];
            while (sum > x) {
                minLen = Math.min(minLen, j - i + 1);
                sum -= arr[i++];
            }
        }
        return minLen == Integer.MAX_VALUE ? 0 : minLen;
    }
}`,
      },
      {
        id: "sliding_window-p7",
        title: "Q. Longest Substring with K unique Elements",
        url: "https://www.geeksforgeeks.org/problems/longest-k-unique-characters-substring0853/1",
        complexity: "O(N) Time / O(K) Space",
        hint: "Track character counts in a map; when map.size() > k, shrink from the left until map.size() <= k.",
        approach: "Expand j and increment freq[s.charAt(j)]. While distinct count > k, decrement freq[s.charAt(i)] (removing when 0) and advance i. Whenever distinct count == k, update maxLen.",
        code: `class Solution {
    public int longestkSubstr(String s, int k) {
        Map<Character, Integer> freq = new HashMap<>();
        int i = 0, ans = -1;
        for (int j = 0; j < s.length(); j++) {
            char c = s.charAt(j);
            freq.put(c, freq.getOrDefault(c, 0) + 1);
            while (freq.size() > k) {
                char left = s.charAt(i++);
                int cnt = freq.get(left) - 1;
                if (cnt == 0) freq.remove(left);
                else freq.put(left, cnt);
            }
            if (freq.size() == k) {
                ans = Math.max(ans, j - i + 1);
            }
        }
        return ans;
    }
}`,
      },
      {
        id: "sliding_window-p8",
        title: "Q. Longest Substring without repeating elements",
        url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Store the last seen index of each character so the left pointer can jump directly past any duplicate.",
        approach: "Maintain an int[128] array lastIdx initialized to -1. For each index j, set i = Math.max(i, lastIdx[c] + 1), update lastIdx[c] = j, and maximize j - i + 1.",
        code: `class Solution {
    public int lengthOfLongestSubstring(String s) {
        int[] lastIdx = new int[128];
        Arrays.fill(lastIdx, -1);
        int i = 0, ans = 0;
        for (int j = 0; j < s.length(); j++) {
            char c = s.charAt(j);
            i = Math.max(i, lastIdx[c] + 1);
            lastIdx[c] = j;
            ans = Math.max(ans, j - i + 1);
        }
        return ans;
    }
}`,
      },
      {
        id: "sliding_window-p9",
        title: "Q. Minimum Window Substring",
        url: "https://leetcode.com/problems/minimum-window-substring/description/",
        complexity: "O(N + M) Time / O(1) Space",
        hint: "Track how many required characters are still missing; once missing == 0, shrink from the left while keeping missing == 0.",
        approach: "Build a frequency table for t and count total characters needed = t.length(). Expand j: if need[c] > 0 decrement needed, and always decrement need[c]. When needed == 0, shrink i while need[s[i]] < 0, update the best window, then advance i past a required character.",
        code: `class Solution {
    public String minWindow(String s, String t) {
        if (s.length() < t.length()) return "";
        int[] need = new int[128];
        for (char c : t.toCharArray()) need[c]++;
        int needed = t.length(), i = 0, bestStart = 0, bestLen = Integer.MAX_VALUE;
        for (int j = 0; j < s.length(); j++) {
            char c = s.charAt(j);
            if (need[c] > 0) needed--;
            need[c]--;
            while (needed == 0) {
                if (j - i + 1 < bestLen) {
                    bestLen = j - i + 1;
                    bestStart = i;
                }
                char left = s.charAt(i++);
                need[left]++;
                if (need[left] > 0) needed++;
            }
        }
        return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestStart, bestStart + bestLen);
    }
}`,
      },
    ],
  },
  {
    pattern: "Two Pointers",
    summary: "Use two converging, fast/slow, or Dutch-National-Flag pointers to eliminate nested loops and achieve O(N) time with O(1) extra space.",
    problems: [
      {
        id: "sliding_window-p10",
        title: "Q. Container with Most Water",
        url: "https://leetcode.com/problems/container-with-most-water/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Start at both ends; always move the pointer with the shorter vertical line inward.",
        approach: "Set l = 0, r = height.length - 1. Compute area = (r - l) * min(height[l], height[r]), update maxArea, and advance whichever side is shorter because moving the taller side can never increase the limiting height.",
        code: `class Solution {
    public int maxArea(int[] height) {
        int l = 0, r = height.length - 1, ans = 0;
        while (l < r) {
            int h = Math.min(height[l], height[r]);
            ans = Math.max(ans, h * (r - l));
            if (height[l] < height[r]) l++;
            else r--;
        }
        return ans;
    }
}`,
      },
      {
        id: "sliding_window-p11",
        title: "Q. Trapping Rainwater",
        url: "https://leetcode.com/problems/trapping-rain-water/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Track leftMax and rightMax from both ends; the shorter side determines the trapped water at that pointer.",
        approach: "Use l = 0, r = n - 1, leftMax = 0, rightMax = 0. If height[l] <= height[r], update leftMax and add leftMax - height[l] before l++; otherwise update rightMax and add rightMax - height[r] before r--.",
        code: `class Solution {
    public int trap(int[] height) {
        int l = 0, r = height.length - 1;
        int leftMax = 0, rightMax = 0, water = 0;
        while (l < r) {
            if (height[l] <= height[r]) {
                leftMax = Math.max(leftMax, height[l]);
                water += leftMax - height[l];
                l++;
            } else {
                rightMax = Math.max(rightMax, height[r]);
                water += rightMax - height[r];
                r--;
            }
        }
        return water;
    }
}`,
      },
      {
        id: "sliding_window-p12",
        title: "Q. Find Pair with a given sum in sorted Array",
        url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Start l at 0 and r at n - 1; if sum < target move l++, if sum > target move r--.",
        approach: "Since the array is sorted, compare numbers[l] + numbers[r] with target. Return 1-based indices {l + 1, r + 1} on match, increment l if too small, or decrement r if too large.",
        code: `class Solution {
    public int[] twoSum(int[] numbers, int target) {
        int l = 0, r = numbers.length - 1;
        while (l < r) {
            int sum = numbers[l] + numbers[r];
            if (sum == target) return new int[]{l + 1, r + 1};
            if (sum < target) l++;
            else r--;
        }
        return new int[]{-1, -1};
    }
}`,
      },
      {
        id: "sliding_window-p13",
        title: "Q. Remove Duplicates from Sorted Array",
        url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Use a slow write pointer k and a fast read pointer i; write whenever nums[i] != nums[k - 1].",
        approach: "Initialize k = 1. Loop i from 1 to n - 1; whenever nums[i] != nums[k - 1], copy nums[i] into nums[k++] and return k.",
        code: `class Solution {
    public int removeDuplicates(int[] nums) {
        if (nums.length == 0) return 0;
        int k = 1;
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] != nums[k - 1]) {
                nums[k++] = nums[i];
            }
        }
        return k;
    }
}`,
      },
      {
        id: "sliding_window-p14",
        title: "Q. Maximum Consecutive ones",
        url: "https://leetcode.com/problems/max-consecutive-ones/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Reset the current streak to 0 whenever you see a 0; otherwise increment and track the maximum.",
        approach: "Scan the array once, incrementing cur when num == 1 and resetting cur = 0 when num == 0, updating ans = Math.max(ans, cur) at each step.",
        code: `class Solution {
    public int findMaxConsecutiveOnes(int[] nums) {
        int cur = 0, ans = 0;
        for (int num : nums) {
            if (num == 1) {
                cur++;
                ans = Math.max(ans, cur);
            } else {
                cur = 0;
            }
        }
        return ans;
    }
}`,
      },
      {
        id: "sliding_window-p15",
        title: "Q. Sort Colors",
        url: "https://leetcode.com/problems/sort-colors/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Use Dutch National Flag (low, mid, high) to partition 0s to the left, 1s in the middle, and 2s to the right.",
        approach: "Initialize low = 0, mid = 0, high = n - 1. While mid <= high: if nums[mid] == 0 swap(low++, mid++); else if nums[mid] == 1 mid++; else swap(mid, high--) without incrementing mid.",
        code: `class Solution {
    public void sortColors(int[] nums) {
        int low = 0, mid = 0, high = nums.length - 1;
        while (mid <= high) {
            if (nums[mid] == 0) {
                swap(nums, low++, mid++);
            } else if (nums[mid] == 1) {
                mid++;
            } else {
                swap(nums, mid, high--);
            }
        }
    }

    private void swap(int[] nums, int i, int j) {
        int tmp = nums[i];
        nums[i] = nums[j];
        nums[j] = tmp;
    }
}`,
      },
      {
        id: "sliding_window-p16",
        title: "Q. Separate Black and White Balls",
        url: "https://leetcode.com/problems/separate-black-and-white-balls/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Each '0' (white ball) must swap past every '1' (black ball) currently to its left.",
        approach: "Scan left to right counting ones seen so far. Whenever you encounter a '0', add ones to the total swap count (using long).",
        code: `class Solution {
    public long minimumSteps(String s) {
        long swaps = 0, ones = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '1') {
                ones++;
            } else {
                swaps += ones;
            }
        }
        return swaps;
    }
}`,
      },
    ],
  },
];

export const slidingWindowPracticeTab = {
  id: "sliding_windowPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "sliding_windowPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
