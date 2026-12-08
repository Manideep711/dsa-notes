import React from "react";
import { tokens } from "../../../../tokens";
import { PatternProblems } from "../../../../PatternProblems";

const GROUPS = [
  {
    pattern: "Top-K & Frequency Heap",
    summary: "Count frequencies in a HashMap/array and use a size-K Min-Heap (or Max-Heap) to extract the most frequent items in O(N log K).",
    problems: [
      {
        id: "heaps-p1",
        title: "Q. Top K Frequent Elements",
        url: "https://leetcode.com/problems/top-k-frequent-elements/description/",
        complexity: "O(N log K) Time / O(N) Space",
        hint: "Keep a Min-Heap of size K ordered by frequency so the least frequent among the top K is evicted first.",
        approach: "Build a frequency map of nums. Push each unique key into a Min-Heap ordered by freq.get(key); whenever heap.size() > k, poll the smallest frequency. Extract the remaining k elements into the result array.",
        code: `class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int n : nums) freq.put(n, freq.getOrDefault(n, 0) + 1);

        PriorityQueue<Integer> pq = new PriorityQueue<>((a, b) -> freq.get(a) - freq.get(b));
        for (int key : freq.keySet()) {
            pq.offer(key);
            if (pq.size() > k) pq.poll();
        }

        int[] res = new int[k];
        for (int i = 0; i < k; i++) res[i] = pq.poll();
        return res;
    }
}`,
      },
      {
        id: "heaps-p2",
        title: "Q. Sort Characters by frequency",
        url: "https://leetcode.com/problems/sort-characters-by-frequency/description/",
        complexity: "O(N log U) Time / O(N) Space",
        hint: "Use a Max-Heap ordered by character count and append each character freq times.",
        approach: "Count character frequencies in a map. Push all unique characters into a Max-Heap ordered by descending frequency. Poll each character and append it to a StringBuilder count times.",
        code: `class Solution {
    public String frequencySort(String s) {
        Map<Character, Integer> freq = new HashMap<>();
        for (char c : s.toCharArray()) freq.put(c, freq.getOrDefault(c, 0) + 1);

        PriorityQueue<Character> pq = new PriorityQueue<>((a, b) -> freq.get(b) - freq.get(a));
        pq.addAll(freq.keySet());

        StringBuilder sb = new StringBuilder();
        while (!pq.isEmpty()) {
            char c = pq.poll();
            int count = freq.get(c);
            for (int i = 0; i < count; i++) sb.append(c);
        }
        return sb.toString();
    }
}`,
      },
    ],
  },
  {
    pattern: "Greedy Scheduling & Merge Cost (Min/Max Heap)",
    summary: "Always pick the current minimum-cost pair or maximum-profit/frequency eligible item using a PriorityQueue.",
    problems: [
      {
        id: "heaps-p3",
        title: "Q. Connect N ropes with Minimum cost",
        url: "https://www.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1",
        complexity: "O(N log N) Time / O(N) Space",
        hint: "Repeatedly merge the two shortest ropes (Huffman coding greedy choice).",
        approach: "Insert all rope lengths into a Min-Heap. While size > 1, poll the two smallest ropes, add their sum to totalCost, and push the combined rope back into the Min-Heap.",
        code: `class Solution {
    public int minCost(int[] arr) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int x : arr) pq.offer(x);
        int cost = 0;
        while (pq.size() > 1) {
            int first = pq.poll();
            int second = pq.poll();
            int sum = first + second;
            cost += sum;
            pq.offer(sum);
        }
        return cost;
    }
}`,
      },
      {
        id: "heaps-p4",
        title: "Q. Task Scheduler",
        url: "https://leetcode.com/problems/task-scheduler/description/?envType=daily-question&envId=2024-03-19",
        complexity: "O(N) Time / O(1) Space",
        hint: "Always schedule the highest-frequency available tasks first, or use a Max-Heap + cooldown queue of size n+1 cycles.",
        approach: "Count frequencies of the 26 tasks and push non-zero counts into a Max-Heap. In each cycle of length n + 1, pop up to n + 1 tasks, decrement their counts, and re-insert any with remaining count > 0. Add (pq.isEmpty() ? executed : n + 1) to total time.",
        code: `class Solution {
    public int leastInterval(char[] tasks, int n) {
        int[] freq = new int[26];
        for (char c : tasks) freq[c - 'A']++;

        PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());
        for (int f : freq) if (f > 0) pq.offer(f);

        int time = 0;
        while (!pq.isEmpty()) {
            List<Integer> temp = new ArrayList<>();
            int cycle = n + 1;
            int executed = 0;
            while (cycle-- > 0 && !pq.isEmpty()) {
                int cur = pq.poll();
                if (cur > 1) temp.add(cur - 1);
                executed++;
            }
            for (int rem : temp) pq.offer(rem);
            time += pq.isEmpty() ? executed : (n + 1);
        }
        return time;
    }
}`,
      },
      {
        id: "heaps-p5",
        title: "Q. IPO",
        url: "https://leetcode.com/problems/ipo/description/?envType=daily-question&envId=2024-06-15",
        complexity: "O(N log N) Time / O(N) Space",
        hint: "Sort projects by capital required, then use a Max-Heap of profits for all projects currently affordable.",
        approach: "Pair each project as [capital, profit] and sort by capital ascending. Repeat k times: push profits of all projects with capital <= current W into a Max-Heap; if the heap is empty break, otherwise poll the max profit and add it to W.",
        code: `class Solution {
    public int findMaximizedCapital(int k, int w, int[] profits, int[] capital) {
        int n = profits.length;
        int[][] projects = new int[n][2];
        for (int i = 0; i < n; i++) {
            projects[i][0] = capital[i];
            projects[i][1] = profits[i];
        }
        Arrays.sort(projects, (a, b) -> a[0] - b[0]);

        PriorityQueue<Integer> maxProfit = new PriorityQueue<>(Collections.reverseOrder());
        int idx = 0;
        for (int i = 0; i < k; i++) {
            while (idx < n && projects[idx][0] <= w) {
                maxProfit.offer(projects[idx][1]);
                idx++;
            }
            if (maxProfit.isEmpty()) break;
            w += maxProfit.poll();
        }
        return w;
    }
}`,
      },
    ],
  },
  {
    pattern: "Two Heaps & K-Way Merge",
    summary: "Balance lower/upper halves with a Max-Heap + Min-Heap for streaming medians, or merge K sorted feeds by timestamp.",
    problems: [
      {
        id: "heaps-p6",
        title: "Q. Find Median from Data Stream",
        url: "https://leetcode.com/problems/find-median-from-data-stream/description/",
        complexity: "O(log N) add / O(1) findMedian",
        hint: "Keep the smaller half in a Max-Heap and the larger half in a Min-Heap, with size difference at most 1.",
        approach: "Add new numbers to maxHeap (lower half), move maxHeap.poll() to minHeap (upper half), and if minHeap.size() > maxHeap.size(), move minHeap.poll() back to maxHeap. Median is maxHeap.peek() (odd) or average of both tops (even).",
        code: `class MedianFinder {
    private final PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
    private final PriorityQueue<Integer> minHeap = new PriorityQueue<>();

    public void addNum(int num) {
        maxHeap.offer(num);
        minHeap.offer(maxHeap.poll());
        if (minHeap.size() > maxHeap.size()) {
            maxHeap.offer(minHeap.poll());
        }
    }

    public double findMedian() {
        if (maxHeap.size() > minHeap.size()) return maxHeap.peek();
        return (maxHeap.peek() + minHeap.peek()) / 2.0;
    }
}`,
      },
      {
        id: "heaps-p7",
        title: "Q. Design Twitter",
        url: "https://leetcode.com/problems/design-twitter/description/",
        complexity: "O(F log F) getNewsFeed / O(1) post, follow",
        hint: "Store each user's tweets as a linked list with global timestamps, then merge the K followed lists using a Max-Heap.",
        approach: "Maintain a global timestamp counter, a followees map (user -> Set<user>), and a head Tweet node per user. For getNewsFeed, push the latest Tweet of the user and each followee into a Max-Heap ordered by timestamp, and poll up to 10 times pushing tweet.next.",
        code: `class Twitter {
    private static int timestamp = 0;
    private static class Tweet {
        int id, time;
        Tweet next;
        Tweet(int id, int time, Tweet next) {
            this.id = id;
            this.time = time;
            this.next = next;
        }
    }

    private final Map<Integer, Set<Integer>> following = new HashMap<>();
    private final Map<Integer, Tweet> tweets = new HashMap<>();

    public void postTweet(int userId, int tweetId) {
        tweets.put(userId, new Tweet(tweetId, timestamp++, tweets.get(userId)));
    }

    public List<Integer> getNewsFeed(int userId) {
        PriorityQueue<Tweet> pq = new PriorityQueue<>((a, b) -> b.time - a.time);
        if (tweets.containsKey(userId)) pq.offer(tweets.get(userId));
        for (int f : following.getOrDefault(userId, Collections.emptySet())) {
            if (tweets.containsKey(f)) pq.offer(tweets.get(f));
        }
        List<Integer> feed = new ArrayList<>();
        while (!pq.isEmpty() && feed.size() < 10) {
            Tweet t = pq.poll();
            feed.add(t.id);
            if (t.next != null) pq.offer(t.next);
        }
        return feed;
    }

    public void follow(int followerId, int followeeId) {
        if (followerId == followeeId) return;
        following.computeIfAbsent(followerId, k -> new HashSet<>()).add(followeeId);
    }

    public void unfollow(int followerId, int followeeId) {
        if (following.containsKey(followerId)) {
            following.get(followerId).remove(followeeId);
        }
    }
}`,
      },
    ],
  },
];

export const heapsPracticeTab = {
  id: "heapsPractice",
  label: "Practice Sheet",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "heapsPracticeSec",
      labelText: "Pattern Sheet",
      labelColor: tokens.accent3,
      title: "Pattern-Wise Practice Sheet",
      navLabel: "Practice Sheet",
      render: () => <PatternProblems groups={GROUPS} accent={tokens.accent3} />,
    },
  ],
};
