import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const HM_GROUPS = [
  {
    pattern: "HashMaps & Hashing — O(1) Lookup, Bijection & Grouping",
    summary:
      "Trade O(N) space for O(1) average-time frequency counting, complement lookup, bijection checks, and canonical key grouping.",
    problems: [
      {
        id: "pat-hm-1",
        title: "Q1. Two Sum",
        url: "https://leetcode.com/problems/two-sum/",
        complexity: "O(N) Time / O(N) Space",
        hint: "Store each visited number's index in a HashMap. Before inserting nums[i], check if target - nums[i] is already in the map.",
        approach:
          "In a single pass, compute comp = target - nums[i]. If map.containsKey(comp), return [map.get(comp), i]. Otherwise put nums[i] -> i.",
        code: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int comp = target - nums[i];
            if (seen.containsKey(comp)) {
                return new int[]{seen.get(comp), i};
            }
            seen.put(nums[i], i);
        }
        return new int[]{-1, -1};
    }
}`,
      },
      {
        id: "pat-hm-2",
        title: "Q2. Word Pattern",
        url: "https://leetcode.com/problems/word-pattern/",
        complexity: "O(N) Time / O(N) Space",
        hint: "Bijection requires TWO checks: char -> word AND word -> char (so two different chars cannot map to the same word).",
        approach:
          "Split s by spaces and verify words.length == pattern.length(). Maintain charToWord and wordToChar maps (or map both to their first-seen index) and return false on any mismatch.",
        code: `class Solution {
    public boolean wordPattern(String pattern, String s) {
        String[] words = s.split(" ");
        if (words.length != pattern.length()) return false;
        Map<Character, String> c2w = new HashMap<>();
        Map<String, Character> w2c = new HashMap<>();
        for (int i = 0; i < pattern.length(); i++) {
            char c = pattern.charAt(i);
            String w = words[i];
            if (c2w.containsKey(c) && !c2w.get(c).equals(w)) return false;
            if (w2c.containsKey(w) && w2c.get(w) != c) return false;
            c2w.put(c, w);
            w2c.put(w, c);
        }
        return true;
    }
}`,
      },
      {
        id: "pat-hm-3",
        title: "Q3. Valid Anagram",
        url: "https://leetcode.com/problems/valid-anagram/",
        complexity: "O(N) Time / O(1) Space",
        hint: "For lowercase English letters, an int[26] frequency array acts as a zero-overhead HashMap: increment for s, decrement for t.",
        approach:
          "If lengths differ, return false immediately. Increment counts for s.charAt(i) and decrement for t.charAt(i); verify every bucket in int[26] is 0.",
        code: `class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] freq = new int[26];
        for (int i = 0; i < s.length(); i++) {
            freq[s.charAt(i) - 'a']++;
            freq[t.charAt(i) - 'a']--;
        }
        for (int c : freq) {
            if (c != 0) return false;
        }
        return true;
    }
}`,
      },
      {
        id: "pat-hm-4",
        title: "Q4. Group Anagrams",
        url: "https://leetcode.com/problems/group-anagrams/",
        complexity: "O(N * K log K) Time / O(N * K) Space",
        hint: "Two strings are anagrams iff their sorted character representations are identical. Use the sorted string as the HashMap key.",
        approach:
          "For each string, convert to char[], sort it, and build a canonical key. Group all original strings sharing the same key into a List<String> via computeIfAbsent.",
        code: `class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String str : strs) {
            char[] chars = str.toCharArray();
            Arrays.sort(chars);
            String key = new String(chars);
            groups.computeIfAbsent(key, k -> new ArrayList<>()).add(str);
        }
        return new ArrayList<>(groups.values());
    }
}`,
      },
    ],
  },
];

export const hashMapsPatternTab = {
  id: "patHashMaps",
  label: "HashMaps & Hashing",
  colorVar: tokens.accent3,
  sections: [
    {
      id: "hmMentalModel",
      labelText: "Pattern 08",
      labelColor: tokens.accent3,
      title: "HashMaps & Hashing — Mental Model & Internals",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            Brute-force pair checks, duplicate scans, or repeated frequency
            queries cost <span className="tc tc-bad">O(N²)</span>. A{" "}
            <strong className="ds-strong">HashMap</strong> trades{" "}
            <span className="tc tc-n">O(N)</span> memory for{" "}
            <span className="tc tc-1">O(1)</span> average-time{" "}
            <code className="ds-code">put</code>,{" "}
            <code className="ds-code">get</code>,{" "}
            <code className="ds-code">containsKey</code>, and{" "}
            <code className="ds-code">remove</code> by hashing each key directly
            into a bucket slot inside an internal{" "}
            <code className="ds-code">Node&lt;K, V&gt;[]</code> table.
          </p>

          <div className="callout info">
            <div className="callout-label">When to Use (Signal Clues)</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Complement / Pair Lookup:</strong>{" "}
                Unsorted array where Two Pointers cannot run directly and you
                need <code className="ds-code">target - nums[i]</code> in{" "}
                <span className="tc tc-1">O(1)</span> (Two Sum, Subarray Sum
                Equals K).
              </li>
              <li>
                <strong className="ds-strong">Frequency Counting:</strong>{" "}
                Count occurrences of characters, numbers, or words to detect
                anagrams, duplicates, or top-K frequent items.
              </li>
              <li>
                <strong className="ds-strong">Existence / &quot;Seen Before?&quot;:</strong>{" "}
                Check membership in <span className="tc tc-1">O(1)</span> inside
                sliding windows, cycle checks, or prefix-sum lookups.
              </li>
              <li>
                <strong className="ds-strong">Bijection &amp; Canonical Grouping:</strong>{" "}
                Enforce 1-to-1 mappings (Word Pattern) or group elements sharing
                a normalized key (Group Anagrams), or cache states in DP/DFS
                memoization.
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Internal Working of Java&apos;s HashMap</h3>
          <ol className="ds-steps">
            <li>
              <strong className="ds-strong">Node Structure &amp; Backing Table:</strong>{" "}
              <code className="ds-code">HashMap</code> maintains a{" "}
              <code className="ds-code">Node&lt;K, V&gt;[] table</code> with
              default initial capacity <code className="ds-code">n = 16</code>{" "}
              (always a power of 2). Each <code className="ds-code">Node</code>{" "}
              stores four fields:{" "}
              <code className="ds-code">hash</code>,{" "}
              <code className="ds-code">key</code>,{" "}
              <code className="ds-code">value</code>, and{" "}
              <code className="ds-code">next</code>.
            </li>
            <li>
              <strong className="ds-strong">Hash Computation &amp; Bit-Spreading:</strong>{" "}
              Java computes <code className="ds-code">key.hashCode()</code> and
              applies{" "}
              <code className="ds-code">(h = key.hashCode()) ^ (h &gt;&gt;&gt; 16)</code>{" "}
              so upper bits influence the lower bits when capacity is small. (A{" "}
              <code className="ds-code">null</code> key always hashes to{" "}
              <code className="ds-code">0</code>.)
            </li>
            <li>
              <strong className="ds-strong">Bucket Index Formula:</strong>{" "}
              Instead of slow modulo, Java maps the hash to{" "}
              <code className="ds-code">[0, n - 1]</code> via bitwise AND:{" "}
              <code className="ds-code">index = (n - 1) &amp; hash</code>. Because{" "}
              <code className="ds-code">n</code> is a power of 2,{" "}
              <code className="ds-code">n - 1</code> is a mask of all{" "}
              <code className="ds-code">1</code>s (e.g.,{" "}
              <code className="ds-code">15 = 0b1111</code>).
            </li>
            <li>
              <strong className="ds-strong">Put, Collision Chaining &amp; Overwrite:</strong>{" "}
              If <code className="ds-code">table[index]</code> is empty, insert
              the new <code className="ds-code">Node</code>. On collision, walk
              the bucket chain checking{" "}
              <code className="ds-code">node.hash == hash &amp;&amp; (node.key == key || key.equals(node.key))</code>:
              if found, overwrite <code className="ds-code">node.value</code>;
              otherwise append at the tail.
            </li>
            <li>
              <strong className="ds-strong">Get &amp; Lookup:</strong> Compute
              the same <code className="ds-code">hash</code> and{" "}
              <code className="ds-code">index</code>. Walk the bucket&apos;s
              linked list (or tree) comparing <code className="ds-code">hash</code>{" "}
              and <code className="ds-code">equals()</code>; return{" "}
              <code className="ds-code">node.value</code> on hit or{" "}
              <code className="ds-code">null</code> on miss.
            </li>
          </ol>

          <div className="prop-grid">
            <div className="prop-card">
              <h4>Load Factor (0.75) &amp; Rehashing</h4>
              <p>
                Resize threshold is{" "}
                <code className="ds-code">capacity * 0.75</code> (initially{" "}
                <code className="ds-code">16 * 0.75 = 12</code>). Exceeding{" "}
                <code className="ds-code">12</code> entries triggers a{" "}
                <code className="ds-code">2x</code> resize (<code className="ds-code">32</code>)
                and re-distributes all nodes via{" "}
                <code className="ds-code">(2n - 1) &amp; hash</code> —{" "}
                <span className="tc tc-n">O(N)</span> occasionally,{" "}
                <span className="tc tc-1">O(1)</span> amortized.
              </p>
            </div>
            <div className="prop-card">
              <h4>Java 8 Red-Black Treeification</h4>
              <p>
                If a single bucket chain reaches{" "}
                <code className="ds-code">TREEIFY_THRESHOLD = 8</code> (and{" "}
                <code className="ds-code">table.length &gt;= 64</code>), Java 8
                converts that linked list into a balanced{" "}
                <strong className="ds-strong">Red-Black Tree</strong>, improving
                worst-case collision lookup from{" "}
                <span className="tc tc-bad">O(N)</span> to{" "}
                <span className="tc tc-log">O(log K)</span>.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">HashMap Bucket, Chaining &amp; Treeify Architecture</h3>
          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 185"
              style={{
                width: "100%",
                maxWidth: 680,
                background: "#0d1117",
                borderRadius: 10,
                display: "block",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {/* Left Pipeline */}
              <rect x="18" y="20" width="170" height="32" rx={6} fill="#161b22" stroke="#10b981" strokeWidth="1.5" />
              <text x="103" y="40" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="700">
                put(&quot;John&quot;, 25 -&gt; 40)
              </text>
              <line x1="103" y1="52" x2="103" y2="70" stroke="#64748b" strokeWidth="1.5" />
              <rect x="18" y="70" width="170" height="38" rx={6} fill="#161b22" stroke="#3b82f6" strokeWidth="1.5" />
              <text x="103" y="86" textAnchor="middle" fill="#93c5fd" fontSize="10">
                hash = h ^ (h &gt;&gt;&gt; 16) = 29
              </text>
              <text x="103" y="101" textAnchor="middle" fill="#cbd5e1" fontSize="10">
                idx = (16 - 1) &amp; 29
              </text>
              <line x1="103" y1="108" x2="103" y2="126" stroke="#64748b" strokeWidth="1.5" />
              <rect x="18" y="126" width="170" height="32" rx={6} fill="#064e3b" stroke="#10b981" strokeWidth="1.5" />
              <text x="103" y="146" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="700">
                Bucket Index = 9
              </text>

              {/* Dashed connector to bucket [9] */}
              <line x1="188" y1="142" x2="232" y2="112" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 3" />

              {/* Bucket table */}
              <text x="266" y="20" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontWeight="700">
                Node[] (n=16)
              </text>
              {[
                { idx: "0", y: 30, active: false },
                { idx: "6", y: 63, active: true, color: "#3b82f6" },
                { idx: "9", y: 96, active: true, color: "#10b981" },
                { idx: "15", y: 129, active: false },
              ].map((row) => (
                <g key={row.idx}>
                  <rect
                    x="234"
                    y={row.y}
                    width="64"
                    height="26"
                    rx={4}
                    fill="#161b22"
                    stroke={row.active ? row.color : "#334155"}
                    strokeWidth={row.active ? 2 : 1}
                  />
                  <text x="266" y={row.y + 17} textAnchor="middle" fill="#e2e8f0" fontSize="11">
                    [{row.idx}]
                  </text>
                </g>
              ))}

              {/* Bucket 6 single node */}
              <line x1="298" y1="76" x2="330" y2="76" stroke="#3b82f6" strokeWidth="1.5" />
              <rect x="330" y="61" width="176" height="30" rx={5} fill="#161b22" stroke="#3b82f6" />
              <text x="418" y="80" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
                16 | &quot;Tom&quot; | 30 | null
              </text>

              {/* Bucket 9 chain (update + collision) */}
              <line x1="298" y1="109" x2="330" y2="109" stroke="#10b981" strokeWidth="1.5" />
              <rect x="330" y="94" width="166" height="30" rx={5} fill="#161b22" stroke="#10b981" />
              <text x="413" y="113" textAnchor="middle" fill="#a7f3d0" fontSize="10.5">
                29 | &quot;John&quot; | 40 | *
              </text>
              <line x1="496" y1="109" x2="518" y2="109" stroke="#f59e0b" strokeWidth="1.5" />
              <rect x="518" y="94" width="144" height="30" rx={5} fill="#161b22" stroke="#f59e0b" />
              <text x="590" y="113" textAnchor="middle" fill="#fde68a" fontSize="10.5">
                29 | &quot;Amy&quot; | 22 | null
              </text>

              {/* Footer rules */}
              <rect x="330" y="138" width="332" height="30" rx={5} fill="#161b22" stroke="#30363d" />
              <text x="496" y="157" textAnchor="middle" fill="#94a3b8" fontSize="9.8">
                LF 0.75 -&gt; 2x resize at 12 | Chain &gt;= 8 (n&gt;=64) -&gt; RB-Tree O(log K)
              </text>
            </svg>
          </div>

          <h3 className="ds-h3">Operation Complexity</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Operation</th>
                <th>Average</th>
                <th>Worst (Java 8+ TreeNode)</th>
                <th>Worst (Pre-Java 8)</th>
                <th>Space</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong"><code className="ds-code">put(k, v)</code></strong></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-log">O(log N)</span></td>
                <td><span className="tc tc-bad">O(N)</span></td>
                <td><span className="tc tc-n">O(N)</span></td>
              </tr>
              <tr>
                <td><strong className="ds-strong"><code className="ds-code">get(k)</code> / <code className="ds-code">containsKey(k)</code></strong></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-log">O(log N)</span></td>
                <td><span className="tc tc-bad">O(N)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td><strong className="ds-strong"><code className="ds-code">remove(k)</code></strong></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-log">O(log N)</span></td>
                <td><span className="tc tc-bad">O(N)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
    {
      id: "hmVariantsDryRun",
      labelText: "Pattern 08",
      labelColor: tokens.accent3,
      title: "HashMaps & Hashing — Variants & Dry Run",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <p className="ds-p">
            Nearly every HashMap interview problem falls into one of four
            structural shapes. Recognizing the shape immediately dictates your
            key type, value type, and collision/equality check.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4>1. Complement Lookup (Two Sum)</h4>
              <p>
                In an unsorted array, Two Pointers fails without sorting (and
                sorting loses original indices). Store{" "}
                <code className="ds-code">nums[i] -&gt; i</code> as you scan,
                and check <code className="ds-code">target - nums[i]</code>{" "}
                <em>before</em> inserting so an element never pairs with itself.
              </p>
            </div>
            <div className="prop-card">
              <h4>2. Frequency Counting (<code className="ds-code">int[26]</code> vs Map)</h4>
              <p>
                For lowercase English letters (<code className="ds-code">&apos;a&apos;..&apos;z&apos;</code>),
                an <code className="ds-code">int[26]</code> array acts as a
                zero-boxing, <span className="tc tc-1">O(1)</span>-space HashMap
                (e.g., Valid Anagram). Use <code className="ds-code">HashMap&lt;K, Integer&gt;</code>{" "}
                for arbitrary ints, Unicode, or strings.
              </p>
            </div>
            <div className="prop-card">
              <h4>3. Bijection Mapping (Word Pattern)</h4>
              <p>
                1-to-1 correspondence requires a{" "}
                <strong className="ds-strong">two-way check</strong>:{" "}
                <code className="ds-code">char -&gt; word</code> AND{" "}
                <code className="ds-code">word -&gt; char</code>. Checking only{" "}
                <code className="ds-code">char -&gt; word</code> lets{" "}
                <code className="ds-code">&quot;ab&quot;</code> illegally map to{" "}
                <code className="ds-code">&quot;dog dog&quot;</code>.
              </p>
            </div>
            <div className="prop-card">
              <h4>4. Canonical Grouping Keys (Group Anagrams)</h4>
              <p>
                Anagrams share an identical canonical key: either sort{" "}
                <code className="ds-code">char[]</code> in{" "}
                <span className="tc tc-nlogn">O(K log K)</span> per word, or
                build a 26-char frequency signature string in{" "}
                <span className="tc tc-n">O(K)</span> to group in{" "}
                <span className="tc tc-n">O(N · K)</span> total.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">
            Dry Run Trace — Word Pattern (<code className="ds-code">pattern = &quot;abba&quot;, s = &quot;dog cat cat dog&quot;</code>)
          </h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step <code className="ds-code">i</code></th>
                <th><code className="ds-code">c</code></th>
                <th><code className="ds-code">w</code></th>
                <th><code className="ds-code">c2w</code> State</th>
                <th><code className="ds-code">w2c</code> State</th>
                <th>Verification</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">&apos;a&apos;</code></td>
                <td><code className="ds-code">&quot;dog&quot;</code></td>
                <td><code className="ds-code">{`{a: dog}`}</code></td>
                <td><code className="ds-code">{`{dog: a}`}</code></td>
                <td>New pair — insert both</td>
              </tr>
              <tr>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">&apos;b&apos;</code></td>
                <td><code className="ds-code">&quot;cat&quot;</code></td>
                <td><code className="ds-code">{`{a: dog, b: cat}`}</code></td>
                <td><code className="ds-code">{`{dog: a, cat: b}`}</code></td>
                <td>New pair — insert both</td>
              </tr>
              <tr>
                <td><code className="ds-code">2</code></td>
                <td><code className="ds-code">&apos;b&apos;</code></td>
                <td><code className="ds-code">&quot;cat&quot;</code></td>
                <td><code className="ds-code">{`{a: dog, b: cat}`}</code></td>
                <td><code className="ds-code">{`{dog: a, cat: b}`}</code></td>
                <td><code className="ds-code">c2w[&apos;b&apos;] == &quot;cat&quot;</code> &amp; <code className="ds-code">w2c[&quot;cat&quot;] == &apos;b&apos;</code> (OK)</td>
              </tr>
              <tr>
                <td><code className="ds-code">3</code></td>
                <td><code className="ds-code">&apos;a&apos;</code></td>
                <td><code className="ds-code">&quot;dog&quot;</code></td>
                <td><code className="ds-code">{`{a: dog, b: cat}`}</code></td>
                <td><code className="ds-code">{`{dog: a, cat: b}`}</code></td>
                <td>Matches both ways -&gt; return <code className="ds-code">true</code></td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">Bijection Verification &amp; Canonical Key Grouping</h3>
          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 185"
              style={{
                width: "100%",
                maxWidth: 680,
                background: "#0d1117",
                borderRadius: 10,
                display: "block",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {/* Left panel: Word Pattern Bijection */}
              <rect x="14" y="14" width="318" height="157" rx={8} fill="#161b22" stroke="#30363d" />
              <text x="173" y="34" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="700">
                Bijection: Two-Way Check (Word Pattern)
              </text>

              {/* Valid 1-to-1 */}
              <rect x="28" y="48" width="44" height="24" rx={4} fill="#064e3b" stroke="#10b981" />
              <text x="50" y="64" textAnchor="middle" fill="#a7f3d0" fontSize="11">&apos;a&apos;</text>
              <line x1="72" y1="60" x2="112" y2="60" stroke="#10b981" strokeWidth="1.5" />
              <rect x="112" y="48" width="66" height="24" rx={4} fill="#064e3b" stroke="#10b981" />
              <text x="145" y="64" textAnchor="middle" fill="#a7f3d0" fontSize="10.5">&quot;dog&quot;</text>

              <rect x="28" y="82" width="44" height="24" rx={4} fill="#064e3b" stroke="#10b981" />
              <text x="50" y="98" textAnchor="middle" fill="#a7f3d0" fontSize="11">&apos;b&apos;</text>
              <line x1="72" y1="94" x2="112" y2="94" stroke="#10b981" strokeWidth="1.5" />
              <rect x="112" y="82" width="66" height="24" rx={4} fill="#064e3b" stroke="#10b981" />
              <text x="145" y="98" textAnchor="middle" fill="#a7f3d0" fontSize="10.5">&quot;cat&quot;</text>
              <text x="103" y="126" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700">
                Valid 1-to-1
              </text>

              {/* Collision example */}
              <rect x="196" y="48" width="38" height="24" rx={4} fill="#1e293b" stroke="#64748b" />
              <text x="215" y="64" textAnchor="middle" fill="#e2e8f0" fontSize="11">&apos;a&apos;</text>
              <rect x="196" y="82" width="38" height="24" rx={4} fill="#450a0a" stroke="#ef4444" />
              <text x="215" y="98" textAnchor="middle" fill="#fca5a5" fontSize="11">&apos;b&apos;</text>
              <line x1="234" y1="60" x2="262" y2="75" stroke="#64748b" strokeWidth="1.5" />
              <line x1="234" y1="94" x2="262" y2="79" stroke="#ef4444" strokeWidth="1.5" />
              <rect x="262" y="65" width="56" height="24" rx={4} fill="#450a0a" stroke="#ef4444" />
              <text x="290" y="81" textAnchor="middle" fill="#fca5a5" fontSize="10.5">&quot;dog&quot;</text>
              <text x="256" y="126" textAnchor="middle" fill="#f87171" fontSize="9.8" fontWeight="700">
                w2c[&quot;dog&quot;]!=&apos;b&apos;
              </text>
              <text x="173" y="154" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
                Both c2w and w2c must agree at every index i
              </text>

              {/* Right panel: Group Anagrams Canonical Keys */}
              <rect x="348" y="14" width="318" height="157" rx={8} fill="#161b22" stroke="#30363d" />
              <text x="507" y="34" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="700">
                Canonical Keys (Group Anagrams)
              </text>

              {[
                { key: '"aet"', vals: '["eat","tea","ate"]', y: 50, color: "#3b82f6" },
                { key: '"ant"', vals: '["tan","nat"]', y: 86, color: "#f59e0b" },
                { key: '"abt"', vals: '["bat"]', y: 122, color: "#10b981" },
              ].map((g) => (
                <g key={g.key}>
                  <rect x="364" y={g.y} width="72" height="26" rx={5} fill="#0d1117" stroke={g.color} strokeWidth="1.5" />
                  <text x="400" y={g.y + 17} textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontWeight="700">
                    {g.key}
                  </text>
                  <line x1="436" y1={g.y + 13} x2="462" y2={g.y + 13} stroke={g.color} strokeWidth="1.5" />
                  <rect x="462" y={g.y} width="188" height="26" rx={5} fill="#0d1117" stroke="#334155" />
                  <text x="556" y={g.y + 17} textAnchor="middle" fill="#cbd5e1" fontSize="10">
                    {g.vals}
                  </text>
                </g>
              ))}
              <text x="507" y="162" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
                Sorted char[] O(K log K) or freq key #1#0.. O(K)
              </text>
            </svg>
          </div>
        </>
      ),
    },
    {
      id: "hmTemplatesTricks",
      labelText: "Pattern 08",
      labelColor: tokens.accent3,
      title: "HashMaps & Hashing — Templates & Tricks",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">1. Complement Lookup &amp; Frequency Counting</h3>
          <pre className="ds-pre">
            <code>{`// A. Single-pass complement lookup (Two Sum)
Map<Integer, Integer> seen = new HashMap<>();
for (int i = 0; i < nums.length; i++) {
    int needed = target - nums[i];
    if (seen.containsKey(needed)) {
        return new int[]{seen.get(needed), i};
    }
    seen.put(nums[i], i);
}

// B. General frequency counting with getOrDefault
Map<Character, Integer> freq = new HashMap<>();
for (char ch : s.toCharArray()) {
    freq.put(ch, freq.getOrDefault(ch, 0) + 1);
}

// C. Zero-overhead lowercase ASCII frequency array
int[] counts = new int[26];
for (int i = 0; i < s.length(); i++) {
    counts[s.charAt(i) - 'a']++;
    counts[t.charAt(i) - 'a']--;
}`}</code>
          </pre>

          <h3 className="ds-h3">2. Two-Way Bijection &amp; Canonical Grouping</h3>
          <pre className="ds-pre">
            <code>{`// A. Two-way bijection check (Word Pattern / Isomorphic Strings)
Map<Character, String> c2w = new HashMap<>();
Map<String, Character> w2c = new HashMap<>();
for (int i = 0; i < pattern.length(); i++) {
    char c = pattern.charAt(i);
    String w = words[i];
    if (c2w.containsKey(c) && !c2w.get(c).equals(w)) return false;
    if (w2c.containsKey(w) && w2c.get(w) != c) return false;
    c2w.put(c, w);
    w2c.put(w, c);
}

// B. Canonical grouping with computeIfAbsent (Group Anagrams)
Map<String, List<String>> groups = new HashMap<>();
for (String str : strs) {
    int[] freq = new int[26];
    for (int i = 0; i < str.length(); i++) freq[str.charAt(i) - 'a']++;
    StringBuilder key = new StringBuilder();
    for (int f : freq) key.append('#').append(f);
    groups.computeIfAbsent(key.toString(), k -> new ArrayList<>()).add(str);
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Pro Tricks &amp; Shortcuts</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong"><code className="ds-code">getOrDefault(k, 0) + 1</code>:</strong>{" "}
                Replaces verbose <code className="ds-code">if (map.containsKey(k))</code>{" "}
                branches when counting frequencies.
              </li>
              <li>
                <strong className="ds-strong"><code className="ds-code">computeIfAbsent</code> for Bucket Lists:</strong>{" "}
                <code className="ds-code">groups.computeIfAbsent(key, k -&gt; new ArrayList&lt;&gt;()).add(val)</code>{" "}
                lazily creates the list only on the first key hit.
              </li>
              <li>
                <strong className="ds-strong"><code className="ds-code">int[26]</code> Beats <code className="ds-code">HashMap</code> for Lowercase ASCII:</strong>{" "}
                Avoids <code className="ds-code">Character</code>/<code className="ds-code">Integer</code>{" "}
                autoboxing, hash computation, and node allocation.
              </li>
              <li>
                <strong className="ds-strong"><code className="ds-code">equals()</code> &amp; <code className="ds-code">hashCode()</code> Contract:</strong>{" "}
                Equal objects (<code className="ds-code">a.equals(b) == true</code>)
                must produce identical <code className="ds-code">hashCode()</code>{" "}
                values. Always override both together in custom key classes (or
                use Java <code className="ds-code">record</code>s).
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Common Pitfalls &amp; Edge Cases</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Mutable Keys Break Lookups:</strong>{" "}
                Never mutate an object (e.g., a <code className="ds-code">List</code>{" "}
                or custom POJO) after using it as a <code className="ds-code">HashMap</code>{" "}
                key — its <code className="ds-code">hashCode()</code> changes and
                the entry becomes unreachable in the wrong bucket.
              </li>
              <li>
                <strong className="ds-strong"><code className="ds-code">==</code> on <code className="ds-code">String</code> or Boxed <code className="ds-code">Integer</code>:</strong>{" "}
                <code className="ds-code">Integer</code> caches only{" "}
                <code className="ds-code">[-128, 127]</code>. Outside that range,{" "}
                <code className="ds-code">==</code> compares object references;
                always use <code className="ds-code">.equals()</code>.
              </li>
              <li>
                <strong className="ds-strong">One-Way Bijection Bug:</strong>{" "}
                In Word Pattern, checking only <code className="ds-code">char -&gt; word</code>{" "}
                misses two different characters mapping to the same word.
                Always enforce both directions.
              </li>
              <li>
                <strong className="ds-strong">Pre-Sizing to Skip Rehashing:</strong>{" "}
                When inserting <code className="ds-code">M</code> known entries,
                initialize <code className="ds-code">new HashMap&lt;&gt;((int)(M / 0.75) + 1)</code>{" "}
                to prevent <span className="tc tc-n">O(N)</span> table resizes.
              </li>
            </ul>
          </div>
        </>
      ),
    },
    {
      id: "hmProblems",
      labelText: "Canonical",
      labelColor: tokens.accent3,
      title: "HashMaps & Hashing — Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={HM_GROUPS} accent={tokens.accent3} />,
    },
  ],
};
