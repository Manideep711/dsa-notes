import React from "react";
import { tokens } from "../../../../tokens";

export const hashMapImplTab = {
  id: "hashMapImpl",
  label: "HashMap From Scratch",
  colorVar: tokens.accent4,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "hmi1",
      labelText: "Section 01",
      labelColor: tokens.accent4,
      title: "Architecture — Separate Chaining with LinkedList<Node>[]",
      navLabel: "Bucket Architecture",
      render: () => (
        <>
          <p className="ds-p">
            To build a generic <code className="ds-code">MyHashMap&lt;K, V&gt;</code>{" "}
            from scratch using <strong className="ds-strong">Separate Chaining</strong>,
            our backing store is an array of linked lists:{" "}
            <code className="ds-code">LinkedList&lt;Node&gt;[] buckets</code>.
            Each <code className="ds-code">Node</code> holds a{" "}
            <code className="ds-code">(K key, V value)</code> pair.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-card-title" style={{ color: tokens.accent4 }}>
                Private Internal State
              </div>
              <p className="ds-p" style={{ margin: 0, fontSize: 13 }}>
                <code className="ds-code">tableSize</code> (default{" "}
                <code className="ds-code">16</code>),{" "}
                <code className="ds-code">elements</code> (node count{" "}
                <code className="ds-code">n</code>, starts at{" "}
                <code className="ds-code">0</code>), and{" "}
                <code className="ds-code">threshold = 0.75</code> are kept{" "}
                <code className="ds-code">private</code> so callers never depend
                on internal capacity or resizing details.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title" style={{ color: tokens.accent2 }}>
                Initialization Rule
              </div>
              <p className="ds-p" style={{ margin: 0, fontSize: 13 }}>
                Creating <code className="ds-code">new LinkedList[tableSize]</code>{" "}
                only allocates an array of <code className="ds-code">null</code>{" "}
                references! You must loop <code className="ds-code">0 .. tableSize - 1</code>{" "}
                and assign <code className="ds-code">buckets[i] = new LinkedList&lt;&gt;()</code>{" "}
                to prevent <code className="ds-code">NullPointerException</code>.
              </p>
            </div>
          </div>

          <div className="diagram-wrap">
            <svg viewBox="0 0 660 220" width="100%" style={{ maxWidth: 660 }}>
              <text x="330" y="18" textAnchor="middle" fill="var(--text2)" fontSize="11" fontWeight="600">
                MyHashMap&lt;K, V&gt; — Array of LinkedList&lt;Node&gt; Buckets
              </text>

              {/* Key -> hash -> bucket */}
              <rect x="20" y="76" width="96" height="32" rx="6" fill="rgba(168,85,247,0.16)" stroke="var(--accent4)" strokeWidth="1.4" />
              <text x="68" y="96" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">key = 5</text>

              <line x1="116" y1="92" x2="150" y2="92" stroke="var(--accent4)" strokeWidth="1.4" />
              <polygon points="148,88 156,92 148,96" fill="var(--accent4)" />

              <rect x="156" y="72" width="112" height="40" rx="6" fill="var(--surface2)" stroke="var(--border)" strokeWidth="1.2" />
              <text x="212" y="89" textAnchor="middle" fill="var(--text)" fontSize="10" fontWeight="600">getBucketIndex(5)</text>
              <text x="212" y="104" textAnchor="middle" fill="var(--accent4)" fontSize="10" fontWeight="700">5 % 4 = 1</text>

              <line x1="268" y1="92" x2="306" y2="92" stroke="var(--accent4)" strokeWidth="1.4" />
              <polygon points="304,88 312,92 304,96" fill="var(--accent4)" />

              {/* Buckets 0..3 */}
              {[0, 1, 2, 3].map((i) => {
                const y = 38 + i * 42;
                const active = i === 1;
                return (
                  <g key={i}>
                    <rect
                      x="314"
                      y={y}
                      width="56"
                      height="30"
                      rx="5"
                      fill={active ? "rgba(168,85,247,0.18)" : "var(--surface2)"}
                      stroke={active ? "var(--accent4)" : "var(--border)"}
                      strokeWidth={active ? "1.6" : "1"}
                    />
                    <text x="342" y={y + 19} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">
                      [{i}]
                    </text>
                  </g>
                );
              })}

              {/* Bucket 0 -> empty */}
              <line x1="370" y1="53" x2="404" y2="53" stroke="var(--text3)" strokeWidth="1.2" />
              <text x="424" y="57" textAnchor="middle" fill="var(--text3)" fontSize="10">empty</text>

              {/* Bucket 1 -> (5, "C") -> (1, "A") */}
              <line x1="370" y1="95" x2="402" y2="95" stroke="var(--accent4)" strokeWidth="1.5" />
              <polygon points="400,91 408,95 400,99" fill="var(--accent4)" />
              <rect x="408" y="80" width="94" height="30" rx="5" fill="rgba(168,85,247,0.16)" stroke="var(--accent4)" strokeWidth="1.4" />
              <text x="455" y="99" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">5 : &quot;C&quot;</text>

              <line x1="502" y1="95" x2="532" y2="95" stroke="var(--accent4)" strokeWidth="1.5" />
              <polygon points="530,91 538,95 530,99" fill="var(--accent4)" />
              <rect x="538" y="80" width="94" height="30" rx="5" fill="rgba(59,130,246,0.14)" stroke="var(--accent2)" strokeWidth="1.3" />
              <text x="585" y="99" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="600">1 : &quot;A&quot;</text>

              {/* Bucket 2 -> (2, "B") */}
              <line x1="370" y1="137" x2="402" y2="137" stroke="var(--accent2)" strokeWidth="1.3" />
              <polygon points="400,133 408,137 400,141" fill="var(--accent2)" />
              <rect x="408" y="122" width="94" height="30" rx="5" fill="rgba(59,130,246,0.14)" stroke="var(--accent2)" strokeWidth="1.3" />
              <text x="455" y="141" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="600">2 : &quot;B&quot;</text>

              {/* Bucket 3 -> empty */}
              <line x1="370" y1="179" x2="404" y2="179" stroke="var(--text3)" strokeWidth="1.2" />
              <text x="424" y="183" textAnchor="middle" fill="var(--text3)" fontSize="10">empty</text>
            </svg>
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "hmi2",
      labelText: "Section 02",
      labelColor: tokens.accent4,
      title: "Hash Function, Bucket Index & LinkedList Search",
      navLabel: "Hash & Bucket Search",
      render: () => (
        <>
          <p className="ds-p">
            Every core operation (<code className="ds-code">put</code>,{" "}
            <code className="ds-code">get</code>,{" "}
            <code className="ds-code">containsKey</code>,{" "}
            <code className="ds-code">remove</code>) follows the exact same
            two-helper pipeline:
          </p>

          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">1. <code className="ds-code">hashFunction(K key)</code> / <code className="ds-code">getBucketIndex(K key)</code>:</strong>{" "}
              Calls Java&apos;s <code className="ds-code">key.hashCode()</code>{" "}
              (or <code className="ds-code">Objects.hashCode(key)</code> to handle{" "}
              <code className="ds-code">null</code> safely) and compresses it into{" "}
              <code className="ds-code">[0, tableSize - 1]</code>.
            </li>
            <li>
              <strong className="ds-strong">2. <code className="ds-code">searchInLinkedList(K key, int bi)</code>:</strong>{" "}
              Scans <code className="ds-code">buckets[bi]</code> comparing{" "}
              <code className="ds-code">Objects.equals(node.key, key)</code>.
              Returns the node&apos;s list index (<code className="ds-code">0 .. list.size() - 1</code>)
              if found, or <code className="ds-code">-1</code> if absent.
            </li>
          </ul>

          <div className="trick-box">
            <div className="trick-title">Subtle Bug Guard — Math.abs(Integer.MIN_VALUE)</div>
            Using <code className="ds-code">Math.abs(key.hashCode()) % tableSize</code>{" "}
            works for almost all keys, <em>except</em> when{" "}
            <code className="ds-code">hashCode()</code> equals{" "}
            <code className="ds-code">Integer.MIN_VALUE</code> (<code className="ds-code">-2147483648</code>),
            where <code className="ds-code">Math.abs</code> overflows and still
            returns a negative number! Masking off the sign bit via{" "}
            <code className="ds-code">(hash &amp; 0x7fffffff) % tableSize</code>{" "}
            guarantees a non-negative bucket index in every case.
          </div>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "hmi3",
      labelText: "Section 03",
      labelColor: tokens.accent4,
      title: "Head Insertion, Load Factor & rehash() Dry-Run",
      navLabel: "Rehashing & Dry-Run",
      render: () => (
        <>
          <p className="ds-p">
            In <code className="ds-code">put(key, value)</code>, if{" "}
            <code className="ds-code">searchInLinkedList</code> returns{" "}
            <code className="ds-code">-1</code>, we insert the new{" "}
            <code className="ds-code">Node(key, value)</code> at the{" "}
            <strong className="ds-strong">head</strong> of{" "}
            <code className="ds-code">buckets[bi]</code> via{" "}
            <code className="ds-code">addFirst</code> (or <code className="ds-code">add(0, node)</code>)
            in <span className="tc tc-1">O(1)</span> and increment{" "}
            <code className="ds-code">elements++</code>. Otherwise, we update the
            existing node&apos;s value in-place.
          </p>

          <p className="ds-p">
            After inserting, we compute the{" "}
            <strong className="ds-strong">load factor</strong>{" "}
            <code className="ds-code">double loadFactor = (double) elements / tableSize</code>.
            When <code className="ds-code">loadFactor &gt; 0.75</code>, chains
            are getting too long, so we trigger <code className="ds-code">rehash()</code>:
          </p>

          <div className="ds-steps">
            <div className="ds-step">
              <div className="ds-step-num">1</div>
              <div className="ds-step-body">
                Save <code className="ds-code">oldBuckets = buckets</code>.
              </div>
            </div>
            <div className="ds-step">
              <div className="ds-step-num">2</div>
              <div className="ds-step-body">
                Double <code className="ds-code">tableSize *= 2</code> and reset{" "}
                <code className="ds-code">elements = 0</code>.
              </div>
            </div>
            <div className="ds-step">
              <div className="ds-step-num">3</div>
              <div className="ds-step-body">
                Allocate <code className="ds-code">buckets = new LinkedList[tableSize]</code>{" "}
                and initialize each slot with an empty <code className="ds-code">LinkedList&lt;&gt;()</code>.
              </div>
            </div>
            <div className="ds-step">
              <div className="ds-step-num">4</div>
              <div className="ds-step-body">
                Iterate over every <code className="ds-code">Node</code> in{" "}
                <code className="ds-code">oldBuckets</code> and call{" "}
                <code className="ds-code">put(node.key, node.value)</code> so
                each key is re-hashed into its new <code className="ds-code">tableSize</code> bucket.
              </div>
            </div>
          </div>

          <h3 className="ds-h3">Dry-Run Trace (Initial Capacity = 4, Threshold = 0.75)</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Operation</th>
                <th>Bucket Index</th>
                <th>Action &amp; State</th>
                <th>Load Factor (<code className="ds-code">n / M</code>)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">put(1, &quot;A&quot;)</code></td>
                <td><code className="ds-code">1 % 4 = 1</code></td>
                <td>Insert at head of <code className="ds-code">[1]</code> → <code className="ds-code">[(1,A)]</code></td>
                <td><code className="ds-code">1 / 4 = 0.25</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">put(2, &quot;B&quot;)</code></td>
                <td><code className="ds-code">2 % 4 = 2</code></td>
                <td>Insert at head of <code className="ds-code">[2]</code> → <code className="ds-code">[(2,B)]</code></td>
                <td><code className="ds-code">2 / 4 = 0.50</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">put(2, &quot;B2&quot;)</code></td>
                <td><code className="ds-code">2 % 4 = 2</code></td>
                <td>Key <code className="ds-code">2</code> found at index 0 → update value to <code className="ds-code">&quot;B2&quot;</code></td>
                <td><code className="ds-code">2 / 4 = 0.50</code> (unchanged)</td>
              </tr>
              <tr>
                <td><code className="ds-code">put(5, &quot;C&quot;)</code></td>
                <td><code className="ds-code">5 % 4 = 1</code></td>
                <td>Collision! Head-insert into <code className="ds-code">[1]</code> → <code className="ds-code">[(5,C), (1,A)]</code></td>
                <td><code className="ds-code">3 / 4 = 0.75</code> (not &gt; 0.75)</td>
              </tr>
              <tr>
                <td><code className="ds-code">put(9, &quot;D&quot;)</code></td>
                <td><code className="ds-code">9 % 4 = 1</code></td>
                <td>Insert into <code className="ds-code">[1]</code> → <code className="ds-code">4 / 4 = 1.0 &gt; 0.75</code> → <strong className="ds-strong">rehash() to M=8!</strong> Now <code className="ds-code">5</code> moves to <code className="ds-code">[5]</code>; <code className="ds-code">1</code> &amp; <code className="ds-code">9</code> stay in <code className="ds-code">[1]</code></td>
                <td><code className="ds-code">4 / 8 = 0.50</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">remove(2)</code></td>
                <td><code className="ds-code">2 % 8 = 2</code></td>
                <td>Remove <code className="ds-code">(2,B2)</code> from <code className="ds-code">[2]</code>, <code className="ds-code">elements--</code>, return <code className="ds-code">&quot;B2&quot;</code></td>
                <td><code className="ds-code">3 / 8 = 0.375</code></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "hmi4",
      labelText: "Section 04",
      labelColor: tokens.accent4,
      title: "Complete MyHashMap<K, V> Implementation (Java)",
      navLabel: "Full Java Code",
      render: () => (
        <>
          <p className="ds-p">
            Below is the complete generic <code className="ds-code">MyHashMap&lt;K, V&gt;</code>{" "}
            supporting <code className="ds-code">put</code>,{" "}
            <code className="ds-code">get</code>,{" "}
            <code className="ds-code">containsKey</code>,{" "}
            <code className="ds-code">containsValue</code>,{" "}
            <code className="ds-code">remove</code>,{" "}
            <code className="ds-code">size</code>,{" "}
            <code className="ds-code">isEmpty</code>, and{" "}
            <code className="ds-code">iterate</code>.
          </p>

          <pre className="ds-pre">{`import java.util.LinkedList;
import java.util.Objects;

public class MyHashMap<K, V> {
    private class Node {
        K key;
        V value;

        Node(K key, V value) {
            this.key = key;
            this.value = value;
        }

        @Override
        public String toString() {
            return key + " : " + value;
        }
    }

    private LinkedList<Node>[] buckets;
    private int elements;
    private int tableSize;
    private final double threshold = 0.75;

    public MyHashMap() {
        this.tableSize = 16;
        this.elements = 0;
        initializeHashTable();
    }

    @SuppressWarnings("unchecked")
    private void initializeHashTable() {
        buckets = new LinkedList[tableSize];
        for (int i = 0; i < tableSize; i++) {
            buckets[i] = new LinkedList<>();
        }
    }

    private int hashFunction(K key) {
        int hash = Objects.hashCode(key);
        return (hash & 0x7fffffff) % tableSize;
    }

    private int getBucketIndex(K key) {
        return hashFunction(key);
    }

    private int searchInLinkedList(K key, int bi) {
        LinkedList<Node> list = buckets[bi];
        for (int idx = 0; idx < list.size(); idx++) {
            if (Objects.equals(list.get(idx).key, key)) {
                return idx;
            }
        }
        return -1;
    }

    private void rehash() {
        LinkedList<Node>[] oldBuckets = buckets;
        tableSize *= 2;
        elements = 0;
        initializeHashTable();

        for (LinkedList<Node> list : oldBuckets) {
            for (Node node : list) {
                put(node.key, node.value);
            }
        }
    }

    public void put(K key, V value) {
        int bi = getBucketIndex(key);
        int idx = searchInLinkedList(key, bi);

        if (idx == -1) {
            buckets[bi].addFirst(new Node(key, value)); // Insert at head
            elements++;
        } else {
            buckets[bi].get(idx).value = value;         // Update existing
        }

        double loadFactor = (double) elements / tableSize;
        if (loadFactor > threshold) {
            rehash();
        }
    }

    public V get(K key) {
        int bi = getBucketIndex(key);
        int idx = searchInLinkedList(key, bi);
        return (idx == -1) ? null : buckets[bi].get(idx).value;
    }

    public boolean containsKey(K key) {
        int bi = getBucketIndex(key);
        return searchInLinkedList(key, bi) != -1;
    }

    public boolean containsValue(V value) {
        for (int i = 0; i < tableSize; i++) {
            for (Node node : buckets[i]) {
                if (Objects.equals(node.value, value)) {
                    return true;
                }
            }
        }
        return false;
    }

    public V remove(K key) {
        int bi = getBucketIndex(key);
        int idx = searchInLinkedList(key, bi);
        if (idx == -1) return null;

        V val = buckets[bi].get(idx).value;
        buckets[bi].remove(idx);
        elements--;
        return val;
    }

    public int size() { return elements; }
    public boolean isEmpty() { return elements == 0; }

    public void iterate() {
        for (int i = 0; i < tableSize; i++) {
            for (Node node : buckets[i]) {
                System.out.print(node + "  ");
            }
        }
        System.out.println();
    }
}`}</pre>
        </>
      ),
    },

    // ─── Section 05 ────────────────────────────────────────────────────────
    {
      id: "hmi5",
      labelText: "Section 05",
      labelColor: tokens.accent4,
      title: "Complexity Analysis & Amortized O(1) Rehashing",
      navLabel: "Complexity Table",
      render: () => (
        <>
          <p className="ds-p">
            With a uniform hash function and <code className="ds-code">loadFactor ≤ 0.75</code>,
            the expected chain length <code className="ds-code">λ = n / M</code>{" "}
            is bounded by a constant (<code className="ds-code">&lt; 1</code>),
            making key-based operations <span className="tc tc-1">O(1)</span> on
            average.
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Operation</th>
                <th>Average Case</th>
                <th>Worst Case (All Collide)</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">put(K, V)</code></td>
                <td><span className="tc tc-1">O(1)</span> amortized</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td>Rehash is <span className="tc tc-n">O(n)</span>, amortized to <span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td><code className="ds-code">get(K)</code></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td>Scans only 1 bucket chain</td>
              </tr>
              <tr>
                <td><code className="ds-code">containsKey(K)</code></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td>Uses <code className="ds-code">getBucketIndex</code> + chain search</td>
              </tr>
              <tr>
                <td><code className="ds-code">containsValue(V)</code></td>
                <td><span className="tc tc-n">O(n + M)</span></td>
                <td><span className="tc tc-n">O(n + M)</span></td>
                <td>Values aren&apos;t hashed; must scan all buckets</td>
              </tr>
              <tr>
                <td><code className="ds-code">remove(K)</code></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><code className="ds-code">buckets[bi].remove(idx)</code> + <code className="ds-code">elements--</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">size()</code> / <code className="ds-code">isEmpty()</code></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Maintained via <code className="ds-code">elements</code> counter</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Space</strong></td>
                <td><span className="tc tc-n">O(n + M)</span></td>
                <td><span className="tc tc-n">O(n + M)</span></td>
                <td><code className="ds-code">M</code> bucket slots + <code className="ds-code">n</code> nodes</td>
              </tr>
            </tbody>
          </table>

          <div className="callout proof">
            <div className="callout-label">Why Rehashing Is Amortized O(1)</div>
            Because <code className="ds-code">rehash()</code> doubles{" "}
            <code className="ds-code">tableSize</code> each time, inserting{" "}
            <code className="ds-code">n</code> elements triggers rehashes of total
            cost <code className="ds-code">n + n/2 + n/4 + ... &lt; 2n</code>.
            Dividing <code className="ds-code">2n</code> total rehash work across{" "}
            <code className="ds-code">n</code> insertions yields{" "}
            <span className="tc tc-1">O(1)</span> amortized overhead per{" "}
            <code className="ds-code">put</code>.
          </div>
        </>
      ),
    },
  ],
};
