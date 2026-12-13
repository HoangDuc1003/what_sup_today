// Independent synthetic practice. Values are integers, never answer positions.
// a follows the order of numeric data in the prompt. Changing form preserves the instance.
function generator(seed) {
  let s = 2166136261;
  for (const c of String(seed)) s = Math.imul(s ^ c.charCodeAt(0), 16777619);
  return (lo, hi) => {
    s = (s + 0x6d2b79f5) | 0;
    let z = Math.imul(s ^ (s >>> 15), 1 | s);
    z ^= z + Math.imul(z ^ (z >>> 7), 61 | z);
    return lo + Math.floor((((z ^ (z >>> 14)) >>> 0) / 4294967296) * (hi - lo + 1));
  };
}

function factorial(n) {
  let v = 1;
  for (let i = 2; i <= n; ++i) v *= i;
  return v;
}

function choose(n, k) {
  let value = 1;
  for (let j = 1; j <= k; ++j) value = (value * (n - j + 1)) / j;
  return value;
}

function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

export function mcq(seed, form = 0) {
  const index = ((Math.trunc(form) % 3) + 3) % 3;
  const pick = generator(seed);
  const one = values => values[pick(0, values.length - 1)];
  const shuffle = values => {
    const items = [...values];
    for (let i = items.length - 1; i > 0; --i) {
      const j = pick(0, i);
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  };

  function make(a, expected, alternatives, wordings, lo = 0, hi = Number.MAX_SAFE_INTEGER) {
    const prompt = wordings[index].replace(/\{(\d+)\}/g, (_, i) => String(a[i]));
    if (!a.every(Number.isSafeInteger) || !Number.isSafeInteger(expected) || expected < lo || expected > hi) {
      throw new Error("Invalid numeric instance");
    }
    const wrong = new Set();
    function add(x) {
      if (Number.isSafeInteger(x) && x !== expected && x >= lo && x <= hi) wrong.add(x);
    }
    alternatives.forEach(add);
    for (let delta = 1; wrong.size < 3; ++delta) {
      add(expected - delta);
      add(expected + delta);
    }
    const choices = shuffle([expected, ...shuffle(wrong).slice(0, 3)]);
    return {prompt, a, choices, expected};
  }

  function division() {
    const d = pick(4, 19), x = -(d * pick(6, 57) + pick(1, d - 1));
    const q = Math.trunc(x / d);
    return make([x, d], q, [q - 1, q + 1, -q, -q - 1], [
      "In modern C++, int x = {0}, d = {1}; what value does the expression x / d have?",
      "A modern C++ function receives signed int arguments {0} and {1}, in that order. It returns the first divided by the second using integer arithmetic. What does it return?",
      "In modern C++, what value does q receive in the declaration int q = ({0}) / {1}?"
    ], Number.MIN_SAFE_INTEGER);
  }

  function bitSet() {
    const i = pick(2, 11), bit = 2 ** i;
    const x = pick(1, 29) * bit * 2 + pick(1, bit - 1) + pick(0, 1) * bit;
    const value = x | bit;
    return make([x, i], value, [x, x ^ bit, x + bit, x & ~bit, x | (2 * bit), x | (bit / 2), x + i], [
      "A C++ unsigned long variable contains {0}. Bit {1} is set to one, with the least significant bit numbered zero. Other bits stay unchanged. What decimal value results?",
      "An unsigned long flag word starts at {0}. A C++ routine enables flag {1}, numbering flags from zero at the low end. What is the new decimal value if no other flag changes?",
      "A C++ unsigned long holds {0}. The flag in position {1} is enabled, leaving all other bits untouched. Positions start at zero from the right. What decimal value is now stored?"
    ]);
  }

  function loop() {
    const first = pick(3, 27), stride = pick(3, 13), stop = first + stride * pick(7, 39) + pick(0, stride - 1);
    const count = Math.ceil((stop - first) / stride);
    return make([first, stop, stride], count, [count + 1, count - 1, Math.ceil(stop / stride), count + 2, count - 2], [
      "A C++ loop starts at {0}, runs while the index is below {1}, and increases the index by {2} after each pass. How many passes execute?",
      "How many times is tick() called in for (int j = {0}; j < {1}; j += {2}) tick(); if tick always returns normally?",
      "An integer counter starts at {0}. Until it reaches or exceeds {1}, a C++ task writes one record and advances the counter by {2}. How many records are written?"
    ]);
  }

  function storage() {
    const rows = pick(4, 26), cols = pick(6, 37), width = one([2, 4, 8, 16]);
    const n = rows * cols * width;
    return make([rows, cols, width], n, [rows * cols, (rows + cols) * width, n + width, rows * width, n - width], [
      "A C++ built-in array has {0} rows and {1} columns. Each element occupies {2} bytes. How many bytes does sizeof report for the complete array?",
      "Given T data[{0}][{1}]; in a C++ function and sizeof(T) equal to {2} bytes, how many bytes does sizeof(data) report in that scope?",
      "A C++ object contains a built-in rectangular array with {0} rows, {1} entries per row and {2} bytes per entry. How many bytes does the array alone occupy?"
    ]);
  }

  function reference() {
    const start = pick(11, 66), times = pick(3, 13), increment = pick(3, 17);
    const result = start + times * increment;
    return make([start, times, increment], result, [start, start + increment, result + increment, result - increment, times * increment], [
      "In C++, int n = {0}; int& r = n; A loop runs {1} times and executes r += {2}; on each pass. What is n afterward?",
      "A C++ counter starts at {0}. A function taking the counter by int& is called {1} times. Each call adds {2} to its parameter. What is the final value in the caller?",
      "Consider int total = {0}; int& alias = total; in C++. After {1} executions of alias = alias + {2}; what value does total hold?"
    ]);
  }

  function pages() {
    const size = one([1024, 2048, 4096, 8192, 16384]);
    const bytes = size * pick(5, 63) + pick(1, size - 1), n = Math.ceil(bytes / size);
    return make([size, bytes], n, [n - 1, n + 1, n - 2, n + 2, 2 * (n - 1)], [
      "An OS allocates {0}-byte pages. An object needs {1} contiguous bytes starting at a page boundary. How many pages cover it?",
      "With a page size of {0} bytes, how many whole pages must be reserved at minimum for a page-aligned buffer of {1} bytes?",
      "Memory is divided into pages of {0} bytes. A mapping starts on a page boundary and spans {1} bytes. How many distinct pages does it touch?"
    ]);
  }

  function tlb() {
    const lookup = pick(3, 17), memory = pick(3, 12) * 20, hit = pick(12, 19) * 5;
    const extra = memory * (100 - hit) / 100;
    return make([lookup, memory, hit], lookup + memory + extra,
      [memory + extra, lookup + memory, lookup + 2 * memory, lookup + 2 * memory - extra, memory + 2 * extra], [
        "A TLB lookup takes {0} ns, a RAM access takes {1} ns, and the hit rate is {2}%. Address translation uses a single-level page table in RAM. With serial accesses, no page faults and no data cache, what is the mean time in ns to read one word?",
        "On a machine with a {0} ns TLB probe and {1} ns per memory access, {2}% of translations hit in the TLB. A miss consults the one-level table in memory. All data reads go to memory. Nothing overlaps and no pages fault. What is the average read latency in ns?",
        "Every load begins with a {0} ns TLB search. Main memory takes {1} ns per read and the TLB hits {2}% of the time. The page table has one level in main memory. All accesses are sequential, with no faults or data cache. How many ns does a load take on average?"
      ]);
  }

  function roundRobin() {
    const q = pick(3, 11), a = q * pick(2, 7) + pick(1, q), b = q * pick(1, 8) + pick(1, q);
    const t = a + Math.min(b, (Math.ceil(a / q) - 1) * q);
    return make([q, a, b], t, [a, a + b, t - q, t + q, t - 1, t + 1], [
      "Round-robin scheduling uses a {0} ms quantum. At time zero A needs {1} ms of CPU and B needs {2} ms. They are the only jobs, A runs first, and switches cost nothing. Neither blocks. At what time in ms does A finish?",
      "A single CPU alternates ready tasks with a {0} ms slice. X and Y arrive together at time zero, requiring {1} and {2} ms of CPU respectively. X goes first. With no I/O, overhead or other tasks, how many ms elapse before X completes?",
      "The time quantum is {0} ms on a round-robin CPU. The initial queue holds only P with a {1} ms burst followed by Q with a {2} ms burst. Both are ready at time zero. No task blocks or arrives later, and dispatch is free. Give P's completion time in ms."
    ]);
  }

  function semaphore() {
    const initial = pick(5, 26), posts = pick(3, 18), waits = pick(2, initial + posts - 1);
    const v = initial + posts - waits;
    return make([initial, posts, waits], v, [initial, initial + posts, initial + waits, initial - posts + waits, v + 1, v - 1], [
      "A counting semaphore starts at {0}. After {1} posts followed by {2} successful waits, what is its count? No other operation occurs.",
      "A resource pool uses a counting semaphore whose initial count is {0}. Workers release {1} permits, then acquire {2} permits successfully. How many permits are available now?",
      "A semaphore initially has {0} permits. A process performs {1} signal operations before another completes {2} wait operations. There is no other activity. What is the final number of free permits?"
    ]);
  }

  function cache() {
    const lines = 2 ** pick(4, 9), width = 2 ** pick(4, 7), block = pick(3, 33) * lines + pick(1, lines - 2);
    const addr = block * width + pick(1, width - 1), line = block % lines;
    return make([lines, width, addr], line,
      [addr % lines, Math.floor(block / lines), line + 1, line - 1, (line + 2) % lines, Math.floor(line / 2)], [
        "A direct-mapped cache has {0} lines of {1} bytes each. Which zero-based line holds the block containing byte address {2}?",
        "There are {0} slots in a direct-mapped cache, each storing a {1}-byte block. A CPU reads byte address {2}. What is the slot index, counting from zero?",
        "A direct-mapped data cache contains {0} entries and uses {1}-byte blocks. For decimal byte address {2}, which entry is selected? The first entry has index zero."
      ], 0, lines - 1);
  }

  function tree() {
    const levels = pick(5, 18), total = 2 ** levels - 1;
    return make([levels], total, [total + 1, total - 1, (total + 1) / 2, 2 * total + 1, (total - 1) / 2], [
      "A perfect binary tree has {0} levels, counting the root as the first level. How many nodes does it contain?",
      "A binary tree has {0} occupied levels from root to leaves. Every position on every level is filled. How many nodes are there altogether?",
      "In a perfect binary tree, a path from the root to any leaf contains {0} nodes, including both endpoints. What is the total node count?"
    ]);
  }

  function graph() {
    const vertices = 2 * pick(8, 38), degree = pick(3, Math.min(16, vertices - 1)), edges = vertices * degree / 2;
    return make([vertices, degree], edges, [edges * 2, vertices + degree, edges + degree, edges - vertices / 2, edges + vertices / 2], [
      "An undirected simple graph has {0} vertices, each of degree {1}. How many edges does it have?",
      "A network connects {0} machines. Every machine has a direct two-way link to exactly {1} others. With no duplicate links, how many links are installed?",
      "At a meeting of {0} people, each person shakes hands with exactly {1} other people, at most once per pair. How many handshakes occur?"
    ]);
  }

  function upper() {
    const less = pick(4, 58), equal = pick(2, 19), greater = pick(2, 24), index = less + equal;
    return make([less, equal, greater], index, [less, less - 1, index - 1, index + 1, index + greater - 1, equal], [
      "A sorted ascending array has {0} values below a key, {1} equal to it, and {2} above it. What is the zero-based index of the first value strictly greater than the key?",
      "In a nondecreasing vector, {0} items are smaller than x, {1} match x and {2} are larger. What zero-based insertion index puts a new x immediately after all existing copies?",
      "A sorted list stores {0} scores below a cutoff, {1} at the cutoff and {2} above. Scores are in ascending order. What zero-based position starts the group that exceeds the cutoff?"
    ], 0, less + equal + greater - 1);
  }

  function ring() {
    const capacity = pick(13, 66), start = pick(3, capacity - 2), removed = pick(capacity - start, capacity - 1);
    const front = (start + removed) % capacity;
    return make([capacity, start, removed], front, [front + 1, front - 1, removed, start, (start - removed + capacity) % capacity, front + 2], [
      "A full circular queue holds {0} elements. Its first element is at index {1}. After {2} removals from the front, which zero-based slot contains the next element? Indices advance in increasing order and wrap.",
      "A ring buffer has {0} occupied slots and starts reading from slot {1}. The consumer reads and removes {2} items in order, advancing forward with wraparound. What is the next read index, counting from zero?",
      "A circular FIFO with capacity {0} is full. Its current head is at slot {1}. A worker dequeues {2} entries. Slots run upward from zero and wrap. Which slot is now at the head?"
    ], 0, capacity - 1);
  }

  function merge() {
    const left = pick(8, 63), right = pick(7, 61), n = left + right;
    return make([left, right], n - 1, [n, n - 2, Math.max(left, right), Math.min(left, right), n + 1], [
      "A standard two-way merge processes sorted lists containing {0} and {1} distinct keys. It compares the front keys until a list is exhausted. What is the maximum number of key comparisons?",
      "Two sorted runs have lengths {0} and {1}. A merge repeatedly compares the next pair, writes the smaller key, and copies any leftovers without comparisons. Across all distinct keys, what is the worst-case comparison count?",
      "A merge step takes a sorted left half of {0} entries and a sorted right half of {1}. All keys differ. At most how many comparisons of opposing front keys occur before one half runs out?"
    ]);
  }

  function sqlCount() {
    const n = pick(47, 239), missing = pick(3, 29);
    return make([n, missing], n - missing, [n, missing, n - missing + 1, n - missing - 1, n + missing], [
      "The jobs table contains {0} rows. Exactly {1} have NULL in the column cost. What does SELECT COUNT(cost) FROM jobs return?",
      "A SQL table named logs has {0} records, including {1} with a NULL duration. What single number is returned by SELECT COUNT(duration) FROM logs?",
      "There are {0} entries in readings. The measurement column is NULL in {1} entries. What is the result of SELECT COUNT(measurement) FROM readings?"
    ]);
  }

  function inner() {
    const left = pick(4, 19), right = pick(3, 18), n = left * right;
    return make([left, right], n, [left + right, left, right, n - 1, n + left], [
      "Table A has {0} rows and table B has {1}. Every row in both tables has the same non-NULL key k. How many rows does SELECT * FROM A INNER JOIN B ON A.k = B.k return?",
      "A SQL join matches orders to events on account_id. The only account appears in {0} order rows and {1} event rows. Its identifier is not NULL. How many rows are produced by an inner join without DISTINCT?",
      "In SQL, {0} rows of L share a single non-NULL code. All {1} rows of R carry that same code. What number does SELECT COUNT(*) FROM L JOIN R ON L.code = R.code return?"
    ]);
  }

  function outer() {
    const left = pick(4, 18), right = pick(3, 17), extra = pick(2, 14), n = left * right + extra;
    return make([left, right, extra], n, [left * right, left + extra, left + right + extra, n + extra, n + 1], [
      "In SQL, {0} rows in L and {1} rows in R share one non-NULL key. L has {2} additional rows with no matching key in R. There are no other rows. How many rows does L LEFT JOIN R on that key produce without DISTINCT?",
      "A key occurs {0} times in customers and {1} times in payments. Another {2} customer rows have no payments. These are all rows and keys are not NULL. How many rows does a left join from customers to payments return on this key, counting duplicates?",
      "A left outer join retains table A. For one non-NULL key, A has {0} records and B has {1}. The remaining {2} rows of A have no match. How many output rows are present before any grouping or duplicate removal?"
    ]);
  }

  function having() {
    const small = pick(3, 18), low = pick(2, 11), big = pick(4, 19), high = low + pick(4, 15);
    const threshold = pick(low + 1, high);
    return make([small, low, big, high, threshold], big, [small, small + big, big * high, big + 1, big - 1, 1], [
      "In table t, {0} groups have {1} rows each and {2} other groups have {3} rows each. These groups partition t by k. How many rows does SELECT k FROM t GROUP BY k HAVING COUNT(*) >= {4} return?",
      "A table has {0} teams with {1} employees each and {2} more teams with {3} employees each. Each employee occupies one row. A SQL query groups by team and retains groups with at least {4} employees. How many result rows appear?",
      "Events are grouped by device. Exactly {0} devices logged {1} events apiece and the other {2} logged {3} events apiece. How many device groups survive HAVING COUNT(*) >= {4}?"
    ]);
  }

  function pagination() {
    const total = pick(127, 319), limit = pick(12, 57), skip = total - pick(2, 2 * limit);
    const n = Math.min(limit, total - skip);
    return make([total, skip, limit], n, [limit, total - skip, n - 1, n + 1, limit - 1, total - skip - 1, Math.ceil(limit / 2)], [
      "A sorted SQL result contains {0} rows before pagination. The query uses OFFSET {1} ROWS FETCH NEXT {2} ROWS ONLY. How many rows are returned?",
      "A report has {0} qualifying rows in a fixed order. A SQL client skips the first {1} rows and requests up to {2} more. What is the size of this page?",
      "An ordered SQL query would produce {0} records without restrictions. An offset of {1} records and a page limit of {2} records are applied. How many records reach the client?"
    ]);
  }

  function roles() {
    const n = pick(10, 31), k = pick(3, 6), ways = choose(n, k) * factorial(k);
    return make([n, k], ways, [choose(n, k), n ** k, ways / (n - k + 1), ways * (n - k), ways / k], [
      "A workshop has {0} volunteers and {1} distinct officer positions. Each position needs a different person. How many assignments are possible?",
      "From {0} finalists, the judges award {1} different ranked places, with no ties. How many ordered results can they announce?",
      "A lab can draw from {0} engineers to staff {1} individually named stations. Each station needs one engineer and no one may cover two stations. How many staffing plans are there?"
    ]);
  }

  function multiset() {
    const r = pick(2, 5), b = pick(2, 6), g = pick(2, 5), n = r + b + g;
    const ways = choose(n, r) * choose(n - r, b);
    return make([r, b, g], ways, [factorial(n), ways * factorial(g), choose(n, r), ways * factorial(b), ways / 2], [
      "A row contains {0} red tiles, {1} blue tiles and {2} green tiles. Tiles of the same colour look identical. How many distinct rows can be made using all the tiles?",
      "How many different strings contain exactly {0} copies of A, {1} copies of B, {2} copies of C and no other characters?",
      "A signal has {0} low pulses, {1} medium pulses and {2} high pulses. Pulses of equal height are indistinguishable. How many different linear sequences use every pulse?"
    ]);
  }

  function committee() {
    const n = pick(13, 27), k = pick(5, 10), required = pick(1, k - 2);
    const count = choose(n - required, k - required);
    return make([n, k, required], count, [choose(n, k), choose(n, k - required), choose(n - required, k), count * (k - required), count + 1], [
      "A department has {0} people. A committee of {1} must include {2} specified members. There are no roles within the committee. How many committees qualify?",
      "A catalogue lists {0} distinct modules. A package must contain {1} modules, including all {2} mandatory modules. How many different sets are available?",
      "Of {0} eligible players, a coach selects {1} for a squad. Exactly {2} players have already been guaranteed places. In how many ways can the coach complete the squad if order is irrelevant?"
    ]);
  }

  function circle() {
    const n = pick(6, 17), count = factorial(n - 1);
    return make([n], count, [factorial(n), count / 2, factorial(n - 2), factorial(n) / 2, n * factorial(n - 2)], [
      "How many ways can {0} distinct people sit around an unmarked circular table? Rotations are identical, but mirror images are different.",
      "A circular display holds {0} distinct paintings. Arrangements differing only by rotation are equivalent. Reversing the order counts as different. How many arrangements are possible?",
      "A designer places {0} uniquely labelled objects on a ring. There is no fixed starting point, but clockwise order matters and flips are not allowed. How many circular orders exist?"
    ]);
  }

  function colours() {
    const r = pick(5, 19), b = pick(7, 23), n = r + b;
    const top = 2 * r * b, bottom = n * (n - 1), divisor = gcd(top, bottom);
    const num = top / divisor, den = bottom / divisor;
    return make([r, b], num, [den, den - num, top, r * b, num + 1, num - 1], [
      "A bag has {0} black marbles and {1} white marbles. Two are drawn uniformly without replacement. Write the probability of different colours in lowest terms. What is the numerator?",
      "A lot contains {0} copper tokens and {1} silver tokens. A uniformly random pair of distinct tokens is chosen. What is the numerator of the reduced probability that both metals are represented?",
      "From {0} striped cards and {1} plain cards, two cards are selected at random without replacement. What is the numerator when the chance of one of each type is written as a fraction in simplest form?"
    ], 1);
  }

  function singleSuccess() {
    const [n, p] = one([[2,10], [2,20], [2,30], [2,40], [2,50], [2,60], [2,70], [2,80], [2,90], [4,50]]);
    const prob = n * p * (100 - p) ** (n - 1) / 100 ** (n - 1);
    return make([n, p], prob, [p, 100 - p, 100 - prob, prob / n, prob + 2, prob - 2, p * p / 100], [
      "A device makes {0} independent attempts, each successful with probability {1}%. What is the probability of exactly one success, in percent?",
      "There are {0} independent shipments. Each has a {1}% chance of arriving late. What percentage chance is there that exactly one arrives late?",
      "A tester runs {0} independent checks, each with a {1}% probability of detecting a fault. What is the probability, as a percentage, that exactly one check detects a fault?"
    ], 0, 100);
  }

  function union() {
    const scale = pick(2, 17), total = scale * 100;
    const both = scale * pick(5, 25), a = both + scale * pick(13, 34), b = both + scale * pick(11, 33);
    const prob = (a + b - both) * 100 / total;
    return make([total, a, b, both], prob, [prob + both / scale, prob - both / scale, 100 - prob, a / scale, b / scale, both / scale], [
      "Among {0} students, {1} take music, {2} take art and {3} take both. If one student is selected uniformly, what is the probability in percent that they take at least one of these subjects?",
      "A fleet has {0} vehicles. Of these, {1} have GPS, {2} have cameras and {3} have both features. What percentage of vehicles have GPS or cameras or both?",
      "A survey of {0} users found {1} who use the mobile app, {2} who use the website and {3} who use both. What percentage of respondents use at least one of the two services?"
    ], 0, 100);
  }

  function conditional() {
    const scale = pick(2, 9), p = pick(16, 89);
    const both = scale * p, aOnly = scale * (100 - p), bOnly = pick(31, 217), neither = pick(21, 206);
    return make([both, aOnly, bOnly, neither], p, [100 - p, p + 4, p - 4, p + 1, p - 1, Math.round(100 * both / (both + bOnly))], [
      "A library has {0} members who borrow both books and films, {1} who borrow only books, {2} who borrow only films and {3} who borrow neither. What percentage of book borrowers also borrow films?",
      "In a group, {0} people speak both French and Spanish, {1} speak French only, {2} speak Spanish only and {3} speak neither. A French speaker is chosen uniformly. What is the chance in percent that this person speaks Spanish?",
      "There are {0} devices with both sensors A and B, {1} with only A, {2} with only B and {3} with neither. Among devices equipped with A, what percentage also have B?"
    ], 0, 100);
  }

  function expectation() {
    const n = 20 * pick(4, 47), p = 5 * pick(2, 18), count = n * p / 100;
    return make([n, p], count, [n - count, count + 1, count - 1, p, n, count + n / 20], [
      "There are {0} orders. Each has a {1}% chance of requiring inspection. What is the expected number of orders that require inspection?",
      "A sensor reports {0} samples. Each has a {1}% probability of being flagged. How many flagged samples are expected?",
      "A laboratory tests {0} parts. Each part independently passes with probability {1}%. What is the expected number that pass?"
    ], 0, n);
  }

  function parallelRate() {
    const x = pick(7, 36), y = pick(11, 49), time = pick(3, 19), work = (x + y) * time;
    return make([x, y, work], time, [time + 1, time - 1, 2 * time, Math.ceil(work / x), Math.ceil(work / y)], [
      "Two printers produce {0} and {1} labels per hour. Both work continuously at these rates from the start. How many hours do they need for {2} labels in total?",
      "One crew lays {0} metres of cable per hour and another lays {1} metres per hour. They work simultaneously on separate stretches. How many hours does a total of {2} metres take?",
      "A plant operates two lines producing {0} and {1} bottles per hour at constant rates. If both lines start together, how many hours does it take to make {2} bottles?"
    ]);
  }

  function workforce() {
    const scale = pick(2, 7), x = pick(3, 8), y = x + pick(1, 6), unit = pick(2, 6);
    const initial = x * scale, hours = y * unit, updated = y * scale, t = x * unit;
    return make([initial, hours, updated], t, [hours, t - 1, t + 1, hours + unit, 2 * t, hours - (updated - initial)], [
      "A team of {0} identical workers completes a divisible task in {1} hours. How many hours would {2} workers need at the same individual rate with no overhead?",
      "A divisible batch takes {0} equally fast machines {1} hours to process. If the plant instead uses {2} such machines from the start, how many hours will it take?",
      "A job is split perfectly across {0} identical processors and finishes in {1} hours. How many hours will the same job take on {2} processors under ideal scaling?"
    ], 1);
  }

  function faster() {
    const p = one([10, 15, 20, 25, 30, 40, 50, 60, 75, 80]), t = 20 * pick(2, 14), original = t * (100 + p) / 100;
    return make([original, p], t, [original, original * (100 - p) / 100, t + 5, t - 5, t + 10, t - 10], [
      "A fixed batch originally takes {0} minutes to process. Throughput increases by {1}%. How many minutes does the same batch take now?",
      "At its previous constant speed a vehicle covered a route in {0} minutes. It now travels {1}% faster throughout the same route. What is the new travel time in minutes?",
      "A machine needed {0} minutes for a production run. Its output per minute has risen by {1}%. How many minutes does it now need for the same quantity?"
    ], 1);
  }

  function handoff() {
    const x = pick(7, 43), first = pick(2, 11), y = pick(11, 51), second = pick(3, 17);
    const work = x * first + y * second;
    return make([work, x, first, y], second, [second + first, second + 1, second - 1, Math.ceil(work / y), Math.ceil(work / (x + y)), first], [
      "A workshop needs {0} components. Machine A makes {1} per hour for {2} hours and then stops. Machine B alone makes the rest at {3} per hour. How many hours does B run?",
      "A crew must inspect {0} metres of track. The first shift covers {1} metres per hour for {2} hours. Its replacement covers {3} metres per hour. How many hours does the replacement need to finish the job?",
      "A queue starts with {0} records. One worker processes {1} records per hour for {2} hours. A second worker then takes over at {3} records per hour. How many hours does the second worker spend on this queue?"
    ]);
  }

  function reservoir() {
    const start = pick(33, 287), drain = pick(5, 32), fill = drain + pick(6, 43), t = pick(4, 21);
    const cap = start + t * (fill - drain);
    return make([cap, start, fill, drain], t, [t + 1, t - 1, Math.ceil(cap / (fill - drain)), Math.ceil((cap - start) / fill), Math.ceil((cap - start) / (fill + drain))], [
      "A tank holds {0} litres and currently contains {1} litres. Water enters at {2} litres per hour and leaves at {3} litres per hour. At these constant rates, how many hours until the tank is full?",
      "A bin can store {0} kg of grain and begins with {1} kg. A conveyor delivers {2} kg per hour while a mill takes {3} kg per hour. Both operate continuously. In how many hours will the bin reach capacity?",
      "A buffer has a capacity of {0} MB and initially holds {1} MB. A stream writes {2} MB per hour while another drains {3} MB per hour. With both rates constant, how many hours until it fills?"
    ]);
  }

  const cpp = [division, bitSet, loop, storage, reference];
  const os = [pages, tlb, roundRobin, semaphore, cache];
  const dsa = [tree, graph, upper, ring, merge];
  const math = [roles, multiset, committee, circle, colours, singleSuccess, union, conditional,
    expectation, parallelRate, workforce, faster, handoff, reservoir];
  const sql = [sqlCount, inner, outer, having, pagination];
  const seen = new Set();
  function fresh(build) {
    let item;
    do {
      item = build();
    } while (seen.has(item.prompt));
    seen.add(item.prompt);
    return item;
  }
  const S = [...cpp, ...os, ...dsa, roles, committee, colours, conditional, workforce, ...sql].map(fresh);
  const B = [...math, ...os, ...dsa.slice(0, 4), ...cpp].map(fresh);
  return {S, B};
}
