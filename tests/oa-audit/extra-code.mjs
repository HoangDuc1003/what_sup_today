import { createHash } from 'node:crypto';
import { coding } from './coding.mjs';
import { transfer } from './transfer.mjs';

// Rows follow the original case suites. Each pair is ordered by round (3, 4).
const reserve = {
  S: [
    [
      "A drone flies past checkpoints in a fixed order. At checkpoint i its required altitude relative to the launch site is a[i] and its actual altitude is b[i]. An inspection can cover any consecutive part of the flight during which the drone is never more than k units above or below the required altitude at a checkpoint. Return the most checkpoints an inspection can cover, or 0 if none qualify. Both arrays list the same 0 to 100000 checkpoints. Altitudes are integers in [-1000000000, 1000000000] and k is an integer in [0, 1000000000].",
      "A payroll test compares the signed cent amounts from two editions of the software. The arrays a and b list results for the same employees in payroll order. A page may contain any consecutive set of employees provided that for each one the two editions disagree by at most k cents in absolute value. Find the largest possible number of employees on a page. An empty page is allowed. The common length of a and b is between 0 and 100000. Each amount is an integer from -1000000000 to 1000000000. The integer k ranges from 0 to 1000000000 inclusive."
    ],
    [
      "A power exchange is considering two contracts. Supplier i quotes a signed change of a[i] watts for the daytime contract and b[i] watts for the nighttime contract. Choose a daytime supplier and a different nighttime supplier so that their two signed changes sum to exactly k. How many ordered choices are possible? Count every choice independently, even when different suppliers give identical quotes. Return the full count. Each array has one entry per supplier, with between 0 and 100000 suppliers. Both quotes and k are integers ranging from -1000000000 through 1000000000.",
      "Each software package i offers a compact font that changes a document's byte count by a[i] and a compression setting that changes it by b[i]. The effects add. A benchmark must use a font from one package and a compression setting from another package. Return the number of ordered pairs of package indices that change the file size by exactly k bytes. Count all possibilities separately, with no merging of equal effects. Arrays a and b have the same length, possibly zero and at most 100000. All changes and k are signed integers in [-1000000000, 1000000000]. The result may require 64 bits."
    ]
  ],
  A: [
    [
      "Booths at a fair stand in a single row. Booth i charges a[i] tokens and offers activity b[i]. A group with k tokens wants to visit every booth from a chosen first booth to a chosen last booth, including both, without doing an activity twice. What is the greatest number of booths it can visit without overspending? Return 0 if necessary. The lists a and b are in row order and have equal length from 0 to 100000. Token charges, activity numbers and k are integers from 0 to 1000000000 inclusive.",
      "A build service can replay one uninterrupted stretch of events from a project history. Event i takes a[i] milliseconds to replay and changes module b[i]. A valid replay takes at most k milliseconds in total and changes each module at most once. Return the maximum number of events in a valid replay, counting an empty replay as 0. Both arrays contain one integer per event, with 0 to 100000 events in chronological order. The values in both arrays and the integer time limit k lie in [0, 1000000000]."
    ],
    [
      "Two survey crews measure changes in elevation along the same trail. For trail section i, a[i] and b[i] are their respective signed elevation changes. Count the stretches of at least k consecutive sections for which the crews agree on the net change over the entire stretch. Distinguish stretches by first and last section, and include overlaps. Return the exact count. The arrays are in trail order and each has n integers in [-1000000000, 1000000000]. There are 1 to 100000 sections and k is an integer from 1 to n.",
      "A game records how many tokens each of two guilds gains or loses on every turn, with losses entered as negative numbers. Arrays a and b give the changes for the two guilds in turn order. How many choices of first and last turn, inclusive, cover at least k turns in a row and give equal total token changes for the guilds? Count each interval independently and return the full total. Both histories have n entries where 1 <= n <= 100000. All changes are integers from -1000000000 through 1000000000. The integer k satisfies 1 <= k <= n."
    ],
    [
      "A costume tailor can prepare up to k patterns. For each performer, a records the desired signed sleeve length adjustment relative to a base pattern. Each prepared pattern may have any integer adjustment and can be used for unlimited performers. Every performer must use a prepared pattern. Minimize the greatest absolute difference between a performer's desired adjustment and the one received, and return that difference. Array a gives n integers from -1000000000 to 1000000000, possibly repeated and in any order. Array b is empty. There are 1 to 100000 performers and k is an integer between 1 and n inclusive.",
      "A warehouse line has pickup requests at signed integer coordinates given by a. Up to k carts may each choose any integer parking coordinate on the line, including a point with no requests. A cart can handle any number of requests within a distance of r from its parking spot, including exactly r. What is the smallest common nonnegative integer r that covers every request? Array b has length zero. The n entries of a are in arbitrary order, may repeat and lie between -1000000000 and 1000000000. The integers n and k satisfy 1 <= k <= n <= 100000."
    ]
  ],
  M: [
    [
      "A magazine has space for up to k advertisements per issue. Every ad is ready for issue 1. Ad i can run once in any issue from 1 through a[i] inclusive, earning b[i] cents for that appearance. The magazine may decline any ad. Return the greatest total revenue possible. The two arrays contain one entry each per ad and cover between 0 and 100000 ads. All inputs are integers. Issue numbers in a range from 1 to 1000000, earnings in b from 0 to 1000000000, and k from 1 to 100.",
      "An online course gives students a set of optional quizzes at the start of week 1. Quiz i can earn b[i] points if submitted once during any week up to and including week a[i]. A student may submit at most k quizzes in each week, and cannot submit the same quiz twice. What is the maximum number of points one student can earn in total? Arrays a and b have equal lengths from 0 through 100000. All entries and k are integral with 1 <= a[i] <= 1000000, 0 <= b[i] <= 1000000000 and 1 <= k <= 100."
    ],
    [
      "A graphics editor supports k color spaces with integer IDs from 0 to k - 1. Filter i takes an image in space a[i] to space b[i] in a single operation. Filters are always available, including filters with identical input and output spaces. Two filters with the same endpoints still have distinct indices. Starting in space 0, how many different sequences of filter indices finish in space k - 1 with the fewest operations? Return the count modulo 1000000007, using 0 when impossible and 1 for an already finished image. The integer k ranges from 1 to 50000 and each array lists valid IDs for the same 0 to 100000 filters.",
      "A puzzle begins with a dial at position 0. The k positions are numbered 0 through k - 1. Button i may be pressed at position a[i] to move the dial to b[i], and buttons may be used repeatedly. Some presses leave the dial in place. Different buttons can perform the same move. Count the sequences of button indices that reach position k - 1 in the minimum number of presses. Give the result modulo 1000000007. If the dial starts at the goal, the empty sequence counts once. If the goal is unreachable, return 0. There are 1 to 50000 positions and 0 to 100000 buttons. Both arrays contain one valid integer position per button."
    ],
    [
      "A radio station can air at most k live interviews over n successive time slots. The interview offered at slot i earns a net value of a[i]. Airing it blocks the next b[i] slots for editing, even if that period extends beyond the schedule. Leaving a slot unused has no cost or other effect. Return the largest total value the station can earn, with 0 available by airing none. Both arrays have length n, between 1 and 500. Values in a are integers from -1000000000 to 1000000000. The entries of b are integers in [0, n] and k is an integer in [0, 50].",
      "A boat can make up to k salvage stops as it passes n buoys in order. At buoy i, stopping adds a signed amount a[i] to its profit. After a stop, the crew must pass the next b[i] buoys without stopping while it stows the cargo. Work may continue past the end of the route. Passing a buoy earns nothing and adds no restrictions. Find the greatest total profit, allowing the boat to pass every buoy for a profit of 0. Each of a and b has n integer entries with 1 <= n <= 500. Profits lie in [-1000000000, 1000000000], required passes lie in [0, n], and the integer k ranges from 0 to 50."
    ]
  ],
  B: [
    [
      "A trading platform lists one unit for sale per entry in a and one bid for a unit per entry in b. A trade is permitted if the bid meets or exceeds the asking price and the difference between them is at most k. Each listing and each bid can be used in at most one trade. Find the greatest number of trades possible. The two lists may have different lengths, each between 0 and 100000. Repeated prices represent separate entries. All prices and k are integers in [0, 1000000000].",
      "A theater has cast members with measured heights a and costumes designed for heights b. A costume can be shortened by any whole amount from 0 through k, and its resulting height must equal the wearer's height. A costume cannot be lengthened. Return the maximum number of cast members who can each wear a separate costume. Each person and costume can be used only once. The arrays may contain duplicates and independently have 0 to 100000 entries. Heights and k are integers ranging from 0 to 1000000000 inclusive."
    ],
    [
      "A tile factory produces a separate mosaic strip for each integer design number from 0 through k. Each digit in the binary representation of the design number denotes one tile, dark for 1 and pale for 0. A silver seam goes between every pair of adjacent dark tiles. Both edges of a tile may receive seams, and there are no seams between strips. How many silver seams are needed in total? Return the exact count. Arrays a and b are both empty. The integer k lies in [0, 2147483647].",
      "A test harness runs one trial for each integer configuration from 0 to k inclusive. Configuration numbers are written in binary, with each 1 enabling the feature at that digit position. During each trial, every pair of neighboring positions with both features enabled produces one warning. Warnings count separately even when two involve the same feature. Return the total warning count over all trials. The arrays a and b contain no entries and the integer k ranges from 0 to 2147483647."
    ]
  ],
  L: [
    [
      "A marine biologist compares sightings from two expeditions. Arrays a and b record sighting times as signed offsets from a reference time. Pair every sighting of the first expedition with every sighting of the second. A pair's time gap is the absolute difference between its offsets. Return the k-th smallest gap, counting from 1. Each pair of indices contributes once, even when times or gaps coincide. Each expedition has 1 to 100000 sightings, with integer offsets from -1000000000 to 1000000000. The integer k is between 1 and the smaller of 2147483647 and the product of the two sighting counts.",
      "A publishing platform uses a signed difficulty score for each book in a and a signed proficiency score for each reader in b. A recommendation is possible when the absolute difference between these scores is at most a chosen tolerance. Find the smallest nonnegative integer tolerance that permits at least k distinct book and reader pairs. Books and readers may participate in multiple pairs, and indices remain distinct for equal scores. Each list contains 1 to 100000 integers in [-1000000000, 1000000000]. The positive integer k is at most 2147483647 and cannot exceed the product of the two list lengths."
    ],
    [
      "A field crew crosses a rectangular orchard from its upper left plot to its lower right plot. It can move one plot at a time up, down, left or right, staying inside the orchard. Entering plot i adds a[i] minutes of survey work, including at the finish. Starting is free. A second crew can take over the entire work for one entry at most. Return the least total work in minutes left to the field crew, or -1 if no crossing exists. There are k columns. Arrays a and b list plots row by row from the top, left to right. An entry of 1 in b means closed and 0 means open. Both endpoints are open. Work times are integers from 0 through 1000000000. Each array has the same 1 to 40000 entries and the length is a multiple of the positive integer k.",
      "A circuit designer must connect the northwest pad to the southeast pad on a rectangular board with k columns. Pads are numbered across each row from left to right, starting with the top row. A wire may run only between pads sharing a side, and only through usable pads. The starting pad costs nothing. Each step onto pad i costs a[i], even at the destination. A single prepaid contact can cover the full cost of any one step. Find the minimum cost to the designer or return -1 if connection is impossible. Array b marks usable pads with 0 and forbidden pads with 1, and both endpoints are usable. Arrays a and b have the same length from 1 through 40000, divisible by the positive integer k. Each cost is an integer in [0, 1000000000]."
    ],
    [
      "A delivery company keeps its stops in a fixed order. Array a gives each stop's signed distance east of a reference line. Split all the stops into exactly k nonempty consecutive routes, serving every stop once without changing the order. Each route incurs a fee equal to the difference between its largest and smallest eastward coordinates. Return the least possible sum of fees. There are n stops with 1 <= n <= 400. The coordinates are integers in [-1000000000, 1000000000], and k is a positive integer at most n and at most 20. Array b is empty.",
      "A video compressor places an entire sequence of frames into exactly k nonempty segments in playback order. Each frame belongs to one segment, and frames within a segment are consecutive. The signed brightness adjustment for frame i is a[i]. Storing a segment costs as many units as its highest adjustment minus its lowest adjustment. A single frame therefore costs zero. Find the smallest total storage cost. Array a has 1 to 400 integer entries between -1000000000 and 1000000000, and array b has none. The integer k is from 1 through the smaller of 20 and the length of a."
    ]
  ],
  X: [
    [
      "Two referees score the same series of skating elements in order. Their signed marks are recorded in arrays a and b. The broadcaster can show any unbroken section in which the referees' marks on each element differ by no more than k points in absolute value. Return the largest number of elements the broadcaster can show, or 0 if no element qualifies. There are 1 to 100000 elements with one mark each in both arrays. Marks are integers from -1000000 to 1000000, and the integer k ranges from 0 to 2000000 inclusive.",
      "A web browser draws two columns of text. On line i the baselines have signed vertical positions a[i] and b[i] relative to the top margin. A line is aligned if its two baselines are at most k units apart. Return the number of lines in the longest continuous portion of the page where every line is aligned. Return 0 if no line is aligned. The arrays list the same 1 to 100000 lines from top to bottom. Positions are integers in [-1000000, 1000000] and k is an integer in [0, 2000000]."
    ],
    [
      "A traveler wants to reach island k - 1 from island 0 among k islands numbered 0 through k - 1. Each scheduled flight i goes one way from a[i] to b[i]. Assume flights are always available. Return the number of distinct island sequences that make the trip with the fewest flights, modulo 1000000007. If the destination cannot be reached, return 0. There are 2 to 100000 islands. The arrays give valid integer island IDs for the same 0 to 200000 flights. No flight leads to its origin and no ordered pair appears twice. Round trips may exist.",
      "A board game has k spaces with integer labels 0 to k - 1. On each turn a player may take any listed move starting on their current space. Move i leads from a[i] to b[i], with no implied reverse move. How many different sequences of spaces win in the fewest turns starting from space 0 and finishing at space k - 1? Return this count modulo 1000000007, or 0 when winning is impossible. The integer k is from 2 to 100000. Both arrays list valid labels for the same 0 to 200000 moves. The game may contain cycles, but no move stays on the same space and no ordered pair is repeated."
    ]
  ],
  Y: [
    [
      "For each hotel i, a[i] is the signed change in guest count predicted for a weekday campaign and b[i] is the signed change for a weekend campaign. A pilot must place the weekday campaign at one hotel and the weekend campaign at a different hotel, for a combined change of exactly k guests. Return the exact number of ordered assignments. Count each possibility independently, including those involving different hotels with equal predictions. The arrays each cover the same 1 to 100000 hotels. Predictions are integers in [-1000000, 1000000] and k is an integer in [-2000000, 2000000]. The count may require 64 bits.",
      "A theater production needs to change its running time by exactly k seconds. Director i suggests a signed change of a[i] seconds for act one and b[i] seconds for act two. Adopt one suggestion per act from different directors. Count all ordered choices of first-act and second-act directors whose changes add to the target. Each pair of indices counts separately, and suggestions may occur in many possible choices. Return the full count even if it exceeds 32 bits. Both lists have equal length between 1 and 100000. Each change is an integer from -1000000 to 1000000. The target k is an integer from -2000000 to 2000000 inclusive."
    ],
    [
      "A forecast service wants to replace the signed temperatures in a with values from a library of at most k standard temperatures. It can choose any integers for the library and use each as often as needed. A replacement is acceptable if it differs from the original by at most r in absolute value. Return the smallest nonnegative integer r for which every temperature can be replaced. Array a holds 1 to 100000 integers in [-1000000, 1000000], possibly repeated and in no particular order. Array b is empty. The integer k ranges independently from 1 to 100000.",
      "A vineyard has vines at the signed coordinates in a along one straight row. Install at most k sprinklers at any integer coordinates on that line, including positions with no vines. Each sprinkler waters all vines within r units on either side, including the boundaries. Find the least common nonnegative integer reach r that waters every vine. The 1 to 100000 coordinates in a are integers from -1000000 to 1000000 and can repeat or appear in any order. Array b has no entries. The integer k is in [1, 100000] and may be larger than the number of vines."
    ]
  ]
};

export function extraCode(seed, round) {
  if (round !== 3 && round !== 4) throw new RangeError('Expected round 3 or 4');
  const suites = coding(seed, 0);
  const { X, Y } = transfer(seed);
  suites.X = X.filter(q => q.cases);
  suites.Y = Y.filter(q => q.cases);

  return Object.fromEntries(Object.entries(reserve).map(([paper, rows]) => {
    if (rows.length !== suites[paper].length) throw new Error('Unexpected coding suite size for ' + paper);
    const questions = rows.map((row, i) => ({ prompt: row[round - 3], cases: suites[paper][i].cases }));
    const draw = createHash('sha256').update(`${seed}/${round}/${paper}`).digest();
    for (let i = questions.length - 1; i > 0; i--) {
      const j = Math.floor(draw.readUInt32BE(4 * (i - 1)) / 2 ** 32 * (i + 1));
      [questions[i], questions[j]] = [questions[j], questions[i]];
    }
    return [paper, questions];
  }));
}
