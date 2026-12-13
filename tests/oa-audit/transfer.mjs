// Standalone, deterministic transfer forms. No training-set imports.
function sampler(seed, stream) {
  let state = 2166136261;
  for (const c of String(seed) + '/' + stream) {
    state = Math.imul(state ^ c.charCodeAt(0), 16777619);
  }
  function int(lo, hi) {
    state = (state + 0x6d2b79f5) | 0;
    let z = Math.imul(state ^ (state >>> 15), 1 | state);
    z ^= z + Math.imul(z ^ (z >>> 7), 61 | z);
    return lo + Math.floor((((z ^ (z >>> 14)) >>> 0) / 4294967296) * (hi - lo + 1));
  }
  function shuffle(list) {
    const result = list.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = int(0, i);
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  return { int, shuffle };
}

const make = (length, f) => Array.from({ length }, (_, i) => f(i));
const MOD = 1000000007n;

function exposure(seed) {
  const { int } = sampler(seed, 'exposure');
  const cases = [];
  function add(a, b, k) {
    // Enumerate starting positions rather than maintaining a running length.
    let expected = 0;
    for (let start = 0; start < a.length; start++) {
      let end = start;
      while (end < a.length && b[end] >= a[end] - k && b[end] <= a[end] + k) end++;
      expected = Math.max(expected, end - start);
    }
    cases.push({ a, b, k, expected });
  }
  add([17], [17], 0);
  add([-21], [21], 41);
  add([-22, -17, 0, 4, 9], [-19, -20, 4, 8, 12], 3);
  add([7, 7, 4, 2, 2, 2], [0, 7, 4, 1, 2, 2], 0);
  add([2, 3, 6, 8, 9, 11], [4, 7, 8, 7, 9, 9], 2);
  add([0, 0, 0, 0], [-8, 8, -8, 8], 7);
  add([-1000000, 1000000, 0], [1000000, -1000000, 0], 2000000);
  for (let t = 0; t < 25; t++) {
    const n = int(5, 90);
    const k = t % 5 === 0 ? 0 : int(1, 32);
    const a = make(n, () => int(-9000, 9000));
    const b = a.map((v, i) => {
      const bad = t % 4 === 0 ? i === Math.floor(n / 3) : int(1, 5) <= 1 + (t % 3);
      const distance = bad ? k + int(1, 7) : (i % 3 === 0 ? k : int(0, k));
      return v + (int(0, 1) ? distance : -distance);
    });
    add(a, b, k);
  }
  return {
    prompt: 'A scanner records one strip per clock tick. Arrays a and b give the signed calibration readings of its two sensors at the same ticks, in time order. A strip is usable when the absolute difference between its two readings is at most k, the permitted error. Return the maximum number of consecutive usable strips in a single unbroken scan. You cannot reorder strips or skip a bad tick within the scan. Return 0 if none is usable. The arrays have the same length from 1 to 100000. Readings are integers from -1000000 to 1000000 and k is an integer from 0 to 2000000.',
    cases
  };
}

function forwarding(seed) {
  const { int, shuffle } = sampler(seed, 'forwarding');
  const cases = [];
  function add(k, edges) {
    const a = edges.map(e => e[0]);
    const b = edges.map(e => e[1]);
    // Independent oracle: count all exact-length walks until the first arrival.
    let counts = Array(k).fill(0n);
    counts[0] = 1n;
    for (let len = 1; len < k && counts[k - 1] === 0n; len++) {
      const next = Array(k).fill(0n);
      for (const [u, v] of edges) next[v] += counts[u];
      counts = next;
    }
    cases.push({ a, b, k, expected: Number(counts[k - 1] % MOD) });
  }
  add(2, []);
  add(2, [[1, 0]]);
  add(3, [[0, 1], [1, 2], [0, 2]]);
  add(5, [[2, 4], [1, 4], [0, 3], [3, 2], [0, 1], [0, 2]]);
  add(6, [[0, 1], [0, 2], [1, 3], [2, 3], [3, 0], [3, 5], [5, 4]]);
  add(7, [[0, 1], [1, 2], [2, 0], [4, 2], [5, 6]]);
  for (const layers of [3, 15, 31, 46]) {
    const edges = [];
    let previous = [0];
    let id = 1;
    for (let i = 0; i < layers; i++) {
      const current = make(int(2, 3), () => id++);
      for (const u of previous) for (const v of current) edges.push([u, v]);
      previous = current;
    }
    for (const u of previous) edges.push([u, id]);
    add(id + 1, shuffle(edges));
  }
  for (let t = 0; t < 22; t++) {
    const k = int(6, 23);
    const edges = [];
    const route = [0, ...shuffle(make(k - 2, i => i + 1)).slice(0, int(1, k - 3)), k - 1];
    for (let u = 0; u < k; u++) {
      for (let v = 0; v < k; v++) {
        if (u === v || (u === 0 && v === k - 1)) continue;
        const onRoute = route.includes(u) && route[route.indexOf(u) + 1] === v;
        if ((t % 3 !== 0 && onRoute) || int(1, 100) <= 7 + t) edges.push([u, v]);
      }
    }
    add(k, shuffle(edges));
  }
  return {
    prompt: 'An update starts at relay 0 and must reach relay k - 1 in a network of k relays numbered 0 through k - 1. The two arrays are parallel lists of directed links. Link i goes from a[i] to b[i] and takes exactly one tick. A reverse link is available only when listed separately. Count the distinct relay sequences that deliver the update in the fewest ticks possible. Return the count modulo 1000000007, or 0 if delivery is impossible. There are 2 to 100000 relays and 0 to 200000 links. No link joins a relay to itself or repeats the same ordered pair. Cycles are allowed.',
    cases
  };
}

function adjustments(seed) {
  const { int } = sampler(seed, 'adjustments');
  const cases = [];
  function add(a, b, k) {
    let expected = 0;
    for (let i = 0; i < a.length; i++) {
      for (let j = 0; j < b.length; j++) {
        if (i !== j && a[i] + b[j] === k) expected++;
      }
    }
    cases.push({ a, b, k, expected });
  }
  add([10], [14], 24);
  add([1, 2], [2, 1], 3);
  add([-3, 8], [8, -3], 16);
  add([2, 2, 2, 2], [-5, -5, -5, -5], -3);
  add([3, 1, 3, 2, -2], [1, 3, 1, 2, 6], 4);
  add([0, 0, 0], [0, 0, 0], 1);
  add([-1000000, 999999, 1000000], [1000000, 1000000, -1000000], 0);
  for (let t = 0; t < 25; t++) {
    const n = int(4, 75);
    const k = t % 4 === 0 ? 0 : int(-110, 110);
    const r = t % 2 === 0 ? 3 : 62;
    const a = make(n, () => int(-r, r));
    const b = make(n, i => {
      if (t % 5 === 0) return k - a[i];
      if (int(0, 3) === 0) return int(-r, r);
      return k - a[int(0, n - 1)];
    });
    add(a, b, k);
  }
  return {
    prompt: 'Each of n stations has two signed correction settings. Station i offers a[i] for the first stage of a calibration and b[i] for the second stage. Choose a first-stage station i and a different second-stage station j. The target correction is the integer k. Count all ordered choices whose two settings sum to exactly k. Distinct station indices count separately even if their settings coincide. Count each possible choice independently. Both arrays have length n between 1 and 100000. Each setting is between -1000000 and 1000000, and k is between -2000000 and 2000000. Return the exact count, which may require a 64-bit integer.',
    cases
  };
}

function transmitters(seed) {
  const { int, shuffle } = sampler(seed, 'transmitters');
  const cases = [];
  function add(a, k) {
    // Partition sorted demand into contiguous blocks, minimising the worst radius.
    const sorted = a.slice().sort((x, y) => x - y);
    const n = sorted.length;
    let dp = [0, ...Array(n).fill(Infinity)];
    for (let groups = 1; groups <= Math.min(n, k); groups++) {
      const next = [0, ...Array(n).fill(Infinity)];
      for (let end = 1; end <= n; end++) {
        for (let i = 0; i < end; i++) {
          const radius = Math.ceil((sorted[end - 1] - sorted[i]) / 2);
          next[end] = Math.min(next[end], Math.max(dp[i], radius));
        }
      }
      dp = next;
    }
    cases.push({ a, b: [], k, expected: dp[n] });
  }
  add([-9], 1);
  add([17, 17, 17], 2);
  add([4, -3], 1);
  add([-2, 5, 11], 4);
  add([0, 10, 3, 4, 8], 2);
  add([1000000, -1000000], 1);
  add([9, -10, 9, -10, 7, 8], 2);
  add([11, 10, 5, 1, 0], 2);
  for (let t = 0; t < 24; t++) {
    const n = int(4, 35);
    const stride = int(2, 37);
    const k = int(1, Math.ceil(n / 2));
    const a = make(n, i => {
      if (t % 3 === 0) return i * stride - 80;
      if (t % 3 === 1) return int(-2, 2) * 100 + int(-7, 7);
      return int(-30000, 30000);
    });
    add(shuffle(a), k);
  }
  return {
    prompt: 'Array a lists the integer positions of sensors along a tunnel, in arbitrary order. Several sensors may share a position. You may install at most k transmitters, each at any integer position on the line, including positions without sensors. Every transmitter has the same nonnegative integer radius r and covers every sensor at distance at most r from its center, including both endpoints. Return the smallest possible r that covers all sensors. Array b is unused and is always empty. There are 1 to 100000 sensors with positions from -1000000 to 1000000, and k is between 1 and 100000.',
    cases
  };
}

function choose(n, r) {
  let v = 1;
  for (let i = 1; i <= r; i++) v = v * (n - i + 1) / i;
  return v;
}

function objectiveItems(seed, form) {
  const { int, shuffle } = sampler(seed, form);
  const items = [];
  function item(prompt, a, expected, distractors) {
    const wrong = new Set();
    for (const v of [...distractors, expected + 1, expected + 2, expected + 3]) {
      if (v >= 0 && v !== expected && Number.isSafeInteger(v)) wrong.add(v);
    }
    const choices = shuffle([expected, ...Array.from(wrong).slice(0, 3)]);
    items.push({ prompt, a, choices, expected });
  }
  if (form === 'X') {
    const vertices = 2 * int(8, 21);
    const degree = int(3, 8);
    const edges = vertices * degree / 2;
    item(`A simple undirected monitoring network has ${vertices} devices. Each device is connected directly to exactly ${degree} others. How many physical links are there? Count each link once.`,
      [vertices, degree], edges, [2 * edges, vertices + degree, vertices * (degree - 1) / 2]);

    const workers = int(4, 9);
    const replacement = workers + int(1, 5);
    const hours = replacement * int(2, 6);
    const time = workers * hours / replacement;
    item(`A crew of ${workers} people takes ${hours} hours to label a collection. A new crew of ${replacement} people starts an identical collection from scratch. Everyone works at the same constant rate and the work divides perfectly without overhead. How many hours will the new crew need?`,
      [workers, hours, replacement], time, [hours, time + 1, hours + replacement - workers]);

    const page = 2 ** int(10, 14);
    const pages = int(6, 42);
    const bytes = (pages - 1) * page + int(2, page - 3);
    item(`Memory is allocated in whole pages of ${page} bytes. A page-aligned buffer needs ${bytes} bytes, with no extra metadata. What is the minimum number of pages required?`,
      [page, bytes], pages, [pages - 1, pages + 1, pages - 2]);

    const start = int(4, 31);
    const step = int(3, 11);
    const count = int(6, 28);
    const end = start + step * count - int(1, step - 1);
    item(`A diagnostic loop starts with i equal to ${start}. Before each iteration it checks that i is strictly less than ${end}. Each iteration increases i by ${step}, and nothing else changes i. How many times does the loop body execute?`,
      [start, end, step], count, [count - 1, count + 1, end - start]);

    const left = int(8, 35);
    const right = left + int(3, 21);
    item(`Two sorted logs contain ${left} and ${right} distinct timestamps respectively, with no timestamp appearing in both. A merge compares the two front timestamps, removes the smaller one, and copies any remaining tail without comparisons. What is the maximum number of timestamp comparisons over all input orders consistent with the sorted logs?`,
      [left, right], left + right - 1, [left + right, right, left]);

    const data = int(20, 120);
    let checks = 0;
    while (2 ** checks < data + checks + 1) checks++;
    item(`A binary shortened Hamming code must protect ${data} data bits against any single-bit error in a codeword. It uses no additional overall parity bit. What is the minimum number of Hamming check bits required?`,
      [data], checks, [checks + 1, checks - 1, checks + 2]);
  } else {
    const rows = int(90, 290);
    const nulls = int(5, 33);
    item(`A table has ${rows} rows, of which ${nulls} have NULL in the column duration. Some non-NULL durations repeat. What value does SELECT COUNT(duration) FROM runs return if runs is this table?`,
      [rows, nulls], rows - nulls, [rows, nulls, rows - nulls - 1]);

    const people = int(7, 14);
    const roles = int(2, 4);
    const ordered = make(roles, i => people - i).reduce((x, y) => x * y, 1);
    item(`A team of ${people} eligible engineers must fill ${roles} distinct numbered on-call slots, one engineer per slot. No engineer may occupy more than one slot. How many assignments are possible?`,
      [people, roles], ordered, [choose(people, roles), people ** roles, people * roles]);

    const trials = int(3, 18) * 20;
    const percentage = [15, 25, 35, 60, 70, 85][int(0, 5)];
    const successes = trials * percentage / 100;
    item(`A test rig runs ${trials} independent trials. Each trial succeeds with probability ${percentage}%. What is the expected number of successful trials?`,
      [trials, percentage], successes, [trials - successes, trials, successes - 1]);

    const pool = int(10, 16);
    const size = int(4, 7);
    const required = int(1, 2);
    item(`From ${pool} available reviewers, an unordered panel of exactly ${size} different people must include all ${required} preassigned specialists. These specialists are already part of the pool. How many different panels meet the requirement?`,
      [pool, size, required], choose(pool - required, size - required),
      [choose(pool, size), choose(pool - required, size), choose(pool, size - required)]);

    const rateA = int(3, 14);
    const rateB = rateA + int(2, 8);
    const hours = int(4, 17);
    const work = (rateA + rateB) * hours;
    item(`Two independent processors handle ${rateA} and ${rateB} records per hour respectively. They start together and split ${work} records so each remains busy at its full rate until completion. How many hours does processing take?`,
      [rateA, rateB, work], hours, [hours * 2, Math.ceil(work / rateB), Math.ceil(work / rateA)]);

    const height = int(5, 10);
    let previous = 0;
    let minimum = 1;
    for (let i = 1; i <= height; i++) [previous, minimum] = [minimum, 1 + previous + minimum];
    item(`An AVL search tree has height exactly ${height}, where height counts edges along the longest path from the root to a leaf. What is the minimum possible number of nodes in this tree?`,
      [height], minimum, [2 ** height, 2 ** (height + 1) - 1, minimum + 1]);
  }
  return shuffle(items);
}

export function transfer(seed) {
  return {
    X: [exposure(seed), forwarding(seed), ...objectiveItems(seed, 'X')],
    Y: [adjustments(seed), transmitters(seed), ...objectiveItems(seed, 'Y')]
  };
}
