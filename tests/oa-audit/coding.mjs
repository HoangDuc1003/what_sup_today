// The public function is deterministic. Each form uses the same data for a given seed.
function generator(seed) {
  if (!Number.isSafeInteger(seed)) throw new TypeError("Expected an integer seed");
  let state = (seed ^ Math.imul(Math.floor(seed / 4294967296), 0x9e3779b1)) >>> 0;
  return (lo, hi) => {
    state = (state + 0x6d2b79f5) >>> 0;
    let x = Math.imul(state ^ (state >>> 15), state | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    x = (x ^ (x >>> 14)) >>> 0;
    return lo + Math.floor((x / 4294967296) * (hi - lo + 1));
  };
}

const seq = (n, fn) => Array.from({length: n}, (_, i) => fn(i));
const zeros = n => Array(n).fill(0);
const ascending = (a, b) => a - b;
const MOD = 1000000007;

// Keep the slow oracle independent of the stress-case implementation.
function question(form, versions, constraints, oracle, reference, build) {
  const cases = [];
  const add = (a, b, k, large = false) => {
    const expected = large ? reference(a, b, k) : oracle(a, b, k);
    if (!Number.isSafeInteger(expected) || (!large && expected !== reference(a, b, k))) {
      throw new Error("Reference disagreement in " + versions[0].slice(0, 35) + " at case " + cases.length);
    }
    cases.push({a, b, k, expected});
  };
  build(add, (a, b, k) => add(a, b, k, true));
  return {prompt: versions[form] + " " + constraints, cases};
}

function longestRun(a, b, k) {
  let best = 0;
  for (let start = 0; start < a.length; ++start) {
    for (let end = start; end < a.length; ++end) {
      if (Math.abs(a[end] - b[end]) > k) break;
      best = Math.max(best, end - start + 1);
    }
  }
  return best;
}

function longestRunFast(a, b, k) {
  let lastBad = -1, best = 0;
  for (let i = 0; i < a.length; i++) {
    if (Math.max(a[i], b[i]) - Math.min(a[i], b[i]) > k) lastBad = i;
    best = Math.max(best, i - lastBad);
  }
  return best;
}

function crossCount(a, b, k) {
  let result = 0;
  for (let i = 0; i < a.length; ++i)
    for (let j = 0; j < b.length; ++j)
      if (i !== j && a[i] + b[j] === k) ++result;
  return result;
}

function crossCountFast(a, b, k) {
  const freq = new Map();
  for (const v of b) freq.set(v, (freq.get(v) || 0) + 1);
  let total = 0;
  for (let i = 0; i < a.length; i++)
    total += (freq.get(k - a[i]) || 0) - Number(a[i] + b[i] === k);
  return total;
}

function matching(a, b, k) {
  const memo = new Map();
  function search(i, used) {
    if (i === a.length) return 0;
    const key = i + ":" + used;
    if (memo.has(key)) return memo.get(key);
    let best = search(i + 1, used);
    for (let j = 0; j < b.length; ++j) {
      if (!(used & (1 << j)) && a[i] <= b[j] && b[j] <= a[i] + k)
        best = Math.max(best, 1 + search(i + 1, used | (1 << j)));
    }
    memo.set(key, best);
    return best;
  }
  return search(0, 0);
}

function matchingFast(a, b, k) {
  const x = a.slice().sort(ascending), y = b.slice().sort(ascending);
  let i = 0, j = 0, pairs = 0;
  while (i < x.length && j < y.length) {
    if (x[i] > y[j]) ++j;
    else if (x[i] + k < y[j]) ++i;
    else { ++pairs; ++i; ++j; }
  }
  return pairs;
}

function adjacentBits(_a, _b, k) {
  let total = 0;
  for (let i = 0; i <= k; ++i) {
    const bits = i.toString(2);
    for (let j = 1; j < bits.length; ++j)
      if (bits[j - 1] === "1" && bits[j] === "1") total++;
  }
  return total;
}

function adjacentBitsFast(_a, _b, k) {
  const n = k + 1;
  let total = 0;
  for (let step = 1; 3 * step <= k; step *= 2) {
    const cycle = 4 * step;
    total += Math.floor(n / cycle) * step + Math.max(0, n % cycle - 3 * step);
  }
  return total;
}

function distinctBlock(a, b, k) {
  let best = 0;
  for (let i = 0; i < a.length; ++i) {
    for (let j = i + 1; j <= a.length; ++j) {
      if (new Set(b.slice(i, j)).size === j - i &&
          a.slice(i, j).reduce((x, y) => x + y, 0) <= k)
        best = Math.max(best, j - i);
    }
  }
  return best;
}

function distinctBlockFast(a, b, k) {
  const last = new Map();
  let sum = 0, left = 0, best = 0;
  for (let i = 0; i < a.length; i++) {
    sum += a[i];
    const prev = last.get(b[i]) ?? -1;
    while (left <= prev || sum > k) sum -= a[left++];
    last.set(b[i], i);
    best = Math.max(best, i - left + 1);
  }
  return best;
}

function balanced(a, b, k) {
  let total = 0;
  for (let i = 0; i < a.length; ++i) {
    let x = 0, y = 0;
    for (let j = i; j < a.length; ++j) {
      x += a[j]; y += b[j];
      if (j - i + 1 >= k && x === y) ++total;
    }
  }
  return total;
}

function balancedFast(a, b, k) {
  const seen = new Map(), diff = [0];
  let total = 0;
  for (let i = 1; i <= a.length; i++) {
    diff.push(diff[i - 1] + a[i - 1] - b[i - 1]);
    if (i < k) continue;
    const start = diff[i - k];
    seen.set(start, (seen.get(start) || 0) + 1);
    total += seen.get(diff[i]) || 0;
  }
  return total;
}

function cover(a, _b, k) {
  // Enumerate every assignment to at most k groups, in order of first use.
  let best = Infinity;
  function rec(i, groups, radius) {
    if (radius >= best) return;
    if (i === a.length) { best = radius; return; }
    for (let g = 0; g < groups.length; ++g) {
      const old = groups[g];
      const lo = Math.min(old[0], a[i]), hi = Math.max(old[1], a[i]);
      groups[g] = [lo, hi];
      rec(i + 1, groups, Math.max(radius, Math.ceil((hi - lo) / 2)));
      groups[g] = old;
    }
    if (groups.length < k) rec(i + 1, [...groups, [a[i], a[i]]], radius);
  }
  rec(0, [], 0);
  return best;
}

function coverFast(a, _b, k) {
  const x = a.slice().sort(ascending);
  let lo = 0, hi = x[x.length - 1] - x[0];
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let edge = -Infinity, groups = 0;
    for (const p of x) if (p > edge) { edge = p + 2 * mid; groups++; }
    if (groups <= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

function tasks(a, b, k) {
  let best = 0;
  for (let mask = 1; mask < 2 ** a.length; ++mask) {
    const due = [];
    let gain = 0;
    for (let i = 0; i < a.length; ++i) {
      if (mask & (1 << i)) { due.push(a[i]); gain += b[i]; }
    }
    if (due.sort(ascending).every((d, i) => i < d * k)) best = Math.max(best, gain);
  }
  return best;
}

function tasksFast(a, b, k) {
  const jobs = seq(a.length, i => i).sort((x, y) => b[y] - b[x]);
  const slots = Array(a.length + 1).fill(k);
  let total = 0;
  for (const i of jobs) {
    let day = Math.min(a.length, a[i]);
    while (day && !slots[day]) --day;
    if (day) { --slots[day]; total += b[i]; }
  }
  return total;
}

function routes(a, b, k) {
  let ways = zeros(k);
  ways[0] = 1;
  for (let len = 0; len < k; ++len) {
    if (ways[k - 1]) return ways[k - 1] % MOD;
    const next = zeros(k);
    for (let i = 0; i < a.length; ++i) next[b[i]] += ways[a[i]];
    ways = next;
  }
  return 0;
}

function routesFast(a, b, k) {
  const adj = seq(k, () => []);
  for (let i = 0; i < a.length; ++i) adj[a[i]].push(b[i]);
  const dist = Array(k).fill(-1), ways = zeros(k), queue = [0];
  dist[0] = 0; ways[0] = 1;
  for (let i = 0; i < queue.length; ++i) {
    const u = queue[i];
    for (const v of adj[u]) {
      if (dist[v] === -1) { dist[v] = dist[u] + 1; queue.push(v); }
      if (dist[v] === dist[u] + 1) ways[v] = (ways[v] + ways[u]) % MOD;
    }
  }
  return ways[k - 1];
}

function selections(a, b, k) {
  let best = 0;
  for (let mask = 1; mask < 2 ** a.length; ++mask) {
    let next = 0, count = 0, sum = 0;
    for (let i = 0; i < a.length; ++i) {
      if (!(mask & (1 << i))) continue;
      if (i < next) { count = k + 1; break; }
      ++count; sum += a[i]; next = i + b[i] + 1;
    }
    if (count <= k) best = Math.max(best, sum);
  }
  return best;
}

function selectionsFast(a, b, k) {
  const n = a.length;
  let prev = zeros(n + 1);
  for (let t = 0; t < k; ++t) {
    const next = zeros(n + 1);
    for (let i = n - 1; i >= 0; --i)
      next[i] = Math.max(next[i + 1], a[i] + prev[Math.min(n, i + 1 + b[i])]);
    prev = next;
  }
  return prev[0];
}

function pairRank(a, b, k) {
  return a.flatMap(x => b.map(y => Math.abs(x - y))).sort(ascending)[k - 1];
}

function pairRankFast(a, b, k) {
  const x = a.slice().sort(ascending), y = b.slice().sort(ascending);
  let lo = 0, hi = Math.max(x[x.length - 1] - y[0], y[y.length - 1] - x[0]);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let p = 0, q = 0, count = 0;
    for (const v of x) {
      while (p < y.length && y[p] < v - mid) ++p;
      while (q < y.length && y[q] <= v + mid) ++q;
      count += q - p;
    }
    if (count >= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

function grid(a, b, k) {
  const n = a.length;
  const d = seq(n, i => seq(n, j => {
    if (i === j) return 0;
    const rowGap = Math.abs(Math.floor(i / k) - Math.floor(j / k));
    const colGap = Math.abs(i % k - j % k);
    return rowGap + colGap === 1 && !b[i] && !b[j] ? a[j] : Infinity;
  }));
  for (let mid = 0; mid < n; ++mid)
    for (let i = 0; i < n; ++i)
      for (let j = 0; j < n; ++j)
        d[i][j] = Math.min(d[i][j], d[i][mid] + d[mid][j]);
  let ans = d[0][n - 1];
  for (let v = 1; v < n; ++v) ans = Math.min(ans, d[0][v] - a[v] + d[v][n - 1]);
  return Number.isFinite(ans) ? ans : -1;
}

function gridFast(a, b, k) {
  const n = a.length, dist = Array(n * 2).fill(Infinity), heap = [];
  function push(v, cost) {
    if (cost >= dist[v]) return;
    dist[v] = cost;
    let i = heap.length;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (heap[parent][0] <= cost) break;
      heap[i] = heap[parent];
      i = parent;
    }
    heap[i] = [cost, v];
  }
  function pop() {
    const head = heap[0], item = heap.pop();
    if (!heap.length) return head;
    let i = 0;
    while (i * 2 + 1 < heap.length) {
      let child = i * 2 + 1;
      if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) ++child;
      if (heap[child][0] >= item[0]) break;
      heap[i] = heap[child];
      i = child;
    }
    heap[i] = item;
    return head;
  }
  push(0, 0);
  while (heap.length) {
    const [cost, state] = pop();
    if (dist[state] !== cost) continue;
    const u = state % n, used = state >= n;
    if (u === n - 1) return cost;
    const move = v => {
      if (b[v]) return;
      push(v + (used ? n : 0), cost + a[v]);
      if (!used) push(v + n, cost);
    };
    if (u >= k) move(u - k);
    if (u + k < n) move(u + k);
    if (u % k) move(u - 1);
    if (u % k + 1 < k) move(u + 1);
  }
  return -1;
}

function groups(a, _b, k) {
  function search(i, left) {
    if (!left) return i === a.length ? 0 : Infinity;
    let best = Infinity;
    for (let j = i + 1; j <= a.length - left + 1; ++j) {
      const part = a.slice(i, j);
      best = Math.min(best, Math.max(...part) - Math.min(...part) + search(j, left - 1));
    }
    return best;
  }
  return search(0, k);
}

function groupsFast(a, _b, k) {
  const n = a.length;
  let prev = Array(n + 1).fill(Infinity);
  prev[0] = 0;
  for (let t = 1; t <= k; ++t) {
    const next = Array(n + 1).fill(Infinity);
    for (let i = t; i <= n; ++i) {
      let lo = Infinity, hi = -Infinity;
      for (let j = i - 1; j >= t - 1; --j) {
        lo = Math.min(lo, a[j]); hi = Math.max(hi, a[j]);
        next[i] = Math.min(next[i], prev[j] + hi - lo);
      }
    }
    prev = next;
  }
  return prev[n];
}

export function coding(seed, form = 0) {
  if (!Number.isSafeInteger(form)) throw new TypeError("Expected an integer form");
  const rand = generator(seed);
  const ints = (n, lo, hi) => seq(n, () => rand(lo, hi));
  const ask = (...args) => question(((form % 3) + 3) % 3, ...args);
  const T = 1000000000, MAX_INT = 2147483647;
  const S = [
    ask([
      "Two sensors sample the same machine at the same times. Their readings are a and b. Return the greatest number of consecutive samples for which the readings at each time differ by at most k in absolute value. Return 0 if no sample qualifies.",
      "An editor may cut any number of frames from the beginning and end of a video. In frame i the subject is at coordinate b[i] and the camera sees the closed interval from a[i] minus k to a[i] plus k. How many frames can the editor keep at most if the subject must be visible in every remaining frame? Return 0 if all frames must go.",
      "On each day i, two hikers wait at positions a[i] and b[i]. A portable walkway of length k can be placed anywhere on the line each morning. It must reach both hikers, including at its ends. Return the length in days of the longest uninterrupted visit that works, or 0 if none does."
    ], "The equally long arrays have 0 to 100000 entries each. Their entries are integers between -1000000000 and 1000000000. The integer k is between 0 and 1000000000 inclusive.",
    longestRun, longestRunFast, (add, large) => {
      add([], [], 0);
      add([-T], [T], T);
      add([0, 0, 0], [1, -1, 2], 1);
      add([9, 3, 4, 5], [4, 3, 4, 5], 0);
      add([1, 2, 3, 4, 5], [0, 1, 5, 4, 4], 1);
      for (let mask = 0; mask < 16; ++mask)
        add(zeros(4), seq(4, i => (mask >> i) & 1), 0);
      for (let j = 0; j < 14; ++j) {
        const n = rand(1, 24);
        add(ints(n, -4, 4), ints(n, -4, 4), rand(0, 7));
      }
      const x = ints(1600, -100, 100);
      large(x, x.map((v, i) => v + (i === 901 ? 5 : rand(-4, 4))), 4);
      large(ints(3000, -20, 20), ints(3000, -20, 20), 35);
    }),

    ask([
      "Each engineer i proposes two signed changes, a[i] for a server and b[i] for a client. Return the number of ways to take one server change and one client change from different engineers so their sum is exactly k. Proposals from different people remain distinct even if their values match.",
      "Two teams start at coordinates 0 and k on a track. Runner i on the first team moves by signed distance a[i]. Runner j on the second moves by minus b[j]. The two runners with the same number are siblings. Return the number of nonsibling cross-team pairs who finish at the same coordinate. Count every eligible pair independently.",
      "Every branch i can issue a payment of a[i] or cover a shortfall of b[i]. The office must meet a target k exactly. One branch makes the payment and a different branch must cover the entire remaining balance, even if it is zero or negative. Return the number of ordered choices of paying branch and covering branch. Equal amounts do not merge choices."
    ], "The arrays have equal length from 0 to 100000. Each entry and k is an integer from -1000000000 through 1000000000.",
    crossCount, crossCountFast, (add, large) => {
      add([], [], 0);
      add([8], [2], 10);
      add([0, 0], [0, 0], 0);
      add([T, -T, T], [-T, T, 0], 0);
      add([3, 4, 6, 4], [6, 5, 3, 6], 9);
      for (let mask = 0; mask < 16; ++mask)
        add([mask & 1, (mask >> 1) & 1], [(mask >> 2) & 1, mask >> 3], 1);
      for (let j = 0; j < 12; ++j) {
        const n = rand(1, 18);
        add(ints(n, -5, 5), ints(n, -5, 5), rand(-7, 7));
      }
      large(zeros(46400), zeros(46400), 0);
      large(ints(2000, -50, 50), ints(2000, -50, 50), rand(-10, 10));
    })
  ];

  const B = [
    ask([
      "Each visitor arrives at one of the times in a and will wait up to k minutes, including exactly k. Each time in b is a one-person appointment. Return the largest number of visitors who can receive an appointment at or after their arrival and within their wait limit. No visitor or appointment may be used twice.",
      "Return the maximum number of parcels that can ship. The parcel widths are a and the box widths are b. A box must be at least as wide as its parcel, but the total unused width cannot exceed k for that box. Each box holds one parcel and each parcel can ship once.",
      "A workshop has rods of lengths a and a collection of orders requesting lengths b. Each rod may be extended by any integer amount from zero through k, independently of the others, and must then meet one order exactly. Rods cannot be cut or combined. How many orders can be filled at most if each order and rod is used at most once?"
    ], "Each array has 0 to 100000 entries, possibly repeated. All entries and k are integers from 0 to 1000000000.",
    matching, matchingFast, (add, large) => {
      add([], [], 0);
      add([], [1], 2);
      add([4], [], 0);
      add([5], [4], 1);
      add([1, 2], [2, 3], 1);
      add([2, 2, 2], [2, 2], 0);
      add([9, 0, 5], [12, 3, 8], 3);
      add([0, T], [T, T], T);
      for (let j = 0; j < 22; ++j)
        add(ints(rand(1, 7), 0, 8), ints(rand(1, 7), 0, 8), rand(0, 5));
      large(ints(1900, 0, 5000), ints(1600, 0, 5000), 4);
      large(seq(1800, i => 1800 - i), seq(1800, i => i + 2), 1);
    }),

    ask([
      "A counter displays every integer from 0 through k once in base two. For each display a technician counts the pairs of neighboring digits that are both 1. Neighboring pairs may overlap. Return the sum of those counts over all displays.",
      "A strip of lamps shows the binary value of a ticket, one lamp per bit, with a lit lamp for a 1. For each uninterrupted run of lit lamps, the first lamp draws no reserve power and every other lamp in that run draws one unit. Return the total reserve units for all tickets numbered 0 through k inclusive.",
      "A device visits the states numbered 0, 1, and so on, stopping immediately after state k. In each state, write its number using binary digits. Every digit 1 earns one credit unless it is the last digit or the next digit to its right is 0. Return the total credits earned during the entire visit."
    ], "The integer k is between 0 and 2147483647 inclusive. Both a and b are empty arrays.",
    adjacentBits, adjacentBitsFast, (add, large) => {
      for (let k = 0; k <= 17; ++k) add([], [], k);
      for (const k of [30, 31, 32, 63, 127, 128, 511, 1023, 4096]) add([], [], k);
      for (let j = 0; j < 8; ++j) add([], [], rand(100, 8192));
      for (const k of [2 ** 30 - 1, 2 ** 30, 3 * 2 ** 29, MAX_INT - 1, MAX_INT, rand(10000000, MAX_INT)])
        large([], [], k);
    })
  ];

  const A = [
    ask([
      "A broadcaster needs an unbroken section of a playlist. Track i lasts a[i] seconds and is by artist b[i]. Choose consecutive tracks lasting at most k seconds in total, with no artist appearing twice. Return the largest number of tracks that can be played.",
      "A sampling robot visits sites in a fixed order. It can start with a full battery of k units at any site and stop after any visit. Site i consumes a[i] units and requires an unused vial labeled b[i]. Only one vial of each label is available. Return the maximum number of visits in a row the robot can complete without skipping a site or exceeding its battery.",
      "A publisher may remove articles only from the two ends of a draft. The text left in the middle must fit in k lines, and each section may be represented by at most one article. Article i occupies a[i] lines and belongs to section b[i]. Return the greatest number of articles that can remain."
    ], "Return 0 if necessary. Arrays a and b have the same length from 0 to 100000. Their entries and k are integers from 0 through 1000000000.",
    distinctBlock, distinctBlockFast, (add, large) => {
      add([], [], 0);
      add([0, 0, 0, 0], [8, 8, 3, 2], 0);
      add([3, 4], [1, 2], 2);
      add([T, T, T], [1, 2, 3], T);
      add([2, 3, 1, 1, 3], [1, 2, 3, 1, 4], 8);
      add([1, 9, 1, 1, 1], [1, 2, 1, 2, 3], 3);
      add([1, 2, 0, 1, 2], [T, T, 2, 4, 5], 5);
      for (let j = 0; j < 18; ++j) {
        const n = rand(1, 18);
        add(ints(n, 0, 6), ints(n, 0, 8), rand(0, 19));
      }
      large(ints(2300, 0, 8), ints(2300, 0, 600), 154);
      large(zeros(1800), seq(1800, i => i % 1799), 0);
    }),

    ask([
      "Two stores report daily net changes a and b. Return the number of nonempty consecutive periods lasting at least k days for which the two total changes are equal. Different start or end days give different periods.",
      "An account begins at zero. On day i it receives the signed entry a[i] and pays the signed amount b[i]. Record the balance before the first day and after every day. Return the number of pairs of these recording times at least k days apart that show the same balance. Count earlier time first.",
      "Two machines start at the same position and make signed moves a[i] and b[i] on turn i. An inspector may begin observing just before any turn and stop just after a later turn or that same turn. Count the observation intervals spanning at least k turns for which the first machine's signed lead over the other is unchanged between the two endpoints."
    ], "Arrays a and b have equal length n from 1 to 100000. Each entry is an integer from -1000000000 through 1000000000. The integer k lies between 1 and n inclusive.",
    balanced, balancedFast, (add, large) => {
      add([0], [0], 1);
      add([4], [7], 1);
      add([1, -1, 1, -1], zeros(4), 2);
      add([T, T, T, -T, -T, -T], [-T, -T, -T, T, T, T], 6);
      add([1, 0, 2], [1, 0, 1], 2);
      add([2, -1, 4, 2], [3, 0, 3, 1], 3);
      for (let mask = 0; mask < 16; ++mask)
        add(seq(4, i => mask & (1 << i) ? -1 : 1), zeros(4), 2);
      for (let j = 0; j < 14; ++j) {
        const n = rand(1, 22);
        add(ints(n, -4, 4), ints(n, -4, 4), rand(1, n));
      }
      large(zeros(65536), zeros(65536), 1);
      large(ints(2200, -3, 3), ints(2200, -3, 3), rand(4, 90));
    }),

    ask([
      "Homes lie at the integer coordinates in a along a straight road. Install at most k transmitters, each at any integer coordinate. A home is served if its distance to a transmitter is at most that transmitter's radius. Return the smallest common nonnegative integer radius that serves every home.",
      "Each employee starts at one of the positions in a along a line and can walk to any integer position. At the end, employees must occupy at most k different positions. Return the minimum possible distance walked by the person who walks farthest.",
      "A rail operator must assign all recorded mile markers in a to at most k maintenance crews. Each crew can be assigned any group of markers, but the distance between any two markers in the same group must be at most twice the daily allowance. Return the smallest nonnegative integer allowance that makes an assignment possible."
    ], "Array a has 1 to 100000 integer entries from -1000000000 to 1000000000, possibly repeated. The integer k is between 1 and the length of a inclusive. Array b is empty.",
    cover, coverFast, (add, large) => {
      add([3], [], 1);
      add([-T, T], [], 1);
      add([-T, T], [], 2);
      add([0, 1, 2, 3], [], 1);
      add([5, 5, 5], [], 2);
      add([12, 1, -3, 11, 10], [], 2);
      add([1, 2, 20, 19, 21, 1], [], 3);
      for (let j = 0; j < 20; ++j) {
        const n = rand(1, 8);
        add(ints(n, -30, 30), [], rand(1, n));
      }
      large(ints(1900, -T, T), [], 43);
      large(seq(2100, i => (i % 101) * 11111), [], 100);
    })
  ];

  const M = [
    ask([
      "A repair shop can finish at most k jobs on any one day. All jobs are available on day 1. Job i needs one slot on a single day no later than day a[i] and pays b[i]. Return the maximum total pay the shop can earn by accepting any subset and doing each job at most once.",
      "An archive holds vouchers. Voucher i is valid only during the last a[i] days of the season, including the final day. Each day you can redeem at most k vouchers. Each voucher can be used once and adds b[i] credits. The season lasts 1000000 days. Return the greatest number of credits you can collect.",
      "Every parcel i left undelivered at the end of day a[i] incurs a penalty of b[i]. All parcels are ready on day 1. Up to k parcels can be delivered per day, and delivering a parcel once suffices. Return the greatest total penalty that can be avoided."
    ], "The arrays a and b have equal length from 0 to 100000. All entries are integers. Each a[i] is from 1 to 1000000 and each b[i] is from 0 to 1000000000. The integer k is from 1 to 100.",
    tasks, tasksFast, (add, large) => {
      add([], [], 1);
      add([1, 1, 1], [7, 7, 5], 1);
      add([1, 2, 2], [10, 11, 9], 1);
      add([3, 2, 1], [T, T, T], 1);
      add([1, 1, 1, 2], [7, 10, 11, 6], 2);
      add([1000000, 1], [0, 2], 100);
      for (let j = 0; j < 18; ++j) {
        const n = rand(1, 10);
        add(ints(n, 1, 4), ints(n, 0, 50), rand(1, 3));
      }
      large(ints(1600, 1, 221), ints(1600, 0, 5000), 3);
      large(Array(1700).fill(1), ints(1700, 0, T), 100);
    }),

    ask([
      "A courier travels through k depots numbered from 0 to k minus 1. Road i goes only from a[i] to b[i] and takes one hour. Return the number of fastest routes from depot 0 to depot k minus 1.",
      "A broadcast begins at station 0 in a network of k stations numbered 0 through k minus 1. Each channel i sends from a[i] to b[i] in one second. On first receiving the broadcast a station immediately forwards every copy arriving at that first instant along every outgoing channel, ignoring later arrivals. How many copies reach the final station k minus 1 at its first reception? Station 0 starts with a single copy.",
      "A product has k versions numbered from 0 through k minus 1. Upgrade record i says that version a[i] can become version b[i] in one step. Starting with version k minus 1, an operator may undo any record whose result is the current version, moving to its source version. Return the number of different ways to reach version 0 using as few undo operations as possible."
    ], "Treat each array index as a separate connection, even if the endpoints repeat. Connections from a location to itself are allowed. Return 0 if unreachable and 1 if no move is needed. Return the count modulo 1000000007. The integer k is from 1 to 50000. Arrays a and b have equal length from 0 to 100000 and contain integers from 0 to k minus 1.",
    routes, routesFast, (add, large) => {
      add([], [], 1);
      add([], [], 5);
      add([0, 0], [0, 0], 1);
      add([0, 0, 1, 2], [1, 2, 3, 3], 4);
      add([0, 1, 0, 0, 1], [1, 2, 2, 2, 1], 3);
      add([0, 0, 1, 1, 2, 2], [1, 1, 2, 2, 1, 3], 4);
      add([2, 1, 0], [1, 0, 0], 3);
      for (let j = 0; j < 22; ++j) {
        const k = rand(2, 8), m = rand(1, 19);
        add(ints(m, 0, k - 1), ints(m, 0, k - 1), k);
      }
      large(seq(2100, i => Math.floor(i / 3)), seq(2100, i => Math.floor(i / 3) + 1), 701);
      large(ints(2600, 0, 479), ints(2600, 0, 479), 480);
    }),

    ask([
      "On each day i a researcher can accept or skip an offer. Accepting earns a[i] points and rules out accepting any offer for the next b[i] days. Return the largest total score attainable with at most k accepted offers. Skipping all offers earns 0.",
      "A recorder can save at most k clips from a fixed timeline. One candidate clip begins at each position i and occupies b[i] plus one consecutive positions, starting at i. Its value is a[i]. Clips may run beyond the last candidate start time. No two saved clips may overlap. Return the greatest total value, allowing an empty selection.",
      "A traveler starts on the first of a line of islands. On island i the traveler may walk to the next island for free or spend one of k passes to collect a signed reward a[i] and jump forward by b[i] plus one islands. Moving past the last island completes the journey. Return the greatest possible total reward. Unused passes are allowed."
    ], "Arrays a and b have the same length n from 1 to 500. Scores in a are integers from -1000000000 to 1000000000, entries of b are integers from 0 through n, and k is an integer from 0 to 50.",
    selections, selectionsFast, (add, large) => {
      add([T], [1], 0);
      add([-1, -3, -8], [1, 1, 0], 50);
      add([5, 7, 5], [1, 1, 1], 2);
      add([8, 6, 6], [2, 0, 0], 2);
      add([T, T, T], [0, 0, 3], 3);
      add([2, 4, 11, 18], [0, 0, 0, 4], 1);
      for (let j = 0; j < 20; ++j) {
        const n = rand(1, 11);
        add(ints(n, -8, 16), ints(n, 0, Math.min(4, n)), rand(0, 5));
      }
      large(ints(500, -T, T), ints(500, 0, 20), 50);
      large(ints(500, 0, 3000), zeros(500), 47);
    })
  ];

  const L = [
    ask([
      "A clock comparison service takes every reading in a against every reading in b. The discrepancy of a pair is the absolute difference between the readings. Return the k-th smallest discrepancy, counting from 1 and keeping duplicates. Each pair of indices contributes once.",
      "Cameras in a and transmitters in b occupy positions on a straight road. A transmitter can reach every camera whose distance is at most its range. All transmitters share one nonnegative integer range. Return the smallest range that permits at least k distinct transmitter and camera connections. Devices may share positions and support any number of connections.",
      "A curator must display exactly k different pairings of one stone from tray a with one stone from tray b. Each entry gives a signed shade number. A stone may appear in many pairings, but the same pair of indices may appear only once. Return the smallest achievable value of the largest absolute shade difference among displayed pairs."
    ], "Each array has 1 to 100000 integer entries from -1000000000 through 1000000000. The integer k is between 1 and the smaller of 2147483647 and the product of the array lengths.",
    pairRank, pairRankFast, (add, large) => {
      add([-T], [T], 1);
      add([1, 1], [1, 1], 4);
      add([-1, 0, 3], [2, -3, 0], 9);
      add([1, 3], [2, 4], 3);
      add([-1, 2], [1, -2], 1);
      add([T, -T], [0, -T], 4);
      for (let j = 0; j < 20; ++j) {
        const n = rand(1, 13), m = rand(1, 14);
        add(ints(n, -12, 12), ints(m, -12, 12), rand(1, n * m));
      }
      large(ints(1550, -T, T), ints(1800, -T, T), rand(1, 1550 * 1800));
      large(ints(2200, 0, 15), ints(1900, 0, 15), 2200 * 1900 - 1);
    }),

    ask([
      "A guide crosses a rectangular park from its top left cell to its bottom right cell. Entering cell i costs a[i], including entry to the destination. Starting is free. A single voucher may waive the entire cost of one entry. Return the smallest total cost of a crossing.",
      "A robot starts at the bottom right of a rectangular floor and must reach the top left. Every time it leaves cell i it uses a[i] energy, with no extra charge upon arrival. A backup battery can pay for at most one departure in full. Return the least energy that must come from the main battery.",
      "A visitor goes from the top left to the bottom right of a rectangular exhibition. Each time they enter room i they pay a[i]. They pay nothing to start. At checkout the exhibition refunds the single largest entry charge paid on the journey, or nothing if there were no charges. Return the smallest possible final bill."
    ], "There are k columns. Arrays a and b list all cells row by row, left to right from the top. A 1 in b marks an impassable cell and 0 marks an open cell. Both endpoints are open. Only horizontal or vertical moves to adjacent cells are allowed. Return -1 if the destination cannot be reached. The equal array length is from 1 to 40000 and is a multiple of the positive integer k. Entries of a are integers from 0 to 1000000000.",
    grid, gridFast, (add, large) => {
      add([T], [0], 1);
      add([4, 100], [0, 0], 2);
      add([T, T, T, T, T], zeros(5), 1);
      add([5, 0, 0, 9], [0, 1, 1, 0], 2);
      add([1, 10, 2, 20, 4, 1], [0, 0, 0, 0, 1, 0], 3);
      add([8, 2, 4, 8, 1, 3], [0, 0, 1, 0, 1, 0], 2);
      add(zeros(6), [0, 1, 0, 0, 1, 0], 3);
      add(Array(20).fill(3), [0,0,0,0, 1,1,1,0, 0,0,0,0, 0,1,1,1, 0,0,0,0], 4);
      for (let j = 0; j < 21; ++j) {
        const k = rand(1, 4), n = k * rand(1, 4);
        const blocked = seq(n, i => i === 0 || i === n - 1 ? 0 : Number(rand(0, 4) === 0));
        add(ints(n, 0, 28), blocked, k);
      }
      large(ints(1800, 0, 5000), seq(1800, i => i < 45 || i % 45 === 44 ? 0 : Number(rand(0, 6) === 0)), 45);
      large(ints(1900, 0, T), zeros(1900), 1);
    }),

    ask([
      "Archive readings a must be filed in their original order in exactly k nonempty consecutive volumes. Each reading goes in one volume. The handling fee for a volume is its highest reading minus its lowest reading. Return the smallest total handling fee.",
      "A gardener plants the specimens in a in the given order. Their signed heights are measured relative to a fixed mark. Put exactly k minus one dividers between adjacent specimens to make k nonempty beds. Each bed needs a vertical screen spanning every height in it, and a screen may have zero height. Return the minimum sum of screen heights.",
      "A music director must divide a sequence of pitches a into exactly k nonempty scenes without reordering, skipping or repeating notes. Each scene pays for its largest absolute pitch difference between any two notes in that scene. A one-note scene is free. Return the lowest total payment possible."
    ], "Array a has n integer entries from -1000000000 to 1000000000 with 1 to 400 entries in total. The integer k is between 1 and the smaller of n and 20. Array b is empty.",
    groups, groupsFast, (add, large) => {
      add([0], [], 1);
      add([-T, T], [], 1);
      add([1, 9, 1, 9], [], 2);
      add([4, 2, 1], [], 3);
      add([2, 2, 2, 2], [], 3);
      add([1, 20, 17, 2, 18, 19], [], 3);
      add([-T, T, -T, T, -T, T], [], 2);
      for (let j = 0; j < 20; ++j) {
        const n = rand(1, 10);
        add(ints(n, -20, 20), [], rand(1, n));
      }
      large(ints(400, -T, T), [], 20);
      large(seq(400, i => (i % 2 ? T : -T)), [], 12);
    })
  ];
  return {S, B, A, M, L};
}
