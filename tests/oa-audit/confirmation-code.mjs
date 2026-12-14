import { createHash } from 'node:crypto';
import { coding } from './coding.mjs';
import { transfer } from './transfer.mjs';

// Rows match the source suites before shuffling. Columns are rounds 10 and 11.
const papers = {
  S: [
    [
      "A choir records several takes of a song. For take i, a[i] and b[i] give the signed timing errors of the two sections at the final note. A take passes if these errors differ by at most k ticks in absolute value. Return the number of takes in the longest run of passing takes with no failed take in between. Return 0 if none pass. The arrays list the same 0 to 100000 takes in recording order. Errors are integers from -1000000000 to 1000000000 and k is an integer from 0 to 1000000000 inclusive.",
      "Two copies of a warehouse ledger list the signed change in stock for every shipment in arrival order. The entries for shipment i are a[i] and b[i]. A reviewer may approve a whole stretch of shipments together if the entries for each shipment are no more than k units apart. How many consecutive shipments can the reviewer approve together at most? Return 0 if no shipment qualifies. Both lists have the same length between 0 and 100000. Entries are integers in [-1000000000, 1000000000], and the integer k is in [0, 1000000000]."
    ],
    [
      "A transit agency needs a new design for a platform and a new design for a roof. Firm i offers a platform that changes the total cost by a[i] dollars and a roof that changes it by b[i] dollars. Award the two contracts to different firms. Count all ordered choices of platform firm and roof firm for which the two signed changes add to exactly k dollars. Count every choice independently, even when costs repeat. Return the full count. Both arrays describe the same 0 to 100000 firms. All entries and k are integers from -1000000000 through 1000000000.",
      "A podcast has two hosts. Each guest i suggests a signed change of a[i] seconds to the first host's segment and b[i] seconds to the second host's segment. Use one suggestion per segment, each from a different guest. Return the number of ordered pairs of guests that change the episode length by exactly k seconds in total. Different guest indices count separately even if the suggestions are identical. Evaluate each pair independently. The arrays have equal length, from 0 to 100000. Each change and k is an integer in [-1000000000, 1000000000]. The answer may need 64 bits."
    ]
  ],
  A: [
    [
      "A library van can make one continuous part of a planned route. Stop i costs a[i] fuel credits and serves district b[i]. The driver may begin at any stop but must then take consecutive stops in route order. The van has k credits and may serve each district only once. Return the most stops it can make, or 0 if it cannot make any. Arrays a and b list all stops and have a common length from 0 to 100000. Costs, district numbers and k are integers in [0, 1000000000].",
      "A chef wants to show part of a list of recipes in a single class. Recipe i takes a[i] minutes and uses tool b[i]. The class must cover consecutive recipes in list order, take at most k minutes in total and use each tool at most once. Find the largest number of recipes the class can cover. An empty class counts as 0. Both arrays have one entry for each of 0 to 100000 recipes. Durations, tool IDs and the time limit k are integers from 0 through 1000000000."
    ],
    [
      "Two car parks record the net change in the number of cars each hour. The changes in a and b are signed and listed in time order. A report covers at least k whole consecutive hours. How many choices of first and last hour, both included, give the same total change for both car parks during the report? Include reports that overlap and return the exact count. Each array has n integer entries from -1000000000 to 1000000000. The integers n and k satisfy 1 <= k <= n <= 100000.",
      "A dance coach logs the signed change in each of two dancers' positions along a line for every move in a routine. Arrays a and b list the changes in move order. Count the stretches of at least k consecutive moves during which the two dancers have the same net change in position. Each stretch is identified by its first and last moves, and different stretches can overlap. Return the full count. The lists each contain n integers in [-1000000000, 1000000000] with 1 <= n <= 100000. The integer k ranges from 1 to n inclusive."
    ],
    [
      "A driving school can mark up to k meeting spots on a straight practice track. It may choose any integer coordinates, even between the starting points of the cars. Array a gives the starting coordinate of each car. Each car drives to one marked spot and any number may use the same spot. Find the smallest possible distance traveled by the car that travels farthest. Positions in a are n integers in [-1000000000, 1000000000], in any order with repeats allowed. There are 1 to 100000 cars and k is an integer in [1, n]. Array b is empty.",
      "A machine cuts labels with a signed offset from the center of a roll. Array a gives the preferred offset of each order. The operator may set up at most k different integer offsets of their choice. Every order must use one of them, and each can serve many orders. Return the least nonnegative integer tolerance that allows every order to be cut within that many units of its preferred offset, in either direction. There are n integers in a from -1000000000 to 1000000000, possibly repeated and in any order. Array b has no entries. The integer k and order count n satisfy 1 <= k <= n <= 100000."
    ]
  ],
  M: [
    [
      "A volunteer can read up to k stories in each weekly radio program. All stories are ready before program 1. Story i earns b[i] votes if read in any one of programs 1 through a[i] inclusive. A story can be read once or skipped. Return the highest total number of votes available. Both arrays have one entry per story, with 0 to 100000 stories. The last program numbers in a are integers from 1 to 1000000. Votes are integers from 0 to 1000000000. The integer k is in [1, 100].",
      "A field station has samples waiting to be measured. From hour 1 onward it can measure at most k samples per hour. Sample i is worth b[i] research points if measured by the end of hour a[i]. A measurement takes one place in a single hour and each sample can be measured at most once. Any sample may be left out. Find the most points the station can earn in total. Arrays a and b have equal length from 0 to 100000. All values are integers with 1 <= a[i] <= 1000000, 0 <= b[i] <= 1000000000 and 1 <= k <= 100."
    ],
    [
      "An audio mixer has k channels numbered 0 through k - 1. Switch i sends the current sound from channel a[i] to channel b[i] in one step. Only the listed switches are available. Switches can be reused, can keep the sound on its current channel and can share the same source and target. Count the sequences of switch indices that get the sound from channel 0 to channel k - 1 in the fewest steps. Return the count modulo 1000000007. If the target is the starting channel, return 1 for the empty sequence. Return 0 if no sequence works. The integer k is in [1, 50000]. Both arrays give valid integer channel numbers for the same 0 to 100000 switches.",
      "A train yard has k tracks labeled 0 to k - 1. A train begins on track 0. Each maneuver i takes it from track a[i] to track b[i] in one minute. Any listed maneuver may be used whenever the train is on its starting track. A maneuver may return to the same track. Different maneuver indices count as separate choices even if both endpoints match. How many distinct sequences of maneuvers reach track k - 1 in the least time? Give the answer modulo 1000000007, returning 0 if there is no way and 1 if no maneuver is needed. There are 1 to 50000 tracks. The arrays contain valid integer track labels and have the same length from 0 to 100000."
    ],
    [
      "A game show contestant faces n questions in order. Answering question i changes the score by a[i] points and requires the contestant to sit out the next b[i] questions. If fewer questions remain, the contestant sits out all of them. Passing a question changes nothing. Starting from 0, what is the highest score possible with at most k answers? Passing every question is allowed. Each array has n entries with 1 <= n <= 500. Changes in a are integers in [-1000000000, 1000000000]. Each b[i] is an integer from 0 to n and k is an integer from 0 to 50.",
      "A factory can start a production run on any of n successive days. Starting on day i brings a net return of a[i] and prevents any new start for the following b[i] days. A run may finish after day n and still earns its full return. Leaving a day unused costs nothing. The factory can start at most k runs. Return the greatest total return, with 0 available if it starts none. The two arrays cover the same 1 to 500 days in order. The entries in a are integers from -1000000000 to 1000000000 and those in b are integers in [0, n]. The integer k is in [0, 50]."
    ]
  ],
  B: [
    [
      "A carpenter has boards of lengths b and requests for shelves of lengths a. Each shelf must come from a separate board. The board may be shortened by any whole amount from 0 to k inclusive and must then have exactly the requested length. No board or request may be used twice. Return the largest number of requests the carpenter can fill. Each list has between 0 and 100000 entries and their lengths may differ. Repeated values count as separate items. All measurements and k are integers in [0, 1000000000].",
      "A cycling club has riders who want to ride at speeds a and solo training programs that run at speeds b. A program is suitable if its speed is at least the rider's requested speed and at most k units above it. Each program has one place and each rider can attend just one program. How many riders can attend suitable programs at most? The lists may be different sizes and each contains 0 to 100000 entries. Even equal speeds refer to separate riders or programs. All speeds and k are integers from 0 through 1000000000."
    ],
    [
      "A factory makes a row of switches for each model number from 0 through k inclusive. The binary digits of the model number give the switch states, with 1 meaning on. Each gap between two neighboring switches that are both on needs a spacer. A switch can have spacers on both sides. Return the total number of spacers required for all the separate rows. The integer k ranges from 0 to 2147483647 and both arrays a and b are empty.",
      "A game scores every whole number from 0 to k inclusive once. Read a number in binary. Every digit 1 earns one point if the digit immediately to its left is also 1. A digit that earns a point may also help the next digit earn one. The score starts fresh for each number. Return the sum of all the scores. Arrays a and b contain no entries. The integer k lies in [0, 2147483647]."
    ]
  ],
  L: [
    [
      "An archive compares records from two expeditions. Arrays a and b give the signed elevations of their camps. Each pair of camps, one from each expedition, has a gap equal to the absolute difference in elevation. Rank all such pairs in order of increasing gap, giving separate ranks to ties. Return the gap at rank k, starting at 1. Each pair of indices counts once even when camps have equal elevations. Each list contains 1 to 100000 integers in [-1000000000, 1000000000]. The integer k is positive and at most both 2147483647 and the product of the two list lengths.",
      "A factory records the signed timing offsets of motors in a and controllers in b. A motor and a controller can work together when their offsets are at most d ticks apart. A sales catalog needs at least k different compatible motor and controller pairs. A unit can appear in many pairs, and units with equal offsets are still distinct by index. Find the smallest nonnegative integer d that meets this requirement. Each array has 1 to 100000 integer offsets from -1000000000 through 1000000000. The integer k ranges from 1 to the smaller of 2147483647 and the number of motors times the number of controllers."
    ],
    [
      "A visitor is walking from the top left stall to the bottom right stall of a rectangular market. A step goes to an open stall immediately above, below, left or right. Entering stall i costs a[i] points, even at the finish. Starting costs nothing. A free pass can cover the full cost of at most one step. Return the least number of points needed, or -1 if the finish cannot be reached. The market has k columns. The arrays list stalls left to right in each row from top to bottom. In b, 0 means open and 1 means closed. Both endpoints are open. Arrays a and b have equal length between 1 and 40000, divisible by the positive integer k. Costs are integers in [0, 1000000000].",
      "A rover begins in the northwest cell of a rectangular field and needs to reach the southeast cell. It may move one cell north, south, east or west inside the field. Moving into cell i takes a[i] seconds, including the last move. The rover starts with no time spent. It can make any one move instantly if desired. Find the shortest total time, or return -1 if the trip is impossible. There are k columns. Arrays a and b list cells from west to east within each row and rows from north to south. Each b[i] is 0 for an open cell or 1 for a blocked cell. Both endpoints are open. Even an instant move must enter an open cell. The two arrays have the same length from 1 to 40000, a multiple of the positive integer k. Times are integers from 0 to 1000000000."
    ],
    [
      "An engineer records the signed tilt of each panel along a wall in array a. Divide the entire row into exactly k nonempty sections of consecutive panels, with each panel in one section and the original order preserved. A section's repair cost equals the largest tilt in it minus the smallest tilt in it. A single panel has zero cost. What is the minimum sum of repair costs? Array b is empty. The n tilts are integers from -1000000000 to 1000000000. There are 1 to 400 panels and the integer k lies in [1, min(n, 20)].",
      "A race organizer is placing runners into exactly k starting groups. The order in a is fixed. Each group must be a nonempty stretch of consecutive runners, and every runner must appear in just one group. Each entry in a is the runner's signed time relative to a standard. The spread of a group is its slowest time minus its fastest time. Return the lowest possible sum of the group spreads. Array a contains 1 to 400 integers in [-1000000000, 1000000000]. The integer k is between 1 and the smaller of 20 and the number of runners. Array b has no entries."
    ]
  ],
  X: [
    [
      "Two digital pens trace a line across a board. At each marked position i along the line, their signed distances above or below the guide are a[i] and b[i]. The traces agree at a mark when their two readings differ in absolute value by at most k. Return the largest number of marks in a row at which the traces agree. If there are none, return 0. Both arrays list the same 1 to 100000 marks in order. Readings are integers in [-1000000, 1000000]. The integer k is in [0, 2000000].",
      "A store checks its daily forecast of returns against the real count. Both are measured as signed changes from a baseline. In day order, a lists forecast changes and b lists actual changes. A day passes the check if the forecast is no more than k units too high or too low. How many days in a row pass the check at most? Return 0 if none pass. Each array has the same length from 1 to 100000. Changes are integers from -1000000 to 1000000 and the integer k ranges from 0 to 2000000 inclusive."
    ],
    [
      "A town has k post offices with integer labels 0 through k - 1. For each index i, mail can be sent directly from office a[i] to office b[i] in one day. Only listed directions are available and there is no waiting time between trips. Count the different sequences of offices that take mail from office 0 to office k - 1 in the fewest days. Return the answer modulo 1000000007 or 0 if delivery is impossible. There are 2 to 100000 offices and 0 to 200000 direct trips. Each array contains one valid office label per trip. No trip returns directly to its own office, no ordered pair repeats and cycles may occur.",
      "A book club has k members numbered 0 through k - 1. Member 0 holds a book. For each index i, member a[i] can hand the book directly to member b[i]. Only the listed handoffs are possible. How many distinct sequences of members deliver the book to member k - 1 in the fewest handoffs? Return the count modulo 1000000007, or 0 if the book cannot reach that member. The integer k is from 2 to 100000. Both lists have equal length from 0 to 200000 and contain valid integer member numbers. Nobody hands the book to themselves and no ordered pair is repeated. A series of handoffs may lead back to its starting member."
    ]
  ],
  Y: [
    [
      "A park wants to revise two walking trails. For each designer i, a[i] gives the change in length proposed for the lake trail and b[i] the change for the hill trail. Changes are signed. Select a lake proposal from one designer and a hill proposal from a different designer for a combined change of exactly k. Count all ordered choices of designers separately, even when the changes match. Return the exact number, which may require 64 bits. Both lists cover the same 1 to 100000 designers. Entries are integers in [-1000000, 1000000] and k is an integer in [-2000000, 2000000].",
      "Each branch of a company has a plan for hiring and a plan for transfers. For branch i, these would change the size of the central team by a[i] and b[i] people respectively. Both changes may be signed. Count all ways to use a hiring plan from one branch and a transfer plan from another so that the changes sum to exactly k. Treat every ordered pair of branch indices independently. Equal figures do not merge choices. Return the full count even if it exceeds 32 bits. Both arrays have length n with 1 <= n <= 100000. Entries are integers from -1000000 to 1000000 and k is an integer from -2000000 to 2000000."
    ],
    [
      "A studio can place up to k light stands along a straight stage. Each stand may go at any integer coordinate, including a spot where nobody stands. Array a contains the positions of all performers. Each light reaches every performer at a distance of r or less in either direction. Find the least nonnegative integer r that lets the studio light every performer. The 1 to 100000 positions are integers between -1000000 and 1000000, in no particular order with repeats allowed. The integer k is in [1, 100000] and may exceed the number of performers. Array b is empty.",
      "A shipping service publishes up to k pickup times, each at any whole minute relative to a reference time. Each customer can use any published time and there is no limit on bookings. Requests in a are signed integer minutes. Find the smallest nonnegative integer allowance that lets every customer book a pickup within that many minutes of the request, either early or late and including the limit. Array a holds 1 to 100000 requests in arbitrary order from -1000000 to 1000000. Requests may repeat. Array b has no entries. The integer k ranges independently from 1 to 100000."
    ]
  ]
};

export function confirmationCode(seed, round) {
  if (round !== 10 && round !== 11) throw new RangeError('Expected round 10 or 11');
  const suites = coding(seed, 0);
  const { X, Y } = transfer(seed);
  suites.X = X.filter(q => q.cases);
  suites.Y = Y.filter(q => q.cases);
  return Object.fromEntries(Object.entries(papers).map(([paper, rows]) => {
    if (rows.length !== suites[paper].length) throw new Error('Unexpected coding suite size for ' + paper);
    const questions = rows.map((row, i) => ({ prompt: row[round - 10], cases: suites[paper][i].cases }));
    const draw = createHash('sha256').update(`${seed}/${round}/${paper}`).digest();
    for (let i = questions.length - 1; i > 0; i--) {
      const j = Math.floor(draw.readUInt32BE(4 * (i - 1)) / 2 ** 32 * (i + 1));
      [questions[i], questions[j]] = [questions[j], questions[i]];
    }
    return [paper, questions];
  }));
}
