import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "Frequency Map & Complement Lookup",
    summary: "Store element counts in a HashMap to check containment with duplicates or count pairs summing to target in O(N) time.",
    problems: [
      {
        id: "hash-p1",
        title: "Q. Check if an array is subset of another array",
        url: "https://www.geeksforgeeks.org/problems/array-subset-of-another-array2317/1",
        complexity: "O(N + M) Time / O(N) Space",
        hint: "Count frequencies of array a[] in a HashMap, then decrement for each element of b[] (watching out for duplicates).",
        approach: "Insert all elements of a[] into a frequency HashMap. Iterate over b[]: if an element is missing or its count is 0, return false; otherwise decrement its count by 1.",
        code: `import java.util.*;

class Solution {
    public boolean isSubset(int[] a, int[] b) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : a) {
            freq.put(x, freq.getOrDefault(x, 0) + 1);
        }
        for (int y : b) {
            int count = freq.getOrDefault(y, 0);
            if (count == 0) return false;
            freq.put(y, count - 1);
        }
        return true;
    }
}`,
      },
      {
        id: "hash-p2",
        title: "Q. Count Pairs with given sum",
        url: "https://www.geeksforgeeks.org/problems/count-pairs-with-given-sum5022/1",
        complexity: "O(N) Time / O(N) Space",
        hint: "For each element x, add the frequency of (target - x) seen so far before inserting x into the map.",
        approach: "Maintain a HashMap of frequencies of elements visited so far. At each element x, add map.getOrDefault(target - x, 0) to the pair count, then increment x's frequency in the map.",
        code: `import java.util.*;

class Solution {
    int countPairs(int[] arr, int target) {
        Map<Integer, Integer> freq = new HashMap<>();
        int pairs = 0;
        for (int x : arr) {
            pairs += freq.getOrDefault(target - x, 0);
            freq.put(x, freq.getOrDefault(x, 0) + 1);
        }
        return pairs;
    }
}`,
      },
    ],
  },
  {
    pattern: "Prefix Sum + HashMap (K-Sum Subarrays)",
    summary: "If prefixSum[j] - prefixSum[i] == k, then subarray (i+1..j) sums to k. Store earliest index for longest length, or frequency for total count.",
    problems: [
      {
        id: "hash-p3",
        title: "Q. Find the starting and ending index of K sum subarray",
        url: "https://www.geeksforgeeks.org/problems/subarray-with-given-sum-1587115621/1",
        complexity: "O(N) Time / O(1) Space",
        hint: "Since all array elements are non-negative here, a sliding window expands right and shrinks left whenever sum > target.",
        approach: "Maintain a window [left, right] with running sum. Add arr[right], and while sum > target && left <= right subtract arr[left++]. If sum == target, return 1-based indices [left + 1, right + 1].",
        code: `import java.util.*;

class Solution {
    static ArrayList<Integer> subarraySum(int[] arr, int target) {
        int left = 0, sum = 0;
        for (int right = 0; right < arr.length; right++) {
            sum += arr[right];
            while (sum > target && left < right) {
                sum -= arr[left++];
            }
            if (sum == target) {
                return new ArrayList<>(Arrays.asList(left + 1, right + 1));
            }
        }
        return new ArrayList<>(Collections.singletonList(-1));
    }
}`,
      },
      {
        id: "hash-p4",
        title: "Q. Find the maximum length subarray with K sum",
        url: "https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1?itm_source=geeksforgeeks&itm_medium=article&itm_campaign=bottom_sticky_on_article",
        complexity: "O(N) Time / O(N) Space",
        hint: "Because the array can contain negative numbers and zeros, store only the first occurrence of each prefix sum in a HashMap.",
        approach: "Seed map with (0, -1). As you accumulate sum, check if (sum - k) exists in the map to update maxLen = Math.max(maxLen, i - map.get(sum - k)). Only insert sum into the map if it is not already present.",
        code: `import java.util.*;

class Solution {
    public int longestSubarray(int[] arr, int k) {
        Map<Integer, Integer> firstIdx = new HashMap<>();
        firstIdx.put(0, -1);
        int sum = 0, maxLen = 0;
        for (int i = 0; i < arr.length; i++) {
            sum += arr[i];
            if (firstIdx.containsKey(sum - k)) {
                maxLen = Math.max(maxLen, i - firstIdx.get(sum - k));
            }
            firstIdx.putIfAbsent(sum, i);
        }
        return maxLen;
    }
}`,
      },
      {
        id: "hash-p5",
        title: "Q. Count the total subarrays with sum K",
        url: "https://leetcode.com/problems/subarray-sum-equals-k/description/",
        complexity: "O(N) Time / O(N) Space",
        hint: "Instead of storing the first index of each prefix sum, store how many times each prefix sum has occurred.",
        approach: "Seed freqMap with (0, 1). For each element, update prefix sum, add freqMap.getOrDefault(sum - k, 0) to count, and then increment freqMap for sum.",
        code: `import java.util.*;

class Solution {
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        freq.put(0, 1);
        int sum = 0, count = 0;
        for (int num : nums) {
            sum += num;
            count += freq.getOrDefault(sum - k, 0);
            freq.put(sum, freq.getOrDefault(sum, 0) + 1);
        }
        return count;
    }
}`,
      },
    ],
  },
  {
    pattern: "Prefix Modulo, Transformation & HashSet Sequences",
    summary: "Normalize remainders with ((sum % k) + k) % k, convert 0s to -1s to reuse K-sum = 0, or use a HashSet to start O(N) sequence streaks.",
    problems: [
      {
        id: "hash-p6",
        title: "Q. Longest subarray with sum divisible by K",
        url: "https://www.geeksforgeeks.org/problems/longest-subarray-with-sum-divisible-by-k1259/1?itm_source=geeksforgeeks&itm_medium=article&itm_campaign=bottom_sticky_on_article",
        complexity: "O(N) Time / O(min(N, K)) Space",
        hint: "Two prefix sums with the same remainder modulo k have a difference divisible by k. Normalize negative remainders into [0, k - 1].",
        approach: "Seed firstRem with (0, -1). Maintain running sum and compute rem = ((sum % k) + k) % k. If rem is already in the map, update maxLen = Math.max(maxLen, i - firstRem.get(rem)); otherwise store (rem, i).",
        code: `import java.util.*;

class Solution {
    int longestSubarrayDivK(int[] arr, int k) {
        Map<Integer, Integer> firstRem = new HashMap<>();
        firstRem.put(0, -1);
        long sum = 0;
        int maxLen = 0;
        for (int i = 0; i < arr.length; i++) {
            sum += arr[i];
            int rem = (int) (((sum % k) + k) % k);
            if (firstRem.containsKey(rem)) {
                maxLen = Math.max(maxLen, i - firstRem.get(rem));
            } else {
                firstRem.put(rem, i);
            }
        }
        return maxLen;
    }
}`,
      },
      {
        id: "hash-p7",
        title: "Q. Longest increasing consecutive subsequence",
        url: "https://leetcode.com/problems/longest-consecutive-sequence/description/",
        complexity: "O(N) Time / O(N) Space",
        hint: "Put all numbers in a HashSet and only start counting upward from x when (x - 1) is NOT in the set.",
        approach: "Add all elements to a HashSet. Iterate over the set: if !set.contains(num - 1), num is the start of a consecutive streak; count upward while set.contains(curr + 1) and track the maximum streak length.",
        code: `import java.util.*;

class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> set = new HashSet<>();
        for (int num : nums) set.add(num);
        int longest = 0;
        for (int num : set) {
            if (!set.contains(num - 1)) {
                int curr = num;
                int streak = 1;
                while (set.contains(curr + 1)) {
                    curr++;
                    streak++;
                }
                longest = Math.max(longest, streak);
            }
        }
        return longest;
    }
}`,
      },
      {
        id: "hash-p8",
        title: "Q. Largest subarray with equal number of 0s and 1s",
        url: "https://www.geeksforgeeks.org/problems/largest-subarray-of-0s-and-1s/1?itm_source=geeksforgeeks&itm_medium=article&itm_campaign=bottom_sticky_on_article",
        complexity: "O(N) Time / O(N) Space",
        hint: "Treat every 0 as -1; then equal numbers of 0s and 1s means the subarray sum is 0.",
        approach: "Seed a HashMap with (0, -1). Accumulate sum by adding +1 for 1 and -1 for 0. Whenever sum has been seen before at index prev, update maxLen = Math.max(maxLen, i - prev); otherwise store (sum, i).",
        code: `import java.util.*;

class Solution {
    public int maxLen(int[] arr) {
        Map<Integer, Integer> firstIdx = new HashMap<>();
        firstIdx.put(0, -1);
        int sum = 0, maxLen = 0;
        for (int i = 0; i < arr.length; i++) {
            sum += (arr[i] == 1 ? 1 : -1);
            if (firstIdx.containsKey(sum)) {
                maxLen = Math.max(maxLen, i - firstIdx.get(sum));
            } else {
                firstIdx.put(sum, i);
            }
        }
        return maxLen;
    }
}`,
      },
    ],
  },
];

export const hashingPracticeTab = {
  id: "hashingPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "hashingPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
