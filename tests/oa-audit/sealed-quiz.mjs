import { mcq } from './mcq.mjs';
import { transfer } from './transfer.mjs';

// Each # consumes the next datum in the source item. These are separate forms,
// including when different sections assess the same topic.
const S = {
  division: [
    "A modern C++ program initializes an int named balance to #. It then executes balance /= #. What value will printing balance show?",
    "A debugger shows delta as # and width as #. Both are signed ints in modern C++. What is the value of delta / width?",
    "In modern C++, a function returns offset / scale. Its arguments are the signed integers # and # in that order. What integer comes back?"
  ],
  bitSet: [
    "A permissions mask has decimal value #. An administrator enables permission # without disturbing any others. Permissions correspond to bits numbered from zero at the least significant end. What decimal mask is stored?",
    "The unsigned status register reads # in decimal. A device sets bit # and preserves the rest of the register. Counting bits from zero on the right, what decimal value will the next read show?",
    "A driver reads the unsigned flag word # and turns on the flag at index #. All other flags keep their states. What is the new decimal word if the low bit has index zero?"
  ],
  loop: [
    "A trace begins at offset #. While the offset is strictly below #, the tool emits a line and advances by #. How many lines does it emit?",
    "An exporter starts with row index # and stops before processing any index at or above #. After saving each row it increments the index by #. How many rows does it save?",
    "A rendering pass places a mark at x = # and keeps placing marks while x is less than #. Each mark advances x by #. How many marks appear in all?"
  ],
  storage: [
    "A C++ image tile is a built-in array with # scanlines and # pixels per scanline. A pixel occupies # bytes. What is the size of the array in bytes?",
    "In C++, the local declaration Sample block[#][#] creates an array. If sizeof(Sample) is #, what value does sizeof(block) yield?",
    "A C++ program stores # frames of # readings each in a contiguous rectangular array. Each reading takes # bytes. How many bytes does the array occupy without any external metadata?"
  ],
  reference: [
    "In C++, int credits starts at #. A function receives credits by non-const reference on each of # calls and adds # to its parameter each time. What is credits after the calls?",
    "A C++ program initializes int score to # and binds int& current to score. It runs current += bonus exactly # times, with bonus fixed at #. What value does score end up holding?",
    "In a C++ test, int pending is initialized to #. The test calls enqueue(pending) # times. The function takes an int& and increments the referenced value by # per call. What does the test read from pending?"
  ],
  pages: [
    "The kernel uses pages of # bytes. A new stack starts at a page boundary and spans # bytes, excluding guard pages. How many pages cover the stack itself?",
    "On a system with # bytes per page, a file mapping starts at a page boundary and includes # consecutive bytes. How many different pages contain mapped data?",
    "An allocator manages pages of # bytes. What is the smallest number of pages it can assign to a page-aligned request for # bytes with no overhead?"
  ],
  tlb: [
    "A processor spends # ns checking the TLB before accessing RAM, which takes # ns per read. TLB hits account for #% of loads. A miss uses a single-level page table in RAM. With no data cache, overlap or faults, what is the average load time in ns?",
    "A TLB search costs # ns and reading a word from memory costs # ns. The translation is cached for #% of requests. Misses require a lookup in a single-level page table in memory. Every data word comes from memory. With serial operations and resident pages, what is the mean read time in ns?",
    "A machine takes # ns to probe the TLB and # ns to read RAM. The TLB hit rate is #%. It has a single-level page table in RAM and no data cache. All pages are resident and accesses never overlap. How many ns does a word load take on average?"
  ],
  roundRobin: [
    "A single core uses round robin with a quantum of # ms. A compiler needs # ms of CPU time and a linker needs # ms. Both are ready together and the compiler starts. They run without blocking or switching overhead. How many ms elapse before the compiler finishes?",
    "With a # ms time slice, a round-robin dispatcher starts job R, which needs # ms, ahead of job S, which needs # ms. These are the only jobs on the core and both stay ready until done. Dispatch is free. What is R's elapsed completion time in ms?",
    "A round-robin queue has a quantum of # ms. It opens with a parser requiring # ms of processing followed by an encoder requiring # ms. The CPU has no other work, interruptions or switching costs. How many ms pass from the parser's first dispatch to its completion?"
  ],
  semaphore: [
    "A counting semaphore shows # free permits. A producer posts # more and consumers successfully claim #. With no other activity, how many permits remain available?",
    "The initial count of a semaphore is #. Its log contains # calls to signal followed by # calls to wait, all completed successfully. What is the count at the end?",
    "An unbounded counting semaphore begins with # tokens. Workers return # tokens to the pool and then take # tokens from it. How many tokens are free after these operations?"
  ],
  cache: [
    "A processor has a direct-mapped cache with # lines and # bytes per line. Which zero-based line index is selected by a load from decimal byte address #?",
    "A direct-mapped cache provides # slots, each holding a block of # bytes. For a store to byte address # in decimal, what is the cache index if slots are numbered from zero?",
    "A memory trace comes from a direct-mapped cache containing # lines. Its block size is # bytes. Which line, counting from zero, must hold the byte at decimal address # when it is cached?"
  ],
  tree: [
    "A binary decision tree fills every position on each of its # levels, including the root level. How many nodes are present, counting leaves as well?",
    "A perfect binary tree has # rows when drawn with the root alone in the top row. How many nodes does the drawing contain?",
    "In a perfect binary search tree, every path from root to leaf visits # nodes including its endpoints. How many keys are stored if each node holds a single key?"
  ],
  graph: [
    "A mesh has # routers, each cabled directly to # different peers. Cables work in both directions and no pair has duplicate cables. How many cables does the mesh use?",
    "A league has # teams. Each plays # different opponents and no pair plays twice. How many games take place?",
    "In a simple undirected graph of # vertices, every vertex has degree #. How many edges would appear in a list containing each edge once?"
  ],
  upper: [
    "An ascending price list has # entries below a target price, # at that price and # above it. What zero-based index points to the first price above the target?",
    "A time-ordered log contains # events before noon, # at noon and # after noon. With offsets starting at zero, what is the offset of the earliest event strictly after noon?",
    "A vector sorted from smallest to largest contains # numbers less than v, # equal to v and # greater than v. At what zero-based index should another v be inserted to follow every existing v?"
  ],
  ring: [
    "A full circular buffer of # slots has its oldest packet at slot #. A reader removes # packets in FIFO order. Which slot now holds the oldest packet if slot numbers increase from zero and wrap around?",
    "A playback queue fills all # positions of a ring. Its next frame sits at index #. After # frames play and leave the queue, what is the next read index? Indices start at zero and advance forward with wraparound.",
    "A device fills a ring of # descriptors and starts processing at slot #. It consumes # descriptors in increasing slot order, wrapping back to zero after the last slot. Which slot will it process next?"
  ],
  merge: [
    "A merge reads sorted runs of # and # distinct keys, all different across the runs. It compares the front keys and takes the smaller until a run is empty. What is the greatest possible number of key comparisons?",
    "An index builder merges a sorted block of # identifiers with another of # identifiers. No identifiers repeat. It compares the current heads, emits the smaller, and appends any remaining tail directly. How many identifier comparisons can it make in the worst case?",
    "Sorted queues hold # and # unique priorities with no ties between queues. The lower front priority leaves after each comparison until either queue empties. What is the maximum number of priority comparisons?"
  ],
  roles: [
    "A festival has # applicants for # distinct speaking slots. Each slot goes to a different applicant. How many possible schedules fill every slot?",
    "A race has # entrants and awards # ranked prizes. There are no ties and each entrant can win at most a single prize. How many possible lists of prize winners are there in rank order?",
    "An editor has # photographs and # individually labelled spaces on a page. Each space must contain a different photograph. How many layouts are possible?"
  ],
  committee: [
    "A club has # members and needs a delegation of # people. The number of members already guaranteed a place is #. How many different delegations are possible if only membership matters?",
    "A museum owns # distinct prints. An exhibition will include exactly # of them. The curator has already chosen # of those prints. How many final selections can the museum make, ignoring display order?",
    "A catalogue offers # optional modules. A bundle contains # distinct modules, of which # have already been specified by the buyer. How many different sets of modules can complete the order?"
  ],
  colours: [
    "A box holds # oak pieces and # pine pieces. A pair of distinct pieces is chosen uniformly at random. In lowest terms, what is the numerator of the probability that the woods differ?",
    "A deck consists of # sun cards and # moon cards. A player draws a pair uniformly without replacement. What numerator appears when the probability of drawing both symbols is reduced to lowest terms?",
    "A basket contains # pears and # apples. A shopper picks a uniformly random pair without replacement. What is the numerator of the chance of a mixed pair when expressed as a fraction in simplest form?"
  ],
  conditional: [
    "At a campus, # students study both music and drama, # study music alone, # study drama alone and # study neither. What percentage of music students also study drama?",
    "A survey records # subscribers to both the newsletter and the podcast, # to the newsletter alone, # to the podcast alone and # to neither. Among newsletter subscribers, what percentage subscribe to the podcast?",
    "A warehouse lists # devices with both Wi-Fi and Bluetooth, # with Wi-Fi alone, # with Bluetooth alone and # with neither. If a Wi-Fi device is chosen uniformly, what is the probability in percent that it has Bluetooth?"
  ],
  workforce: [
    "A render farm uses # identical machines to finish a film in # hours. How many hours would # such machines need if the workload could be divided perfectly with no overhead?",
    "A harvest takes # pickers # hours. With # equally fast pickers working from the start at the same individual rate and sharing the work evenly, how many hours would the harvest take?",
    "A divisible processing job runs on # cores for # hours. How many hours would it take on # identical cores if performance scaled perfectly?"
  ],
  sqlCount: [
    "The SQL table invoices contains # entries. Exactly # have NULL in the paid_at field. What number does SELECT COUNT(paid_at) FROM invoices return?",
    "Of the # rows in deliveries, # contain a NULL tracking_code. Other codes can repeat. What is the result of SELECT COUNT(tracking_code) FROM deliveries?",
    "The table measurements has # rows and the temperature column is NULL in exactly # of them. What value does SELECT COUNT(temperature) FROM measurements produce?"
  ],
  inner: [
    "The SQL table visits has # rows and sales has # rows. All rows share the same non-NULL shop_id. How many rows does SELECT * FROM visits INNER JOIN sales ON visits.shop_id = sales.shop_id return?",
    "A database holds # registrations and # sessions, all for the same non-NULL event code. An inner join pairs registrations with sessions on event code. How many result rows appear without DISTINCT?",
    "Every row in red and blue has the same non-NULL value of k. The tables contain # and # rows respectively. What number does SELECT COUNT(*) FROM red JOIN blue ON red.k = blue.k return?"
  ],
  outer: [
    "A region code appears on # shipment rows and # depot rows. The remaining # shipment rows have no matching depot. The shared code is non-NULL. How many rows does a SQL left join from shipments to depots on region code produce, counting duplicates?",
    "In table L, # records carry the same non-NULL batch value as all # records in R. Another # records in L have no match. These are all the data. What is SELECT COUNT(*) FROM L LEFT JOIN R ON L.batch = R.batch?",
    "For a SQL left outer join of orders to offers on city, # orders and # offers share the same non-NULL city. The other # orders match no offers. How many rows appear before any grouping or duplicate removal?"
  ],
  having: [
    "The table tickets covers # projects with # tickets each and # other projects with # tickets each. Each ticket occupies a row. How many rows does SELECT project FROM tickets GROUP BY project HAVING COUNT(*) >= # return?",
    "A SQL query groups all log entries by host. There are # hosts with # entries each and # with # entries each. How many groups remain after HAVING COUNT(*) >= #?",
    "In a table of sales, # stores have # rows apiece and the other # stores have # rows apiece. A query returns each store whose row count is at least #. How many rows are in the result?"
  ],
  pagination: [
    "A SQL query matches # orders. The client skips # rows of that ordered result and requests the next page with a limit of # rows. How many rows does it receive?",
    "A report contains # rows before SQL pagination. It ends with OFFSET # ROWS FETCH NEXT # ROWS ONLY. How many rows are displayed?",
    "A search produces # records in a fixed order. The SQL request sets the offset to # and the maximum page size to #. How many records are returned?"
  ]
};

const B = {
  roles: [
    "A conference has # volunteers and # named committee offices to fill. Each office goes to a different volunteer. How many allocations are possible?",
    "A director can cast # actors in # different speaking roles. Each actor may play at most one role. In how many ways can all the roles be cast?",
    "A school can send any of # runners to fill # consecutive relay legs. Nobody may run twice. How many different running orders fill all the legs?"
  ],
  multiset: [
    "A display uses # white lights, # amber lights and # blue lights in a straight line. Lights of the same colour are interchangeable. How many distinct patterns use them all?",
    "A message contains only # letters P, # letters Q and # letters R. How many different strings have exactly this composition?",
    "A drum machine plays # bass hits, # snare hits and # cymbal hits in sequence. Hits of the same kind sound identical. How many distinct sequences contain all the hits?"
  ],
  committee: [
    "From # distinct books, a teacher selects # titles for a reading list. The number of compulsory titles in the collection is #. How many sets include every compulsory title?",
    "A company has # eligible staff and will send # of them to a retreat. It has already confirmed # attendees from this pool. How many final groups are possible with no assigned roles?",
    "Of # registered players, # will join a squad. The coach has reserved places for a specific group of size # within the pool. How many different squads can include that entire group?"
  ],
  circle: [
    "A round table seats # different guests. Seating plans that differ only by a rotation count as the same, and reversed orders count separately. How many plans are possible?",
    "A carousel cycles through # different slides. There is no designated starting slide, and the direction of playback matters. How many different cyclic orders are there?",
    "A designer places # distinct motifs around an unmarked dial. Rotating the dial leaves the design unchanged, while reflection gives a different design. How many designs can use all the motifs?"
  ],
  colours: [
    "A drawer holds # green pens and # purple pens. A uniformly chosen pair is taken without replacement. What is the numerator of the reduced fraction for the chance that the pens differ in colour?",
    "An urn contains # square tiles and # round tiles. A random pair of distinct tiles is equally likely to be any pair. What is the numerator of the probability that both shapes appear, in lowest terms?",
    "A queue holds # local requests and # remote requests. A scheduler chooses a pair uniformly without replacement. What is the numerator of the probability that their origins differ when the fraction is fully reduced?"
  ],
  singleSuccess: [
    "A courier makes # independent deliveries. Each has a #% chance of arriving early. What is the probability in percent that exactly one delivery arrives early?",
    "A transmitter sends # messages independently. Each has a #% chance of being lost. What percentage chance is there of losing exactly one message?",
    "An athlete takes # independent shots with a #% chance of scoring on each. What is the chance, as a percentage, of scoring exactly once?"
  ],
  union: [
    "A gallery surveyed # visitors. Of them, # saw the sculpture exhibit, # saw the photo exhibit and # saw both. What percentage visited at least one of these exhibits?",
    "A site has # accounts. Email alerts are enabled on # accounts and push alerts on # accounts, with # using both. What percentage have email alerts, push alerts or both enabled?",
    "Of # parcels, # carry a fragile label, # need a signature and # meet both conditions. What is the probability in percent that a uniformly selected parcel meets at least one condition?"
  ],
  conditional: [
    "A cafe sold drinks to # customers who ordered both tea and coffee, # who ordered only tea, # who ordered only coffee and # who ordered neither. What percentage of tea customers also bought coffee?",
    "In a fleet, # vans have both air conditioning and navigation, # have air conditioning only, # have navigation only and # have neither. Among vans with air conditioning, what percentage have navigation?",
    "A poll found # people who cycle and swim, # who only cycle, # who only swim and # who do neither. A cyclist is picked uniformly from the poll. What is the chance in percent that this person swims?"
  ],
  expectation: [
    "A promoter distributes # vouchers. Each voucher has a #% probability of being redeemed. What is the expected number of redemptions?",
    "A mail service handles # parcels, each with a #% chance of taking an express route. How many parcels are expected to take that route?",
    "A greenhouse plants # seeds. Each seed germinates with probability #%. What is the expected number of seedlings?"
  ],
  parallelRate: [
    "North and south pumps deliver # and # litres per hour respectively. They run together at constant rates. How many hours will they take to deliver a total of # litres?",
    "A scanning station digitizes # pages per hour and another digitizes # pages per hour. Both stay busy from start to finish on separate pages. How many hours does a batch of # pages require?",
    "A packing line seals # cartons per hour while a second line seals # per hour. They start together and both run at full speed throughout. How many hours until they have sealed # cartons altogether?"
  ],
  workforce: [
    "A field takes # identical harvesters # hours to clear. How many hours would # harvesters take if they split the work evenly and maintained the same individual rate?",
    "An archive migration takes # identical servers # hours. Under perfect scaling and with no setup time, how many hours will # servers need for the same migration?",
    "A workshop uses # identical presses to complete a divisible order in # hours. If # presses operate at the same rate per press from the outset, how long will the order take in hours?"
  ],
  faster: [
    "A train covered a route in # minutes at constant speed. After an upgrade its speed rises by #% throughout the route. How many minutes does the same trip take now?",
    "A full backup previously took # minutes. The sustained transfer rate has increased by #%. For the same data volume and no other delays, how many minutes will the backup take?",
    "A mill normally spends # minutes grinding a batch. Its output per minute improves by #%. How many minutes are now required to grind the same amount?"
  ],
  handoff: [
    "A lab must inspect # samples. An analyst checks # samples per hour for # hours and leaves. A colleague then works alone at # samples per hour. How many hours does the colleague spend finishing the batch?",
    "A team plans to paint # metres of fencing. A morning crew paints # metres per hour for # hours. A fresh crew takes over at # metres per hour. How many hours does the fresh crew work?",
    "A store receives # boxes. A clerk unpacks # boxes per hour for # hours before handing the rest to another clerk who unpacks # per hour. How many hours does the replacement need?"
  ],
  reservoir: [
    "A silo has room for # tonnes and contains # tonnes of grain. Grain arrives at # tonnes per hour while trucks remove # tonnes per hour. At these steady rates, how many hours until the silo is full?",
    "A cistern holds up to # litres and starts with # litres. A pipe supplies # litres per hour while irrigation uses # litres per hour continuously. How many hours does it take to reach capacity?",
    "A disk has a capacity of # GB with # GB already used. A recorder writes # GB per hour while a cleanup service continuously frees # GB per hour. How many hours before the disk fills?"
  ],
  pages: [
    "A virtual memory page contains # bytes. A page-aligned image occupies # consecutive bytes. What is the minimum page count needed to hold the image?",
    "A process uses # bytes per page. Starting on a page boundary, it reads a contiguous region of # bytes. How many distinct pages does the read touch?",
    "A storage engine uses fixed pages of # bytes with no headers. A new file begins on a fresh page and contains # bytes. What is the smallest number of pages that can contain the file?"
  ],
  tlb: [
    "A load first checks a TLB in # ns. Main memory needs # ns per access. The TLB supplies #% of translations. A single-level page table resides in main memory, as does all requested data. Assume no overlap, faults or data cache. What is the average load latency in ns?",
    "A processor with no data cache checks translations in a TLB costing # ns per lookup. RAM takes # ns per access and the TLB hits #%. A miss consults a single-level table in RAM. All pages are present and operations run in sequence. What is the mean time in ns to fetch a word?",
    "An architecture simulator charges # ns per TLB probe and # ns per memory read. Its TLB hit ratio is #%. The page table has a single level in memory. All loads fetch data from memory and there are no faults or concurrent accesses. What is the expected duration of a load in ns?"
  ],
  roundRobin: [
    "The CPU schedules ready tasks in round-robin order with # ms per turn. Task M needs # ms of CPU work and N needs # ms. They arrive together with M first. Neither blocks, no other task runs and dispatch is free. How many ms after arrival does M finish?",
    "A single processor gives each job up to # ms per round-robin turn. Its initial queue holds a scan needing # ms and a sort needing # ms, in that order. There are no new arrivals, waits or switching delays. How many ms elapse before the scan is done?",
    "A round-robin scheduler uses # ms slices. Threads P and Q start ready with CPU bursts of # ms and # ms respectively. P is dispatched first. The core has no other work and switching costs nothing. What is P's turnaround time in ms?"
  ],
  semaphore: [
    "A counting semaphore begins at #. The only activity is # successful releases followed by # successful acquisitions, each for a single permit. What count does it show now?",
    "A semaphore starts with # available permits. Threads complete # post operations and subsequently # wait operations. Nothing else touches it. How many permits are left?",
    "A service tracks free connections with a counting semaphore initialized to #. Clients give back # connections before other clients check out #. What is the new number of free connections?"
  ],
  cache: [
    "A direct-mapped cache has # entries with payloads of # bytes each. Where does decimal byte address # map? Give the zero-based entry number.",
    "A system uses a direct-mapped cache of # lines with blocks of # bytes. A program reads from byte address # in decimal. What line index receives the block, counting from zero?",
    "A direct-mapped cache is organized as # slots of # data bytes each. What is the zero-based cache slot for a memory request at decimal byte address #?"
  ],
  tree: [
    "A perfect binary tournament tree has # levels, including the top match and the bottom row of entrants. How many nodes are there in total?",
    "A binary tree occupies # levels with the root on the first. Every level is filled to capacity. What is the total number of nodes?",
    "A perfect binary tree spans # levels from the root through the leaves, inclusive. How many nodes does a traversal visit if it visits each node once?"
  ],
  graph: [
    "At an exchange, # people each trade cards with # different partners. Every pair trades at most once. How many trades take place in all?",
    "A campus has # buildings, each connected by direct walkways to # other buildings. Each walkway is bidirectional and no pair has multiple walkways. How many walkways are there?",
    "A club has # members. Every member has exactly # friends in the club. Friendship is mutual. How many distinct pairs of friends belong to the club?"
  ],
  upper: [
    "An ascending list has # ratings below a threshold, # exactly at it and # beyond it. What is the zero-based position of the first rating that exceeds the threshold?",
    "A sorted run contains # keys smaller than k, # copies of k and # larger keys, in that order. Which zero-based position is immediately past the last k?",
    "An array in nondecreasing order holds # readings under the limit, # on the limit and # over it. What zero-based index starts the over-limit readings?"
  ],
  ring: [
    "A printer queue occupies all # cells of a circular array. The next job is at cell #. Printing removes # jobs from the head. Which cell is next if numbering starts at zero and increases with wraparound?",
    "A full ring buffer has capacity # and its read cursor points to index #. Each read removes the current entry and advances the cursor forward with wraparound. What is the zero-based cursor index after # reads?",
    "A sensor log uses # slots arranged in a circle, all occupied. The oldest reading is at slot #. A process discards the oldest # readings. Which zero-based slot is oldest now if the order runs upward and wraps?"
  ],
  division: [
    "In modern C++, an int holds # and is divided by the positive int # using the built-in / operator. What integer result does the expression produce?",
    "A modern C++ routine returns x / y with both parameters of type int. Its caller passes # for x and # for y. What value does the caller receive?",
    "In modern C++, what value is assigned to the signed integer result by the declaration int result = (#) / #?"
  ],
  bitSet: [
    "An unsigned option mask initially reads #. A user turns on option # while preserving all other options. Option numbers are bit positions starting at zero on the right. What decimal value will the mask show?",
    "A controller reports decimal flags #. Its next operation forces bit # high and leaves all other bits alone. The least significant bit has index zero. What unsigned decimal value results?",
    "A program loads the unsigned word #, then enables bit # without changing any other bit. Bit indices increase from zero at the low end. What decimal word does it save?"
  ],
  loop: [
    "A sampler starts at frame # and takes a sample while the frame number is below #. It then advances by # frames after each sample. How many samples does it take?",
    "A loop initializes a counter to #. Before each pass it tests whether the counter is less than #. It adds # at the end of every pass and stops when the test fails. How many passes run?",
    "A scanner first checks position #. It visits only positions strictly below # and moves forward by # after each check. How many positions does it check?"
  ],
  storage: [
    "A C++ matrix stores # rows of # cells as a built-in array. Each cell occupies # bytes. What byte count does sizeof yield for the entire matrix?",
    "In C++, a local array has type Pixel[#][#]. Each Pixel object takes # bytes. What is the size of the array in bytes?",
    "A C++ decoder reserves a contiguous array for # channels and # samples per channel. If each sample uses # bytes and the array has no extra padding, how many bytes are reserved?"
  ],
  reference: [
    "A C++ program sets int stock to #. It passes stock as an int& to a restocking function # times. Each call adds # to the parameter. What is the final stock value?",
    "In C++, int counter initially holds #. A reference int& r is bound to counter. A loop executes # times, adding # to r on every pass. What does counter hold when the loop ends?",
    "A C++ test starts with an integer total of # and calls adjust(total) # times. The parameter is an int& and the function increases it by # per call. What is total at the end?"
  ]
};

const X = {
  graph: [
    "A network of # switches uses bidirectional fibre links. Each switch has a link to each of # distinct neighbours, with no parallel links. How many links were installed?",
    "At a workshop, # participants each have a private meeting with # different partners. No pair meets twice. How many meetings are scheduled?",
    "A puzzle board has # points. Each point is joined by an undirected segment to # other points, and each pair is joined at most once. How many segments are on the board?"
  ],
  workforce: [
    "A digitization project uses # identical scanners for # hours. How many hours would # scanners need for the same project assuming equal loads, constant individual speeds and no setup time?",
    "A nursery employs # gardeners for # hours to plant a field. With the work divided evenly among # gardeners at the same individual pace, how many hours would planting take?",
    "A data conversion takes # identical workers # hours. The same work can be shared perfectly among # workers with no coordination cost. How many hours will that take at the original rate per worker?"
  ],
  pages: [
    "A system assigns memory in pages of # bytes. A process needs a page-aligned heap segment of # bytes with no bookkeeping overhead. How many pages must it obtain at minimum?",
    "A loader uses pages holding # bytes apiece. A program section starts at a page boundary and contains # consecutive bytes. How many pages does the section occupy?",
    "A machine uses # bytes per memory page. An application reserves a contiguous page-aligned scratch area of # bytes. How many distinct pages are needed for the area alone?"
  ],
  loop: [
    "A probe starts with a cursor at #. While its position is less than #, it records a reading and moves ahead by #. How many readings does it record?",
    "A counter begins at #. A routine exits whenever the counter is at least #, otherwise it emits a packet, increases the counter by # and repeats the test. How many packets does it emit?",
    "An animation first displays frame #. It displays frames only while their indices are strictly below #, advancing by # after each display. How many frames are shown?"
  ],
  merge: [
    "Sorted streams contain # and # tickets with globally distinct timestamps. A merge compares the leading timestamps and emits the earlier ticket until either stream is empty. What is the worst-case number of timestamp comparisons?",
    "A merge receives # sorted names from one list and # from another. All names are distinct. It repeatedly compares the leading names, takes the earlier name alphabetically and copies leftovers directly. What is the largest possible comparison count?",
    "A routine combines sorted arrays of lengths # and # whose keys are all different. It compares the first remaining keys, removes the smaller, and stops comparing when an array empties. At most how many key comparisons can it perform?"
  ],
  hamming: [
    "A memory word carries # information bits. A binary Hamming code must correct any single-bit error, including an error in a check bit. Without a separate overall parity bit, what is the minimum number of check bits needed?",
    "A link sends # payload bits in each binary Hamming codeword. The receiver must correct a single erroneous bit anywhere in the word. What is the fewest check bits the encoder can add if no overall parity bit is used?",
    "A controller protects # data bits per block with a binary Hamming code for single-error correction. It omits the extra overall parity bit. What is the smallest possible number of redundant bits per block?"
  ]
};

const Y = {
  sqlCount: [
    "A database table named rentals has # rows. The return_date field is NULL in # rows and dates may repeat. What value does SELECT COUNT(return_date) FROM rentals return?",
    "The SQL table exams contains # records, of which # have a NULL mark. Some students share the same mark. What is the result of SELECT COUNT(mark) FROM exams?",
    "Among # rows of the parcels table, # have NULL in the weight column. Some known weights are identical. What number does SELECT COUNT(weight) FROM parcels produce?"
  ],
  roles: [
    "A production team can choose among # presenters to host # separately scheduled episodes. Each episode needs a different presenter. How many ways can the team assign the hosts?",
    "A company has # couriers available to cover # named routes. Each route needs a different courier. How many complete assignments are possible?",
    "A curator has # distinct paintings for # numbered display spaces. Each space must hold a different painting. How many arrangements can the curator make?"
  ],
  expectation: [
    "A factory checks # units independently. Each unit passes inspection with probability #%. What is the expected number of units that pass?",
    "A service receives # independent requests. Each request has a #% chance of being answered from cache. What is the expected number answered from cache?",
    "A survey team sends # invitations. Each recipient responds independently with probability #%. How many responses should the team expect on average?"
  ],
  committee: [
    "A company has # eligible mentors and needs a group of # for a workshop. The number already confirmed from this pool is #. How many distinct groups can attend if everyone confirmed must be included?",
    "From # available exhibits, a gallery chooses # for a loan. The borrower has already specified # of the exhibits in the collection. How many unordered selections satisfy the request?",
    "A jury pool contains # people. A panel of # different people must include a preselected subset of the pool of size #. How many different panels are possible if seating order is irrelevant?"
  ],
  parallelRate: [
    "A workshop has benches that assemble # and # kits per hour respectively. Both start together and work at full capacity until # kits are finished in total. How many hours do they work?",
    "A pair of inspectors clear # and # cases per hour respectively. They handle separate cases and both stay busy until all # cases are closed. How many hours does the review take?",
    "A pump supplies # litres per hour and another supplies # litres per hour. Both run continuously from the same start time. How many hours do they need to supply # litres together?"
  ],
  avl: [
    "An AVL tree has height # when measured in edges on the longest path from the root to a leaf. What is the smallest number of nodes it can contain?",
    "The deepest leaf in an AVL search tree is # edges from the root. What is the minimum possible node count, including the root?",
    "An index stores a distinct key at each node of an AVL tree. Its longest root-to-leaf path spans # edges. What is the fewest keys this index can hold?"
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
    let pos = 0;
    const prompt = templates[topic][round].replaceAll('#', () => a[pos++]);
    if (pos !== a.length) throw new Error('Question data and stem disagree');
    const key = topic + '/' + a.join(',');
    if (seen.has(key)) return null;
    seen.add(key);
    return { prompt, a, expected, choices };
  });
  if (remaining.size) throw new Error('Missing source topics');
  return result;
}

// Replay the earlier draws so callers can request any round independently.
// Discard a draw if a topic would reuse a numeric instance in this series.
export function sealedQuiz(seed, round) {
  if (!Number.isInteger(round) || round < 0 || round > 2) throw new RangeError('Invalid quiz round');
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
