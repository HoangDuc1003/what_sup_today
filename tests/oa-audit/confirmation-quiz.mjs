import { mcq } from './mcq.mjs';
import { transfer } from './transfer.mjs';

const S = {
  division: [
    "In a modern C++ telemetry program an int named drift holds #. A function returns drift / # with both operands of type int. Which integer does it return?",
    "A modern C++ routine uses int values for a signed difference of # and a positive interval of #. What integer does it obtain by dividing the difference by the interval?"
  ],
  bitSet: [
    "An unsigned control mask is # in decimal. A technician enables the signal at bit #, keeping every other bit unchanged. With the least significant bit numbered zero, what decimal mask results?",
    "A system reads the unsigned decimal word #. It sets bit # high regardless of its old state, preserving the rest. Bit positions begin at zero from the right. What is the new decimal word?"
  ],
  loop: [
    "A batch reader starts at record #. It reads the current record only while its number is below # and then jumps forward by # records. How many records does it read?",
    "A robot first stops at mark #. It continues to make stops only at marks strictly below #, increasing its mark number by # after each stop. How many stops does it make?"
  ],
  storage: [
    "A C++ application creates a built-in array of # strips, each holding # samples. Each sample requires # bytes. How much space in bytes does the array itself need?",
    "A C++ function declares a local array as Coeff table[#][#]. An object of type Coeff occupies # bytes. Which value does sizeof(table) produce?"
  ],
  reference: [
    "A C++ test starts an int named inventory at #. It calls restock(inventory) # times. Each call receives the argument as an int& and adds # to it. What is inventory afterward?",
    "A C++ caller initializes an int named points to # and binds int& award to points. On each of # turns the caller increases award by #. What is the final value of points?"
  ],
  pages: [
    "A loader works with pages containing # bytes. It places a section of # bytes at the start of a page and uses consecutive addresses. How many pages hold some of the section?",
    "A machine has a virtual page size of # bytes. A new memory mapping needs # bytes starting on a page boundary. What is its minimum page count with no extra metadata?"
  ],
  tlb: [
    "A trace charges # ns for a TLB check and # ns for each memory access. The TLB resolves #% of translations. Misses use a single-level page table in memory. Each data fetch goes to memory. With serial operations and no page faults, what is the mean word fetch time in ns?",
    "A TLB probe takes # ns before a RAM read costing # ns. The TLB hit rate is #%. Only a single level of page table is stored in RAM. With no faults, no data cache and no overlapping reads, how many ns does a load take on average?"
  ],
  roundRobin: [
    "A round-robin CPU grants # ms per turn. It starts an audit needing # ms of processing, with a backup needing # ms already waiting. These are the only jobs and neither blocks. Switching takes no time. How many ms elapse until the audit is done?",
    "A round-robin scheduler uses # ms slices on a single processor. Task E needs # ms and task F needs # ms. They arrive together and E gets the first turn. No other tasks, delays or switching costs apply. What is E's turnaround time in ms?"
  ],
  semaphore: [
    "A counting semaphore currently has # available units. A worker posts # units before other workers successfully acquire # units. In the absence of other changes, what count is left?",
    "A permit counter on a semaphore starts at #. Its complete trace has # successful single-permit releases followed by # successful single-permit acquisitions. What is the ending permit count?"
  ],
  cache: [
    "An embedded processor uses a direct-mapped cache of # lines with # bytes of data per line. Which zero-based line is addressed by a read of decimal byte address #?",
    "A cache simulator has # direct-mapped slots, each for a block of # bytes. The processor requests decimal byte address #. Which slot stores that block if slot numbering begins at zero?"
  ],
  tree: [
    "A perfect binary tree occupies # levels from its top node down to its leaves, inclusive. How many nodes would a complete listing of the tree contain?",
    "A drawing shows a binary tree with # levels, starting with the root row. Every possible position is occupied on each level. How many nodes does the drawing show?"
  ],
  graph: [
    "A club runs a pairing session for # members. Each member meets # different partners. Each pair meets at most once. How many meetings take place?",
    "A mesh contains # devices, each with a direct cable to # distinct devices. Cables are bidirectional and there are no duplicates. How many cables connect the devices?"
  ],
  upper: [
    "An ordered list shows # deliveries before the deadline, # exactly on time and # late, in that sequence. What is the zero-based index of the earliest late delivery?",
    "A sorted array holds # values smaller than a search key, # identical to it and # larger, with the smallest first. What zero-based position lies immediately beyond the run of matches?"
  ],
  ring: [
    "A full circular channel has # slots. A consumer starts at slot # and removes # messages in order. Slot numbers increase from zero and wrap back to zero. Which slot is next to be read?",
    "A ring queue is full at # items. The oldest item is at position #. A process takes the oldest # items from the queue. Indices advance upward with wraparound. What zero-based position is now at the front?"
  ],
  merge: [
    "A program combines sorted feeds of # and # records with globally distinct priorities. It compares their front priorities and takes the lower until either feed is empty. At most how many priority comparisons can it need?",
    "A merge reads ordered runs of # and # product codes with no repeats. It compares the leading codes and emits the smaller each time, then copies the remaining tail directly. What is the maximum number of code comparisons?"
  ],
  roles: [
    "A studio chooses from # designers to create # distinct posters. Each designer may create at most a single poster. How many assignments cover all posters?",
    "A host has # contestants and # different ranked trophies to award. With no ties and a different winner for every trophy, how many results can the host announce?"
  ],
  committee: [
    "A buyer chooses among # distinct fabrics for a set of # samples. The buyer has already specified # of those fabrics. How many final sets include every specified fabric?",
    "A society has # members and needs a delegation of #. The number of members from the society already promised places is #. How many groups satisfy the promises if order is irrelevant?"
  ],
  colours: [
    "A basket contains # red peppers and # green peppers. A uniformly random pair of distinct peppers is chosen. For the probability that the colours differ, what is the numerator in lowest terms?",
    "A case holds # glass buttons and # wooden buttons. A tailor selects a pair uniformly without replacement. What is the numerator of the reduced fraction for the chance that both materials appear?"
  ],
  conditional: [
    "A library counts # readers who borrow novels and comics, # who borrow novels alone, # who borrow comics alone and # who borrow neither. Among novel borrowers, what percentage also borrow comics?",
    "A poll records # employees who walk and cycle to work, # who only walk, # who only cycle and # who do neither. What percentage of the employees who walk also cycle?"
  ],
  workforce: [
    "A textile mill runs # identical looms for # hours to complete an order. If # such looms handle the same order with perfect load sharing and no downtime, how many hours will they need?",
    "An editing team of # equally fast staff finishes a manuscript in # hours. With the same pace per editor and an even division of work, how many hours would # staff need?"
  ],
  sqlCount: [
    "A table named repairs has # rows. The mechanic column contains # NULL entries. What number does SELECT COUNT(mechanic) FROM repairs return?",
    "The table lectures lists # classes. A total of # classes have NULL in the room field. What is the result of SELECT COUNT(room) FROM lectures?"
  ],
  inner: [
    "A city has # hotel rows and # attraction rows in separate tables. The same non-NULL city ID occurs in all rows and these are all the data. An SQL inner join matches on city ID. How many rows are returned with duplicates retained?",
    "The SQL tables trips and drivers contain # and # rows respectively. Every row has the same non-NULL depot value. What does SELECT COUNT(*) FROM trips JOIN drivers ON trips.depot = drivers.depot return?"
  ],
  outer: [
    "A shared non-NULL type code occurs on # asset rows and # inspection rows. The remaining # assets have no matching inspection. How many rows result from an SQL left outer join from assets to inspections on this code without DISTINCT?",
    "A tag value occurs in # rows of notes and # rows of files. This tag is non-NULL. The other # notes have no match. How many rows does SELECT * FROM notes LEFT JOIN files ON notes.tag = files.tag return?"
  ],
  having: [
    "A booking table lists # rooms with # reservations each and # other rooms with # reservations each. Each reservation has its own row. How many rows does SELECT room FROM bookings GROUP BY room HAVING COUNT(*) >= # return?",
    "A database groups shipments by port. The table covers # ports with # shipments apiece and # further ports with # shipments apiece. The query returns each port with at least # shipments. What is its result row count?"
  ],
  pagination: [
    "A sorted order history contains # rows. The report skips # rows and requests the following page with a maximum size of # rows. How many rows appear on the page?",
    "A query for recent events yields # rows before pagination. How many rows remain after applying OFFSET # ROWS FETCH NEXT # ROWS ONLY?"
  ]
};

const B = {
  roles: [
    "A theatre can choose from # technicians to run # individually named stations. Every technician can run any station and each station needs a different technician. How many staffing plans are possible?",
    "A competition has # finalists and # ranked places. No ties are permitted. How many different lists of winners can fill these places in order?"
  ],
  multiset: [
    "A decorative border uses # ivory tiles, # blue tiles and # orange tiles in a straight line. Tiles of the same colour are interchangeable. How many distinct borders use all the tiles?",
    "A message uses exactly # copies of M, # copies of N and # copies of P, with no other characters. How many different messages are possible?"
  ],
  committee: [
    "A college has # researchers and selects # of them for a project. A fixed group of size # from this college must be included. How many sets of researchers qualify?",
    "A photographer chooses from # pictures for a collection of #. The client has already chosen # pictures from the same pool. How many different collections include all of the client's choices, ignoring order?"
  ],
  circle: [
    "A round display arranges # distinct badges with no marked starting point. Rotations give the same arrangement and mirror images give different arrangements. How many arrangements use every badge?",
    "A playlist repeats a cycle of # different songs. Shifting the starting song makes no difference, and reversing playback gives a different order. How many cycles play each song exactly once per cycle?"
  ],
  colours: [
    "A rack has # cotton scarves and # linen scarves. Two are selected uniformly without replacement. What numerator appears in the probability of selecting both fabrics after the fraction is fully reduced?",
    "An orchard basket holds # peaches and # plums. A pair of distinct fruits is chosen uniformly. What is the numerator of the probability that the fruits are different kinds in simplest terms?"
  ],
  singleSuccess: [
    "A publisher sends # independent offers with a #% chance of acceptance for each. What is the probability in percent that exactly one is accepted?",
    "A camera makes # independent captures. Each has a #% chance of detecting motion. What percentage chance is there of detecting motion in exactly one capture?"
  ],
  union: [
    "A school registers # pupils, including # who study geography, # who study biology and # who study both. What percentage study at least one of these subjects?",
    "A retailer has # accounts. There are # accounts with free shipping, # with cashback and # with both benefits. What percentage have free shipping or cashback or both?"
  ],
  conditional: [
    "A survey finds # homes with a balcony and a garden, # with a balcony alone, # with a garden alone and # with neither. What percentage of homes with balconies also have gardens?",
    "A town records # residents with both bus and rail passes, # with bus passes only, # with rail passes only and # with neither. Among bus pass holders, what percentage have a rail pass?"
  ],
  expectation: [
    "An organizer sends # reminders. Each has a #% chance of receiving a response. What is the expected number of reminders that receive a response?",
    "A sorting line examines # containers. Each has a #% probability of needing repacking. How many containers are expected to need repacking?"
  ],
  parallelRate: [
    "A plant has processing lines that handle # and # kilograms per hour. Both stay busy for the entire shift. How many hours of simultaneous work produce # kilograms of processed material?",
    "A pair of cataloguers work at # and # books per hour respectively. They handle different books and both stay busy until all # books are done. How many hours does the job take?"
  ],
  workforce: [
    "An assignment requires # inspectors for # hours. With perfectly divisible work and no change in individual speed, how many hours would # inspectors need for the assignment?",
    "A sorting facility uses # identical conveyors to process a load in # hours. How many hours would # such conveyors take if they shared the load equally with no delays?"
  ],
  faster: [
    "A packaging run previously lasted # minutes. A change raises the line's output per minute by #%. How many minutes will a run of the same size take now?",
    "A cyclist rides a course in # minutes at constant speed. On a later ride the cyclist travels #% faster for the entire course. How many minutes will the later ride last?"
  ],
  handoff: [
    "A factory must assemble # kits. An early shift assembles # kits per hour for # hours and leaves. A later shift assembles the rest at # kits per hour. How many hours does the later shift need?",
    "A technician has # records to verify and verifies # per hour for # hours before going home. A colleague finishes the records alone at # per hour. How many hours does the colleague work?"
  ],
  reservoir: [
    "A tank has space for # litres in total and contains # litres now. Liquid enters at # litres per hour and drains at # litres per hour. With both rates steady, how many hours remain until the tank fills?",
    "A grain store holds up to # tonnes and starts with # tonnes. Deliveries add # tonnes per hour and processing removes # tonnes per hour. How many hours of continuous operation will fill the store?"
  ],
  pages: [
    "A process reads a segment on a machine with # bytes per page. The segment is # bytes long and begins at the start of a page. How many separate pages supply data?",
    "A page allocator provides # usable bytes per page. How many whole pages are required at minimum for an aligned block of # bytes starting exactly on a page boundary?"
  ],
  tlb: [
    "A machine spends # ns per TLB lookup and # ns per memory read. The TLB serves #% of translation requests directly. A single-level page table sits in memory. All data comes from memory. Without faults or overlap, what is the average time for a load in ns?",
    "The TLB search on a CPU takes # ns. Each RAM access costs # ns and the TLB hit ratio is #%. On misses, a single-level table in RAM supplies the translation. There is no data cache. Assuming serial accesses and resident pages, what is the mean read time in ns?"
  ],
  roundRobin: [
    "A round-robin core operates with a # ms slice. A decoder requiring # ms is first in line, followed by a mixer requiring # ms. Both remain ready until finished. With no other tasks or switching costs, how many ms does the decoder take from its first dispatch to completion?",
    "A round-robin scheduler allows up to # ms per turn. Jobs J and K arrive simultaneously with CPU requirements of # ms and # ms respectively. J runs first on the only CPU. With no blocking, arrivals or overhead, how many ms after arrival does J finish?"
  ],
  semaphore: [
    "A permit pool has a semaphore value of #. Workers return # permits and then borrow # permits. All requests succeed and no other operations occur. What is the resulting number of available permits?",
    "A counting semaphore starts with # units. Its log shows # posts followed by # completed waits, all involving a single unit. What count is visible at the end of the log?"
  ],
  cache: [
    "An architecture model has a direct-mapped cache with # lines and # data bytes per line. Which line index corresponds to decimal byte address # if numbering starts at zero?",
    "A direct-mapped data cache stores # blocks at a time with # bytes per block. For a read of decimal byte address #, which zero-based cache slot must hold its block?"
  ],
  tree: [
    "A binary tree is filled to capacity on each of its # levels, including the level at the root. How many nodes are stored across those levels?",
    "A perfect binary tree has a path length of # nodes from its root to each leaf when both endpoints are counted. What is the total number of nodes in the tree?"
  ],
  graph: [
    "A language club has # members. Each practises with # other members and each pair meets only once. How many distinct practice pairs form?",
    "A transport plan serves # districts. Each district has a direct service to # other districts. Services run both ways and no pair shares multiple services. How many direct services are planned?"
  ],
  upper: [
    "In increasing order, a dataset has # observations under a target, # at the target and # over it. Which zero-based index contains the smallest observation strictly above the target?",
    "A queue ordered by arrival time has # arrivals before a bell, # exactly at the bell and # after it. Counting positions from zero, where does the first arrival after the bell appear?"
  ],
  ring: [
    "A round buffer is full with # entries. Its next item for processing occupies slot #. A consumer takes # entries in ascending order with wraparound. Which zero-based slot will it access next?",
    "A circular FIFO fills all # slots in its array. The oldest entry has index #. Processing removes # entries starting with the oldest. Indices rise from zero and wrap. What is the new front index?"
  ],
  division: [
    "An int in modern C++ is initialized to # and then divided in place by the integer # using /=. What integer is stored afterward?",
    "In a modern C++ function, int level is # and int scale is #. Which value does the built-in expression level / scale produce?"
  ],
  bitSet: [
    "An unsigned state word reads # in decimal. A software command switches on bit # while keeping all other bits in their original states. If the low bit has index zero, what is the new decimal state?",
    "A configuration mask starts at the unsigned value #. A service enables option # and makes no other changes. Option numbers are bit indices beginning at zero from the right. What is the final decimal mask?"
  ],
  loop: [
    "A script runs a check at offset # and continues checking offsets strictly below #. It raises the offset by # after each check. How many checks are performed?",
    "A loop begins at index # and executes only while the index is less than #. A pass emits a record and increases the index by #. How many records are emitted?"
  ],
  storage: [
    "A C++ dataset uses a built-in array with # tracks of # samples each. A sample takes # bytes. What is the storage footprint of this array in bytes?",
    "A C++ array is declared locally as Node nodes[#][#]. If sizeof(Node) is #, what number does sizeof(nodes) return?"
  ],
  reference: [
    "An int called amount is initialized in C++ to #. A helper accepts amount through an int& on each of # calls and adds # to its argument every time. What is amount after the calls?",
    "A C++ program declares int score with initial value # and binds int& tally to score. The program runs # rounds, each adding # to tally. Which value will it read from score at the end?"
  ]
};

const X = {
  graph: [
    "A campus network has # access points. Each has a direct bidirectional link to # other access points. There is at most a single link per pair. How many links are in service?",
    "A debate event has # speakers. Each debates # different opponents and no pair debates twice. How many debates are held in all?"
  ],
  workforce: [
    "A fulfilment centre uses # packers for # hours to clear a backlog. With # equally fast packers sharing the same work perfectly, how many hours would it take?",
    "A cleanup job runs on # identical servers and finishes in # hours. Under perfect scaling, how many hours does an identical job take on # such servers?"
  ],
  pages: [
    "A page in a storage engine contains # usable bytes. A page-aligned image occupies # consecutive bytes. How many pages does it require at minimum?",
    "A program has memory pages of # bytes. An input segment begins at the first byte of a page and contains # bytes. What is the count of pages intersecting the segment?"
  ],
  loop: [
    "A sampler begins at time #. As long as the time remains strictly below # it takes a sample and advances the clock by # time units. How many samples does it collect?",
    "A display starts its marker at column #. It lights the current column only while the column number is less than # and advances by # after each light. How many columns light up?"
  ],
  merge: [
    "A merge receives sorted files with # and # distinct identification numbers. There is no overlap. Each comparison sends the smaller leading number to output until a file empties. What is the maximum possible comparison count?",
    "A merge step reads sorted sequences of # and # different times with no ties. It compares their heads, emits the earlier time and copies any remaining tail without comparison. What is the worst-case number of time comparisons?"
  ],
  hamming: [
    "A controller encodes # information bits in a binary Hamming word. It must correct a single-bit error in any position. How many check bits are needed at minimum without separate overall parity?",
    "A binary Hamming block carries # data bits. The decoder must be able to correct any single corrupted bit in the block. Without an extra overall parity bit, what is the minimum check-bit count?"
  ]
};

const Y = {
  sqlCount: [
    "The database table players holds # rows. The nickname column is NULL in # rows and some nicknames repeat. What value results from SELECT COUNT(nickname) FROM players?",
    "A SQL table called journeys has # trips, including # where mileage is NULL. The same mileage may occur on multiple trips. What is SELECT COUNT(mileage) FROM journeys?"
  ],
  roles: [
    "A group of # researchers has to staff # named workshops. Each workshop must have a different researcher as leader. How many leadership assignments are possible?",
    "A chef can choose among # distinct courses for # numbered places on a tasting menu. Each place must have a different course. How many menus can be made in serving order?"
  ],
  expectation: [
    "A warehouse checks # deliveries independently and each has a #% probability of arriving early. What is the expected number of early deliveries?",
    "A chain sends out # discount vouchers. Each voucher is redeemed independently with probability #%. How many redemptions are expected?"
  ],
  committee: [
    "Of # available athletes, # will go to a training camp. The coach has guaranteed places for a fixed subset of size # within this pool. How many groups include everyone guaranteed a place if order is irrelevant?",
    "A museum has # available maps and will lend # of them. The curator has already selected # maps from this collection for the loan. How many different sets can complete the loan?"
  ],
  parallelRate: [
    "A pair of inspectors certify # and # devices per hour respectively. Both stay busy throughout a batch of # devices and handle separate devices. How many hours does certification take?",
    "A team has a scanner processing # photos per hour and another processing # per hour. They work simultaneously at full speed until # photos are scanned in total. How many hours does the batch require?"
  ],
  avl: [
    "An AVL tree has a deepest leaf at a distance of # edges from its root. What is the smallest possible number of nodes in the entire tree?",
    "The height of a search tree satisfying the AVL property is #, counting edges along a longest root-to-leaf path. What is the minimum node count for this height?"
  ]
};

const transferTopics = new Map([
  ['A simple undirected', 'graph'],
  ['A crew of', 'workforce'],
  ['Memory is allocated', 'pages'],
  ['A diagnostic loop', 'loop'],
  ['Two sorted logs', 'merge'],
  ['A binary shortened', 'hamming'],
  ['A table has', 'sqlCount'],
  ['A team of', 'roles'],
  ['A test rig', 'expectation'],
  ['From ', 'committee'],
  ['Two independent processors', 'parallelRate'],
  ['An AVL', 'avl']
]);

function transferTopic(item) {
  for (const [prefix, topic] of transferTopics) {
    if (item.prompt.startsWith(prefix)) return topic;
  }
}

const templates = { S, B, X, Y };

function render(section, items, round, seen, stream) {
  const topics = Object.keys(templates[section]);
  const remaining = new Set(topics);
  const shuffled = section === 'X' || section === 'Y';
  const result = items.filter(item => Array.isArray(item.choices)).map((item, index) => {
    const topic = shuffled ? transferTopic(item) : topics[index];
    if (!remaining.delete(topic)) throw new Error('Unknown or repeated source topic');
    const key = () => topic + '/' + item.a.join(',');
    if (round < 5 && seen.has(key())) return null;
    // Late in the series some topics have just one unused instance left.
    // Resample the collision alone, preserving the initial question order.
    for (let attempt = 1; seen.has(key()); attempt++) {
      const replacement = stream + '/' + section + '/' + topic + '/' + attempt;
      item = shuffled
        ? transfer(replacement)[section].find(q => q.choices && transferTopic(q) === topic)
        : mcq(replacement)[section][index];
    }
    seen.add(key());
    if (round < 10) return item;
    const { a, expected, choices } = item;
    let pos = 0;
    const prompt = templates[section][topic][round - 10].replaceAll('#', () => a[pos++]);
    if (pos !== a.length) throw new Error('Question data and stem disagree');
    return { prompt, a, expected, choices };
  });
  if (remaining.size) throw new Error('Missing source topic');
  return result;
}

export function confirmationQuiz(seed, round) {
  if (round !== 10 && round !== 11) throw new RangeError('Invalid quiz round');
  let seen = new Set();
  // Replay the earlier forms so callers can request either confirmation form first.
  for (let r = 0; r <= round; r++) {
    // Release only the oldest values once a finite source domain is exhausted.
    for (const [topic, firstRepeat, count] of [['avl', 6, 1], ['tree', 7, 2], ['singleSuccess', 10, 1]]) {
      if (r < firstRepeat) continue;
      const oldest = [...seen].filter(key => key.startsWith(topic + '/')).slice(0, count);
      for (const key of oldest) seen.delete(key);
    }
    for (let attempt = 0; ; attempt++) {
      const stream = String(seed) + '/sealed-quiz/' + r + '/' + attempt;
      const basic = mcq(stream);
      const next = new Set(seen);
      const s = render('S', basic.S, r, next, stream);
      const b = render('B', basic.B, r, next, stream);
      if (s.includes(null) || b.includes(null)) continue;
      const more = transfer(stream);
      const x = render('X', more.X, r, next, stream);
      const y = render('Y', more.Y, r, next, stream);
      if (x.includes(null) || y.includes(null)) continue;
      if (r === round) return { S: s, B: b, X: x, Y: y };
      seen = next;
      break;
    }
  }
}
