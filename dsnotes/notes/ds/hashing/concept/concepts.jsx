import React from "react";
import { tokens } from "../../../../tokens";

export const hashConceptsTab = {
  id: "hashConcepts",
  label: "Hashing Concepts",
  colorVar: tokens.accent,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "hm1",
      labelText: "Section 01",
      labelColor: tokens.accent,
      title: "What is Hashing & How Hash Functions Work",
      navLabel: "Hash Functions",
      render: () => (
        <>
          <p className="ds-p">
            In an unsorted array, finding an item takes{" "}
            <span className="tc tc-n">O(n)</span> time. In a sorted array or
            balanced BST, binary search cuts that to{" "}
            <span className="tc tc-log">O(log n)</span>.{" "}
            <strong className="ds-strong">Hashing</strong> goes one step further:
            it achieves <span className="tc tc-1">O(1)</span> average-case
            lookup, insertion, and deletion by converting any{" "}
            <strong className="ds-strong">key</strong> directly into an array
            index.
          </p>

          <div className="callout info">
            <div className="callout-label">Core Intuition — The Coat-Check Ticket</div>
            Think of a coat-check room with numbered hooks{" "}
            <code className="ds-code">0 .. M-1</code>. Instead of walking down
            every rack to find your coat, a deterministic machine reads your
            name, runs a quick math formula, and immediately prints your exact
            hook number. Whenever you return with the same name, it prints the
            exact same hook number in <span className="tc tc-1">O(1)</span>.
          </div>

          <h3 className="ds-h3">The Two-Step Indexing Pipeline</h3>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">1. Hash Code (<code className="ds-code">key -&gt; int</code>):</strong>{" "}
              Converts an arbitrary key (a <code className="ds-code">String</code>,{" "}
              <code className="ds-code">long</code>, or custom object) into a
              fixed-size integer (e.g., 32-bit signed <code className="ds-code">int</code> in Java).
            </li>
            <li>
              <strong className="ds-strong">2. Compression (<code className="ds-code">int -&gt; [0, M-1]</code>):</strong>{" "}
              Maps that large integer into a valid bucket index of the backing
              array of capacity <code className="ds-code">M</code> using{" "}
              <code className="ds-code">(hash &amp; 0x7fffffff) % M</code> (or{" "}
              <code className="ds-code">hash &amp; (M - 1)</code> when{" "}
              <code className="ds-code">M</code> is a power of 2).
            </li>
          </ul>

          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-card-title" style={{ color: tokens.accent }}>
                1. Deterministic
              </div>
              <p className="ds-p" style={{ margin: 0, fontSize: 13 }}>
                The same key must <strong className="ds-strong">always</strong>{" "}
                produce the exact same hash code. Randomness breaks lookup.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title" style={{ color: tokens.accent2 }}>
                2. Uniform Spread
              </div>
              <p className="ds-p" style={{ margin: 0, fontSize: 13 }}>
                Keys should scatter evenly across all{" "}
                <code className="ds-code">M</code> buckets so no single bucket
                becomes a bottleneck.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title" style={{ color: tokens.accent3 }}>
                3. Fast to Compute
              </div>
              <p className="ds-p" style={{ margin: 0, fontSize: 13 }}>
                Computing the hash must take <span className="tc tc-1">O(1)</span>{" "}
                (or <code className="ds-code">O(len(key))</code> for strings) —
                otherwise it defeats the speed of the table.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title" style={{ color: tokens.accent4 }}>
                4. Avalanche Effect
              </div>
              <p className="ds-p" style={{ margin: 0, fontSize: 13 }}>
                A tiny change in the key (e.g., <code className="ds-code">&quot;abc&quot;</code>{" "}
                vs <code className="ds-code">&quot;abd&quot;</code>) should produce
                completely different hashes.
              </p>
            </div>
          </div>

          <div className="trick-box">
            <div className="trick-title">Pro Tip — Bitwise Masking vs Modulo</div>
            Java&apos;s <code className="ds-code">HashMap</code> always keeps
            table capacity <code className="ds-code">M</code> as a{" "}
            <strong className="ds-strong">power of 2</strong> (16, 32, 64, ...).
            Why? Because <code className="ds-code">hash &amp; (M - 1)</code>{" "}
            computes the bucket index in a single CPU bitwise instruction instead
            of an expensive integer division <code className="ds-code">%</code>,
            and it never produces a negative index!
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "hm2",
      labelText: "Section 02",
      labelColor: tokens.accent2,
      title: "Collisions & Separate Chaining vs Open Addressing",
      navLabel: "Collisions & Chaining",
      render: () => (
        <>
          <p className="ds-p">
            Because the universe of possible keys (e.g., all strings) is
            infinite while our bucket array has finite size{" "}
            <code className="ds-code">M</code>,{" "}
            <strong className="ds-strong">collisions</strong> are mathematically
            guaranteed by the <strong className="ds-strong">Pigeonhole Principle</strong>:
            two distinct keys <code className="ds-code">k1 != k2</code> can map
            to the exact same bucket index.
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 640 245" width="100%" style={{ maxWidth: 640 }}>
              <text
                x="320"
                y="18"
                textAnchor="middle"
                fill="var(--text2)"
                fontSize="11"
                fontWeight="600"
              >
                Separate Chaining (M = 6 buckets) — Collision at Bucket 2
              </text>

              {/* Bucket array on the left */}
              {[0, 1, 2, 3, 4, 5].map((b) => {
                const y = 34 + b * 33;
                const isCollision = b === 2;
                const isUsed = b === 0 || b === 2 || b === 4;
                return (
                  <g key={b}>
                    <rect
                      x="36"
                      y={y}
                      width="68"
                      height="26"
                      rx="5"
                      fill={
                        isCollision
                          ? "rgba(245,158,11,0.18)"
                          : isUsed
                          ? "rgba(59,130,246,0.14)"
                          : "var(--surface2)"
                      }
                      stroke={
                        isCollision
                          ? "var(--accent)"
                          : isUsed
                          ? "var(--accent2)"
                          : "var(--border)"
                      }
                      strokeWidth={isCollision ? "1.8" : "1"}
                    />
                    <text
                      x="70"
                      y={y + 17}
                      textAnchor="middle"
                      fill="var(--text)"
                      fontSize="11.5"
                      fontWeight="700"
                    >
                      [{b}]
                    </text>
                  </g>
                );
              })}

              {/* Bucket 0 -> ("ada", 9) -> null */}
              <line x1="104" y1="47" x2="146" y2="47" stroke="var(--accent2)" strokeWidth="1.6" />
              <polygon points="146,43 154,47 146,51" fill="var(--accent2)" />
              <rect x="156" y="34" width="110" height="26" rx="5" fill="rgba(59,130,246,0.14)" stroke="var(--accent2)" strokeWidth="1.3" />
              <text x="211" y="51" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="600">
                &quot;ada&quot; : 9
              </text>
              <line x1="266" y1="47" x2="296" y2="47" stroke="var(--text3)" strokeWidth="1.3" />
              <text x="314" y="51" textAnchor="middle" fill="var(--text3)" fontSize="10.5">
                null
              </text>

              {/* Bucket 1 -> null */}
              <line x1="104" y1="80" x2="138" y2="80" stroke="var(--text3)" strokeWidth="1.2" />
              <text x="158" y="84" textAnchor="middle" fill="var(--text3)" fontSize="10.5">
                null
              </text>

              {/* Bucket 2 -> ("cat", 3) -> ("dog", 7) -> null */}
              <line x1="104" y1="113" x2="146" y2="113" stroke="var(--accent)" strokeWidth="1.8" />
              <polygon points="146,109 154,113 146,117" fill="var(--accent)" />
              <rect x="156" y="100" width="110" height="26" rx="5" fill="rgba(245,158,11,0.18)" stroke="var(--accent)" strokeWidth="1.5" />
              <text x="211" y="117" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">
                &quot;cat&quot; : 3
              </text>
              <line x1="266" y1="113" x2="306" y2="113" stroke="var(--accent)" strokeWidth="1.8" />
              <polygon points="306,109 314,113 306,117" fill="var(--accent)" />
              <rect x="316" y="100" width="110" height="26" rx="5" fill="rgba(245,158,11,0.18)" stroke="var(--accent)" strokeWidth="1.5" />
              <text x="371" y="117" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">
                &quot;dog&quot; : 7
              </text>
              <line x1="426" y1="113" x2="456" y2="113" stroke="var(--text3)" strokeWidth="1.3" />
              <text x="474" y="117" textAnchor="middle" fill="var(--text3)" fontSize="10.5">
                null
              </text>
              <text x="556" y="117" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontWeight="700">
                both hash to [2]
              </text>

              {/* Bucket 3 -> null */}
              <line x1="104" y1="146" x2="138" y2="146" stroke="var(--text3)" strokeWidth="1.2" />
              <text x="158" y="150" textAnchor="middle" fill="var(--text3)" fontSize="10.5">
                null
              </text>

              {/* Bucket 4 -> ("ant", 1) -> null */}
              <line x1="104" y1="179" x2="146" y2="179" stroke="var(--accent2)" strokeWidth="1.6" />
              <polygon points="146,175 154,179 146,183" fill="var(--accent2)" />
              <rect x="156" y="166" width="110" height="26" rx="5" fill="rgba(59,130,246,0.14)" stroke="var(--accent2)" strokeWidth="1.3" />
              <text x="211" y="183" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="600">
                &quot;ant&quot; : 1
              </text>
              <line x1="266" y1="179" x2="296" y2="179" stroke="var(--text3)" strokeWidth="1.3" />
              <text x="314" y="183" textAnchor="middle" fill="var(--text3)" fontSize="10.5">
                null
              </text>

              {/* Bucket 5 -> null */}
              <line x1="104" y1="212" x2="138" y2="212" stroke="var(--text3)" strokeWidth="1.2" />
              <text x="158" y="216" textAnchor="middle" fill="var(--text3)" fontSize="10.5">
                null
              </text>
            </svg>
          </div>

          <h3 className="ds-h3">Separate Chaining vs Open Addressing</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Strategy</th>
                <th>How Collisions Are Resolved</th>
                <th>Pros</th>
                <th>Cons / Gotchas</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong className="ds-strong">Separate Chaining</strong>
                  <br />
                  <span style={{ fontSize: 12, color: tokens.muted }}>
                    (Java HashMap)
                  </span>
                </td>
                <td>
                  Each bucket stores a linked list (or balanced tree) of all
                  entries that hash to that index.
                </td>
                <td>
                  Simple deletion; handles load factors{" "}
                  <code className="ds-code">&gt; 1</code> gracefully; less
                  sensitive to poor hash functions.
                </td>
                <td>
                  Extra pointer memory per node; poorer CPU cache locality
                  compared to contiguous arrays.
                </td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">Open Addressing</strong>
                  <br />
                  <span style={{ fontSize: 12, color: tokens.muted }}>
                    (Linear / Quadratic / Double Hashing)
                  </span>
                </td>
                <td>
                  All entries live directly inside the bucket array. On
                  collision, probe <code className="ds-code">idx + 1, +2, ...</code>{" "}
                  (or <code className="ds-code">+i^2</code>) until an empty slot
                  is found.
                </td>
                <td>
                  Zero extra node allocations; great CPU cache locality.
                </td>
                <td>
                  <strong className="ds-strong">Primary clustering</strong>{" "}
                  (contiguous filled blocks grow fast); deletions require{" "}
                  <strong className="ds-strong">tombstone</strong> markers so
                  probe chains don&apos;t break.
                </td>
              </tr>
            </tbody>
          </table>

          <div className="callout proof">
            <div className="callout-label">Interview Tip — Java 8+ Treeification</div>
            In worst-case scenarios (e.g., adversarial keys all hashing to the
            same bucket), a linked list degrades lookup to{" "}
            <span className="tc tc-bad">O(n)</span>. Since Java 8, once a single
            bucket&apos;s chain reaches{" "}
            <code className="ds-code">TREEIFY_THRESHOLD = 8</code> (and table
            capacity <code className="ds-code">&gt;= 64</code>),{" "}
            <code className="ds-code">HashMap</code> converts that bucket into a{" "}
            <strong className="ds-strong">Red-Black Tree</strong>, bounding
            worst-case lookup to <span className="tc tc-log">O(log n)</span>.
          </div>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "hm3",
      labelText: "Section 03",
      labelColor: tokens.accent3,
      title: "Load Factor (α) & Rehashing",
      navLabel: "Load Factor & Rehashing",
      render: () => (
        <>
          <p className="ds-p">
            As more keys are inserted into a fixed-size bucket array, collisions
            grow and chains get longer. To keep operations{" "}
            <span className="tc tc-1">O(1)</span>, hash tables monitor the{" "}
            <strong className="ds-strong">Load Factor</strong>:
          </p>

          <div className="callout info">
            <div className="callout-label">Load Factor Formula</div>
            <code className="ds-code">α = n / M</code> where{" "}
            <code className="ds-code">n</code> = number of stored entries and{" "}
            <code className="ds-code">M</code> = total number of buckets. Under
            uniform hashing, <code className="ds-code">α</code> is literally the{" "}
            <strong className="ds-strong">average chain length</strong> per
            bucket. Java&apos;s <code className="ds-code">HashMap</code> uses a
            default threshold of <code className="ds-code">0.75</code> (e.g.,
            initial capacity <code className="ds-code">16</code> resizes once{" "}
            <code className="ds-code">n &gt; 12</code>).
          </div>

          <h3 className="ds-h3">How Rehashing Works</h3>
          <ol className="ds-steps">
            <li>
              <strong className="ds-strong">Trigger:</strong> When{" "}
              <code className="ds-code">size &gt; capacity * loadFactor</code>,
              the table must grow.
            </li>
            <li>
              <strong className="ds-strong">Allocate:</strong> Create a new
              bucket array of capacity <code className="ds-code">2 * M</code>{" "}
              (doubling preserves power-of-2 size).
            </li>
            <li>
              <strong className="ds-strong">Re-index every entry:</strong>{" "}
              You <strong className="ds-strong">cannot</strong> copy buckets
              index-for-index! Because <code className="ds-code">M</code>{" "}
              changed, <code className="ds-code">hash &amp; (2M - 1)</code> may
              move an entry to either <code className="ds-code">oldIdx</code> or{" "}
              <code className="ds-code">oldIdx + M</code>.
            </li>
          </ol>

          <div className="trick-box">
            <div className="trick-title">Why Put() Is Still Amortized O(1)</div>
            A single rehash costs <span className="tc tc-n">O(n)</span> work.
            However, because capacity <strong className="ds-strong">doubles</strong>{" "}
            each time, you perform at least <code className="ds-code">n / 2</code>{" "}
            cheap <span className="tc tc-1">O(1)</span> insertions before the next
            resize. Spreading the <code className="ds-code">O(n)</code> resize
            cost across <code className="ds-code">n / 2</code> insertions gives{" "}
            <span className="tc tc-1">O(1)</span>{" "}
            <strong className="ds-strong">amortized</strong> time per{" "}
            <code className="ds-code">put()</code>.
          </div>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "hm4",
      labelText: "Section 04",
      labelColor: tokens.accent4,
      title: "Java HashMap / HashSet & the equals() / hashCode() Contract",
      navLabel: "Java HashMap & Contract",
      render: () => (
        <>
          <p className="ds-p">
            In Java, <code className="ds-code">HashSet&lt;E&gt;</code> is built
            directly on top of <code className="ds-code">HashMap&lt;E, Object&gt;</code>{" "}
            — every element you add to the set is stored as a{" "}
            <strong className="ds-strong">key</strong> paired with a shared dummy{" "}
            <code className="ds-code">PRESENT</code> object. That means{" "}
            <code className="ds-code">HashSet</code> inherits the exact same{" "}
            <span className="tc tc-1">O(1)</span> average complexity and{" "}
            <code className="ds-code">equals()</code>/<code className="ds-code">hashCode()</code>{" "}
            rules as <code className="ds-code">HashMap</code>.
          </p>

          <h3 className="ds-h3">The equals() &amp; hashCode() Contract</h3>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Rule 1 (Mandatory):</strong> If{" "}
              <code className="ds-code">a.equals(b)</code> is{" "}
              <code className="ds-code">true</code>, then{" "}
              <code className="ds-code">a.hashCode() == b.hashCode()</code>{" "}
              <strong className="ds-strong">must</strong> be{" "}
              <code className="ds-code">true</code>.
            </li>
            <li>
              <strong className="ds-strong">Rule 2 (Collisions allowed):</strong>{" "}
              If <code className="ds-code">a.hashCode() == b.hashCode()</code>,{" "}
              <code className="ds-code">a.equals(b)</code> does{" "}
              <strong className="ds-strong">not</strong> have to be{" "}
              <code className="ds-code">true</code> — that is simply a hash
              collision, resolved by checking <code className="ds-code">equals()</code>{" "}
              along the bucket chain.
            </li>
          </ul>

          <div className="callout warn">
            <div className="callout-label">Interview Tip — Two Classic HashMap Bugs</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Overriding equals() without hashCode():</strong>{" "}
                Two logically equal objects get different default memory
                hashes, land in different buckets, and{" "}
                <code className="ds-code">map.get(new Key(...))</code> returns{" "}
                <code className="ds-code">null</code>!
              </li>
              <li>
                <strong className="ds-strong">Mutable Keys:</strong> If you
                insert an object as a key and later mutate a field used in its{" "}
                <code className="ds-code">hashCode()</code>, its hash changes
                while it stays stranded in the old bucket — the key becomes
                unreachable (&quot;lost&quot;). Always use immutable keys like{" "}
                <code className="ds-code">String</code>,{" "}
                <code className="ds-code">Integer</code>, or{" "}
                <code className="ds-code">record</code>.
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">import</span> java.util.*;{"\n\n"}
              <span className="cm">// 1. Essential HashMap / HashSet patterns</span>{"\n"}
              <span className="type">Map</span>&lt;<span className="type">String</span>, <span className="type">Integer</span>&gt; freq = <span className="kw">new</span> <span className="type">HashMap</span>&lt;&gt;();{"\n"}
              freq.<span className="fn">put</span>(<span className="str">&quot;apple&quot;</span>, freq.<span className="fn">getOrDefault</span>(<span className="str">&quot;apple&quot;</span>, <span className="num">0</span>) + <span className="num">1</span>);{"\n"}
              freq.<span className="fn">merge</span>(<span className="str">&quot;banana&quot;</span>, <span className="num">1</span>, <span className="type">Integer</span>::sum);{"\n\n"}
              <span className="cm">// Group items cleanly using computeIfAbsent</span>{"\n"}
              <span className="type">Map</span>&lt;<span className="type">String</span>, <span className="type">List</span>&lt;<span className="type">String</span>&gt;&gt; groups = <span className="kw">new</span> <span className="type">HashMap</span>&lt;&gt;();{"\n"}
              groups.<span className="fn">computeIfAbsent</span>(<span className="str">&quot;aet&quot;</span>, k -&gt; <span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;()).<span className="fn">add</span>(<span className="str">&quot;eat&quot;</span>);{"\n\n"}
              <span className="cm">// 2. Custom Key properly overriding equals() and hashCode()</span>{"\n"}
              <span className="kw">class</span> <span className="type">Pair</span> {"{\n"}
              {"  "}<span className="kw">final int</span> r, c;{"\n"}
              {"  "}<span className="type">Pair</span>(<span className="kw">int</span> r, <span className="kw">int</span> c) {"{ "}this.r = r; this.c = c;{" }\n\n"}
              {"  "}<span className="cm">@Override</span>{"\n"}
              {"  "}<span className="kw">public boolean</span> <span className="fn">equals</span>(<span className="type">Object</span> o) {"{\n"}
              {"    "}<span className="kw">if</span> (<span className="kw">this</span> == o) <span className="kw">return true</span>;{"\n"}
              {"    "}<span className="kw">if</span> (!(o <span className="kw">instanceof</span> <span className="type">Pair</span>)) <span className="kw">return false</span>;{"\n"}
              {"    "}<span className="type">Pair</span> other = (<span className="type">Pair</span>) o;{"\n"}
              {"    "}<span className="kw">return</span> r == other.r &amp;&amp; c == other.c;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="cm">@Override</span>{"\n"}
              {"  "}<span className="kw">public int</span> <span className="fn">hashCode</span>() {"{\n"}
              {"    "}<span className="kw">return</span> <span className="type">Objects</span>.<span className="fn">hash</span>(r, c);{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
