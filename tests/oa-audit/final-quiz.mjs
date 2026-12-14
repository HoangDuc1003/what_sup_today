import { mcq } from './mcq.mjs';
import { transfer } from './transfer.mjs';

const S = {
  division: [
    "A modern C++ debugger evaluates a / b. The signed int variables a and b currently hold # and # in that order. What quotient appears?",
    "A C++ application using modern integer semantics initializes an int named debt to #. The next instruction divides debt by the integer # using /=. What does debt hold now?"
  ],
  bitSet: [
    "An unsigned feature bitmap reads # in decimal. A release turns on feature # and preserves every other feature. Bit indices start at zero with the least significant bit. Which decimal bitmap results?",
    "A command changes an unsigned control word from its initial value of # by enabling bit #. All other bits retain their values. With positions numbered from zero at the right, what decimal value does the command leave?"
  ],
  loop: [
    "A data logger first writes at tick #. Logging continues for ticks strictly before # and the tick counter advances by # after each write. How many writes occur?",
    "A checker starts at row #. It examines the current row while its index is less than #, advancing the index by # after each examination. How many rows will the checker examine?"
  ],
  storage: [
    "A C++ developer declares a local built-in array Cell map[#][#]. The size of Cell is # bytes. What is the size in bytes of the complete map?",
    "An encoder stores # bands of # coefficients per band in a C++ rectangular array. Each coefficient occupies # bytes. What is the total storage in bytes for just this array?"
  ],
  reference: [
    "A C++ program initializes int distance to #. The function moveForward accepts distance as an int& and is invoked # times. Each invocation adds # to its argument. Which value of distance does the caller see afterward?",
    "In a C++ program an int named seats starts at #. The program binds int& available to seats, then executes # updates that add # to available each time. What is the final value of seats?"
  ],
  pages: [
    "On a virtual memory system with # bytes per page, a thread scans # consecutive bytes from the start of a fresh page. How many distinct pages supply bytes to the scan?",
    "A page frame accommodates # bytes. An operating system loads a page-aligned executable segment of # bytes into memory. What is the fewest frames it can use for that segment?"
  ],
  tlb: [
    "A CPU checks the TLB in # ns and accesses memory in # ns. The TLB supplies #% of the requested translations. The page table occupies a single level in memory and all pages are resident. Assuming serial operations and uncached data, how long is an average word read in ns?",
    "A memory simulator spends # ns per TLB access and # ns per RAM access. Its trace has a TLB hit rate of #%. Translation misses consult a single-level page table in RAM. Each load retrieves the data from RAM. Nothing overlaps and there are no page faults. What is the mean load duration in ns?"
  ],
  roundRobin: [
    "A processor rotates through ready jobs with a # ms round-robin time slice. Initially only a decode job needing # ms and a display job needing # ms are present. Decode starts first. Both run without blocking, there are no arrivals and switching is free. How many ms pass until decoding finishes?",
    "A round-robin CPU uses turns of at most # ms. Task U needs # ms and task V needs # ms of processing. They enter the queue together in that order. With no other work, blocking or overhead, what is U's total elapsed time in ms until it completes?"
  ],
  semaphore: [
    "A synchronization log starts with # available semaphore permits. It records # single-permit posts followed by # successful single-permit waits and nothing else. How many permits are available at the end?",
    "A service has # permits in a counting semaphore. It releases # additional permits, then clients collectively acquire # permits. What count remains if those are the only changes?"
  ],
  cache: [
    "A device has # cache lines in a direct-mapped layout with # bytes per line. What is the zero-based line index for an access to decimal byte address #?",
    "A memory block must be placed in a direct-mapped cache with # entries, each storing # bytes. The requested byte has decimal address #. Which entry receives its block if numbering begins at zero?"
  ],
  tree: [
    "A perfect binary tree is displayed in # rows, one per level including the root. How many nodes appear when all rows are counted?",
    "A data structure fills all positions on # levels of a binary tree, with the root included in the level count. If there are no further levels, how many nodes does the structure have?"
  ],
  graph: [
    "A ferry network has # ports and connects each port directly to # others. A crossing serves both directions with no duplicate connections. How many distinct direct connections exist?",
    "A laboratory studies # samples. Its staff compare each sample with # different other samples, performing each pairwise comparison only once. How many comparisons take place?"
  ],
  upper: [
    "A ranking in increasing order has # marks under the pass line, # precisely on it and # higher. Which zero-based position contains the first mark strictly above the line?",
    "A sensor array sorted from coldest to warmest stores # temperatures below freezing, # at freezing and # above freezing. What zero-based position begins the temperatures above freezing?"
  ],
  ring: [
    "An event ring occupies all # slots. Its first event awaits dispatch at index #. After the dispatcher consumes # events in increasing index order with wraparound, what zero-based index should it read next?",
    "A full circular array of # parcels has its next parcel at slot #. An operator collects # parcels from the head in succession. Which slot is next if slots advance from zero and wrap at the end?"
  ],
  merge: [
    "A billing tool merges ordered streams containing # and # distinct invoice IDs with no shared IDs. Each comparison chooses the smaller front ID to emit. When either stream runs out, comparisons stop. What is the maximum number of ID comparisons?",
    "A file has # unique records in key order and another has #. Their keys do not overlap. A merge compares the leading keys, writes the smaller record and copies the remaining tail directly. What is the largest possible number of key comparisons?"
  ],
  roles: [
    "A review board draws from # candidates to fill # separately titled offices. No candidate may hold multiple offices. How many assignments fill the board?",
    "A tournament has # players competing for # different ranked medals. With no ties or repeat winners, how many possible medal results can occur?"
  ],
  committee: [
    "A shop offers # varieties of fruit. A box will contain # different varieties, including a fixed selection of size # from the catalogue. How many sets of varieties satisfy the order?",
    "A department has # staff members and will send # to a training session. It has already confirmed attendance for # members of that department. How many final groups can attend if those confirmations stand?"
  ],
  colours: [
    "A bag has # hexagonal tokens and # circular tokens. A player selects a pair uniformly without replacement. What is the numerator of the reduced probability that the shapes are different?",
    "A tray holds # lemon sweets and # mint sweets. Each pair of distinct sweets has equal probability of being selected. What is the numerator in the simplest fraction for the probability of tasting both flavours?"
  ],
  conditional: [
    "A college counts # students enrolled in both economics and law, # enrolled in economics alone, # in law alone and # in neither. What percentage of economics students take law?",
    "A catalogue lists # films with both subtitles and commentary, # with subtitles only, # with commentary only and # with neither. Of the films with subtitles, what percentage have commentary?"
  ],
  workforce: [
    "A farm needs # irrigation pumps to fill a basin in # hours. If # identical pumps run continuously at the same individual rate from the start and there is no outflow, how many hours would filling take?",
    "A migration takes # identical processing nodes # hours. If the workload splits perfectly across # such nodes with no overhead, what is its new duration in hours?"
  ],
  sqlCount: [
    "The bookings table holds # reservations. Exactly # have NULL in room_number. What value will SQL produce for SELECT COUNT(room_number) FROM bookings?",
    "A database table named audits has # records. The reviewer field is NULL for # of them. How many does SELECT COUNT(reviewer) FROM audits report?"
  ],
  inner: [
    "All deliveries and all invoices belong to the same non-NULL customer ID. The database contains # deliveries and # invoices. How many records are in their SQL inner join on customer ID before any duplicate removal?",
    "A SQL database contains # rows of raw_data and # rows of labels. All have the same non-NULL batch_id. What does SELECT COUNT(*) FROM raw_data JOIN labels ON raw_data.batch_id = labels.batch_id return?"
  ],
  outer: [
    "A shared non-NULL product code occurs in # records of sales and # records of reviews. The other # sales records have no matching review. What is the output row count of a SQL left outer join from sales to reviews on product code with duplicates retained?",
    "Tables U and V share a non-NULL colour code appearing # times in U and # times in V. All remaining # rows of U have no match in V. What is the result of SELECT COUNT(*) FROM U LEFT JOIN V ON U.colour = V.colour?"
  ],
  having: [
    "A table of mail contains # senders with # messages each and # other senders with # messages each. Every message occupies its own row. How many groups will GROUP BY sender HAVING COUNT(*) >= # return?",
    "A database groups student registrations by course. A total of # courses have # registrations each and the remaining # have # each. The query outputs a single row for every course with at least # registrations. How many rows are returned?"
  ],
  pagination: [
    "An SQL command finds # matching documents. It applies an offset of # and a row limit of # to the ordered result. What is the number of rows delivered?",
    "A directory query would return # sorted contacts. After OFFSET # ROWS FETCH NEXT # ROWS ONLY is applied, how many contacts remain in the page?"
  ]
};

const B = {
  roles: [
    "A rescue centre has # dispatchers available for # distinct shifts. Each shift must be assigned to a different dispatcher. How many duty schedules are possible?",
    "From # applicants, an orchestra selects players for # distinct lead positions. Every applicant is qualified for all positions. How many choices fill each position with a different player?"
  ],
  multiset: [
    "A craft kit has # star stickers, # heart stickers and # flower stickers. Stickers of each shape are identical. How many different straight rows use all the stickers?",
    "A code contains exactly # X characters, # Y characters and # Z characters. There are no other symbols. How many different codes meet these requirements?"
  ],
  committee: [
    "An archive has # different manuscripts. A historian chooses # to study, including a previously selected group of size # from that collection. How many unordered selections are possible?",
    "A sports club has # athletes competing for # places on a team. The organizers have already filled # places from that group. How many different teams can be formed while retaining those athletes?"
  ],
  circle: [
    "A clockmaker arranges # distinct gems on an unmarked circular face. Designs that differ by rotation are identical, while reversed orders are distinct. How many designs are possible?",
    "A loop of music plays # distinct tracks, each exactly once before repeating. The starting track is irrelevant and reverse order is counted separately. How many different loops are possible?"
  ],
  colours: [
    "A crate contains # peach cans and # pear cans. A pair of different cans is sampled uniformly. For the probability of selecting both fruits, what is the numerator in lowest terms?",
    "A collection holds # modern stamps and # vintage stamps. A pair is drawn at random without replacement, all pairs equally likely. What is the numerator in the reduced probability of drawing both types?"
  ],
  singleSuccess: [
    "An analyst runs # independent queries. Each has a #% chance of timing out. What percentage chance is there of exactly one timeout?",
    "A delivery company sends # independent consignments. Each has a #% chance of arriving damaged. What is the probability in percent that exactly one consignment arrives damaged?"
  ],
  union: [
    "A bookstore lists # books. It stocks # in hardcover and # in paperback, including # in both formats. What percentage of the listed books are available in either format or both?",
    "A pool of # job applicants includes # who speak German, # who speak Italian and # who speak both. What percentage speak at least one of those languages?"
  ],
  conditional: [
    "A gym survey identifies # members who run and lift weights, # who only run, # who only lift weights and # who do neither. Among runners, what percentage lift weights?",
    "A travel survey reports # participants who use both taxis and trains, # who use only taxis, # who use only trains and # who use neither. For a randomly selected taxi user, what is the chance in percent of also using trains?"
  ],
  expectation: [
    "A vendor ships # devices. Each device has a #% probability of being returned. How many returned devices should the vendor expect?",
    "The system generates # alerts, each with a #% chance of requiring manual review. What is the expected number of alerts that require review?"
  ],
  parallelRate: [
    "A pair of loaders handle # and # crates per hour respectively. They start at the same time and work at full speed on separate crates. How many hours will they need to move # crates altogether?",
    "A lab uses analysers that process # and # samples per hour respectively. Both remain busy at their usual rates until # samples have been processed in total. How many hours does this take?"
  ],
  workforce: [
    "A project uses # identical robots for # hours. If # robots share the same divisible project equally at their usual individual speed with no delay, how many hours are needed?",
    "A team of # sorters finishes a collection in # hours. The collection is divided evenly among # equally fast sorters from the start. How long will sorting take in hours if there is no overhead?"
  ],
  faster: [
    "A bus covers its route in # minutes at constant speed. Its cruising speed increases by #% for the entire route with no stops. How many minutes is the new journey?",
    "A studio spends # minutes encoding a recording. An update increases the number of frames encoded per minute by #%. What is the new encoding time in minutes for the same recording?"
  ],
  handoff: [
    "A theatre has # seats to inspect. A supervisor checks # seats per hour for # hours. A technician takes over and checks # per hour alone. How many hours does the technician spend on the remaining seats?",
    "A painter must cover # square metres. An apprentice covers # square metres per hour for # hours before leaving. The painter works alone on the rest at # square metres per hour. How many hours does the painter work?"
  ],
  reservoir: [
    "An elevator grain bin holds # tonnes at capacity. It contains # tonnes now. A belt feeds in # tonnes per hour while a chute releases # tonnes per hour. At steady rates, how many hours until the bin fills?",
    "A storage volume can hold # GB and starts with # GB of data. Files arrive at # GB per hour while a continuous export removes # GB per hour. When measured in hours, how long will filling the volume take?"
  ],
  pages: [
    "A database page has a capacity of # bytes. Starting at the beginning of a page, a payload occupies # consecutive bytes with no extra headers. How many pages hold the payload?",
    "A user program runs with a page size of # bytes. It touches every byte of a page-aligned table of size # bytes. What is the number of distinct pages touched?"
  ],
  tlb: [
    "A TLB takes # ns to search and memory takes # ns to read. The TLB hit rate is #%. On a miss, a single-level table in memory supplies the translation. Data comes from memory, all operations are serial and no faults occur. What is the mean load time in ns?",
    "Each load begins with a TLB check costing # ns. A RAM read costs # ns and #% of TLB checks succeed. There is a single-level page table in RAM and no data cache. Pages never fault and reads never overlap. What is the average time to load a word in ns?"
  ],
  roundRobin: [
    "A single CPU handles work in round-robin order using a # ms quantum. Process F requires # ms of CPU time and process G requires # ms. They arrive together and F starts. Both stay runnable until finished. No other tasks or switch costs apply. How many ms until F completes?",
    "A core uses round robin with a time slice of # ms. Its ready queue contains a simulation needing # ms followed by an analysis needing # ms. With no further jobs, blocking or context switch delay, how many ms after dispatch does the simulation finish?"
  ],
  semaphore: [
    "A server begins with # permits on a counting semaphore. It executes # signal operations followed by # successful wait operations. All operations use a single permit. What permit count remains?",
    "A semaphore tracks spaces available in a garage. There are # free spaces initially. Drivers free # spaces before newcomers occupy #. What is the final semaphore count assuming no other traffic?"
  ],
  cache: [
    "A cache maps memory directly into # lines of # bytes apiece. What is the zero-based line number for a fetch at decimal byte address #?",
    "A direct-mapped cache has # locations with # bytes of data per location. For a processor read at decimal byte address #, which location is chosen when indexing starts at zero?"
  ],
  tree: [
    "A perfect binary tree has # levels when the root is included in the count. How many nodes are there if both internal nodes and leaves are counted?",
    "A binary tree has # occupied levels, starting at the root. It contains as many nodes as possible on every occupied level. What is the overall node count?"
  ],
  graph: [
    "A social network has # accounts. Each account is connected to # distinct other accounts through mutual friendships. How many different friendships exist?",
    "A computer lab has # workstations. Each is joined directly to # other workstations by bidirectional links. No pair shares multiple links. How many links connect the lab?"
  ],
  upper: [
    "In a nondecreasing vector there are # entries below the target, # matching it and # above. Which zero-based slot would a new match occupy if it followed the existing matches?",
    "An ascending list contains # durations shorter than a deadline, # equal to it and # longer. Which zero-based position holds the shortest duration that exceeds the deadline?"
  ],
  ring: [
    "A full circular video buffer holds # frames. Its next frame to display is at index #. Displaying # frames moves the read position forward with wraparound. What is the new zero-based read position?",
    "A circular collection of # slots is full. The oldest entry has index #. A cleanup step removes # entries in order from oldest to newest. Indices progress upward from zero and wrap around. Which slot holds the oldest remaining entry?"
  ],
  division: [
    "A modern C++ function computes delta / count with signed int operands. For delta equal to # and count equal to #, what is the returned integer?",
    "A modern C++ program sets int x to #, then calculates the expression x / # using integer operands. Which number does it produce?"
  ],
  bitSet: [
    "An unsigned capability word reads #. A device turns on capability # without changing the others. Capability indices correspond to bits numbered from zero starting with the least significant. What is the resulting decimal word?",
    "A software update enables a bit in an unsigned status field whose decimal value is #. It forces bit # high while preserving every other bit. If indices start at zero from the right, what value is stored in decimal?"
  ],
  loop: [
    "An iterator starts at index # and stays active while the index is strictly smaller than #. Each step visits the current entry and increases the index by #. How many entries does the iterator visit?",
    "A calibration loop initializes its counter to #. Until the counter reaches or passes #, each pass performs a measurement and advances the counter by #. How many measurements are taken?"
  ],
  storage: [
    "A built-in C++ table has # rows and # columns. Each element uses # bytes. How many bytes of storage belong to the entire table?",
    "In a C++ block a developer defines Value values[#][#]. The expression sizeof(Value) returns #. What is the byte count given by sizeof(values)?"
  ],
  reference: [
    "A C++ caller initializes int quota to # and passes it to a function as an int& on # calls. The function adds # to that parameter on each call. What will the caller observe in quota?",
    "A C++ test binds a reference int& view to a variable int amount whose value is #. It adds to view # times, each time adding #. What does amount contain when the test ends?"
  ]
};

const X = {
  graph: [
    "An island group has # islands. Each island has a bridge to each of # different neighbours. Bridges carry traffic both ways, with no duplicate bridges. How many bridges are there?",
    "A research group has # members, each of whom has written a paper with # distinct colleagues from the group. How many unordered pairs of group members have collaborated?"
  ],
  workforce: [
    "An order requires # identical assembly lines running for # hours. How many hours will # such lines take for the same order with perfect work sharing and unchanged output per line?",
    "A data lab uses # auditors to finish a job in # hours. Assuming equal rates, no overhead and perfectly divisible work, how many hours would # auditors take to do that job?"
  ],
  pages: [
    "A kernel allocates only whole pages with # bytes per page. It needs to reserve # bytes starting at a page boundary. How many pages must be reserved at minimum if all bytes in each page are usable?",
    "A virtual memory page spans # bytes. A page-aligned audio buffer contains # bytes. What is the smallest count of pages that can accommodate the complete buffer?"
  ],
  loop: [
    "A reader begins with position #. At every position strictly below #, it captures a symbol and advances by #. How many symbols does the reader capture before stopping?",
    "A process initializes a sequence number to #. While that number is below # it creates a record and advances the number by #. How many records does the process create?"
  ],
  merge: [
    "A merge combines sorted lists with # and # distinct labels. No labels repeat between lists. Each comparison removes the earlier front label, and any remaining labels are copied when a list empties. What is the maximum number of label comparisons?",
    "A routine reads sorted streams containing # and # globally distinct event times. It compares the next pair and emits the earlier time until a stream ends. At most how many comparisons of event times does it make?"
  ],
  hamming: [
    "An encoder stores # data bits in each binary Hamming codeword. It must support correction of a single-bit error anywhere in that word. What is the smallest number of check bits it needs without an additional overall parity bit?",
    "A memory module uses a binary Hamming code to correct any single corrupted bit. Each block contains # information bits. What is the minimum check-bit count for that block if the module omits overall parity?"
  ]
};

const Y = {
  sqlCount: [
    "In an SQL table named invoices, # rows include # where discount is NULL. Some known discounts occur more than once. What is the result of SELECT COUNT(discount) FROM invoices?",
    "The gallery table contains # rows. The artist column has # NULL entries and some repeated names. What number does SELECT COUNT(artist) FROM gallery return?"
  ],
  roles: [
    "A club has # speakers available for # different lecture topics. Everyone can present any topic but each topic must have a different speaker. How many complete allocations are possible?",
    "A collection of # distinct scarves is available to dress # named mannequins. Each mannequin wears a different scarf. How many different displays can the stylist create?"
  ],
  expectation: [
    "A scheduler launches # tasks with independent outcomes. Each task finishes early with probability #%. What is the expected number of early completions?",
    "A shop gives out # discount cards. Each is used independently with probability #%. How many cards are expected to be used?"
  ],
  committee: [
    "An editor starts with # stories and chooses # for an anthology. The editor has committed to publishing a specified subset of size # from those stories. How many selections meet this commitment when order is ignored?",
    "A panel of referees will come from # eligible officials. It must contain # officials, including a preassigned group of size # within the pool. How many different panels qualify without any distinction between roles?"
  ],
  parallelRate: [
    "A pair of engravers finish # and # plaques per hour respectively. They work at full speed on separate pieces from the start until # plaques are complete. How many hours does the order require?",
    "A pair of presses print # and # sheets per hour respectively. If both run at full speed together for the entire job, how many hours do they need for a combined output of # sheets?"
  ],
  avl: [
    "An AVL index has height # using the edge count from its root to its deepest leaf. What is the least number of nodes an index of this height can have?",
    "The longest path from the root of an AVL tree to a leaf comprises # edges. How many nodes must the tree contain at minimum?"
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
    if (round < 5) return item;
    const { a, expected, choices } = item;
    let pos = 0;
    const prompt = templates[section][topic][round - 5].replaceAll('#', () => a[pos++]);
    if (pos !== a.length) throw new Error('Question data and stem disagree');
    return { prompt, a, expected, choices };
  });
  if (remaining.size) throw new Error('Missing source topic');
  return result;
}

export function finalQuiz(seed, round) {
  if (round !== 5 && round !== 6) throw new RangeError('Invalid quiz round');
  let seen = new Set();
  // Replay the earlier forms so either reserve form can be requested first.
  for (let r = 0; r <= round; r++) {
    // The source provides six AVL heights across seven forms. Only the oldest
    // height may recur, and only once all six heights have been used.
    if (r === 6) seen.delete([...seen].find(key => key.startsWith('avl/')));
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
