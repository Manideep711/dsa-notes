import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "Two-Pointer Reversal & Palindrome Checks",
    summary: "Use left/right pointers to compare or swap characters in place without creating extra intermediate strings.",
    problems: [
      {
        id: "str-p1",
        title: "Q. Check if a string is pallindrome",
        url: "https://www.geeksforgeeks.org/problems/palindrome-string0817/1",
        complexity: "O(N) Time / O(1) Space",
        hint: "Compare characters from both ends moving inward; a single mismatch proves it is not a palindrome.",
        approach: "Initialize left = 0 and right = s.length() - 1. While left < right, if s.charAt(left) != s.charAt(right) return false; otherwise move left++ and right--.",
        code: `class Solution {
    boolean isPalindrome(String s) {
        int left = 0, right = s.length() - 1;
        while (left < right) {
            if (s.charAt(left) != s.charAt(right)) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
}`,
      },
      {
        id: "str-p2",
        title: "Q. Reverse words in a String",
        url: "https://leetcode.com/problems/reverse-words-in-a-string/description/",
        complexity: "O(N) Time / O(N) Space",
        hint: "Scan from the end of the string, skip trailing spaces, extract each word's [start, end] range, and append to a StringBuilder.",
        approach: "Walk backward with index i from s.length() - 1. Skip spaces, mark the word end, scan backward to find the word start, and append s.substring(i + 1, end + 1) separated by a single space.",
        code: `class Solution {
    public String reverseWords(String s) {
        StringBuilder sb = new StringBuilder();
        int i = s.length() - 1;
        while (i >= 0) {
            while (i >= 0 && s.charAt(i) == ' ') i--;
            if (i < 0) break;
            int end = i;
            while (i >= 0 && s.charAt(i) != ' ') i--;
            if (sb.length() > 0) sb.append(' ');
            sb.append(s, i + 1, end + 1);
        }
        return sb.toString();
    }
}`,
      },
      {
        id: "str-p3",
        title: "Q. Reverse Words in a String -iii",
        url: "https://leetcode.com/problems/reverse-words-in-a-string-iii/",
        complexity: "O(N) Time / O(N) Space",
        hint: "Convert the string to a char[] and reverse each contiguous non-space word segment using a two-pointer helper.",
        approach: "Convert s to a char array. Track start = 0 and whenever index i hits a space or i == n, reverse the subarray [start, i - 1] and set start = i + 1.",
        code: `class Solution {
    public String reverseWords(String s) {
        char[] arr = s.toCharArray();
        int start = 0;
        for (int i = 0; i <= arr.length; i++) {
            if (i == arr.length || arr[i] == ' ') {
                reverse(arr, start, i - 1);
                start = i + 1;
            }
        }
        return new String(arr);
    }

    private void reverse(char[] arr, int l, int r) {
        while (l < r) {
            char tmp = arr[l];
            arr[l] = arr[r];
            arr[r] = tmp;
            l++;
            r--;
        }
    }
}`,
      },
    ],
  },
  {
    pattern: "Frequency Array & Sliding Window Anagrams",
    summary: "Use fixed int[26] (or int[128]) frequency arrays to compare character counts, build palindromes, or slide a fixed window.",
    problems: [
      {
        id: "str-p4",
        title: "Q. Check if two strings are anagram",
        url: "https://www.geeksforgeeks.org/problems/anagram-1587115620/1",
        complexity: "O(N) Time / O(1) Space",
        hint: "Increment counts for characters in s1 and decrement for characters in s2 using an int[26] array.",
        approach: "If lengths differ, return false. Otherwise, add 1 for s1.charAt(i) - 'a' and subtract 1 for s2.charAt(i) - 'a' in a single loop, then verify all 26 buckets are zero.",
        code: `class Solution {
    public static boolean areAnagrams(String s1, String s2) {
        if (s1.length() != s2.length()) return false;
        int[] freq = new int[26];
        for (int i = 0; i < s1.length(); i++) {
            freq[s1.charAt(i) - 'a']++;
            freq[s2.charAt(i) - 'a']--;
        }
        for (int count : freq) {
            if (count != 0) return false;
        }
        return true;
    }
}`,
      },
      {
        id: "str-p5",
        title: "Q. Longest Pallindrome",
        url: "https://leetcode.com/problems/longest-palindrome/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Every pair of identical characters can sit on opposite sides of the palindrome, and at most one odd-count character can sit in the center.",
        approach: "Count character frequencies in int[128]. Add (count / 2) * 2 for every character, and if any character had an odd count, add 1 at the end for the center character.",
        code: `class Solution {
    public int longestPalindrome(String s) {
        int[] freq = new int[128];
        for (char c : s.toCharArray()) {
            freq[c]++;
        }
        int length = 0;
        boolean hasOdd = false;
        for (int count : freq) {
            length += (count / 2) * 2;
            if (count % 2 == 1) hasOdd = true;
        }
        return hasOdd ? length + 1 : length;
    }
}`,
      },
      {
        id: "str-p6",
        title: "Q. Find all Anagrams",
        url: "https://leetcode.com/problems/find-all-anagrams-in-a-string/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Maintain a fixed-size sliding window of length p.length() over s and compare two int[26] frequency arrays.",
        approach: "Build pFreq for p and slide a window across s: add s.charAt(i) to winFreq, and once i >= p.length(), remove s.charAt(i - p.length()). Whenever Arrays.equals(pFreq, winFreq), record start index i - p.length() + 1.",
        code: `import java.util.*;

class Solution {
    public List<Integer> findAnagrams(String s, String p) {
        List<Integer> res = new ArrayList<>();
        if (s.length() < p.length()) return res;
        int[] pFreq = new int[26];
        int[] winFreq = new int[26];
        for (char c : p.toCharArray()) pFreq[c - 'a']++;
        int k = p.length();
        for (int i = 0; i < s.length(); i++) {
            winFreq[s.charAt(i) - 'a']++;
            if (i >= k) {
                winFreq[s.charAt(i - k) - 'a']--;
            }
            if (i >= k - 1 && Arrays.equals(pFreq, winFreq)) {
                res.add(i - k + 1);
            }
        }
        return res;
    }
}`,
      },
      {
        id: "str-p7",
        title: "Q. K-Anagrams",
        url: "https://www.geeksforgeeks.org/problems/check-if-two-strings-are-k-anagrams-or-not/1",
        complexity: "O(N) Time / O(1) Space",
        hint: "Count the surplus characters in s1 that do not appear in s2; each surplus character requires 1 replacement.",
        approach: "If s1.length() != s2.length(), return false. Increment freq for s1, decrement for s2, and sum all positive entries in freq; return true if that sum is <= k.",
        code: `class Solution {
    boolean areKAnagrams(String s1, String s2, int k) {
        if (s1.length() != s2.length()) return false;
        int[] freq = new int[26];
        for (int i = 0; i < s1.length(); i++) {
            freq[s1.charAt(i) - 'a']++;
            freq[s2.charAt(i) - 'a']--;
        }
        int changes = 0;
        for (int count : freq) {
            if (count > 0) changes += count;
        }
        return changes <= k;
    }
}`,
      },
    ],
  },
  {
    pattern: "Character Mapping & Encoding",
    summary: "Map characters to values or paired characters using direct lookup arrays to validate bijections or decode symbols in O(N).",
    problems: [
      {
        id: "str-p8",
        title: "Q. Roman to Integer",
        url: "https://leetcode.com/problems/roman-to-integer/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "If a numeral is smaller than the numeral immediately to its right (like I before V), subtract it; otherwise add it.",
        approach: "Scan from left to right. Map each Roman character to its integer value; if i + 1 < n and val(s[i]) < val(s[i + 1]), subtract val(s[i]) from total, else add it.",
        code: `class Solution {
    public int romanToInt(String s) {
        int total = 0;
        for (int i = 0; i < s.length(); i++) {
            int curr = valueOf(s.charAt(i));
            if (i + 1 < s.length() && curr < valueOf(s.charAt(i + 1))) {
                total -= curr;
            } else {
                total += curr;
            }
        }
        return total;
    }

    private int valueOf(char c) {
        switch (c) {
            case 'I': return 1;
            case 'V': return 5;
            case 'X': return 10;
            case 'L': return 50;
            case 'C': return 100;
            case 'D': return 500;
            case 'M': return 1000;
            default: return 0;
        }
    }
}`,
      },
      {
        id: "str-p9",
        title: "Q. Isomorphic String checker",
        url: "https://leetcode.com/problems/isomorphic-strings/description/",
        complexity: "O(N) Time / O(1) Space",
        hint: "A one-to-one mapping requires checking both s -> t and t -> s (or comparing last-seen indices of both characters).",
        approach: "Maintain two int[256] arrays storing the last seen index + 1 for characters in s and t. If lastS[c1] != lastT[c2] at any position i, the bijection is violated; otherwise update both to i + 1.",
        code: `class Solution {
    public boolean isIsomorphic(String s, String t) {
        int[] lastS = new int[256];
        int[] lastT = new int[256];
        for (int i = 0; i < s.length(); i++) {
            char c1 = s.charAt(i), c2 = t.charAt(i);
            if (lastS[c1] != lastT[c2]) return false;
            lastS[c1] = i + 1;
            lastT[c2] = i + 1;
        }
        return true;
    }
}`,
      },
    ],
  },
  {
    pattern: "KMP Prefix Function (LPS Array)",
    summary: "Precompute the Longest Proper Prefix which is also Suffix (LPS) array to avoid re-scanning matched text characters on a mismatch.",
    problems: [
      {
        id: "str-p10",
        title: "KMP Algorithm",
        url: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/description/",
        complexity: "O(N + M) Time / O(M) Space",
        hint: "When needle[j] mismatches haystack[i], fall back j to lps[j - 1] instead of resetting j to 0 and backing up i.",
        approach: "Build the LPS array of length M for needle in O(M). Then scan haystack with i and needle with j: on match advance both; when j == M return i - M; on mismatch fall back j = lps[j - 1] if j > 0 else i++.",
        code: `class Solution {
    public int strStr(String haystack, String needle) {
        int n = haystack.length(), m = needle.length();
        if (m == 0) return 0;
        int[] lps = buildLps(needle);
        int i = 0, j = 0;
        while (i < n) {
            if (haystack.charAt(i) == needle.charAt(j)) {
                i++;
                j++;
                if (j == m) return i - m;
            } else if (j > 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
        return -1;
    }

    private int[] buildLps(String pat) {
        int[] lps = new int[pat.length()];
        int len = 0, i = 1;
        while (i < pat.length()) {
            if (pat.charAt(i) == pat.charAt(len)) {
                lps[i++] = ++len;
            } else if (len > 0) {
                len = lps[len - 1];
            } else {
                lps[i++] = 0;
            }
        }
        return lps;
    }
}`,
      },
    ],
  },
];

export const stringsPracticeTab = {
  id: "stringsPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "stringsPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
