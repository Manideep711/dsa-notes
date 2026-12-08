import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const STACK_PROBLEMS = [
  {
    pattern: "Stacks & Monotonic Stack",
    summary:
      "Use a LIFO stack for nested structure matching and path reduction, and a monotonic stack for next-greater / next-smaller element queries.",
    problems: [
      {
        id: "pat-st-1",
        title: "20. Valid Parentheses",
        url: "https://leetcode.com/problems/valid-parentheses/",
        complexity: "O(N) time · O(N) space",
        hint: "Push the expected closing bracket whenever you see an opening bracket; on a closing bracket, check that the stack is non-empty and matches the top.",
        approach:
          "Iterate over each character. Push the matching closing bracket onto an ArrayDeque for '(', '{', '['. For any closing bracket, return false if the stack is empty or stack.pop() != c. At the end, the string is valid iff the stack is empty.",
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
        id: "pat-st-2",
        title: "496. Next Greater Element I",
        url: "https://leetcode.com/problems/next-greater-element-i/",
        complexity: "O(N + M) time · O(N) space",
        hint: "Maintain a monotonic decreasing stack over nums2. Whenever the current element is greater than the stack top, you have found the next greater element for that popped value.",
        approach:
          "Scan nums2 from left to right with a monotonic decreasing stack. While stack.peek() < num, pop it and record map.put(popped, num). Push num onto the stack. Finally, look up each element of nums1 in the map (defaulting to -1).",
        code: `class Solution {
    public int[] nextGreaterElement(int[] nums1, int[] nums2) {
        Map<Integer, Integer> next = new HashMap<>();
        Deque<Integer> st = new ArrayDeque<>();
        for (int num : nums2) {
            while (!st.isEmpty() && st.peek() < num) {
                next.put(st.pop(), num);
            }
            st.push(num);
        }
        int[] ans = new int[nums1.length];
        for (int i = 0; i < nums1.length; i++) {
            ans[i] = next.getOrDefault(nums1[i], -1);
        }
        return ans;
    }
}`,
      },
      {
        id: "pat-st-3",
        title: "71. Simplify Path",
        url: "https://leetcode.com/problems/simplify-path/",
        complexity: "O(N) time · O(N) space",
        hint: "Split the path by '/' and process tokens with a stack: ignore empty or '.', pop on '..', and push normal directory names.",
        approach:
          "Split by '/'. Skip \"\" and \".\". For \"..\", pop from the stack if non-empty. Otherwise push the directory token. Join remaining stack elements from bottom to top with '/'.",
        code: `class Solution {
    public String simplifyPath(String path) {
        Deque<String> st = new ArrayDeque<>();
        for (String part : path.split("/")) {
            if (part.isEmpty() || part.equals(".")) continue;
            if (part.equals("..")) {
                if (!st.isEmpty()) st.pop();
            } else {
                st.push(part);
            }
        }
        StringBuilder sb = new StringBuilder();
        Iterator<String> it = st.descendingIterator();
        while (it.hasNext()) {
            sb.append('/').append(it.next());
        }
        return sb.length() == 0 ? "/" : sb.toString();
    }
}`,
      },
      {
        id: "pat-st-4",
        title: "150. Evaluate Reverse Polish Notation",
        url: "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
        complexity: "O(N) time · O(N) space",
        hint: "Push operands onto the stack; when an operator appears, pop the right operand first, then the left operand, and push the result.",
        approach:
          "Walk through tokens. For an operator (+, -, *, /), pop b then a (order matters for '-' and '/'), compute (a op b), and push back. For numbers, parse and push.",
        code: `class Solution {
    public int evalRPN(String[] tokens) {
        Deque<Integer> st = new ArrayDeque<>();
        for (String t : tokens) {
            if (t.equals("+") || t.equals("-") || t.equals("*") || t.equals("/")) {
                int b = st.pop(), a = st.pop();
                switch (t) {
                    case "+": st.push(a + b); break;
                    case "-": st.push(a - b); break;
                    case "*": st.push(a * b); break;
                    default:  st.push(a / b); break;
                }
            } else {
                st.push(Integer.parseInt(t));
            }
        }
        return st.pop();
    }
}`,
      },
    ],
  },
];

export const stacksPatternTab = {
  id: "stacks",
  label: "Stacks & Monotonic Stack",
  colorVar: tokens.accent,
  sections: [
    {
      id: "stMentalModel",
      labelText: "Pattern 10",
      labelColor: tokens.accent,
      title: "Stacks & Monotonic Stack — Mental Model & LIFO Mechanics",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Stack</strong> is a linear data
            structure governed by the{" "}
            <strong className="ds-strong">LIFO (Last-In, First-Out)</strong>{" "}
            principle: the most recently added element is always the first one
            removed. Picture a stack of plates—if you push{" "}
            <code className="ds-code">10</code>, then{" "}
            <code className="ds-code">9</code>, then{" "}
            <code className="ds-code">8</code>, calling{" "}
            <code className="ds-code">pop()</code> removes{" "}
            <code className="ds-code">8</code> first. Every core operation—
            <code className="ds-code">push(x)</code>,{" "}
            <code className="ds-code">pop()</code>,{" "}
            <code className="ds-code">peek()</code>, and{" "}
            <code className="ds-code">isEmpty()</code>—runs in{" "}
            <span className="tc tc-1">O(1)</span> time.
          </p>

          <p className="ds-p">
            Beyond basic LIFO buffering (browser back-navigation, editor Undo,
            string reversal, and language{" "}
            <strong className="ds-strong">Call Stacks</strong> that unwind
            recursion trees), a{" "}
            <strong className="ds-strong">Monotonic Stack</strong> enforces a
            strict ordering invariant (either always decreasing or always
            increasing from bottom to top). That single invariant collapses
            brute-force <span className="tc tc-bad">O(N²)</span>{" "}
            &ldquo;next greater / next smaller&rdquo; scans into a single{" "}
            <span className="tc tc-n">O(N)</span> pass because each element is
            pushed once and popped at most once.
          </p>

          <div className="callout info">
            <div className="callout-label">When to Use (Signal Clues)</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">
                  Nested Structures &amp; Matching:
                </strong>{" "}
                Balanced parentheses, HTML/XML tags, or nested brackets{" "}
                <code className="ds-code">{"({[]})"}</code> where the innermost
                opener must match the next closer.
              </li>
              <li>
                <strong className="ds-strong">
                  Undo, Backtrack &amp; Path Reduction:
                </strong>{" "}
                Any problem where a token cancels or reverses the most recent
                state—Unix <code className="ds-code">..</code> directories,
                backspace <code className="ds-code">#</code> string comparison,
                or recursive call-stack simulation.
              </li>
              <li>
                <strong className="ds-strong">
                  Next Greater / Next Smaller Element:
                </strong>{" "}
                Finding the first larger or smaller value to the right or left
                (Monotonic Stack) in <span className="tc tc-n">O(N)</span>{" "}
                amortized time.
              </li>
              <li>
                <strong className="ds-strong">
                  Expression Evaluation &amp; Sign Propagation:
                </strong>{" "}
                Infix/Postfix (RPN) calculators and expressions like{" "}
                <code className="ds-code">-(a - b)</code> where an outer{" "}
                <code className="ds-code">-</code> flips signs inside nested
                parentheses.
              </li>
              <li>
                <strong className="ds-strong">
                  Indices / <code className="ds-code">(value, index)</code>{" "}
                  Pairs:
                </strong>{" "}
                Histogram largest rectangle, daily temperatures, or{" "}
                <em>Remove K Digits</em> where you need both element magnitude
                and span width.
              </li>
            </ul>
          </div>

          <div className="prop-grid">
            <div className="prop-card">
              <h4>Core Stack Operations — O(1)</h4>
              <p>
                <code className="ds-code">push(x)</code> inserts on top;{" "}
                <code className="ds-code">pop()</code> removes and returns the
                top; <code className="ds-code">peek()</code> inspects the top
                without mutating; <code className="ds-code">isEmpty()</code>{" "}
                guards against underflow.
              </p>
            </div>
            <div className="prop-card">
              <h4>ArrayDeque vs Legacy Stack</h4>
              <p>
                In Java, <code className="ds-code">java.util.Stack</code>{" "}
                extends synchronized <code className="ds-code">Vector</code> and
                adds lock overhead on every call. Prefer{" "}
                <code className="ds-code">
                  Deque&lt;T&gt; st = new ArrayDeque&lt;&gt;()
                </code>{" "}
                for fast, non-synchronized{" "}
                <span className="tc tc-1">O(1)</span> operations.
              </p>
            </div>
            <div className="prop-card">
              <h4>Monotonic Decreasing Stack</h4>
              <p>
                Elements stay in decreasing order from bottom to top (e.g.,{" "}
                <code className="ds-code">10, 9, 8, 7</code>). Popping whenever{" "}
                <code className="ds-code">curr &gt; st.peek()</code> solves{" "}
                <strong className="ds-strong">Next Greater Element</strong>.
              </p>
            </div>
            <div className="prop-card">
              <h4>Monotonic Increasing Stack</h4>
              <p>
                Elements stay in increasing order from bottom to top (e.g.,{" "}
                <code className="ds-code">7, 8, 9, 10</code>). Popping whenever{" "}
                <code className="ds-code">curr &lt; st.peek()</code> solves{" "}
                <strong className="ds-strong">Next Smaller Element</strong>.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">
            LIFO Mechanics, Call Stack &amp; Monotonic Invariants
          </h3>
          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 220"
              style={{
                width: "100%",
                maxWidth: 680,
                background: "#0d1117",
                borderRadius: 10,
                display: "block",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {/* Left Panel: LIFO Plate Stack */}
              <rect
                x="14"
                y="14"
                width="315"
                height="192"
                rx="8"
                fill="#161b22"
                stroke="#30363d"
              />
              <text
                x="30"
                y="36"
                fill="#38bdf8"
                fontSize="11"
                fontWeight="700"
              >
                LIFO Stack: push(10, 9, 8) → pop() = 8
              </text>

              {/* Stack bucket */}
              <line
                x1="56"
                y1="62"
                x2="56"
                y2="178"
                stroke="#64748b"
                strokeWidth="2"
              />
              <line
                x1="154"
                y1="62"
                x2="154"
                y2="178"
                stroke="#64748b"
                strokeWidth="2"
              />
              <line
                x1="56"
                y1="178"
                x2="154"
                y2="178"
                stroke="#64748b"
                strokeWidth="2"
              />

              {/* Elements 10, 9, 8 */}
              <rect
                x="64"
                y="144"
                width="82"
                height="26"
                rx="4"
                fill="#1e293b"
                stroke="#475569"
              />
              <text
                x="105"
                y="161"
                textAnchor="middle"
                fill="#cbd5e1"
                fontSize="11"
                fontWeight="700"
              >
                10 (1st in)
              </text>

              <rect
                x="64"
                y="112"
                width="82"
                height="26"
                rx="4"
                fill="#1e293b"
                stroke="#475569"
              />
              <text
                x="105"
                y="129"
                textAnchor="middle"
                fill="#cbd5e1"
                fontSize="11"
                fontWeight="700"
              >
                9 (2nd in)
              </text>

              <rect
                x="64"
                y="80"
                width="82"
                height="26"
                rx="4"
                fill="#064e3b"
                stroke="#10b981"
                strokeWidth="1.5"
              />
              <text
                x="105"
                y="97"
                textAnchor="middle"
                fill="#6ee7b7"
                fontSize="11"
                fontWeight="700"
              >
                8 ← TOP
              </text>

              {/* Call stack mini-trace on right half of left panel */}
              <text
                x="182"
                y="68"
                fill="#fde68a"
                fontSize="10.5"
                fontWeight="700"
              >
                Call Stack Unwind
              </text>
              <rect
                x="182"
                y="80"
                width="130"
                height="24"
                rx="4"
                fill="#312e81"
                stroke="#818cf8"
              />
              <text x="192" y="96" fill="#e0e7ff" fontSize="10">
                fn(3) → finishes 1st
              </text>
              <rect
                x="182"
                y="112"
                width="130"
                height="24"
                rx="4"
                fill="#1e293b"
                stroke="#475569"
              />
              <text x="192" y="128" fill="#cbd5e1" fontSize="10">
                fn(2) → finishes 2nd
              </text>
              <rect
                x="182"
                y="144"
                width="130"
                height="24"
                rx="4"
                fill="#1e293b"
                stroke="#475569"
              />
              <text x="192" y="160" fill="#cbd5e1" fontSize="10">
                fn(1) → finishes last
              </text>
              <text x="182" y="192" fill="#94a3b8" fontSize="9.5">
                All ops O(1) · LIFO order
              </text>

              {/* Right Panel: Monotonic Stack Invariants */}
              <rect
                x="345"
                y="14"
                width="321"
                height="192"
                rx="8"
                fill="#161b22"
                stroke="#30363d"
              />
              <text
                x="361"
                y="36"
                fill="#f59e0b"
                fontSize="11"
                fontWeight="700"
              >
                Monotonic Stack Invariants (Bottom → Top)
              </text>

              {/* Decreasing */}
              <text
                x="361"
                y="62"
                fill="#6ee7b7"
                fontSize="10.5"
                fontWeight="700"
              >
                Decreasing (Next Greater Element)
              </text>
              {[10, 9, 8, 7].map((val, idx) => (
                <g key={`dec-${val}`}>
                  <rect
                    x={361 + idx * 54}
                    y={72}
                    width={46}
                    height={28}
                    rx={5}
                    fill="#064e3b"
                    stroke="#10b981"
                  />
                  <text
                    x={384 + idx * 54}
                    y={90}
                    textAnchor="middle"
                    fill="#ecfdf5"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {val}
                  </text>
                </g>
              ))}
              <text x="582" y="90" fill="#94a3b8" fontSize="9.5">
                pop if &lt; curr
              </text>

              {/* Increasing */}
              <text
                x="361"
                y="130"
                fill="#93c5fd"
                fontSize="10.5"
                fontWeight="700"
              >
                Increasing (Next Smaller Element)
              </text>
              {[7, 8, 9, 10].map((val, idx) => (
                <g key={`inc-${val}`}>
                  <rect
                    x={361 + idx * 54}
                    y={140}
                    width={46}
                    height={28}
                    rx={5}
                    fill="#1e3a8a"
                    stroke="#3b82f6"
                  />
                  <text
                    x={384 + idx * 54}
                    y={158}
                    textAnchor="middle"
                    fill="#eff6ff"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {val}
                  </text>
                </g>
              ))}
              <text x="582" y="158" fill="#94a3b8" fontSize="9.5">
                pop if &gt; curr
              </text>

              <text x="361" y="192" fill="#94a3b8" fontSize="9.5">
                Each element pushed once &amp; popped ≤ once → O(N) total
              </text>
            </svg>
          </div>
        </>
      ),
    },
    {
      id: "stVariantsDryRun",
      labelText: "Variants & Dry Run",
      labelColor: tokens.accent,
      title: "Stack Variants & Step-by-Step Dry Run",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">The 4 Core Stack Patterns</h3>
          <ol className="ds-steps">
            <li>
              <strong className="ds-strong">
                Nested Bracket Matching (Valid Parentheses):
              </strong>{" "}
              Every opening bracket pushes its{" "}
              <em>expected closing bracket</em> (<code className="ds-code">)</code>
              , <code className="ds-code">{"}"}</code>, or{" "}
              <code className="ds-code">]</code>) onto the stack. When a closing
              bracket arrives, the stack must be non-empty and its popped top
              must equal the current character. At the end,{" "}
              <code className="ds-code">st.isEmpty()</code> confirms no
              unclosed openers remain.
            </li>
            <li>
              <strong className="ds-strong">
                Monotonic Decreasing Stack (Next Greater Element):
              </strong>{" "}
              Scan left to right. While{" "}
              <code className="ds-code">!st.isEmpty() &amp;&amp; st.peek() &lt; num</code>
              , <code className="ds-code">num</code> is the first element to the
              right that is strictly greater than{" "}
              <code className="ds-code">st.peek()</code>—so pop it and record{" "}
              <code className="ds-code">map.put(popped, num)</code>. Then push{" "}
              <code className="ds-code">num</code>. Anything left in the stack
              after the loop has no greater element to its right (
              <code className="ds-code">-1</code>).
            </li>
            <li>
              <strong className="ds-strong">
                Monotonic Increasing Stack (Next Smaller Element):
              </strong>{" "}
              Flip the comparison to{" "}
              <code className="ds-code">st.peek() &gt; num</code>. Whenever a
              smaller element arrives, it resolves the Next Smaller Element for
              every larger element sitting on top of the stack.
            </li>
            <li>
              <strong className="ds-strong">
                Path &amp; Token Reduction (Simplify Path / RPN):
              </strong>{" "}
              Split a Unix path on <code className="ds-code">"/"</code>. Ignore
              empty tokens (from <code className="ds-code">"//"</code>) and{" "}
              <code className="ds-code">"."</code> (current directory). On{" "}
              <code className="ds-code">".."</code>, pop the previous directory
              if the stack is non-empty. Push valid directory names, then read
              bottom-to-top to rebuild the canonical path.
            </li>
          </ol>

          <h3 className="ds-h3">
            Dry Run: Next Greater Element on{" "}
            <code className="ds-code">[1, 3, 4, 2, 6]</code>
          </h3>
          <p className="ds-p">
            Notice how <code className="ds-code">4</code> and{" "}
            <code className="ds-code">2</code> wait together on the decreasing
            stack until <code className="ds-code">6</code> arrives and resolves
            both in one <code className="ds-code">while</code> loop:
          </p>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>Current</th>
                <th>Condition Check</th>
                <th>Popped → NGE</th>
                <th>Stack (Bottom → Top)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>
                  <code className="ds-code">1</code>
                </td>
                <td>Stack empty</td>
                <td>—</td>
                <td>
                  <code className="ds-code">[1]</code>
                </td>
              </tr>
              <tr>
                <td>2</td>
                <td>
                  <code className="ds-code">3</code>
                </td>
                <td>
                  <code className="ds-code">1 &lt; 3</code> (true)
                </td>
                <td>
                  <code className="ds-code">1 → 3</code>
                </td>
                <td>
                  <code className="ds-code">[3]</code>
                </td>
              </tr>
              <tr>
                <td>3</td>
                <td>
                  <code className="ds-code">4</code>
                </td>
                <td>
                  <code className="ds-code">3 &lt; 4</code> (true)
                </td>
                <td>
                  <code className="ds-code">3 → 4</code>
                </td>
                <td>
                  <code className="ds-code">[4]</code>
                </td>
              </tr>
              <tr>
                <td>4</td>
                <td>
                  <code className="ds-code">2</code>
                </td>
                <td>
                  <code className="ds-code">4 &lt; 2</code> (false)
                </td>
                <td>—</td>
                <td>
                  <code className="ds-code">[4, 2]</code>
                </td>
              </tr>
              <tr>
                <td>5</td>
                <td>
                  <code className="ds-code">6</code>
                </td>
                <td>
                  <code className="ds-code">2 &lt; 6</code>, then{" "}
                  <code className="ds-code">4 &lt; 6</code>
                </td>
                <td>
                  <code className="ds-code">2 → 6</code>,{" "}
                  <code className="ds-code">4 → 6</code>
                </td>
                <td>
                  <code className="ds-code">[6]</code>
                </td>
              </tr>
              <tr>
                <td>End</td>
                <td>—</td>
                <td>Drain remaining stack</td>
                <td>
                  <code className="ds-code">6 → -1</code>
                </td>
                <td>
                  <code className="ds-code">[]</code>
                </td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">
            Visual Trace: Monotonic Pop Cascade &amp; Unix Path Reduction
          </h3>
          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 210"
              style={{
                width: "100%",
                maxWidth: 680,
                background: "#0d1117",
                borderRadius: 10,
                display: "block",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {/* Top Section: NGE Cascade */}
              <rect
                x="14"
                y="12"
                width="652"
                height="104"
                rx="8"
                fill="#161b22"
                stroke="#30363d"
              />
              <text
                x="28"
                y="32"
                fill="#38bdf8"
                fontSize="11"
                fontWeight="700"
              >
                Monotonic Decreasing Stack Trace: [1, 3, 4, 2, 6]
              </text>

              {[
                { label: "push 1", stack: "[1]", nge: "" },
                { label: "3 > 1", stack: "[3]", nge: "1→3" },
                { label: "4 > 3", stack: "[4]", nge: "3→4" },
                { label: "2 < 4", stack: "[4, 2]", nge: "wait" },
                { label: "6 > 2,4", stack: "[6]", nge: "2→6, 4→6" },
              ].map((step, i) => (
                <g key={`step-${i}`}>
                  <rect
                    x={28 + i * 126}
                    y={44}
                    width={114}
                    height={58}
                    rx={6}
                    fill={i === 4 ? "#064e3b" : "#1e293b"}
                    stroke={i === 4 ? "#10b981" : "#334155"}
                  />
                  <text
                    x={85 + i * 126}
                    y={61}
                    textAnchor="middle"
                    fill="#fde68a"
                    fontSize="10"
                    fontWeight="700"
                  >
                    {step.label}
                  </text>
                  <text
                    x={85 + i * 126}
                    y={78}
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="10.5"
                  >
                    {step.stack}
                  </text>
                  <text
                    x={85 + i * 126}
                    y={94}
                    textAnchor="middle"
                    fill="#6ee7b7"
                    fontSize="9.5"
                  >
                    {step.nge || "—"}
                  </text>
                </g>
              ))}

              {/* Bottom Section: Simplify Path */}
              <rect
                x="14"
                y="128"
                width="652"
                height="70"
                rx="8"
                fill="#161b22"
                stroke="#30363d"
              />
              <text
                x="28"
                y="148"
                fill="#f59e0b"
                fontSize="11"
                fontWeight="700"
              >
                Simplify Path: &quot;/home/user/document/../pictures&quot;
              </text>
              <text x="28" y="168" fill="#cbd5e1" fontSize="10.5">
                Tokens: [&quot;home&quot;] → [&quot;home&quot;,&quot;user&quot;] → [&quot;home&quot;,&quot;user&quot;,&quot;document&quot;] → &quot;..&quot; pops &quot;document&quot; → push &quot;pictures&quot;
              </text>
              <text x="28" y="186" fill="#6ee7b7" fontSize="10.5" fontWeight="700">
                Bottom-to-Top Join: &quot;/home/user/pictures&quot; (if stack empty → &quot;/&quot;)
              </text>
            </svg>
          </div>
        </>
      ),
    },
    {
      id: "stTemplatesTricks",
      labelText: "Toolkit",
      labelColor: tokens.accent,
      title: "Production Java Templates & Common Pitfalls",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">Production Java Stack Templates</h3>
          <pre className="ds-pre">
            <code>{`// 1. Valid Parentheses — Push Expected Closer (O(N) time, O(N) space)
public boolean isValid(String s) {"{"}
    Deque<Character> st = new ArrayDeque<>();
    for (char c : s.toCharArray()) {"{"}
        if (c == '(') st.push(')');
        else if (c == '{') st.push('}');
        else if (c == '[') st.push(']');
        else if (st.isEmpty() || st.pop() != c) return false;
    {"}"}
    return st.isEmpty();
{"}"}

// 2. Monotonic Decreasing Stack — Next Greater Element (O(N) time)
public Map<Integer, Integer> nextGreater(int[] nums) {"{"}
    Map<Integer, Integer> nge = new HashMap<>();
    Deque<Integer> st = new ArrayDeque<>();
    for (int num : nums) {"{"}
        while (!st.isEmpty() && st.peek() < num) {"{"}
            nge.put(st.pop(), num);
        {"}"}
        st.push(num);
    {"}"}
    while (!st.isEmpty()) nge.put(st.pop(), -1);
    return nge;
{"}"}

// 3. Monotonic Increasing Stack — Next Smaller Element (O(N) time)
public int[] nextSmaller(int[] nums) {"{"}
    int n = nums.length;
    int[] nse = new int[n];
    Arrays.fill(nse, -1);
    Deque<Integer> st = new ArrayDeque<>(); // store indices
    for (int i = 0; i < n; i++) {"{"}
        while (!st.isEmpty() && nums[st.peek()] > nums[i]) {"{"}
            nse[st.pop()] = nums[i];
        {"}"}
        st.push(i);
    {"}"}
    return nse;
{"}"}

// 4. Simplify Unix Path (O(N) time, bottom-to-top iteration)
public String simplifyPath(String path) {"{"}
    Deque<String> st = new ArrayDeque<>();
    for (String part : path.split("/")) {"{"}
        if (part.isEmpty() || part.equals(".")) continue;
        if (part.equals("..")) {"{"}
            if (!st.isEmpty()) st.pop();
        {"}"} else {"{"}
            st.push(part);
        {"}"}
    {"}"}
    if (st.isEmpty()) return "/";
    StringBuilder sb = new StringBuilder();
    Iterator<String> it = st.descendingIterator();
    while (it.hasNext()) sb.append('/').append(it.next());
    return sb.toString();
{"}"}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">High-Leverage Stack Tricks</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">
                  Push the Expected Closing Bracket:
                </strong>{" "}
                Instead of writing a helper <code className="ds-code">matches(open, close)</code>{" "}
                or allocating a <code className="ds-code">HashMap</code>, push{" "}
                <code className="ds-code">&apos;)&apos;</code>,{" "}
                <code className="ds-code">&apos;{"}"}&apos;</code>,{" "}
                <code className="ds-code">&apos;]&apos;</code> on openers. Then
                every closer is a single{" "}
                <code className="ds-code">st.isEmpty() || st.pop() != c</code>{" "}
                check.
              </li>
              <li>
                <strong className="ds-strong">
                  Monotonic Direction Mnemonic:
                </strong>{" "}
                Want the <em>Next Greater</em> element? Keep the stack{" "}
                <strong className="ds-strong">Decreasing</strong> (pop while{" "}
                <code className="ds-code">st.peek() &lt; curr</code>). Want the{" "}
                <em>Next Smaller</em> element? Keep the stack{" "}
                <strong className="ds-strong">Increasing</strong> (pop while{" "}
                <code className="ds-code">st.peek() &gt; curr</code>).
              </li>
              <li>
                <strong className="ds-strong">
                  Store Indices Instead of Values:
                </strong>{" "}
                When duplicates exist or you need distances/widths (e.g.,{" "}
                <em>Daily Temperatures</em>, <em>Largest Rectangle in Histogram</em>
                ), push index <code className="ds-code">i</code> instead of{" "}
                <code className="ds-code">nums[i]</code>—you still have the
                value via <code className="ds-code">nums[st.peek()]</code> plus
                the exact position.
              </li>
              <li>
                <strong className="ds-strong">
                  Use <code className="ds-code">StringBuilder</code> + Bottom-to-Top
                  Iteration:
                </strong>{" "}
                Concatenating strings in a loop creates{" "}
                <span className="tc tc-bad">O(N²)</span> immutable{" "}
                <code className="ds-code">String</code> copies. Use{" "}
                <code className="ds-code">StringBuilder</code> with{" "}
                <code className="ds-code">st.descendingIterator()</code> on{" "}
                <code className="ds-code">ArrayDeque</code> to build paths in{" "}
                <span className="tc tc-n">O(N)</span>.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Common Java Stack Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">
                  Returning <code className="ds-code">true</code> instead of{" "}
                  <code className="ds-code">st.isEmpty()</code>:
                </strong>{" "}
                For inputs like <code className="ds-code">&quot;(&quot;</code>{" "}
                or <code className="ds-code">&quot;((&quot;</code>, the loop
                finishes without a mismatch—always{" "}
                <code className="ds-code">return st.isEmpty()</code> at the end.
              </li>
              <li>
                <strong className="ds-strong">
                  Empty-Stack <code className="ds-code">pop()</code> /{" "}
                  <code className="ds-code">peek()</code> Crash:
                </strong>{" "}
                Calling <code className="ds-code">pop()</code> or{" "}
                <code className="ds-code">peek()</code> on an empty{" "}
                <code className="ds-code">ArrayDeque</code> throws{" "}
                <code className="ds-code">NoSuchElementException</code>. Always
                check <code className="ds-code">!st.isEmpty()</code> first
                (including <code className="ds-code">&quot;..&quot;</code> at
                root <code className="ds-code">&quot;/&quot;</code>).
              </li>
              <li>
                <strong className="ds-strong">
                  <code className="ds-code">ArrayDeque</code> Iteration Order
                  Trap:
                </strong>{" "}
                Unlike <code className="ds-code">java.util.Stack</code> (which
                iterates bottom-to-top in a <code className="ds-code">for-each</code>{" "}
                loop), <code className="ds-code">ArrayDeque.push()</code>{" "}
                inserts at the head—so a <code className="ds-code">for-each</code>{" "}
                loop iterates <em>top-to-bottom</em> (reversed!). Use{" "}
                <code className="ds-code">st.descendingIterator()</code> for
                bottom-to-top order.
              </li>
              <li>
                <strong className="ds-strong">
                  Operand Order in RPN (<code className="ds-code">-</code> and{" "}
                  <code className="ds-code">/</code>):
                </strong>{" "}
                Popping <code className="ds-code">b = st.pop()</code> then{" "}
                <code className="ds-code">a = st.pop()</code> means the
                expression is <code className="ds-code">a - b</code> and{" "}
                <code className="ds-code">a / b</code>, never{" "}
                <code className="ds-code">b - a</code>.
              </li>
            </ul>
          </div>
        </>
      ),
    },
    {
      id: "stProblems",
      labelText: "Practice",
      labelColor: tokens.accent,
      title: "Canonical Stack & Monotonic Stack Problems",
      navLabel: "Canonical Problems",
      render: () => (
        <PatternProblems groups={STACK_PROBLEMS} accent={tokens.accent} />
      ),
    },
  ],
};
