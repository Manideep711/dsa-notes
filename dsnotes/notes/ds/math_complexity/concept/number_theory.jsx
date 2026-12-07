import React from "react";
import { tokens } from "../../../../tokens";

export const numberTheoryTab = {
  id: "numberTheory",
  label: "Number Theory & Mod Math",
  colorVar: tokens.accent3,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "nt1",
      labelText: "Section 01",
      labelColor: tokens.accent3,
      title: "Euclidean GCD & Overflow-Safe LCM",
      navLabel: "Euclidean GCD & LCM",
      render: () => (
        <>
          <p className="ds-p">
            The <strong className="ds-strong">Greatest Common Divisor</strong>{" "}
            <code className="ds-code">gcd(a, b)</code> is the largest positive integer that divides
            both <code className="ds-code">a</code> and <code className="ds-code">b</code> without
            a remainder. Instead of testing every divisor up to{" "}
            <code className="ds-code">min(a, b)</code> in <span className="tc tc-n">O(min(a, b))</span>,
            Euclid's algorithm shrinks the problem exponentially in{" "}
            <span className="tc tc-log">O(log(min(a, b)))</span>.
          </p>

          <div className="callout proof">
            <div className="callout-label">Core Intuition — Why gcd(a, b) = gcd(b, a % b)</div>
            Suppose <code className="ds-code">d</code> divides both <code className="ds-code">a</code>{" "}
            and <code className="ds-code">b</code>. Write{" "}
            <code className="ds-code">a = q · b + r</code> where{" "}
            <code className="ds-code">r = a % b</code>. Since{" "}
            <code className="ds-code">r = a - q · b</code> and <code className="ds-code">d</code>{" "}
            divides both terms on the right, <code className="ds-code">d</code>{" "}
            <strong className="ds-strong">must also divide the remainder</strong>{" "}
            <code className="ds-code">r</code>! Thus <code className="ds-code">(a, b)</code> and{" "}
            <code className="ds-code">(b, a % b)</code> share the exact same set of common divisors,
            until <code className="ds-code">b == 0</code> where <code className="ds-code">gcd(a, 0) = a</code>.
          </div>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>DRY RUN: GCD(48, 18)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                <code className="ds-code">gcd(48, 18)</code> →{" "}
                <code className="ds-code">gcd(18, 48 % 18 = 12)</code> →{" "}
                <code className="ds-code">gcd(12, 18 % 12 = 6)</code> →{" "}
                <code className="ds-code">gcd(6, 12 % 6 = 0)</code> →{" "}
                <strong className="ds-strong">6</strong>.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent }}>OVERFLOW-SAFE LCM</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Since <code className="ds-code">gcd(a, b) · lcm(a, b) = a · b</code>, computing{" "}
                <code className="ds-code">(a * b) / gcd</code> can{" "}
                <strong className="ds-strong">overflow 32-bit int / 64-bit long</strong>! Always
                divide first: <code className="ds-code">(a / gcd(a, b)) * b</code>.
              </p>
            </div>
          </div>

          <div className="callout warn">
            <div className="callout-label">Interview Tip — Coprime &amp; Zero Edge Cases</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                Two numbers are <strong className="ds-strong">coprime</strong> iff{" "}
                <code className="ds-code">gcd(a, b) == 1</code>.
              </li>
              <li>
                If either <code className="ds-code">a == 0</code> or{" "}
                <code className="ds-code">b == 0</code>, <code className="ds-code">lcm(a, b) = 0</code>{" "}
                (guard against dividing by zero if both are <code className="ds-code">0</code>).
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">GcdLcm</span> {"{\n"}
              {"  "}<span className="cmt">// Iterative Euclidean GCD — O(log(min(a, b))) time, O(1) space</span>{"\n"}
              {"  "}<span className="kw">static long</span> <span className="fn">gcd</span>(<span className="kw">long</span> a, <span className="kw">long</span> b) {"{\n"}
              {"    "}a = Math.<span className="fn">abs</span>(a);{"\n"}
              {"    "}b = Math.<span className="fn">abs</span>(b);{"\n"}
              {"    "}<span className="kw">while</span> (b != <span className="num">0</span>) {"{\n"}
              {"      "}<span className="kw">long</span> rem = a % b;{"\n"}
              {"      "}a = b;{"\n"}
              {"      "}b = rem;{"\n"}
              {"    }\n"}
              {"    "}<span className="kw">return</span> a;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="cmt">// Overflow-guarded LCM: divide BEFORE multiplying</span>{"\n"}
              {"  "}<span className="kw">static long</span> <span className="fn">lcm</span>(<span className="kw">long</span> a, <span className="kw">long</span> b) {"{\n"}
              {"    "}<span className="kw">if</span> (a == <span className="num">0</span> || b == <span className="num">0</span>) <span className="kw">return</span> <span className="num">0</span>;{"\n"}
              {"    "}<span className="kw">return</span> (a / <span className="fn">gcd</span>(a, b)) * b;{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "nt2",
      labelText: "Section 02",
      labelColor: tokens.accent3,
      title: "Sieve of Eratosthenes — O(n log log n)",
      navLabel: "Sieve of Eratosthenes",
      render: () => (
        <>
          <p className="ds-p">
            Checking each number up to <code className="ds-code">n</code> individually takes{" "}
            <span className="tc tc-bad">O(n √n)</span>. The{" "}
            <strong className="ds-strong">Sieve of Eratosthenes</strong> flips the perspective:
            instead of testing <em>"is x prime?"</em>, whenever we find a prime{" "}
            <code className="ds-code">i</code>, we{" "}
            <strong className="ds-strong">cross out all its multiples</strong> starting from{" "}
            <code className="ds-code">i * i</code>.
          </p>

          <div className="trick-box">
            <div className="trick-title">Core Intuition — Why Start at i * i and Stop at i * i &lt;= n?</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Why inner loop starts at i * i:</strong> Any smaller
                multiple <code className="ds-code">i * k</code> (with <code className="ds-code">k &lt; i</code>)
                already has a prime factor <code className="ds-code">≤ k &lt; i</code>, so it was{" "}
                <em>already crossed out</em> in an earlier pass! (e.g., for{" "}
                <code className="ds-code">i = 5</code>, <code className="ds-code">10, 15, 20</code>{" "}
                were crossed out by <code className="ds-code">2</code> and{" "}
                <code className="ds-code">3</code>; first new composite is{" "}
                <code className="ds-code">25</code>).
              </li>
              <li>
                <strong className="ds-strong">Why outer loop stops at i * i &lt;= n:</strong> Every
                composite <code className="ds-code">c ≤ n</code> must have at least one prime factor{" "}
                <code className="ds-code">≤ √n</code>.
              </li>
              <li>
                <strong className="ds-strong">Complexity:</strong>{" "}
                <code className="ds-code">n/2 + n/3 + n/5 + …</code> (sum of reciprocals of primes)
                = <span className="tc tc-log">O(n log log n)</span> time,{" "}
                <span className="tc tc-n">O(n)</span> space.
              </li>
            </ul>
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 520 225" width="100%" style={{ maxWidth: 520, height: "auto" }}>
              {(() => {
                const primes = new Set([2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
                const nums = Array.from({ length: 30 }, (_, idx) => idx + 1);
                return nums.map((num, idx) => {
                  const col = idx % 10;
                  const row = Math.floor(idx / 10);
                  const x = 16 + col * 49;
                  const y = 14 + row * 52;
                  const isOne = num === 1;
                  const isPrime = primes.has(num);
                  let badge = "";
                  let stroke = "#3f3f46";
                  let fill = "#18181c";
                  let textColor = tokens.muted;

                  if (isPrime) {
                    fill = `${tokens.accent3}24`;
                    stroke = tokens.accent3;
                    textColor = tokens.accent3;
                  } else if (!isOne) {
                    if (num % 2 === 0) {
                      badge = "×2";
                      stroke = `${tokens.accent2}66`;
                    } else if (num % 3 === 0) {
                      badge = "×3";
                      stroke = `${tokens.accent}66`;
                    } else if (num % 5 === 0) {
                      badge = "×5";
                      stroke = `${tokens.accent5}88`;
                    }
                  }

                  return (
                    <g key={num}>
                      <rect
                        x={x}
                        y={y}
                        width="42"
                        height="40"
                        rx="6"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isPrime ? "1.8" : "1.2"}
                      />
                      <text
                        x={x + 21}
                        y={y + 22}
                        textAnchor="middle"
                        fill={textColor}
                        fontFamily="JetBrains Mono"
                        fontSize="13"
                        fontWeight={isPrime ? "700" : "500"}
                        textDecoration={!isPrime && !isOne ? "line-through" : "none"}
                      >
                        {num}
                      </text>
                      {badge && (
                        <text
                          x={x + 21}
                          y={y + 35}
                          textAnchor="middle"
                          fill={tokens.muted}
                          fontFamily="JetBrains Mono"
                          fontSize="9"
                        >
                          {badge}
                        </text>
                      )}
                    </g>
                  );
                });
              })()}
              {/* Legend */}
              <rect x="16" y="182" width="14" height="14" rx="3" fill={`${tokens.accent3}24`} stroke={tokens.accent3} strokeWidth="1.5" />
              <text x="36" y="193" fill={tokens.textSecondary} fontFamily="JetBrains Mono" fontSize="11">Prime</text>
              <text x="108" y="193" fill={tokens.accent2} fontFamily="JetBrains Mono" fontSize="11">×2: 4,6,8…</text>
              <text x="220" y="193" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="11">×3 (from 3²=9): 9,15,21,27</text>
              <text x="415" y="193" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="11">×5 (from 5²=25): 25</text>
            </svg>
            <figcaption>
              Sieve on 1..30: 1 is neither prime nor composite. Outer loop only needs i ≤ √30 (i = 2, 3, 5).
            </figcaption>
          </figure>

          <pre className="ds-pre">
            <code>
              <span className="kw">import</span> java.util.Arrays;{"\n\n"}
              <span className="kw">class</span> <span className="type">Sieve</span> {"{\n"}
              {"  "}<span className="cmt">// Returns count of primes &lt;= n in O(n log log n) time</span>{"\n"}
              {"  "}<span className="kw">static int</span> <span className="fn">countPrimes</span>(<span className="kw">int</span> n) {"{\n"}
              {"    "}<span className="kw">if</span> (n &lt; <span className="num">2</span>) <span className="kw">return</span> <span className="num">0</span>;{"\n"}
              {"    "}<span className="kw">boolean</span>[] isPrime = <span className="kw">new boolean</span>[n + <span className="num">1</span>];{"\n"}
              {"    "}Arrays.<span className="fn">fill</span>(isPrime, <span className="kw">true</span>);{"\n"}
              {"    "}isPrime[<span className="num">0</span>] = isPrime[<span className="num">1</span>] = <span className="kw">false</span>;{"\n\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">2</span>; (<span className="kw">long</span>) i * i &lt;= n; i++) {"{\n"}
              {"      "}<span className="kw">if</span> (isPrime[i]) {"{\n"}
              {"        "}<span className="kw">for</span> (<span className="kw">int</span> j = i * i; j &lt;= n; j += i) {"{\n"}
              {"          "}isPrime[j] = <span className="kw">false</span>;{"\n"}
              {"        }\n"}
              {"      }\n"}
              {"    }\n\n"}
              {"    "}<span className="kw">int</span> count = <span className="num">0</span>;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">2</span>; i &lt;= n; i++) {"{\n"}
              {"      "}<span className="kw">if</span> (isPrime[i]) count++;{"\n"}
              {"    }\n"}
              {"    "}<span className="kw">return</span> count;{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "nt3",
      labelText: "Section 03",
      labelColor: tokens.accent3,
      title: "Binary Exponentiation & Modular Arithmetic",
      navLabel: "Binary Expo & Mod Math",
      render: () => (
        <>
          <p className="ds-p">
            Computing <code className="ds-code">aᵇ % m</code> by multiplying{" "}
            <code className="ds-code">a</code> by itself <code className="ds-code">b</code> times
            takes <span className="tc tc-bad">O(b)</span> — impossible when{" "}
            <code className="ds-code">b = 10⁹</code> or <code className="ds-code">10¹⁸</code>.{" "}
            <strong className="ds-strong">Binary Exponentiation</strong> (exponentiation by squaring)
            computes it in <span className="tc tc-log">O(log b)</span> steps!
          </p>

          <div className="callout proof">
            <div className="callout-label">Core Intuition — Write the Exponent in Binary</div>
            Look at <code className="ds-code">3¹³</code>. In binary,{" "}
            <code className="ds-code">13 = 1101₂ = 8 + 4 + 1</code>, so{" "}
            <code className="ds-code">3¹³ = 3⁸ · 3⁴ · 3¹</code>.
            <br />
            As we scan the bits of <code className="ds-code">b</code> from right to left (
            <code className="ds-code">b &gt;&gt;= 1</code>), we square the base each step (
            <code className="ds-code">3¹, 3², 3⁴, 3⁸</code>) and multiply it into{" "}
            <code className="ds-code">res</code>{" "}
            <strong className="ds-strong">only when the current bit is 1</strong> (
            <code className="ds-code">(b &amp; 1) == 1</code>).
          </div>

          <h3 className="ds-h3">Modular Arithmetic Rules (M = 10⁹ + 7)</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Operation</th>
                <th>Formula</th>
                <th>Overflow / Negative Guard</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Addition</td>
                <td><code className="ds-code">(a + b) % M</code></td>
                <td><code className="ds-code">((a % M) + (b % M)) % M</code></td>
              </tr>
              <tr>
                <td>Subtraction</td>
                <td><code className="ds-code">(a - b) % M</code></td>
                <td><code className="ds-code">((a % M) - (b % M) + M) % M</code> (keeps result ≥ 0!)</td>
              </tr>
              <tr>
                <td>Multiplication</td>
                <td><code className="ds-code">(a * b) % M</code></td>
                <td>Cast to <code className="ds-code">long</code> before multiplying: <code className="ds-code">((a % M) * (b % M)) % M</code></td>
              </tr>
              <tr>
                <td>Division</td>
                <td><code className="ds-code">(a / b) % M</code></td>
                <td><strong>Not</strong> <code className="ds-code">(a%M)/(b%M)</code>! Use Modular Inverse: <code className="ds-code">a * b^(M-2) % M</code> (when <code className="ds-code">M</code> is prime)</td>
              </tr>
            </tbody>
          </table>

          <div className="callout warn">
            <div className="callout-label">Pro Tip — Why 10⁹ + 7?</div>
            <code className="ds-code">10⁹ + 7</code> is a <strong className="ds-strong">prime</strong>{" "}
            (so Fermat's Little Theorem <code className="ds-code">b⁻¹ ≡ b^(M-2) mod M</code> works),
            and two numbers <code className="ds-code">&lt; 10⁹ + 7</code> fit in a 32-bit{" "}
            <code className="ds-code">int</code> while their product{" "}
            <code className="ds-code">(~10¹⁸)</code> fits safely inside a 64-bit{" "}
            <code className="ds-code">long</code> (<code className="ds-code">9.22 × 10¹⁸</code>).
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">ModMath</span> {"{\n"}
              {"  "}<span className="kw">static final long</span> MOD = <span className="num">1_000_000_007L</span>;{"\n\n"}
              {"  "}<span className="cmt">// Computes (base^exp) % mod in O(log exp) time, O(1) space</span>{"\n"}
              {"  "}<span className="kw">static long</span> <span className="fn">modPow</span>(<span className="kw">long</span> base, <span className="kw">long</span> exp, <span className="kw">long</span> mod) {"{\n"}
              {"    "}<span className="kw">long</span> res = <span className="num">1</span>;{"\n"}
              {"    "}base %= mod;{"\n"}
              {"    "}<span className="kw">while</span> (exp &gt; <span className="num">0</span>) {"{\n"}
              {"      "}<span className="kw">if</span> ((exp &amp; <span className="num">1</span>) == <span className="num">1</span>) {"{\n"}
              {"        "}res = (res * base) % mod;{"\n"}
              {"      }\n"}
              {"      "}base = (base * base) % mod;{"\n"}
              {"      "}exp &gt;&gt;= <span className="num">1</span>;{"\n"}
              {"    }\n"}
              {"    "}<span className="kw">return</span> res;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="cmt">// Modular inverse when mod is prime (Fermat's Little Theorem)</span>{"\n"}
              {"  "}<span className="kw">static long</span> <span className="fn">modInverse</span>(<span className="kw">long</span> a, <span className="kw">long</span> mod) {"{\n"}
              {"    "}<span className="kw">return</span> <span className="fn">modPow</span>(a, mod - <span className="num">2</span>, mod);{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
