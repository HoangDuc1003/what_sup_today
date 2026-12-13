import { mcq } from "./mcq.mjs";

// Each pair of prompts has the same data contract. None of the original wording
// reaches the caller. The two forms use separate numeric draws and orderings.
const S = [
  [
    "A C++ logger stores a signed time offset of {} milliseconds. To label the event it divides that offset by {} using signed int operands. What integer label will be recorded?",
    "An audio filter in modern C++ has a signed sample of {} and an integer scale of {}. It writes the result of sample / scale to an int before converting it to float. What is the integer result?"
  ],
  [
    "A firmware setting is stored as the decimal value {} in an unsigned long. A driver must enable option {} while preserving all other options. Bit positions start at zero at the least significant end. What decimal value should the driver write?",
    "A status word reads {} in decimal. A request arrives to turn on the flag at bit {} regardless of its previous state. Numbering starts at zero on the right. What decimal word preserves every unrelated flag?"
  ],
  [
    "A video sampler starts at frame {} and stops before frame {}. Each time it saves a frame it moves forward {} frames. How many images does it save?",
    "A C++ iterator starts at offset {} in a file of {} bytes. It reads the byte at its current offset if valid, then moves ahead by {} bytes. How many bytes are read before the iterator leaves the file?"
  ],
  [
    "A camera driver reserves a built-in C++ array for {} scanlines of {} pixels each. A pixel object occupies {} bytes. What byte count should the driver pass to copy the whole array once?",
    "A C++ test allocates a built-in matrix with {} rows and {} columns. Each element has a size of {} bytes including any padding within the element. How many bytes does the matrix occupy?"
  ],
  [
    "A quota counter starts at {}. A C++ callback captures that counter by reference and runs {} times. Every invocation adds {} to the captured variable. What does the caller see after the last callback?",
    "A C++ ledger starts with a balance of {}. A routine runs {} times, each time binding an int reference to the balance and adding {} through that reference. What is the closing balance?"
  ],
  [
    "The page size on a test machine is {} bytes. An allocator must back a page-aligned {}-byte recording in RAM. With no sharing or compression, how many physical page frames does it need?",
    "An OS uses {} bytes per page. A utility reads every byte of a fresh {}-byte page-aligned mapping in order. No pages are resident at first, and each fault brings in only its own page. With no evictions, how many faults occur?"
  ],
  [
    "A benchmark measures {} ns to probe the TLB and {} ns for any RAM read. The translation hit rate is {}%. The single-level page table and the requested data are both in RAM. With no overlap, data cache or page faults, what mean load latency in ns should the benchmark report?",
    "Each read starts with a {} ns address-translation lookup. A physical memory access costs {} ns. The lookup succeeds immediately in {}% of reads and otherwise requires a walk of a single-level page table in memory. All pages are resident. Accesses are serial and data is never cached. What is the mean total delay in ns per read?"
  ],
  [
    "A round-robin scheduler assigns {} ms per turn on a single core. A build needs {} ms of CPU time, and an indexer needs {} ms. Both enter at time zero with the build first. Neither blocks and there is no switching overhead. At what elapsed millisecond is the build done?",
    "A lab uses a {} ms time slice for round-robin testing. Two CPU bursts lasting {} and {} ms are ready together and run in that initial order on an otherwise idle core. With free dispatch, how many milliseconds elapse before the first burst finishes?"
  ],
  [
    "A download service has {} permits available in a counting semaphore. Another pool returns {} permits to it. Clients then claim {} permits in total. How many permits can further clients claim immediately with no other activity?",
    "The free-slot counter for a spooler reads {}. The consumer releases {} slots before producers reserve {} slots. What count does the free-slot semaphore show afterward?"
  ],
  [
    "A memory trace targets a direct-mapped cache with {} lines and {} bytes per line. A load touches decimal byte address {}. Which zero-based line index should a trace viewer highlight?",
    "A processor has {} cache slots of {} bytes each and always places a memory block in its single assigned slot under direct mapping. A DMA trace flags byte address {}. Which cache index, starting at zero, corresponds to this address?"
  ],
  [
    "A scene hierarchy has {} levels including the root. Every object above the bottom level has exactly two children, and only bottom-level objects are leaves. How many object records are in the hierarchy?",
    "A decision diagram is a tree with {} nodes on every path from the root to a leaf, endpoints included. Every internal node has two children. If a file stores each node exactly once, how many records does it hold?"
  ],
  [
    "A conference schedules {} teams. Each team meets {} distinct opponents once. Every match is between a single pair of teams. How many matches need a room?",
    "A cluster has {} nodes, and each has a dedicated link to {} other nodes. All links are bidirectional and there is at most one link per pair. How many cables connect the cluster?"
  ],
  [
    "A sorted build history contains {} releases before a date, {} on that date, and {} afterward. What zero-based index should an ascending search return for the earliest release strictly after that date?",
    "An ascending sensor log contains {} readings below a threshold, {} equal to it and {} above it. A monitor wants to skip all values that do not exceed the threshold. What zero-based array offset is the first reading it must examine?"
  ],
  [
    "A circular audio buffer is full with {} samples. The next sample is in slot {}. Playback consumes {} samples in increasing slot order, wrapping as needed. What is the zero-based slot of the next sample to play?",
    "A driver uses a full ring of {} descriptors. Its oldest descriptor is at zero-based position {}. The driver retires {} descriptors from oldest to newest, moving forward through the ring. Which position is oldest now?"
  ],
  [
    "Two individually sorted logs contain {} and {} entries with unique timestamps. To build a combined log, a tool compares the next timestamps while both logs still have entries. In the worst case how many timestamp comparisons does it perform?",
    "An external sort merges runs of {} and {} different keys. It repeatedly compares the two current keys and outputs the smaller, then appends any remaining keys once a run empties. What is the largest possible number of comparisons?"
  ],
  [
    "A service has {} operators for {} named shifts on the same day. Nobody can cover more than one shift. How many ways can the dispatcher fill all the shifts?",
    "A contest has {} entrants and {} prizes with different titles. Each entrant can receive at most one prize. How many possible award lists are there if every prize is awarded?"
  ],
  [
    "A project has {} contributors. Access to a pilot is available to a group of size {}. The mandatory group has size {} and is already part of the contributor pool. How many different final groups can be granted access?",
    "A release catalogue has {} features. A licence enables exactly {} of them. The set of required features has size {}. How many different feature sets meet the licence conditions?"
  ],
  [
    "A rack holds {} active boards and {} spare boards. A technician pulls two distinct boards uniformly at random. What is the numerator of the reduced fraction for the probability that the pair contains one of each kind?",
    "An audit covers {} domestic orders and {} international orders. Two orders are sampled uniformly without replacement. Express the chance that the orders have different shipping categories in simplest terms. What is its numerator?"
  ],
  [
    "A build report lists {} jobs that both compiled and passed lint, {} that only compiled, {} that only passed lint and {} that did neither. A reviewer picks a compiled job uniformly. What is the percentage chance that it passed lint?",
    "A survey counts {} people using both desktop and mobile, {} using desktop alone, {} using mobile alone and {} using neither. What percentage of desktop users also use mobile?"
  ],
  [
    "A render farm finishes a perfectly divisible job on {} identical GPUs in {} hours. The same job is scheduled on {} identical GPUs with ideal scaling. How many hours should be reserved?",
    "A packing order takes {} identical stations {} hours with all stations continuously busy. The next identical order is split evenly over {} stations. With no setup cost or idle time, how many hours does it take?"
  ],
  [
    "The deliveries table contains {} rows, of which {} have no arrival timestamp and store SQL NULL there. How many deliveries does SELECT COUNT(arrived_at) FROM deliveries report?",
    "A query reads {} rows of test results. Exactly {} rows have NULL in the numeric score column, and some valid scores may repeat. What value is returned by SELECT COUNT(score) FROM results?"
  ],
  [
    "A data export joins {} issue records to {} release notes using the same non-NULL release tag on every record. With an SQL inner join on that tag and no DISTINCT, how many rows are exported?",
    "There are {} orders and {} contact records, all for the same non-NULL customer ID. An SQL query joins orders to contacts on customer ID alone. What row count does the unfiltered inner join produce?"
  ],
  [
    "In a SQL report, {} purchases and {} coupons share one customer ID. Another {} purchases have no matching coupons. No other purchases exist. How many rows come from a left join of purchases to coupons on customer ID, preserving duplicates?",
    "A department code matches {} staff rows to {} budget lines. There are also {} staff rows with no matching budget line. These are all the staff rows. If SQL keeps every staff row in a left outer join on department code, how many rows are produced before aggregation?"
  ],
  [
    "A database stores {} projects with {} tasks apiece and {} other projects with {} tasks apiece. After grouping task rows by project, SQL retains only groups with COUNT(*) >= {}. How many project rows remain?",
    "The audit log has {} accounts with {} events each and {} accounts with {} events each. A SQL alert lists one row per account that logged at least {} events. How many rows does the alert list?"
  ],
  [
    "A SQL search finds {} matching records. Its cursor skips {} records and asks for a further {} records at most. How many records are actually returned if the data stays fixed?",
    "The ordered result of a report contains {} entries. The request specifies an offset of {} and a limit of {}. How many entries are delivered on this page?"
  ]
];

const B = [
  [
    "A curator has {} distinct pieces available for {} consecutive display windows. Each window shows one piece, with no repeats. How many display schedules can the curator choose?",
    "A radio station has {} different tracks and room for {} of them in a programme. A track cannot occur twice and the broadcast order matters. How many playlists can the producer make?"
  ],
  [
    "A printer receives {} identical invoices, {} identical receipts and {} identical notices. Only the document type appears in the queue preview. How many different full previews are possible?",
    "A route has {} eastward steps, {} northward steps and {} upward steps. Steps in the same direction are indistinguishable. How many different direction sequences use exactly these steps?"
  ],
  [
    "There are {} distinct test cases, and a nightly run must include {} of them. The required smoke-test suite has {} cases, all drawn from the same pool. How many eligible subsets are there if execution order is ignored?",
    "A museum can borrow from {} paintings and will display a collection of size {}. A donor requires a particular subset of size {} to be displayed. With no restrictions on the others, how many collections can the museum assemble?"
  ],
  [
    "A token circulates through {} labelled machines in a repeating cycle, visiting each exactly once before returning. The starting machine is irrelevant but the direction of circulation matters. How many cyclic orders can the network use?",
    "A circular carousel carries {} distinct slides. Two programmes are identical if one can be obtained by rotating the other without reversing it. How many programmes can use all the slides?"
  ],
  [
    "A tray contains {} round and {} square components. A robot selects two different components uniformly at random from the tray. What is the numerator of the probability in lowest terms that their shapes differ?",
    "An inbox has {} automatic alerts and {} human messages. A reviewer samples two distinct messages uniformly. What is the numerator of the simplified probability that exactly one of the selected messages is an alert?"
  ],
  [
    "There are {} independent backup links, each with a {}% chance of working during an outage. What percentage chance is there that precisely one link works?",
    "An experiment runs {} independent trials. In each trial a detector lights up with probability {}%. What is the probability in percent that the log shows a single activation across the trials?"
  ],
  [
    "A store sold {} devices. Of these, {} included a charger, {} included a case and {} included both. What percentage included at least one of these accessories?",
    "A batch has {} documents. A spelling rule flags {} documents, a format rule flags {} documents, and both rules flag {} of them. What percentage would enter a review queue that admits documents flagged by either rule and keeps no duplicates?"
  ],
  [
    "Of the files in an archive, {} contain both audio and video, {} have audio only, {} have video only and {} have neither. A player lists only files with audio. What percentage of its list will display video?",
    "At a campus, {} students belong to both the coding and design clubs, {} to coding only, {} to design only and {} to neither. What percentage of the coding club belongs to the design club?"
  ],
  [
    "A controller sends {} packets. The probability that a packet needs retransmission is {}%. What is the expected number of packets requiring at least one retransmission?",
    "A shop receives {} reservations. Each has a {}% chance of being cancelled. Over many similar booking periods, what is the mean number of cancellations per period?"
  ],
  [
    "Two production lines finish {} and {} identical items per hour, respectively. They start together and maintain their rates. After how many hours will their combined output reach {} items?",
    "A pipeline imports {} records per hour from one source and {} per hour from another. Both streams run continuously and contain distinct records. How many hours until {} records have been imported?"
  ],
  [
    "A uniform scan of an archive takes {} readers {} hours. A second copy is split evenly among {} readers of the same speed, all working simultaneously. With negligible overhead, how many hours does the scan take?",
    "A batch of independent computations is spread evenly over {} processors and takes {} hours. Without overhead or changes in processor speed, how long in hours would {} processors take for the same divisible workload?"
  ],
  [
    "A fixed-size data export took {} minutes. Its sustained data rate rose by {}% after an upgrade. Assuming no startup delay, how many minutes will the same export take now?",
    "A pump originally emptied a full container in {} minutes. A new motor increases its flow rate by {}%. How many minutes will it now need to empty the same full container at that constant rate?"
  ],
  [
    "A team must review {} pages. One editor handles {} pages per hour for {} hours and then leaves. A colleague takes over at {} pages per hour. How many hours must the colleague work to finish?",
    "An archive contains {} images to process. The first workstation completes {} per hour for {} hours before it shuts down. A different workstation then completes {} per hour. For how many hours does the second workstation run?"
  ],
  [
    "A warehouse can hold {} units and currently contains {} units. It receives {} units per hour and ships {} units per hour continuously. How many hours remain before all space is occupied?",
    "A data centre has {} GB of storage, with {} GB already used. Ingestion adds {} GB per hour while a cleanup service frees {} GB per hour. Both run at constant rates. After how many hours is the storage full?"
  ],
  [
    "A process uses pages of {} bytes. A new private region contains {} bytes, aligned to the start of a page. All pages are written and stay resident. How many page-table entries must describe its data pages?",
    "A memory manager hands out {}-byte frames. A file of {} bytes is kept in dedicated frames, with no metadata stored in them. What is the minimum number of frames the file occupies?"
  ],
  [
    "On a simple processor a TLB check costs {} ns, and a RAM operation costs {} ns. Measurements show {}% TLB hits. The page table has one level and is held in RAM. Data always comes from RAM. If the operations cannot overlap and no faults occur, what is the mean time in ns per data read?",
    "A virtual-memory simulator charges {} ns for each TLB probe and {} ns for every physical memory read. The TLB hit rate is {}%. A missed translation uses a single-level RAM page table. With serial execution, no data cache and no page faults, what average latency in ns should it display for a load?"
  ],
  [
    "A single-core dispatcher cycles through ready tasks with a {} ms quantum. An encoder needs {} ms and a compressor needs {} ms. Both arrive together, encoder first. They never block and there are no other tasks or overheads. How many ms after arrival does the encoder exit?",
    "A round-robin trace has a {} ms time slice. Two compute jobs are ready at the start, one needing {} ms of CPU service and the other {} ms. The first listed job gets the CPU first. With no idle or switch costs and no new work, what is its turnaround time in ms?"
  ],
  [
    "A counting semaphore tracks queued messages. Its initial value is {}. Producers add {} messages and signal once per message. Consumers then remove {} messages after successful waits. What value remains on the semaphore?",
    "An OS resource counter begins with {} available permits. A batch releases {} permits, followed by successful requests for {} individual permits. Without any other updates, how many permits remain available?"
  ],
  [
    "A direct-mapped cache has {} lines. Its blocks contain {} bytes, and the processor requests the byte at decimal address {}. Which line number would that block occupy if the line numbering begins at zero?",
    "During a trace, a cache with {} slots and {} bytes per slot is accessed at byte address {}. It uses direct mapping and zero-based numbering. Which slot must be inspected for a hit?"
  ],
  [
    "A knockout event is modelled as a perfect binary tree with {} levels, including both the final and the player leaves. If each match and each player are separate nodes, how many nodes are in the model?",
    "A full subdivision starts with one root region. Every nonterminal region splits into two children and all leaves lie at the same depth. Each path contains {} regions including root and leaf. How many regions exist when parent regions are also counted?"
  ],
  [
    "An undirected route map has {} towns. Each town has roads to exactly {} different neighbours. Each pair is connected by at most one road. How many roads must the map store if each road is listed only once?",
    "A peer exchange involves {} participants. Each exchanges a file with {} different partners. One exchange serves both partners, and no pair exchanges twice. How many exchanges take place?"
  ],
  [
    "An ascending list of ticket prices has {} tickets cheaper than a customer's budget, {} costing exactly the budget and {} costing more. At which zero-based index does the unaffordable part begin?",
    "A history array is sorted from oldest to newest. It has {} entries before a checkpoint, {} at the checkpoint and {} later. Recovery must replay entries strictly later than the checkpoint. What is the starting array index, counting from zero?"
  ],
  [
    "A fixed-size circular log is full with {} records. The oldest is in slot {}. The writer appends {} new records, overwriting the oldest each time and advancing in ascending slot order with wraparound. What is the zero-based slot of the oldest surviving record?",
    "A full FIFO ring stores {} messages. It will deliver slot {} first, then increasing slots with wraparound. A consumer acknowledges and removes {} messages. With zero-based slots, where does the next pending message reside?"
  ],
  [
    "A modern C++ program stores an account adjustment of {} cents in a signed int and divides it equally across {} entries using integer division. What quotient is assigned to each entry before any remainder is dealt with?",
    "A compiler test sets the signed integer delta to {} and the positive integer step to {}. In modern C++, what signed integer does delta / step produce?"
  ],
  [
    "A permissions field is an unsigned long with decimal value {}. Permission number {} must be granted without changing other permissions. The least significant bit corresponds to permission zero. What is the resulting decimal value?",
    "A network monitor reads the unsigned value {}. The bit at position {} must be one after the update, even if it was already on. All other bits are preserved. Counting from the right starting at zero, what decimal number follows the update?"
  ],
  [
    "A sampler first inspects array index {}. The array has {} entries with indices starting at zero. After each inspection the sampler increments the index by {} and continues only while it is valid. How many entries are inspected?",
    "The first checkpoint occurs at second {}. Logging stops at the start of second {}. Further checkpoints are separated by {} seconds. How many checkpoints are logged before shutdown?"
  ],
  [
    "A flat binary dump contains a built-in C++ table with {} rows of {} elements. Each element occupies {} bytes. With no header or row gaps, what is the file size in bytes?",
    "A C++ program stores {} separate channels with {} readings per channel inside a single built-in rectangular array. The reading type occupies {} bytes. How many bytes does the array occupy, excluding any unrelated objects?"
  ],
  [
    "In a C++ test, an integer begins at {}. A helper accepts it by non-const reference on {} calls. Every call increases the referenced integer by {} and returns normally. What value is left in the test variable?",
    "An application starts with {} points. It invokes a C++ update routine {} times. Each invocation adds {} points to an int reference bound to the same score. What score is visible once all the calls return?"
  ]
];

function assemble(items, texts, variant, salt) {
  if (items.length !== texts.length) throw new Error("Unexpected practice form size");
  let state = salt;
  const out = items.map(({a, choices, expected}, i) => {
    let pos = 0;
    const prompt = texts[i][variant].replace(/\{\}/g, () => String(a[pos++]));
    if (pos !== a.length) throw new Error("Mismatched numeric data");
    for (const x of a) state = Math.imul(state ^ x, 16777619) >>> 0;
    return {prompt, a, choices, expected};
  });
  // A single cycle moves every question away from its original slot.
  for (let i = out.length - 1; i > 0; --i) {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    const j = Math.floor((state / 4294967296) * i);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function freshMcq(seed, form = 0) {
  const variant = form & 1;
  const data = mcq("reserve/" + variant + "/" + String(seed));
  return {
    S: assemble(data.S, S, variant, 0x48c831ac),
    B: assemble(data.B, B, variant, 0x7b695dac)
  };
}
