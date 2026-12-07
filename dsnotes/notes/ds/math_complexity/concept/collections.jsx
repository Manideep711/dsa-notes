import React from "react";
import { tokens } from "../../../../tokens";

export const collectionsTab = {
  id: "javaCollections",
  label: "Java Collections",
  colorVar: tokens.accent2,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "jcf1",
      labelText: "Section 01",
      labelColor: tokens.accent2,
      title: "JCF Hierarchy — Iterable, Collection vs Map",
      navLabel: "JCF Hierarchy",
      render: () => (
        <>
          <p className="ds-p">
            The <strong className="ds-strong">Java Collections Framework (JCF)</strong>{" "}
            provides ready-made, battle-tested implementations of core data
            structures (<code className="ds-code">ArrayList</code>,{" "}
            <code className="ds-code">LinkedList</code>,{" "}
            <code className="ds-code">ArrayDeque</code>,{" "}
            <code className="ds-code">PriorityQueue</code>,{" "}
            <code className="ds-code">HashSet</code>,{" "}
            <code className="ds-code">HashMap</code>, etc.) so you never have to
            rebuild them from scratch during problem solving.
          </p>

          <div className="callout info">
            <div className="callout-label">Interfaces vs Classes &amp; extends vs implements</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Interfaces</strong> (e.g.,{" "}
                <code className="ds-code">List</code>,{" "}
                <code className="ds-code">Queue</code>,{" "}
                <code className="ds-code">Set</code>,{" "}
                <code className="ds-code">Map</code>) declare the contract of
                operations without concrete storage.
              </li>
              <li>
                <strong className="ds-strong">Classes</strong> (e.g.,{" "}
                <code className="ds-code">ArrayList</code>,{" "}
                <code className="ds-code">HashSet</code>,{" "}
                <code className="ds-code">HashMap</code>) provide the actual
                implementation. Programming to the interface (
                <code className="ds-code">List&lt;Integer&gt; list = new ArrayList&lt;&gt;();</code>
                ) lets you swap implementations with a single word change.
              </li>
              <li>
                <code className="ds-code">extends</code> inherits/specializes an
                interface or parent class; <code className="ds-code">implements</code>{" "}
                supplies concrete method bodies for an interface.
              </li>
            </ul>
          </div>

          <div className="diagram-wrap">
            <svg viewBox="0 0 680 310" width="100%" style={{ maxWidth: 680 }}>
              <text x="340" y="18" textAnchor="middle" fill="var(--text2)" fontSize="11" fontWeight="600">
                Java Collections Framework — Interfaces (Blue) vs Concrete Classes (Green)
              </text>

              {/* Iterable */}
              <rect x="200" y="30" width="120" height="28" rx="6" fill="rgba(59,130,246,0.16)" stroke="var(--accent2)" strokeWidth="1.5" />
              <text x="260" y="48" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">Iterable&lt;E&gt;</text>

              {/* Arrow Iterable -> Collection */}
              <line x1="260" y1="58" x2="260" y2="82" stroke="var(--accent2)" strokeWidth="1.4" />
              <polygon points="256,80 264,80 260,87" fill="var(--accent2)" />

              {/* Collection */}
              <rect x="195" y="88" width="130" height="28" rx="6" fill="rgba(59,130,246,0.16)" stroke="var(--accent2)" strokeWidth="1.5" />
              <text x="260" y="106" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">Collection&lt;E&gt;</text>

              {/* Branches from Collection to List, Queue, Set */}
              <line x1="260" y1="116" x2="260" y2="132" stroke="var(--accent2)" strokeWidth="1.3" />
              <line x1="80" y1="132" x2="430" y2="132" stroke="var(--accent2)" strokeWidth="1.3" />
              <line x1="80" y1="132" x2="80" y2="148" stroke="var(--accent2)" strokeWidth="1.3" />
              <line x1="260" y1="132" x2="260" y2="148" stroke="var(--accent2)" strokeWidth="1.3" />
              <line x1="430" y1="132" x2="430" y2="148" stroke="var(--accent2)" strokeWidth="1.3" />

              {/* List */}
              <rect x="30" y="148" width="100" height="26" rx="6" fill="rgba(59,130,246,0.16)" stroke="var(--accent2)" strokeWidth="1.4" />
              <text x="80" y="165" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">List&lt;E&gt;</text>

              {/* Queue */}
              <rect x="210" y="148" width="100" height="26" rx="6" fill="rgba(59,130,246,0.16)" stroke="var(--accent2)" strokeWidth="1.4" />
              <text x="260" y="165" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">Queue&lt;E&gt;</text>

              {/* Set */}
              <rect x="380" y="148" width="100" height="26" rx="6" fill="rgba(59,130,246,0.16)" stroke="var(--accent2)" strokeWidth="1.4" />
              <text x="430" y="165" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">Set&lt;E&gt;</text>

              {/* Deque under Queue */}
              <line x1="260" y1="174" x2="260" y2="192" stroke="var(--accent2)" strokeWidth="1.2" />
              <rect x="210" y="192" width="100" height="24" rx="5" fill="rgba(59,130,246,0.12)" stroke="var(--accent2)" strokeWidth="1.2" />
              <text x="260" y="208" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="600">Deque&lt;E&gt;</text>

              {/* List classes */}
              <rect x="16" y="192" width="128" height="24" rx="5" fill="rgba(16,185,129,0.15)" stroke="var(--accent3)" strokeWidth="1.2" />
              <text x="80" y="208" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="600">ArrayList</text>
              <rect x="16" y="222" width="128" height="24" rx="5" fill="rgba(16,185,129,0.15)" stroke="var(--accent3)" strokeWidth="1.2" />
              <text x="80" y="238" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="600">LinkedList (also Deque)</text>
              <rect x="16" y="252" width="128" height="24" rx="5" fill="rgba(16,185,129,0.15)" stroke="var(--accent3)" strokeWidth="1.2" />
              <text x="80" y="268" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="600">Stack (legacy Vector)</text>

              {/* Queue/Deque classes */}
              <rect x="196" y="226" width="128" height="24" rx="5" fill="rgba(16,185,129,0.15)" stroke="var(--accent3)" strokeWidth="1.2" />
              <text x="260" y="242" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="600">ArrayDeque</text>
              <rect x="196" y="256" width="128" height="24" rx="5" fill="rgba(16,185,129,0.15)" stroke="var(--accent3)" strokeWidth="1.2" />
              <text x="260" y="272" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="600">PriorityQueue</text>

              {/* Set classes */}
              <rect x="366" y="192" width="128" height="24" rx="5" fill="rgba(16,185,129,0.15)" stroke="var(--accent3)" strokeWidth="1.2" />
              <text x="430" y="208" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="600">HashSet</text>
              <rect x="366" y="222" width="128" height="24" rx="5" fill="rgba(16,185,129,0.15)" stroke="var(--accent3)" strokeWidth="1.2" />
              <text x="430" y="238" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="600">LinkedHashSet</text>
              <rect x="366" y="252" width="128" height="24" rx="5" fill="rgba(16,185,129,0.15)" stroke="var(--accent3)" strokeWidth="1.2" />
              <text x="430" y="268" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="600">TreeSet (SortedSet)</text>

              {/* Separate Map Hierarchy */}
              <line x1="518" y1="36" x2="518" y2="288" stroke="var(--border)" strokeWidth="1.2" strokeDasharray="4 4" />
              <rect x="540" y="88" width="122" height="28" rx="6" fill="rgba(59,130,246,0.16)" stroke="var(--accent2)" strokeWidth="1.5" />
              <text x="601" y="106" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">Map&lt;K, V&gt;</text>
              <text x="601" y="132" textAnchor="middle" fill="var(--text3)" fontSize="9.5">(Separate Hierarchy)</text>

              <rect x="537" y="192" width="128" height="24" rx="5" fill="rgba(16,185,129,0.15)" stroke="var(--accent3)" strokeWidth="1.2" />
              <text x="601" y="208" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="600">HashMap</text>
              <rect x="537" y="222" width="128" height="24" rx="5" fill="rgba(16,185,129,0.15)" stroke="var(--accent3)" strokeWidth="1.2" />
              <text x="601" y="238" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="600">LinkedHashMap</text>
              <rect x="537" y="252" width="128" height="24" rx="5" fill="rgba(16,185,129,0.15)" stroke="var(--accent3)" strokeWidth="1.2" />
              <text x="601" y="268" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="600">TreeMap (SortedMap)</text>
            </svg>
          </div>

          <p className="ds-p">
            Notice that <code className="ds-code">Map&lt;K, V&gt;</code> does{" "}
            <strong className="ds-strong">not</strong> extend{" "}
            <code className="ds-code">Collection</code>. A{" "}
            <code className="ds-code">Collection</code> holds individual elements
            (and is <code className="ds-code">Iterable</code> directly), whereas a{" "}
            <code className="ds-code">Map</code> stores{" "}
            <strong className="ds-strong">key-value pairs</strong> — to iterate
            over a <code className="ds-code">Map</code>, you ask for{" "}
            <code className="ds-code">keySet()</code>,{" "}
            <code className="ds-code">values()</code>, or{" "}
            <code className="ds-code">entrySet()</code>.
          </p>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "jcf2",
      labelText: "Section 02",
      labelColor: tokens.accent2,
      title: "List — ArrayList vs LinkedList (and Stack / Vector)",
      navLabel: "ArrayList vs LinkedList",
      render: () => (
        <>
          <p className="ds-p">
            A <code className="ds-code">List&lt;E&gt;</code> stores elements in{" "}
            <strong className="ds-strong">insertion order</strong>, allows{" "}
            <strong className="ds-strong">duplicates</strong>, and supports
            0-based <strong className="ds-strong">index access</strong>.
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Feature</th>
                <th>ArrayList</th>
                <th>LinkedList</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Backing Structure</strong></td>
                <td>Resizable array (grows by 1.5×)</td>
                <td>Doubly-linked nodes (<code className="ds-code">prev</code>, <code className="ds-code">val</code>, <code className="ds-code">next</code>)</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Random Access <code className="ds-code">get(i)</code></strong></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-n">O(n)</span> (must walk from head/tail)</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Append <code className="ds-code">add(x)</code></strong></td>
                <td><span className="tc tc-1">O(1)</span> amortized</td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Insert / Remove at Front</strong></td>
                <td><span className="tc tc-n">O(n)</span> (shifts elements right/left)</td>
                <td><span className="tc tc-1">O(1)</span> (<code className="ds-code">addFirst</code> / <code className="ds-code">removeFirst</code>)</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Memory &amp; Cache</strong></td>
                <td>Compact contiguous memory; CPU cache-friendly</td>
                <td>Extra pointer overhead per node; poor cache locality</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">When to Use</strong></td>
                <td>Default choice for 95% of list problems</td>
                <td>When implementing a <code className="ds-code">Deque</code> or frequent head/tail ops</td>
              </tr>
            </tbody>
          </table>

          <p className="ds-p">
            <strong className="ds-strong">What about <code className="ds-code">Vector</code> and <code className="ds-code">Stack</code>?</strong>{" "}
            <code className="ds-code">Vector</code> is a legacy synchronized array
            class that is effectively obsolete in single-threaded code.{" "}
            <code className="ds-code">Stack</code> extends{" "}
            <code className="ds-code">Vector</code>, so it inherits synchronization
            overhead too — prefer{" "}
            <code className="ds-code">Deque&lt;Integer&gt; st = new ArrayDeque&lt;&gt;();</code>{" "}
            for LIFO stacks in interviews.
          </p>

          <div className="trick-box">
            <div className="trick-title">Classic Trap — list.remove(8) vs list.remove(Integer.valueOf(8))</div>
            On a <code className="ds-code">List&lt;Integer&gt;</code>,{" "}
            <code className="ds-code">remove</code> is overloaded:
            <ul className="ds-ul" style={{ marginBottom: 0, marginTop: "0.35rem" }}>
              <li>
                <code className="ds-code">list.remove(8)</code> calls{" "}
                <code className="ds-code">remove(int index)</code> — it tries to
                delete the element <em>at index 8</em>, throwing{" "}
                <code className="ds-code">IndexOutOfBoundsException</code> if the
                list has ≤ 8 items!
              </li>
              <li>
                <code className="ds-code">list.remove(Integer.valueOf(8))</code>{" "}
                calls <code className="ds-code">remove(Object o)</code> — it
                searches for and deletes the <em>value</em> <code className="ds-code">8</code>.
              </li>
            </ul>
          </div>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "jcf3",
      labelText: "Section 03",
      labelColor: tokens.accent2,
      title: "Set — HashSet, LinkedHashSet & TreeSet",
      navLabel: "HashSet / TreeSet",
      render: () => (
        <>
          <p className="ds-p">
            A <code className="ds-code">Set&lt;E&gt;</code> models a mathematical
            set: <strong className="ds-strong">no duplicate elements</strong> are
            permitted. Calling <code className="ds-code">set.add(x)</code> returns{" "}
            <code className="ds-code">false</code> if <code className="ds-code">x</code>{" "}
            is already present.
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Implementation</th>
                <th>Backing Structure</th>
                <th>Ordering Guarantee</th>
                <th>add / contains / remove</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">HashSet</code></td>
                <td>Hash table (backed by <code className="ds-code">HashMap</code>)</td>
                <td><strong className="ds-strong">Unordered</strong> (neither insertion nor sorted)</td>
                <td><span className="tc tc-1">O(1)</span> average</td>
              </tr>
              <tr>
                <td><code className="ds-code">LinkedHashSet</code></td>
                <td>Hash table + doubly-linked list</td>
                <td><strong className="ds-strong">Insertion order</strong> preserved</td>
                <td><span className="tc tc-1">O(1)</span> average</td>
              </tr>
              <tr>
                <td><code className="ds-code">TreeSet</code></td>
                <td>Red-Black Tree (<code className="ds-code">SortedSet</code>)</td>
                <td><strong className="ds-strong">Sorted</strong> (natural or custom <code className="ds-code">Comparator</code>)</td>
                <td><span className="tc tc-log">O(log n)</span></td>
              </tr>
            </tbody>
          </table>

          <pre className="ds-pre">{`Set<Integer> hash = new HashSet<>();           // Fastest, arbitrary order
Set<Integer> linked = new LinkedHashSet<>();   // Preserves insertion order
Set<Integer> tree = new TreeSet<>();           // Sorted ascending: [1, 3, 9]
Set<Integer> desc = new TreeSet<>((a, b) -> b - a); // Custom descending order`}</pre>

          <div className="callout info">
            <div className="callout-label">TreeSet Extra Superpowers</div>
            Because <code className="ds-code">TreeSet</code> implements{" "}
            <code className="ds-code">NavigableSet</code>, it gives you{" "}
            <span className="tc tc-log">O(log n)</span> range queries:{" "}
            <code className="ds-code">floor(x)</code> (greatest ≤ x),{" "}
            <code className="ds-code">ceiling(x)</code> (smallest ≥ x),{" "}
            <code className="ds-code">lower(x)</code> (&lt; x), and{" "}
            <code className="ds-code">higher(x)</code> (&gt; x).
          </div>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "jcf4",
      labelText: "Section 04",
      labelColor: tokens.accent2,
      title: "Queue & Deque — ArrayDeque vs PriorityQueue",
      navLabel: "ArrayDeque & PriorityQueue",
      render: () => (
        <>
          <p className="ds-p">
            Think of a <code className="ds-code">Queue&lt;E&gt;</code> like a
            movie-ticket line: <strong className="ds-strong">First-In, First-Out (FIFO)</strong>{" "}
            — new arrivals join at the rear and are served from the front. A{" "}
            <code className="ds-code">Deque&lt;E&gt;</code> (pronounced{" "}
            <em>&quot;Deck&quot;</em>, short for{" "}
            <strong className="ds-strong">Double-Ended Queue</strong>) allows
            insertion and deletion at <strong className="ds-strong">both</strong>{" "}
            the front and rear.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-card-title" style={{ color: tokens.accent2 }}>
                ArrayDeque&lt;E&gt;
              </div>
              <p className="ds-p" style={{ margin: 0, fontSize: 13 }}>
                Circular resizable array implementing <code className="ds-code">Deque</code>.
                Gives <span className="tc tc-1">O(1)</span> amortized{" "}
                <code className="ds-code">offerFirst</code>,{" "}
                <code className="ds-code">offerLast</code>,{" "}
                <code className="ds-code">pollFirst</code>, and{" "}
                <code className="ds-code">pollLast</code>. Best default for{" "}
                <strong className="ds-strong">BFS queues</strong>,{" "}
                <strong className="ds-strong">stacks</strong>, and{" "}
                <strong className="ds-strong">monotonic deques</strong>. (Does
                not allow <code className="ds-code">null</code> elements.)
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title" style={{ color: tokens.accent }}>
                PriorityQueue&lt;E&gt;
              </div>
              <p className="ds-p" style={{ margin: 0, fontSize: 13 }}>
                Backed by a <strong className="ds-strong">Binary Heap</strong>.
                By default it is a <strong className="ds-strong">Min-Heap</strong>{" "}
                (smallest element at head). <code className="ds-code">offer</code>{" "}
                and <code className="ds-code">poll</code> take{" "}
                <span className="tc tc-log">O(log n)</span>;{" "}
                <code className="ds-code">peek</code> takes{" "}
                <span className="tc tc-1">O(1)</span>. Pass a{" "}
                <code className="ds-code">Comparator</code> for a Max-Heap.
              </p>
            </div>
          </div>

          <pre className="ds-pre">{`// 1. FIFO Queue (BFS)
Queue<Integer> q = new ArrayDeque<>();
q.offer(10); q.offer(20);
int front = q.poll(); // 10

// 2. Min-Heap vs Max-Heap
PriorityQueue<Integer> minHeap = new PriorityQueue<>();
PriorityQueue<Integer> maxHeap = new PriorityQueue<>((a, b) -> Integer.compare(b, a));`}</pre>

          <div className="callout warn">
            <div className="callout-label">Safe Methods vs Exception-Throwing Methods</div>
            Always prefer <code className="ds-code">offer(x)</code>,{" "}
            <code className="ds-code">poll()</code>, and{" "}
            <code className="ds-code">peek()</code> over{" "}
            <code className="ds-code">add(x)</code>,{" "}
            <code className="ds-code">remove()</code>, and{" "}
            <code className="ds-code">element()</code>. On an empty queue,{" "}
            <code className="ds-code">poll()</code> and{" "}
            <code className="ds-code">peek()</code> safely return{" "}
            <code className="ds-code">null</code>, whereas{" "}
            <code className="ds-code">remove()</code> and{" "}
            <code className="ds-code">element()</code> throw{" "}
            <code className="ds-code">NoSuchElementException</code>.
          </div>
        </>
      ),
    },

    // ─── Section 05 ────────────────────────────────────────────────────────
    {
      id: "jcf5",
      labelText: "Section 05",
      labelColor: tokens.accent2,
      title: "Map — HashMap, LinkedHashMap & TreeMap",
      navLabel: "HashMap & TreeMap",
      render: () => (
        <>
          <p className="ds-p">
            A <code className="ds-code">Map&lt;K, V&gt;</code> stores{" "}
            <strong className="ds-strong">key-value pairs</strong> where every{" "}
            <strong className="ds-strong">key is unique</strong>. Calling{" "}
            <code className="ds-code">put(k, v)</code> when{" "}
            <code className="ds-code">k</code> already exists overwrites the old
            value.
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Implementation</th>
                <th>Key Ordering</th>
                <th>Null Keys</th>
                <th>get / put / remove</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">HashMap</code></td>
                <td>Unordered</td>
                <td>1 <code className="ds-code">null</code> key allowed</td>
                <td><span className="tc tc-1">O(1)</span> average (<span className="tc tc-n">O(n)</span> worst)</td>
              </tr>
              <tr>
                <td><code className="ds-code">LinkedHashMap</code></td>
                <td>Insertion order (or access order for LRU cache)</td>
                <td>1 <code className="ds-code">null</code> key allowed</td>
                <td><span className="tc tc-1">O(1)</span> average</td>
              </tr>
              <tr>
                <td><code className="ds-code">TreeMap</code></td>
                <td>Sorted by key (Red-Black Tree)</td>
                <td>No <code className="ds-code">null</code> key (throws NPE)</td>
                <td><span className="tc tc-log">O(log n)</span></td>
              </tr>
            </tbody>
          </table>

          <div className="trick-box">
            <div className="trick-title">Pro Tip — Always Use getOrDefault() for Frequency &amp; Updates</div>
            If a key is missing, <code className="ds-code">map.get(key)</code>{" "}
            returns <code className="ds-code">null</code>. Writing{" "}
            <code className="ds-code">map.get(k) + 1</code> throws a{" "}
            <code className="ds-code">NullPointerException</code> (and string
            concatenation produces <code className="ds-code">&quot;null...&quot;</code>).
            Use <code className="ds-code">getOrDefault</code> instead:
            <pre className="ds-pre" style={{ marginTop: "0.45rem", marginBottom: 0 }}>{`Map<Integer, Integer> freq = new HashMap<>();
for (int x : arr) {
    freq.put(x, freq.getOrDefault(x, 0) + 1);
}`}</pre>
          </div>
        </>
      ),
    },

    // ─── Section 06 ────────────────────────────────────────────────────────
    {
      id: "jcf6",
      labelText: "Section 06",
      labelColor: tokens.accent2,
      title: "Iterator & the ConcurrentModificationException Pitfall",
      navLabel: "Iterator Pitfall",
      render: () => (
        <>
          <p className="ds-p">
            Every <code className="ds-code">Collection</code> implements{" "}
            <code className="ds-code">Iterable</code>, which exposes{" "}
            <code className="ds-code">iterator()</code>. An{" "}
            <code className="ds-code">Iterator&lt;E&gt;</code> walks elements
            sequentially using <code className="ds-code">hasNext()</code> and{" "}
            <code className="ds-code">next()</code>. For lists,{" "}
            <code className="ds-code">listIterator()</code> also supports
            backward traversal (<code className="ds-code">hasPrevious()</code>,{" "}
            <code className="ds-code">previous()</code>).
          </p>

          <div className="callout warn">
            <div className="callout-label">Fail-Fast Trap — ConcurrentModificationException</div>
            Enhanced <code className="ds-code">for-each</code> loops use an{" "}
            <code className="ds-code">Iterator</code> under the hood. Each
            collection tracks an internal <code className="ds-code">modCount</code>;
            if you call <code className="ds-code">list.remove(...)</code> or{" "}
            <code className="ds-code">list.add(...)</code> directly during a{" "}
            <code className="ds-code">for-each</code> loop,{" "}
            <code className="ds-code">modCount</code> changes without the
            iterator&apos;s knowledge, and Java immediately throws{" "}
            <code className="ds-code">ConcurrentModificationException</code>!
          </div>

          <pre className="ds-pre">{`// WRONG: throws ConcurrentModificationException
for (int x : list) {
    if (x % 2 == 0) list.remove(Integer.valueOf(x));
}

// RIGHT (1): Use Iterator.remove()
Iterator<Integer> it = list.iterator();
while (it.hasNext()) {
    if (it.next() % 2 == 0) {
        it.remove(); // Safely updates both list and iterator's expectedModCount
    }
}

// RIGHT (2): Java 8+ removeIf()
list.removeIf(x -> x % 2 == 0);`}</pre>
        </>
      ),
    },
  ],
};
