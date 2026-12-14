import { mcq } from './mcq.mjs';
import { transfer } from './transfer.mjs';

// The first and second entries supply the reserve forms for rounds three and four.
const S = {
  division: [
    "During a modern C++ test, the int variables change and span hold # and # respectively. Which integer does the expression change / span evaluate to?",
    "A modern C++ program stores # in an int called amount. It divides amount by the int literal # using ordinary integer division. What is the resulting quotient?"
  ],
  bitSet: [
    "A feature register stores the unsigned decimal value #. A patch activates feature # without changing the other features. Each feature uses its own bit, with indices starting at zero at the low end. What decimal value will the register hold?",
    "A device reads a configuration word as # in decimal. It sets bit # to true, preserving the remaining bits. The rightmost bit is numbered zero. What unsigned decimal value does it write back?"
  ],
  loop: [
    "An audio editor places its cursor at sample #. While the cursor is below sample #, the editor marks that sample and moves ahead # places. How many samples get marked?",
    "A report generator initializes its line number to #. It prints a line only while the number is less than #, increasing the number by # after every print. How many lines come out?"
  ],
  storage: [
    "A C++ object contains an array declared as Entry grid[#][#]. An Entry has size # bytes. How many bytes are occupied by grid alone?",
    "A C++ application stores an image as # rows of # pixels in a built-in array. Each pixel takes # bytes. What byte count would sizeof return for the image array?"
  ],
  reference: [
    "A C++ caller starts with an int named load set to #. It passes load to a function # times. The function takes its parameter by int& and adds # to it on every call. What is load after the last call?",
    "In C++, a program initializes an int named fare to # and binds an int& named bill to fare. On each of # trips it adds # to bill. What does fare contain after the trips?"
  ],
  pages: [
    "A page holds # bytes on a workstation. Its debugger dumps # consecutive bytes beginning at a page boundary. How many pages does the dump draw from?",
    "A memory manager has a page size of # bytes. A new page-aligned segment contains # bytes of program text. What is the minimum number of pages the text requires?"
  ],
  tlb: [
    "In a CPU timing model, probing the TLB costs # ns, reading memory costs # ns and #% of probes hit. The processor uses a single-level page table in memory and fetches data directly from memory. Nothing overlaps and every page is resident. What is the mean read latency in ns?",
    "A load checks the TLB in # ns before accessing RAM at # ns per read. The TLB contains the required translation in #% of cases. Misses use the single-level page table in RAM. There are no page faults, cached data or parallel accesses. How many ns does a load take on average?"
  ],
  roundRobin: [
    "A round-robin server gives each runnable job a turn of up to # ms. Its only jobs are a backup requiring # ms of CPU and a search requiring # ms. Both arrive together and the backup gets the CPU first. With no blocking or overhead, how many ms until the backup completes?",
    "A single core uses a # ms quantum and round-robin scheduling. Jobs H and J need # and # ms of CPU time respectively. Both start ready, with H first in line. Neither job blocks, context switches are free and no more jobs arrive. How many ms elapse before H finishes?"
  ],
  semaphore: [
    "A pool starts with a semaphore count of #. The manager returns # permits and threads then successfully take # permits. With no other operations, what count will a diagnostic print?",
    "A counting semaphore holds # permits. A trace shows # completed calls to post and then # completed calls to wait, each for a single permit. What is the final permit count?"
  ],
  cache: [
    "A direct-mapped instruction cache has # lines, each covering # bytes. If the processor fetches from decimal byte address #, which line does it select? Line numbering starts at zero.",
    "A memory controller uses a direct-mapped cache containing # slots. A block occupies # bytes. Which zero-based slot receives the block that contains decimal byte address #?"
  ],
  tree: [
    "A diagram of a perfect binary tree has # horizontal layers including both the root layer and the leaf layer. How many nodes should the artist draw?",
    "A perfectly filled binary tree has # levels with the root on the first level. What is its total number of nodes across all levels?"
  ],
  graph: [
    "An airline serves # cities. Each city has nonstop routes to # different cities in the network. Every route serves both directions and each city pair has at most one route. How many routes are there?",
    "A tournament has # contestants. Each competes against # different contestants in head-to-head matches. No opponents meet twice. How many matches are played?"
  ],
  upper: [
    "A sorted timetable lists # departures before an alarm, # exactly at the alarm and # later. What is the zero-based index of the earliest departure strictly after the alarm?",
    "A sorted column of weights contains # lighter than a reference weight, # equal to it and # heavier. The lightest comes first. Which zero-based row begins the heavier group?"
  ],
  ring: [
    "A full circular message queue has # slots and its oldest message occupies slot #. Delivery removes the oldest # messages. Slots increase from zero and wrap around. Which slot holds the next message due for delivery?",
    "An audio player has filled its circular array of # frames. The playhead points to frame #. Playback consumes # frames in increasing index order and wraps at the end. Which zero-based index is next?"
  ],
  merge: [
    "A service merges sorted files containing # and # distinct account numbers with no overlap. It compares the leading account numbers and outputs the smaller until a file is exhausted. What is the maximum number of account number comparisons?",
    "A scheduler combines sorted queues with # processes in the first and # in the second. Priorities are all distinct. It compares the leading priorities, removing the smaller each time, then copies the leftover queue directly. What is the worst-case number of priority comparisons?"
  ],
  roles: [
    "A radio station has # guests available for # different interview times. Each guest may appear only once. In how many ways can the producer fill the schedule?",
    "A class has # pupils eligible for # separately named awards. Each award must go to a different pupil. How many possible allocations are there?"
  ],
  committee: [
    "From # distinct recipes, a chef selects # for a menu. The chef has already committed to # of the recipes in the collection. How many different menus can include those choices if order is ignored?",
    "A research group has # scientists. A panel of # must include a designated subgroup of size # drawn from those scientists. How many panels qualify if the members have no individual roles?"
  ],
  colours: [
    "A parcel holds # silk scarves and # wool scarves. A pair is drawn uniformly without replacement. For the probability that the materials differ, what is the numerator in simplest terms?",
    "A jar contains # bronze coins and # gold coins. Every pair of different coins is equally likely to be picked. Express the chance that both metals appear as a reduced fraction. What is its numerator?"
  ],
  conditional: [
    "A school reports # pupils who play both chess and tennis, # who play chess only, # who play tennis only and # who play neither. Among chess players, what percentage also play tennis?",
    "A store has # members using both coupons and points, # using only coupons, # using only points and # using neither. For a uniformly chosen coupon user, what is the probability in percent that they also use points?"
  ],
  workforce: [
    "A survey takes # teams # hours. If # equally productive teams divide the same work evenly from the start with no overhead, how many hours will they need?",
    "A set of # identical printers completes a divisible order in # hours. With # such printers sharing the work perfectly at the same individual speed, how many hours would the order take?"
  ],
  sqlCount: [
    "An inventory table named parts contains # rows. The field vendor is NULL in exactly # rows. Which number is returned by SELECT COUNT(vendor) FROM parts?",
    "A database has # rows in attendance, including # with NULL in checkout_time. What does SELECT COUNT(checkout_time) FROM attendance return?"
  ],
  inner: [
    "A venue has # booking rows and # catering rows. Each row uses the same non-NULL venue code. How many rows does an SQL inner join of these tables on venue code produce without duplicate elimination?",
    "Table A has # rows and table Z has # rows. Their department fields all contain the same non-NULL value. What is the result of SELECT COUNT(*) FROM A INNER JOIN Z ON A.department = Z.department?"
  ],
  outer: [
    "A shared non-NULL route code occurs on # journey rows and # fare rows. The remaining # journeys have no matching fare. How many output rows will a SQL left outer join from journeys to fares on route code yield before deduplication?",
    "In a database, # rows of P and all # rows of Q share a single non-NULL value of tag. The remaining # rows of P have no matching tag in Q. What number does SELECT COUNT(*) FROM P LEFT JOIN Q ON P.tag = Q.tag return?"
  ],
  having: [
    "A database of memberships lists # clubs with # rows apiece and # more clubs with # rows apiece. A query groups by club and retains clubs with at least # rows. How many clubs appear in the output?",
    "A query groups downloads by file. Exactly # files have # downloads each and the remaining # files have # downloads each. Each download has its own row. How many groups survive HAVING COUNT(*) >= #?"
  ],
  pagination: [
    "An ordered SQL result has # records before slicing. The client uses OFFSET # ROWS FETCH NEXT # ROWS ONLY. How many records does the client get?",
    "A database finds # matching receipts. The ordered query skips the first # matches and returns up to # more. How many receipts will be on the requested page?"
  ]
};

const B = {
  roles: [
    "A newsroom has # journalists who can each cover any of # distinct assignments. Every assignment needs a different journalist. How many ways can all assignments be filled?",
    "A museum has # guides available for # different language tours. Every guide speaks every language and can lead at most one tour. How many ways can the tours be staffed?"
  ],
  multiset: [
    "A banner uses # gold flags, # silver flags and # black flags arranged in a straight row. Flags of the same colour are indistinguishable. How many different rows can use all the flags?",
    "A recording consists of # short notes, # medium notes and # long notes. Notes of a given duration are identical. How many distinct sequences can be formed from the entire recording?"
  ],
  committee: [
    "A library chooses from # distinct novels for a display of # books. There are # compulsory titles among the available novels. How many sets of books meet the requirement?",
    "A group of # volunteers will supply # judges. The organizers have already selected # judges from that group. How many different judging panels can they form while keeping those selections?"
  ],
  circle: [
    "An installation places # unique lanterns around a circular platform. A rotation gives the same arrangement and a mirror image counts separately. How many arrangements use all the lanterns?",
    "A repeating broadcast cycles through # different announcements exactly once per cycle. The starting point is arbitrary while playback direction matters. How many distinct cycles are possible?"
  ],
  colours: [
    "A batch contains # steel screws and # brass screws. A mechanic takes a uniformly random pair without replacement. What is the numerator of the probability of getting different metals, in lowest terms?",
    "A bag contains # red beads and # yellow beads. A pair of distinct beads is selected uniformly. When the chance of drawing a mixed pair is written in simplest form, what is the numerator?"
  ],
  singleSuccess: [
    "A server makes # independent connection attempts. Each succeeds with probability #%. What is the probability in percent that exactly one attempt succeeds?",
    "An editor sends # independent invitations with a #% acceptance rate for each. What percentage chance is there of receiving exactly one acceptance?"
  ],
  union: [
    "A study of # commuters finds # who ride the bus, # who take a train and # who use both. What percentage use a bus, a train or both?",
    "A review of # files finds # with images, # with audio and # with both. What percentage of files contain at least one of those media types?"
  ],
  conditional: [
    "A clinic records # patients who use both glasses and contacts, # who use only glasses, # who use only contacts and # who use neither. What percentage of patients with glasses also use contacts?",
    "Of the shops surveyed, # offer both pickup and delivery, # offer pickup alone, # offer delivery alone and # offer neither. Among shops with pickup, what percentage also offer delivery?"
  ],
  expectation: [
    "A branch sends # bills, each with a #% chance of being paid early. What is the expected number paid early?",
    "A camera captures # images. Each has a #% probability of containing a moving object. How many images with moving objects are expected?"
  ],
  parallelRate: [
    "A translation service has teams producing # and # pages per hour respectively. They work on different pages at full speed from start to finish. How many hours do they need to translate # pages together?",
    "A pair of mills process grain at # and # kilograms per hour respectively. If both run continuously from the outset, how many hours will they need to process # kilograms in total?"
  ],
  workforce: [
    "A paving project takes # identical machines # hours. How many hours would # such machines need if they share the work perfectly and each operates at its usual constant speed?",
    "An audit takes # clerks # hours. With no overhead and an even division of work among # equally fast clerks, how many hours would the same audit require?"
  ],
  faster: [
    "A pump fills an empty pool in # minutes. Its delivery rate improves by #%. With no leakage, how many minutes will it take to fill the empty pool now?",
    "A router transfers a dataset in # minutes. A firmware change raises its steady transfer speed by #%. How many minutes will the same transfer now take with no other delays?"
  ],
  handoff: [
    "A depot needs # packages sorted. The day shift sorts # packages per hour for # hours. The night shift handles the rest alone at # packages per hour. How many hours does the night shift need?",
    "A baker has an order for # loaves. The first oven produces # loaves per hour for # hours and then shuts down. Another oven finishes the order at # loaves per hour. How many hours does the other oven run?"
  ],
  reservoir: [
    "A store has shelf space for # kilograms of rice and begins with # kilograms. A delivery system adds # kilograms per hour while customers buy # kilograms per hour at steady rates. How many hours until the shelves are full?",
    "A pond has capacity for # cubic metres of water and currently holds #. Its inflow is # cubic metres per hour and its outflow is # cubic metres per hour. With both flows constant, how many hours until the pond reaches capacity?"
  ],
  pages: [
    "An operating system divides a process into pages of # bytes. A page-aligned buffer spans # bytes. How many pages does it occupy if there is no allocation overhead?",
    "A virtual page contains # bytes. A segment starts at the first byte of a page and extends over # consecutive bytes. What is the number of pages containing part of the segment?"
  ],
  tlb: [
    "Every read incurs a TLB probe of # ns. RAM needs # ns per access. The TLB hit percentage is #%. A resident single-level page table supplies missing translations. Data and table entries come from RAM with no overlap or page faults. What is the expected read time in ns?",
    "A machine spends # ns searching its TLB. Each memory read costs # ns and #% of searches hit. On a miss it uses a single-level page table in memory. All data reads access memory. Assuming sequential operations and no faults, what is the mean load time in ns?"
  ],
  roundRobin: [
    "The CPU uses round robin with a time slice of # ms. A build lasting # ms of CPU time and a test lasting # ms are ready together. The build goes first. Neither blocks, switching takes no time and there is no other work. After how many ms does the build finish?",
    "A single core has a # ms round-robin quantum. The ready queue initially contains a render task needing # ms followed by a filter task needing # ms. There are no waits, new arrivals or dispatch costs. What is the render task's completion time in ms from startup?"
  ],
  semaphore: [
    "A counting semaphore initially reports # free slots. Producers signal # times and consumers then wait successfully # times. No other operations occur. How many free slots remain?",
    "A manager starts a semaphore at #. It adds # permits before clients acquire # permits from it. With no other changes, what is the final count?"
  ],
  cache: [
    "A direct-mapped processor cache stores # blocks, each # bytes wide. Which zero-based cache line is used to retrieve the byte at decimal memory address #?",
    "A memory trace uses a direct-mapped data cache with # lines and # bytes per block. For the decimal byte address #, what is the line number when numbering starts at zero?"
  ],
  tree: [
    "Every position in a binary tree is filled through # levels including the root, with nothing below the last level. How many nodes does the tree contain?",
    "Every root-to-leaf path in a perfect binary tree contains # nodes counting both ends. How many nodes are in the entire tree?"
  ],
  graph: [
    "A map depicts # towns. Each has a direct road to # different towns. Roads run both ways and each pair has at most a single road. How many roads appear on the map?",
    "In a collaboration network with # researchers, every researcher has worked with # different colleagues in the network. How many distinct pairs have worked together?"
  ],
  upper: [
    "A list of bids sorted low to high has # below the reserve price, # equal to it and # above it. What is the zero-based index of the first bid strictly above reserve?",
    "A sorted sequence has # negatives, # zeros and # positives in that order. Which zero-based index holds the first positive number?"
  ],
  ring: [
    "All # slots in a circular inbox are full, and the first unread item is at index #. A consumer removes # items in order of arrival. Indices increase from zero and wrap to the start. What is the new read index?",
    "A full circular FIFO of capacity # has its head at position #. Processing removes # elements. Which zero-based position now holds the head if movement is forward with wraparound?"
  ],
  division: [
    "A modern C++ int variable named cost starts at #. The program updates it with cost /= #. Which signed integer will cost contain afterward?",
    "A modern C++ expression divides the signed int # by the signed int # with the built-in division operator. What is the resulting integer?"
  ],
  bitSet: [
    "An unsigned access word has decimal value #. A call enables flag # and keeps every other flag as it was. Flag indices run from zero at the least significant bit. What is the new decimal access word?",
    "An unsigned integer holds #. A program writes a high bit at position # while leaving all other positions unchanged. Bits are indexed from zero on the right. What decimal value is now stored?"
  ],
  loop: [
    "A log reader starts at byte offset #. As long as the offset is below #, it records that offset and advances by # bytes. How many offsets does the reader record?",
    "A timer first fires at tick #. It fires only at ticks strictly earlier than # and advances by # ticks after each firing. How many times does it fire?"
  ],
  storage: [
    "A C++ program allocates a built-in array for # sensors with # values per sensor. Each value has size # bytes. How many bytes does the array require?",
    "A C++ local variable is declared as Point points[#][#]. A Point occupies # bytes. What number does sizeof(points) return?"
  ],
  reference: [
    "A C++ object has an int field initialized to #. A method takes this field by int& on each of # calls and adds # to its argument each time. What value does the field contain afterward?",
    "A C++ program initializes an integer count to # and creates a reference int& value bound to count. A loop runs # times and increases value by # each time. What is count after the loop?"
  ]
};

const X = {
  graph: [
    "A rail system serves # stations. Each station has a direct track to # distinct neighbours. Tracks carry trains both ways with no duplicate tracks between stations. How many tracks connect the stations?",
    "An undirected network has # nodes and each node has # distinct neighbours. There are no self-links or parallel links. What is the total number of links?"
  ],
  workforce: [
    "A sorting job requires # identical machines for # hours. If # machines split the same job perfectly from the beginning with no loss of speed, how many hours will the job take?",
    "A crew of # painters covers a wall in # hours. With equal individual rates and work shared evenly, how many hours would # painters need to paint an identical wall?"
  ],
  pages: [
    "A database stores records in pages of # bytes without headers. A single record starts on a page boundary and occupies # bytes. What is the fewest pages required for it?",
    "A process maps memory with # bytes per page. Its page-aligned input area has a length of # bytes. How many pages contain any part of that area?"
  ],
  loop: [
    "A sampling device takes its first reading at time #. It accepts readings only at times strictly below # and moves the clock ahead by # time units between readings. How many readings are taken?",
    "A test script starts with index #. At every index below # it runs a check before increasing the index by #. How many checks run before it reaches or passes the limit?"
  ],
  merge: [
    "A merge consumes sorted streams of # and # distinct readings with no ties. It compares the leading readings, takes the smaller and repeats until either input empties. What is the highest possible number of reading comparisons?",
    "A routine combines sorted batches of # and # unique serial numbers. No number occurs in both. The routine compares the front pair, moves the smaller to output and copies leftovers without comparisons. What is its worst-case comparison count?"
  ],
  hamming: [
    "A storage system protects each block of # payload bits with a binary Hamming code. It must correct any single erroneous bit in the codeword and uses no separate overall parity bit. How many check bits are needed at minimum?",
    "A binary Hamming encoder accepts # data bits per word. It must allow a single error anywhere in the encoded word to be corrected. Excluding an overall parity bit, what is the least number of check bits needed?"
  ]
};

const Y = {
  sqlCount: [
    "The SQL table routes has # records, including # with a NULL distance. Distances can repeat. What number does SELECT COUNT(distance) FROM routes produce?",
    "A table named staff holds # employees. A total of # employees have a NULL extension, and some other employees share extensions. What value does SELECT COUNT(extension) FROM staff return?"
  ],
  roles: [
    "A company has # technicians who can work at any of # named locations. Each location needs a different technician. How many complete staffing arrangements are possible?",
    "A director has # musicians to fill # distinct solo parts. Each musician is eligible for every part and may perform only once. How many casts can the director choose?"
  ],
  expectation: [
    "A platform streams # independent sessions. Each has a #% chance of reaching the end. What is the expected number of completed sessions?",
    "A farm incubates # eggs independently. Each hatches with probability #%. How many hatched eggs are expected on average?"
  ],
  committee: [
    "A coach has # swimmers eligible for a training group of #. The coach has guaranteed spots to a specific subset of size # within the pool. How many groups can include everyone guaranteed a spot, ignoring order?",
    "A company has # branches and will select # for a pilot. The number already committed from that list is #. If every committed branch must participate, how many distinct sets of branches can run the pilot?"
  ],
  parallelRate: [
    "A cutter shapes # panels an hour and another shapes # panels an hour. They start together and run at these rates until # panels have been made in total. How many hours do they run?",
    "Two translators produce # and # pages per hour respectively. Working on separate pages at full speed for the entire project, how many hours will they take to translate # pages in total?"
  ],
  avl: [
    "An AVL tree reaches a maximum depth of # edges below the root. Counting every node including the root, what is the minimum number of nodes consistent with that depth?",
    "The height of an AVL tree is #, measured as the number of edges in its longest path from the root to a leaf. What is the fewest nodes such a tree could contain?"
  ]
};

// transfer() randomizes item order. Identify the numeric items by their source
// stems, leaving the shuffled order intact and discarding the programming tasks.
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

function render(templates, items, round, seen, shuffled) {
  const topics = Object.keys(templates);
  const remaining = new Set(topics);
  const result = items.filter(item => Array.isArray(item.choices)).map((item, index) => {
    const { a, expected, choices } = item;
    const topic = shuffled
      ? [...transferTopics].find(([start]) => item.prompt.startsWith(start))?.[1]
      : topics[index];
    if (!remaining.delete(topic)) throw new Error('Unrecognized or duplicate source topic');
    const key = topic + '/' + a.join(',');
    if (seen.has(key)) return null;
    seen.add(key);
    if (round < 3) return item;
    let pos = 0;
    const prompt = templates[topic][round - 3].replaceAll('#', () => a[pos++]);
    if (pos !== a.length) throw new Error('Question data and stem disagree');
    return { prompt, a, expected, choices };
  });
  if (remaining.size) throw new Error('Missing source topics');
  return result;
}

// Replay the earlier draws so callers can request any round independently.
// Discard a draw if a topic would reuse a numeric instance in this series.
export function extraQuiz(seed, round) {
  if (!Number.isInteger(round) || round < 3 || round > 4) throw new RangeError('Invalid quiz round');
  let seen = new Set();
  for (let r = 0; r <= round; r++) {
    for (let attempt = 0; ; attempt++) {
      const stream = String(seed) + '/sealed-quiz/' + r + '/' + attempt;
      const basic = mcq(stream);
      const next = new Set(seen);
      const s = render(S, basic.S, r, next, false);
      const b = render(B, basic.B, r, next, false);
      if (s.includes(null) || b.includes(null)) continue;
      const more = transfer(stream);
      const x = render(X, more.X, r, next, true);
      const y = render(Y, more.Y, r, next, true);
      if (x.includes(null) || y.includes(null)) continue;
      if (r === round) return { S: s, B: b, X: x, Y: y };
      seen = next;
      break;
    }
  }
}
