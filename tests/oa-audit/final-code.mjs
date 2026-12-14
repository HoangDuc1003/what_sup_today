import { createHash } from 'node:crypto';
import { coding } from './coding.mjs';
import { transfer } from './transfer.mjs';

// Each row belongs to one original case suite. The columns are rounds 5 and 6.
const forms = {
  S: [
    [
      "Two judges estimate the signed distance of each long jump from a qualifying mark. Arrays a and b give their estimates in competition order. A jump can be certified immediately if the estimates are at most k units apart. Return the greatest number of jumps in a row that can all be certified immediately, or 0 if there are none. Each array contains one integer per jump, with 0 to 100000 jumps. Estimates range from -1000000000 to 1000000000 and the integer k ranges from 0 to 1000000000 inclusive.",
      "A milling machine follows a drawing with one specified cutting depth per pass. At pass i, a[i] is the specified depth and b[i] is the achieved depth, both relative to the same reference plane. A pass is in tolerance if it cuts up to k units too deep or too shallow, including either limit. How many consecutive passes can be in tolerance at most? Return 0 if there is no such pass. Arrays a and b are in execution order and have equal length from 0 through 100000. Depths are integers in [-1000000000, 1000000000], and k is an integer in [0, 1000000000]."
    ],
    [
      "A bicycle builder is changing two parts. Brand i offers a saddle that changes the bike's weight by a[i] grams and a handlebar that changes it by b[i] grams. Choose a saddle from one brand and a handlebar from a different brand. Return the exact number of ordered brand choices whose two signed weight changes add up to k grams. Each choice counts independently, including choices with identical weights. Both arrays cover the same 0 to 100000 brands. Each change and the target k is an integer between -1000000000 and 1000000000 inclusive.",
      "A town is considering a morning and an evening change to its bus timetable. Planner i suggests a change of a[i] passenger trips in the morning and b[i] in the evening. The effects can be positive, zero or negative. Count all ways to adopt one morning proposal and one evening proposal from different planners for a total change of exactly k trips. The two roles are distinct and equal values from different indices count separately. Return the full count. Arrays a and b each have one entry per planner. There are 0 to 100000 planners and all entries and k are integers in [-1000000000, 1000000000]."
    ]
  ],
  A: [
    [
      "A gallery wants to borrow an uninterrupted section of a traveling exhibition. In display order, artwork i costs a[i] dollars to insure and is by artist b[i]. The gallery has k dollars for insurance and can show at most one work by any artist. How many works can it borrow at most without leaving gaps? Return 0 if no works can be borrowed. The arrays each describe the same 0 to 100000 works. Insurance costs, artist IDs and the budget k are integers from 0 through 1000000000.",
      "A postal depot may divert one continuous part of a stream of packages onto a cart. Package i has weight a[i] and destination code b[i]. The cart can carry at most k units of weight in total and may contain no two packages with the same destination code. Return the largest number of consecutive packages the cart can take, allowing it to stay empty. Both arrays list packages in arrival order and have equal length between 0 and 100000. Every entry and k is an integer in [0, 1000000000]."
    ],
    [
      "A design team tracks the size of two editions of a catalog. For each revision i, a[i] and b[i] record the signed changes in the number of bytes in the two editions. Over how many stretches of at least k consecutive revisions do the editions change in size by exactly the same total amount? Count each choice of first and last revision once, including overlapping stretches. Return the exact count. Both arrays have length n from 1 through 100000. Each change is an integer in [-1000000000, 1000000000] and the integer k lies in [1, n].",
      "Two drifting buoys report their eastward displacement each minute, with westward movement recorded as negative. The reports a and b cover the same n minutes in order. Count the periods lasting at least k whole consecutive minutes in which the buoys have equal net eastward displacement. Periods are distinct if either endpoint differs, and overlaps are allowed. Return the full number of periods. The inputs satisfy 1 <= k <= n <= 100000 with integer k. Displacements are integers from -1000000000 to 1000000000 inclusive."
    ],
    [
      "An audiobook editor has room for at most k distinct playback speed adjustments in a device profile. Array a lists the signed adjustment requested for each chapter. The editor can store any integer adjustments, including values nobody requested. Each chapter must use one stored value and a value can serve any number of chapters. Return the smallest possible worst absolute difference between a request and the value used for it. Array b is empty. Array a contains n integers from -1000000000 to 1000000000, in any order with repeats allowed. There are 1 to 100000 chapters, and k is an integer between 1 and n.",
      "A camera travels along a single straight rail. It can stop at up to k integer coordinates of the operator's choice, whether or not an object is there. At any stop it can photograph every object within r units on either side, including those exactly r units away. Given the object coordinates in a, find the minimum nonnegative integer r needed to photograph all objects. The coordinates may repeat and are in no particular order. Each is an integer in [-1000000000, 1000000000]. Array b has no entries. The number n of objects and the integer stop limit k satisfy 1 <= k <= n <= 100000."
    ]
  ],
  M: [
    [
      "A greenhouse can pot up to k seedlings per morning. All seedlings are ready on morning 1. Potting seedling i on any morning from 1 to a[i] inclusive earns b[i] points in a growing contest. Each seedling takes one place that morning, may be potted at most once and can be left out. Return the maximum total points available. Both arrays describe the same 0 to 100000 seedlings. The entries of a are integers in [1, 1000000], those of b are integers in [0, 1000000000], and k is an integer in [1, 100].",
      "A cinema is offering preview screenings in sessions numbered from 1. Each session has room for k viewers. All viewers are available from session 1, and viewer i will pay b[i] cents to attend any one session up to and including a[i]. The cinema may turn people away and admit each viewer at most once. Return the highest total payment it can collect. There are 0 to 100000 viewers with one record each in a and b. Latest sessions are integers from 1 to 1000000, payments are integers from 0 to 1000000000, and the integer k ranges from 1 to 100."
    ],
    [
      "A company has k departments with IDs 0 through k - 1. A request starts in department 0 and must reach department k - 1. Rule i permits a transfer from a[i] to b[i] in one step. Rules may be reused. A transfer can stay in the same department and different rules may authorize the same transfer. Return the number of different sequences of rule indices that accomplish the task in the fewest steps, modulo 1000000007. Return 0 if no sequence works or 1 if the request starts at its destination. The integer k is in [1, 50000]. Both arrays give valid integer department IDs for the same 0 to 100000 rules.",
      "A streaming service offers k interactive scenes numbered 0 to k - 1. At the end of scene a[i], choice i leads to scene b[i]. Only listed choices are available and they remain available on a return visit. Some choices restart the current scene, and multiple choices may lead from one scene to the same next scene. Count the distinct sequences of choice indices that get from scene 0 to scene k - 1 with the fewest choices. Give the count modulo 1000000007. Count an empty sequence once if already at the final scene and return 0 if it is inaccessible. There are 1 to 50000 scenes and 0 to 100000 choices. Each array contains one valid integer scene number for each choice."
    ],
    [
      "A food truck passes n potential vending sites in a fixed order. It may open for business at up to k sites. Opening at site i produces a net profit of a[i] and leaves the truck unable to open at the next b[i] sites while supplies are replenished. Restocking may continue beyond the final site. Passing a site earns nothing and causes no further restrictions. Find the highest total profit, allowing no stops for a profit of 0. Arrays a and b each contain n integers with 1 <= n <= 500. Profits are in [-1000000000, 1000000000], skipped site counts in [0, n], and the integer k in [0, 50].",
      "A dancer can enter at most k events in an ordered program. Entering event i changes the dancer's score by a[i] points and requires sitting out the following b[i] events. A required rest may last beyond the program. Sitting out voluntarily has no effect on the score or on later eligibility. What is the largest total score the dancer can earn from an initial score of 0? Entering no events is allowed. Both arrays have length n from 1 to 500. Scores in a are integers from -1000000000 to 1000000000 and the entries of b are integers between 0 and n inclusive. The integer k is from 0 through 50."
    ]
  ],
  B: [
    [
      "A restaurant has parties with sizes listed in a and private rooms with capacities listed in b. A room must fit its entire party and have at most k empty places afterward. Each party needs its own room and may be seated only once. How many parties can be seated at most? Each array independently has 0 to 100000 entries. Equal sizes and capacities describe separate parties and rooms. All entries and k are integers between 0 and 1000000000 inclusive.",
      "A radio network has recorded messages with durations a and available breaks with durations b. Each break can carry one whole message. Any spare time in that break must be filled with silence lasting no more than k ticks. A message cannot be shortened or played twice. Return the greatest number of messages the network can air. The lists may have different lengths from 0 through 100000 each. Entries with equal durations count as separate items. All durations and k are integers in [0, 1000000000]."
    ],
    [
      "An embroidery machine makes one badge for every number from 0 through k inclusive. A badge has a line of stitches following its number's binary digits. Each 1 uses gold thread and each 0 uses blue. The machine adds a knot between neighboring stitches whenever both are gold. A stitch may have a knot on each side. Count the knots across all badges, treating the badges separately. Return the exact total. The integer k is between 0 and 2147483647 inclusive. Both a and b are empty arrays.",
      "A barcode inspector reads the binary representation of each serial number from 0 to k, including both endpoints. For every digit 1 that immediately follows another 1 in the same serial number, the inspector logs one event. A digit may both trigger an event and precede the next one. What is the total number of events in the complete inspection? Arrays a and b have length zero. The only value supplied outside the arrays is the integer k in [0, 2147483647]."
    ]
  ],
  L: [
    [
      "An audio studio keeps two libraries of recordings, with signed tuning offsets a and b. A duet uses one recording from each library. The mismatch of a duet is the absolute difference of the two offsets. If all possible duets are ranked by increasing mismatch, what is the mismatch at position k, counting from 1? Count each pair of indices once, including all ties. Recordings can occur in multiple duets. The libraries may differ in size, each holding 1 to 100000 integer offsets from -1000000000 to 1000000000. The positive integer k is at most 2147483647 and at most the product of the library sizes.",
      "A city wants to list at least k different connections between bus stops and taxi stands along the same straight avenue. The positions in a are for bus stops and those in b are for taxi stands. A connection is permitted if the absolute distance between the stop and the stand is no more than a common walking limit. Locations may coincide. Count each pair of indices separately and allow any number of connections per stop or stand. Return the least nonnegative integer walking limit that meets the target. Each list has 1 to 100000 integer coordinates in [-1000000000, 1000000000]. The integer k ranges from 1 to the smaller of 2147483647 and the product of the list lengths."
    ],
    [
      "A painter must move a lift across a rectangular scaffold from the top left platform to the bottom right. A move goes to an open platform directly above, below, left or right within the scaffold. Each move onto platform i takes a[i] seconds, including the last move. Initial placement takes no time. A powered assist can reduce the duration of one move to zero. Return the least total time, or -1 if the destination is unreachable. There are k columns. Arrays a and b run from left to right across each row, top row first. An entry of 1 in b means blocked and 0 means open. Both endpoints are open. The common length is 1 to 40000 and a multiple of the positive integer k. Durations are integers from 0 to 1000000000.",
      "A player enters a rectangular dungeon in its upper left chamber and needs to reach its lower right chamber. Rooms are listed across each row from left to right and rows from top to bottom, with k rooms per row. The player may move one room at a time north, south, east or west within the dungeon. Room i costs a[i] coins each time it is entered, including at the exit. The starting placement is free. The player has one optional pass that pays the entire charge for a single entry. Return the fewest coins needed, or -1 when the exit cannot be reached. In b, 0 means accessible and 1 means sealed. The start and exit are accessible. Array lengths are equal, between 1 and 40000 and divisible by the positive integer k. Charges are integers in [0, 1000000000]."
    ],
    [
      "A ski resort is dividing a line of gates into exactly k practice sections. Array a gives their signed sideways offsets from a reference line in downhill order. Each section must be a nonempty stretch of consecutive gates, and every gate belongs to exactly one section. A section needs a training lane as wide as its largest offset minus its smallest offset. Return the minimum possible sum of lane widths. Array b is empty. There are n integer offsets in [-1000000000, 1000000000], where 1 <= n <= 400. The integer k is in [1, min(n, 20)].",
      "A museum ships a collection of prints in a prescribed order. Each entry in a is a signed deviation from a standard frame width. Divide the full collection into exactly k nonempty crates, each containing a consecutive part of that order with no gaps, overlaps or rearrangement. Each crate needs padding equal to its widest frame's deviation minus its narrowest frame's deviation. A crate holding one print needs no padding. What is the least total padding possible? The 1 to 400 entries of a are integers from -1000000000 to 1000000000, while b has no entries. The integer k is at least 1 and no greater than either 20 or the number of prints."
    ]
  ],
  X: [
    [
      "During rehearsals a conductor tracks the timing of two percussionists. Their signed timing errors relative to the beat are a[i] and b[i] on beat i. A passage can be kept if the players strike within k ticks of each other on every beat, including a separation of exactly k. Return the largest number of consecutive beats in such a passage, or 0 if every beat fails. Arrays a and b each list the same 1 to 100000 beats in order. Errors are integers in [-1000000, 1000000] and k is an integer in [0, 2000000].",
      "Two proofreaders record their estimates of the number of words to add or remove in each chapter. Positive entries mean additions and negative entries mean removals. Their signed estimates for the chapters in order are in a and b. A chapter goes straight to editing when the estimates differ by at most k words in absolute value. How many chapters in a row can go straight to editing at most? Return 0 if none can. The common array length is from 1 to 100000. Estimates are integers from -1000000 to 1000000 and the integer k ranges from 0 to 2000000 inclusive."
    ],
    [
      "A convention has k halls numbered 0 through k - 1. Each connecting walkway i runs in one direction from hall a[i] to hall b[i]. A visitor starts at hall 0 and wants to reach hall k - 1 using the smallest possible number of walkways. How many different sequences of halls achieve this? Return the number modulo 1000000007, or 0 if the destination is inaccessible. There are 2 to 100000 halls and 0 to 200000 walkways. Both arrays give one valid integer hall ID per walkway. No walkway begins and ends at the same hall, no ordered pair occurs twice, and cycles are possible.",
      "A media catalog lists k songs with IDs 0 through k - 1. The system may play song b[i] immediately after song a[i] for each index i. Only these transitions are allowed. Count the distinct song sequences starting with song 0 and ending with song k - 1 that contain the fewest songs possible. Return the answer modulo 1000000007, using 0 when there is no such sequence. The integer k ranges from 2 through 100000. Arrays a and b have the same length between 0 and 200000 and contain valid integer IDs. A song cannot follow itself directly, ordered transitions are unique and cycles are allowed."
    ]
  ],
  Y: [
    [
      "A translation agency must revise a manual's introduction and its appendix. Editor i proposes changing the introduction by a[i] words and the appendix by b[i] words. Changes are signed. Choose one revision per section from different editors for a combined change of exactly k words. Return the exact number of ordered choices of introduction editor and appendix editor. Each choice is independent and editors with the same proposals still count separately. Both arrays list 1 to 100000 editors in the same order. Changes are integers in [-1000000, 1000000] and k is an integer in [-2000000, 2000000]. The count may need 64 bits.",
      "A factory orders a top plate and a base plate for a device. For maker i, a[i] is the signed thickness error of its top plate and b[i] is that of its base plate. The two errors add. Count all ways to select a top plate from one maker and a base plate from another for a total error of exactly k. Count each ordered pair of maker indices independently, including ties in the error measurements. Return the full count even if it exceeds 32 bits. Arrays a and b have equal length from 1 through 100000. Errors are integers from -1000000 to 1000000, and the integer k is between -2000000 and 2000000 inclusive."
    ],
    [
      "A train operator wants to offer up to k boarding times for a charter service. Passenger requests are given in a as integer minutes relative to a reference time. The operator may choose any integer minutes for departures, with unlimited seats on each train. A passenger accepts a time up to r minutes earlier or later than requested, including exactly r. Find the least nonnegative integer r that allows every passenger to travel. Array b is empty. Array a has 1 to 100000 requests from -1000000 to 1000000, in arbitrary order with repetitions allowed. The integer k is from 1 to 100000 and may exceed the number of requests.",
      "A print shop can mix at most k standard inks. Each can have any integer shade value and can be made in unlimited quantities. The desired signed shades of the orders are in a. Each order receives one standard ink and incurs an error equal to the absolute difference between the desired and supplied shades. Return the smallest possible maximum error over all orders. Array a has 1 to 100000 integers between -1000000 and 1000000 inclusive. Shades may repeat and appear in any order. Array b is unused and empty. The integer k ranges independently from 1 through 100000."
    ]
  ]
};

export function finalCode(seed, round) {
  if (round !== 5 && round !== 6) throw new RangeError('Expected round 5 or 6');
  const sources = coding(seed, 0);
  const { X, Y } = transfer(seed);
  sources.X = X.filter(q => q.cases);
  sources.Y = Y.filter(q => q.cases);
  return Object.fromEntries(Object.entries(forms).map(([paper, rows]) => {
    if (rows.length !== sources[paper].length) throw new Error('Unexpected coding suite size for ' + paper);
    const questions = rows.map((row, i) => ({ prompt: row[round - 5], cases: sources[paper][i].cases }));
    const draw = createHash('sha256').update(`${seed}/${round}/${paper}`).digest();
    for (let i = questions.length - 1; i > 0; i--) {
      const j = Math.floor(draw.readUInt32BE(4 * (i - 1)) / 2 ** 32 * (i + 1));
      [questions[i], questions[j]] = [questions[j], questions[i]];
    }
    return [paper, questions];
  }));
}
