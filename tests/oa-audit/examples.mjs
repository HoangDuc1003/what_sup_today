// The caller supplies the public-example seed. No question generator or scoring
// function is imported. Only input triples are considered for deduplication.
function sampleStream(seed) {
  if (!Number.isSafeInteger(seed)) throw new TypeError("Expected an integer sample seed");
  let state = 2166136261;
  for (const c of "public-examples/" + seed)
    state = Math.imul(state ^ c.charCodeAt(0), 16777619) >>> 0;
  if (!state) state = 0x6df419d5;
  return (lo, hi) => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return lo + Math.floor(((state >>> 0) / 4294967296) * (hi - lo + 1));
  };
}

const range = n => Array.from({length: n}, (_, i) => i);
const total = values => values.reduce((s, x) => s + x, 0);
const key = ({a, b, k}) => JSON.stringify([a, b, k]);

function blocks(n, accept) {
  const lengths = [];
  for (let i = 0; i < n; ++i)
    for (let j = i + 1; j <= n; ++j)
      if (accept(i, j)) lengths.push(j - i);
  return lengths;
}

function subsets(n) {
  return range(2 ** n).map(mask => range(n).filter(i => (mask >> i) & 1));
}

// All reference calculations here are deliberately small enough to trace by hand.
const solve = {
  S: [
    (a, b, k) => Math.max(0, ...blocks(a.length, (i, j) =>
      a.slice(i, j).every((x, offset) => x >= b[i + offset] - k && x <= b[i + offset] + k))),
    (a, b, k) => total(a.map((x, i) => b.filter((y, j) => j !== i && y === k - x).length))
  ],
  B: [
    (a, b, k) => {
      function assign(remaining, slot) {
        if (slot === b.length || !remaining.length) return 0;
        let best = assign(remaining, slot + 1);
        remaining.forEach((x, i) => {
          if (x <= b[slot] && x + k >= b[slot])
            best = Math.max(best, 1 + assign(remaining.filter((_, j) => i !== j), slot + 1));
        });
        return best;
      }
      return assign(a, 0);
    },
    (_a, _b, k) => total(range(k + 1).map(n => {
      let count = 0;
      for (let x = n; x > 1; x >>= 1) if ((x & 3) === 3) ++count;
      return count;
    }))
  ],
  A: [
    (a, b, k) => Math.max(0, ...blocks(a.length, (i, j) => {
      const labels = b.slice(i, j);
      return total(a.slice(i, j)) <= k && labels.every((x, r) => labels.indexOf(x) === r);
    })),
    (a, b, k) => blocks(a.length, (i, j) =>
      j - i >= k && total(a.slice(i, j)) === total(b.slice(i, j))).length,
    (a, _b, k) => {
      const low = Math.min(...a), high = Math.max(...a);
      const centers = range(high - low + 1).map(i => low + i);
      function cover(points, left, radius) {
        if (!points.length) return true;
        if (!left) return false;
        return centers.some(c => Math.abs(c - points[0]) <= radius &&
          cover(points.filter(p => Math.abs(p - c) > radius), left - 1, radius));
      }
      for (let r = 0; r <= high - low; ++r) if (cover(a, k, r)) return r;
      throw new Error("No feasible sample radius");
    }
  ],
  M: [
    (a, b, k) => {
      const used = Array(Math.max(...a) + 1).fill(0);
      function schedule(i) {
        if (i === a.length) return 0;
        let best = schedule(i + 1);
        for (let d = 1; d <= a[i]; ++d) {
          if (used[d] === k) continue;
          ++used[d];
          best = Math.max(best, b[i] + schedule(i + 1));
          --used[d];
        }
        return best;
      }
      return schedule(0);
    },
    (a, b, k) => {
      const arrivals = [];
      function visit(path) {
        const u = path[path.length - 1];
        if (u === k - 1) { arrivals.push(path.length); return; }
        a.forEach((src, i) => {
          if (src === u && !path.includes(b[i])) visit([...path, b[i]]);
        });
      }
      visit([0]);
      const first = Math.min(...arrivals);
      return arrivals.filter(t => t === first).length % 1000000007;
    },
    (a, b, k) => {
      function choose(i, left) {
        if (left === 0 || i >= a.length) return 0;
        return Math.max(choose(i + 1, left), a[i] + choose(i + 1 + b[i], left - 1));
      }
      return choose(0, k);
    }
  ],
  L: [
    (a, b, k) => {
      for (let d = 0; ; ++d)
        if (total(a.map(x => b.filter(y => Math.abs(x - y) <= d).length)) >= k) return d;
    },
    (a, b, k) => {
      const seen = new Set();
      let best = Infinity;
      function walk(i, paid, largest) {
        if (i === a.length - 1) { best = Math.min(best, paid - largest); return; }
        seen.add(i);
        for (let j = 0; j < a.length; ++j) {
          if (b[j] || seen.has(j)) continue;
          const dx = Math.abs(i % k - j % k);
          const dy = Math.abs(Math.floor(i / k) - Math.floor(j / k));
          if (dx + dy === 1) walk(j, paid + a[j], Math.max(largest, a[j]));
        }
        seen.delete(i);
      }
      walk(0, 0, 0);
      return best === Infinity ? -1 : best;
    },
    (a, _b, k) => {
      let best = Infinity;
      for (const gaps of subsets(a.length - 1)) {
        if (gaps.length !== k - 1) continue;
        let cost = 0, start = 0;
        for (const end of [...gaps, a.length - 1]) {
          const part = a.slice(start, end + 1);
          cost += Math.max(...part) - Math.min(...part);
          start = end + 1;
        }
        best = Math.min(best, cost);
      }
      return best;
    }
  ]
};

function builders(rand) {
  const values = (n, lo, hi) => range(n).map(() => rand(lo, hi));
  const shuffled = list => {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; --i) {
      const j = rand(0, i);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  return {
    S: [
      t => {
        const k = [rand(1, 3), 0, 2][t], a = values(6, -3, 7);
        const delta = [[k + 1, -k, k, 0, -k - 1, 0], [0, 1, -1, 0, 0, 0], [3, -3, 4, 5, -4, 3]][t];
        return {a, b: a.map((v, i) => v + delta[i]), k};
      },
      t => {
        const k = rand(-3, 8), x = rand(-3, 4), y = x + 2;
        const a = [[x, y, x, x + 3], [x, y, x + 4], [x, x, y, y]][t];
        const target = [[y, x, x, x + 1], a, [y, y, x, x]][t];
        return {a, b: target.map(v => k - v), k};
      }
    ],
    B: [
      t => {
        const x = rand(0, 8), k = [2, 0, 3][t];
        const a = [[0, 2, 6, 9], [1, 1, 2, 4], [1, 3, 7]][t];
        const b = [[2, 4, 8], [1, 4, 4], [0, 4, 5, 11]][t];
        return {a: shuffled(a.map(v => v + x)), b: shuffled(b.map(v => v + x)), k};
      },
      t => ({a: [], b: [], k: [rand(18, 23), rand(24, 29), rand(33, 41)][t]})
    ],
    A: [
      t => {
        const x = rand(1, 9);
        const labels = [[0, 1, 0, 2, 3], [1, 1, 3, 4, 5], [2, 1, 3, 1, 0]][t];
        const a = [[2, 1, 3, 1, 1], [0, 0, 0, 0, 2], [1, 6, 2, 3, 1]][t];
        return {a, b: labels.map(v => v + x), k: [5, 0, 4][t]};
      },
      t => {
        const b = values(5, -3, 4);
        const delta = [[2, -2, 0, 3, -3], [1, 1, -1, 2, -1], [0, 0, 0, 1, -1]][t];
        return {a: b.map((v, i) => v + delta[i]), b, k: [2, 4, 3][t]};
      },
      t => {
        const x = rand(-5, 5), data = [[0, 3, 4, 10, 11], [0, 0, 4, 4], [0, 2, 5, 7]][t];
        return {a: shuffled(data.map(v => v + x)), b: [], k: [2, 2, 1][t]};
      }
    ],
    M: [
      t => ({
        a: [[1, 2, 2, 1, 3], [1, 1, 2, 1, 1], [3, 1, 1, 2, 2]][t],
        b: values(5, 1, 9), k: [1, 2, 1][t]
      }),
      t => {
        const edges = shuffled([
          [[0, 1], [1, 3], [0, 2], [2, 3], [1, 2]],
          [[0, 2], [0, 2], [2, 3], [3, 2], [0, 0]],
          [[0, 1], [1, 2], [2, 0], [3, 1], [2, 2]]
        ][t]);
        return {a: edges.map(e => e[0]), b: edges.map(e => e[1]), k: 4};
      },
      t => ({
        a: [values(5, 1, 9), values(5, -8, -1), values(5, -1, 8)][t],
        b: [[2, 0, 1, 0, 4], [0, 0, 1, 1, 0], [0, 2, 0, 0, 5]][t],
        k: [2, 3, 1][t]
      })
    ],
    L: [
      t => {
        const x = rand(-5, 4);
        const a = [[0, 2, 2], [0, 3, 4], [1, 1, 4]][t];
        const b = [[1, 2], [-1, 4, 6], [1, 1]][t];
        return {a: a.map(v => v + x), b: b.map(v => v + x), k: [4, 9, 3][t]};
      },
      t => ({
        a: values(6, 1, 9), b: [[0,0,0,0,0,0], [0,1,0,0,1,0], [0,0,1,0,0,0]][t],
        k: [3, 3, 2][t]
      }),
      t => {
        const x = rand(-5, 4);
        const data = [[1, 5, 2, 7, 8], [4, 4, 1, 1, 8], [0, 6, 2, 6, 1]][t];
        return {a: data.map(v => v + x), b: [], k: [2, 3, 2][t]};
      }
    ]
  };
}

export function withSamples(papers, seed) {
  const build = builders(sampleStream(seed));
  const reserved = new Set();
  for (const set of Object.values(papers))
    for (const q of set)
      for (const input of q.cases) reserved.add(key(input));

  return Object.fromEntries(Object.entries(papers).map(([name, tasks]) => [
    name,
    tasks.map((task, index) => {
      const samples = range(3).map(t => {
        for (let attempt = 0; attempt < 256; ++attempt) {
          const input = build[name][index](t);
          const id = key(input);
          if (reserved.has(id)) continue;
          reserved.add(id);
          const expected = solve[name][index](input.a, input.b, input.k);
          if (!Number.isSafeInteger(expected)) throw new Error("Invalid public sample output");
          return {...input, expected};
        }
        throw new Error("No unused public sample input for " + name + (index + 1));
      });
      return {...task, samples};
    })
  ]));
}
