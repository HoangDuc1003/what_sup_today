import { mcq } from './mcq.mjs';
import { transfer } from './transfer.mjs';

// Each stem consumes its source data from left to right.
const S = {
  division: [
    "A modern C++ routine receives a signed error of # and an integer gain of #, both of type int. It returns error / gain. Which integer does it return?",
    "In modern C++, an int called displacement holds #. The program prints displacement / # using the built-in integer operator. Which value is printed?",
    "In a modern C++ debugger, a signed int called offset is # and a signed int called unit is #. What is the value of the integer expression offset / unit?"
  ],
  bitSet: [
    "The decimal reading of an unsigned alarm register is #. An incoming event turns on the alarm at bit # and leaves the other alarms alone. If the rightmost bit has index zero, what decimal reading follows?",
    "A set of enabled functions is encoded in an unsigned word of value #. A request enables function # while retaining all existing settings. The least significant bit represents function zero. What decimal value represents the updated set?",
    "A test harness reads # in decimal from a bit field. It forces bit # on without touching the remaining bits. Counting positions from zero at the low end, what unsigned decimal value is now in the field?"
  ],
  loop: [
    "A signal processor takes a reading at sample index #. It accepts only indices strictly below # and jumps ahead by # positions after taking each reading. How many readings does it take?",
    "A cursor begins on line #. As long as the line number is smaller than #, a formatter highlights the line and advances by # lines. How many lines get highlighted?",
    "A test starts an integer counter at #. Before each trial it checks that the counter is below #. A completed trial raises it by # and the first failed check ends the test. How many trials complete?"
  ],
  storage: [
    "A C++ function defines a local array of type Slot[#][#]. Each Slot has size # bytes, including any internal padding. What value does sizeof give for the entire array?",
    "A graphics library stores # rows of # colours each in a built-in C++ array. With # bytes per colour, what byte count does the array occupy?",
    "A rectangular C++ array stores data for # stations with # observations per station. Each observation is an object of size # bytes. How many bytes are occupied by all array elements together?"
  ],
  reference: [
    "In a C++ program, an int named mileage is initialized to #. A function accepts mileage by int& on # consecutive calls. Each call raises the parameter by #. What does the caller read from mileage at the end?",
    "A C++ function creates an int named reserve with initial value # and binds an int& named spare to it. The function runs a loop # times, adding # to spare on each pass. What is reserve after the loop?",
    "A C++ caller sets int sum to # and makes # calls to addCredit(sum). The sole parameter has type int& and the function adds # to that parameter per call. What is the caller's final sum?"
  ],
  pages: [
    "An application requests virtual pages containing # bytes each. It will store a contiguous log of # bytes starting at the beginning of a page. How many pages are sufficient at minimum?",
    "A page has # usable bytes. A loader copies # bytes into a new mapping starting exactly at a page boundary. How many pages receive part of the copy?",
    "The operating system manages # bytes in each page. A memory region begins at a page boundary and uses # bytes. How many separate pages contain bytes of the region?"
  ],
  tlb: [
    "An emulator spends # ns searching a TLB and # ns on each memory read. Its TLB hit rate is #%. A single-level page table is held in memory. All pages are resident and every data read accesses memory. Without overlap, what is the average time in ns to read a word?",
    "A translation cache called the TLB takes # ns to consult before a RAM access costing # ns. Translations hit in the TLB on #% of requests. A miss consults a single-level page table in RAM. With no data cache, page faults or overlap, what is the average load time in ns?",
    "Every reference checks the TLB in # ns. Memory serves a read in # ns and the TLB supplies #% of translations. The machine has a single-level memory-resident page table, no data cache and no page faults. Operations run in sequence. What is the expected latency of a word read in ns?"
  ],
  roundRobin: [
    "A single processor assigns # ms round-robin slices. At startup an import needs # ms of CPU and an export needs # ms. The import goes first. Both stay ready, switching is free and the processor has no other jobs. How many ms will pass before the import finishes?",
    "A scheduler uses round robin with a # ms quantum. The initial queue on its only core consists of a compression job needing # ms followed by a copy job needing # ms. There is no later work, blocking or context switch cost. When does compression finish in ms from startup?",
    "A round-robin processor offers a maximum of # ms per turn. A compiler needing # ms and an analyser needing # ms arrive together, with the compiler first. With no competing work, I/O waits or dispatch delays, how many ms from arrival does the compiler need to finish?"
  ],
  semaphore: [
    "A task pool is controlled by a counting semaphore currently at #. The monitor sees # posts and then # successful waits. Each event concerns a single permit. What is the resulting count?",
    "A queue uses a counting semaphore to count free spaces. Initially # are free. Consumers release # spaces and producers then claim #. What number of spaces does the semaphore report now?",
    "A counting semaphore begins at #. Its entire history consists of # successful signal operations followed by # successful wait operations. How many permits are available after that history?"
  ],
  cache: [
    "A direct-mapped cache has space for # lines, with # bytes in a line. A load references decimal byte address #. What zero-based line number does the controller use?",
    "The data cache in a simulator is direct-mapped with # slots. Each slot stores a block of # bytes. When the simulated program touches decimal byte address #, which slot index is chosen, counting from zero?",
    "An address trace is replayed on a direct-mapped cache with # lines and a block size of # bytes. Which line contains decimal byte address # after a successful fetch? Number lines from zero."
  ],
  tree: [
    "A perfect binary tree has # tiers in its diagram, including the top tier with just the root. If every node is drawn as a dot, how many dots are in the diagram?",
    "A binary tree fills every available node position on its # levels. The level count includes the root and the bottom leaves. What is the total node count?",
    "An application allocates a record for every node of a perfect binary tree whose root-to-leaf paths visit # nodes each, including both ends. How many records does the application allocate?"
  ],
  graph: [
    "A conference has # delegates. Each holds a conversation with # different delegates, with at most a single conversation for any pair. How many pairwise conversations occur?",
    "A simulation uses # sites. Every site has a direct undirected connection to # distinct other sites. No connection is duplicated. How many connections must the simulation store?",
    "A regional network has # towns and exactly # neighbouring towns per town. Each neighbouring pair shares a single bidirectional road. How many such roads form the network?"
  ],
  upper: [
    "The sorted results of a race include # times faster than the target time, # exactly at the target and # slower. Times are ordered fastest first. Which zero-based position holds the first slower time?",
    "A log in chronological order has # records before a checkpoint, # stamped at the checkpoint and # after it. What zero-based index begins the records strictly after the checkpoint?",
    "A price index in ascending order contains # entries under a certain price, # equal to that price and # higher. What zero-based index would place another equal entry after the last existing equal entry?"
  ],
  ring: [
    "A circular buffer contains a full set of # work items. The current head index is #. A consumer takes # items from the head. What is the next zero-based index if the head advances in increasing order with wraparound?",
    "A full recording ring has # positions. Playback is about to read position # and will consume # recordings in succession. The cursor moves forward and wraps to zero. At which position does the cursor end up?",
    "A delivery system fills a circular FIFO with # jobs. The job due first occupies slot #. After the system removes # jobs from the front, which slot holds the next job? Slots advance from zero through the ring and wrap."
  ],
  merge: [
    "A library combines ordered catalogues with # and # titles. All titles differ. The merge compares the front titles and removes the earlier one, stopping comparisons when either catalogue empties. What is the highest possible number of title comparisons?",
    "A server merges timestamp queues of lengths # and #. Each queue is sorted and the timestamps are all unique. It compares the current fronts, sends the older timestamp and appends any leftover queue directly. What is the worst-case number of timestamp comparisons?",
    "A sorting step merges # sorted keys with another # sorted keys. There are no ties. At each step the smaller leading key wins the comparison and moves to output. Comparisons stop as soon as an input empties. What is the greatest possible number of comparisons?"
  ],
  roles: [
    "A publisher has # illustrators to design # individual book covers. Every cover needs a different illustrator. How many ways can the publisher assign all the covers?",
    "A festival has # musicians available for # individually scheduled opening performances. Each performance must feature a different musician. How many possible schedules are there?",
    "A scholarship program has # finalists and # prizes of different ranks. Each prize goes to a different finalist. How many ordered lists of recipients can the program publish?"
  ],
  committee: [
    "A curator has # artifacts to choose from for a loan of # items. The lender has already approved # specific artifacts that must be included. How many different sets can be loaned?",
    "A startup has # employees eligible to attend a seminar. It will send # of them, including a predetermined group of size # from the same staff. How many delegations qualify if participants have no assigned roles?",
    "A builder can choose from # different sensors for an array containing # different models. The design already requires # of the available models. How many different sets of sensor models fit the design?"
  ],
  colours: [
    "A snack box contains # oat biscuits and # rice biscuits. Two distinct biscuits are selected uniformly at random. When the probability of getting both types is reduced to lowest terms, what is its numerator?",
    "A lot contains # copper wires and # aluminium wires. A random pair is drawn without replacement with all pairs equally likely. What is the numerator of the simplest fraction for drawing different materials?",
    "A folder contains # landscape prints and # portrait prints. A pair of different prints is chosen uniformly. What is the numerator of the reduced probability of getting both orientations?"
  ],
  conditional: [
    "A transit survey counts # passengers who use the tram and ferry, # who use only the tram, # who use only the ferry and # who use neither. Among tram passengers, what percentage use the ferry?",
    "A club has # members enrolled in both drawing and pottery, # in drawing only, # in pottery only and # in neither. What percentage of those taking drawing also take pottery?",
    "A platform has # users with both email and chat enabled, # with email alone, # with chat alone and # with neither. Pick an email user uniformly at random. What is the probability in percent that chat is enabled too?"
  ],
  workforce: [
    "A design team renders a model on # equal machines in # hours. A new team has # machines of that same speed. With perfectly divisible work and no overhead, how many hours does the same render need?",
    "A printing job occupies # presses for # hours. If # presses work at the same individual speed from the start and the job divides perfectly, how many hours will the job take?",
    "A warehouse assigns # equally productive employees to a stock check and finishes in # hours. How many hours would # such employees need at the same rate if all work could be divided evenly?"
  ],
  sqlCount: [
    "An SQL table named payments has # rows. The cleared_at column is NULL in # of those rows. What number will SELECT COUNT(cleared_at) FROM payments return?",
    "Of # records in the books table, # have a NULL publisher. Some known publishers occur repeatedly. What does SELECT COUNT(publisher) FROM books yield?",
    "A tracking database stores # records in parcels. Exactly # have NULL in the column arrival. Which number is produced by SELECT COUNT(arrival) FROM parcels?"
  ],
  inner: [
    "A class code is shared by all # registrations and all # lectures in a database. That code is non-NULL. How many rows does an SQL inner join of registrations to lectures on class code produce if duplicates are preserved?",
    "The table requests has # rows and the table messages has # rows. Every row has the same non-NULL ticket_id. What does SELECT COUNT(*) FROM requests JOIN messages ON requests.ticket_id = messages.ticket_id return?",
    "All rows in stops and routes belong to the same non-NULL district. There are # stops and # routes. An SQL inner join matches rows on district without DISTINCT. How many output rows result?"
  ],
  outer: [
    "A database contains # members from one district and # events for that same district. The district code is non-NULL. The remaining # members have no events for their districts. An SQL left join retains members and matches on district. How many rows appear before duplicate removal?",
    "A warehouse ID occurs # times in stock and # times in pickups. This ID is non-NULL and the other # stock records have no matching pickup. How many rows does stock LEFT JOIN pickups on warehouse ID produce, counting duplicates?",
    "Tables C and D have # and # occurrences respectively of the same non-NULL code. The other # rows in C match no row in D. What number does SELECT COUNT(*) FROM C LEFT JOIN D ON C.code = D.code return?"
  ],
  having: [
    "A registration table has # sessions with # signups each and # more with # signups each. Each signup occupies one row. How many sessions remain after GROUP BY session_id HAVING COUNT(*) >= #?",
    "A query counts files per folder. There are # folders containing # files apiece and # other folders containing # files apiece. If only folders with at least # files appear and each appears once, how many rows does the query return?",
    "An SQL report groups comments by author. Exactly # authors wrote # comments each and all remaining # authors wrote # each. How many author groups satisfy HAVING COUNT(*) >= #?"
  ],
  pagination: [
    "An ordered search has # matches. The caller passes an SQL offset of # and asks for at most # rows. What is the number of rows on that page?",
    "A directory of # rows is sorted by name. Applying OFFSET # ROWS FETCH NEXT # ROWS ONLY to the query will return how many rows?",
    "A query finds # products. A page begins after the first # products in the ordered list and has space for # products. How many products does the page actually contain?"
  ]
};

const B = {
  roles: [
    "A kitchen can assign # chefs to # named cooking stations. Each station must be staffed by a different chef. How many ways can it staff all the stations?",
    "A panel has # participants available for # different speaking times. Every time slot needs a different participant. How many ways can the chair schedule the talks?",
    "A bicycle shop has # distinct bikes to lend to # named riders. Each rider gets a different bike. How many allocations serve every rider?"
  ],
  multiset: [
    "A sequence of keyboard inputs contains # taps of A, # taps of S and # taps of D. There are no other inputs. How many distinct sequences have exactly these counts?",
    "A shelf holds # identical black binders, # identical grey binders and # identical white binders in a row. How many different visible orders are possible?",
    "An artist lays # round beads, # square beads and # oval beads along a straight wire. Beads of each shape look alike. How many different linear patterns use all the beads?"
  ],
  committee: [
    "A reading group will pick from # available essays to make a set of #. The number of essays already designated as compulsory is #. How many sets include all the compulsory essays?",
    "A school has # teachers and needs # of them to attend a conference. The principal has already chosen # of the teachers who will attend. How many different final groups can the school send?",
    "A brewer selects # available ingredients as candidates for a recipe. The recipe must use # different ingredients including a fixed subset of size # from those candidates. How many ingredient sets are possible?"
  ],
  circle: [
    "A theatre arranges # performers in a circle with no fixed starting point. Rotations count as the same arrangement and reversed order counts separately. How many arrangements are there?",
    "A game table has # distinct tokens arranged around an unmarked circular track. Turning the whole track gives the same order, while reflecting the track changes the order. How many orders are possible?",
    "An audio loop cycles through # distinct clips exactly once per cycle. Cyclic shifts are equivalent and changing the direction gives a different order. How many distinct loops can be made?"
  ],
  colours: [
    "A drawer holds # brass keys and # iron keys. A pair is chosen uniformly without replacement. Express the probability of getting both metals as a fraction in lowest terms. What is the numerator?",
    "A display has # matte photographs and # glossy photographs. A visitor selects a uniformly random pair of distinct photographs. What is the numerator of the reduced fraction for the chance of different finishes?",
    "A purse contains # old coins and # new coins. Each pair of coins is equally likely to be drawn without replacement. What is the numerator in simplest terms for the probability that the pair includes both kinds?"
  ],
  singleSuccess: [
    "A bank reviews # independent requests. Each has a #% chance of approval. What is the chance in percent that exactly one receives approval?",
    "A grower plants # seeds that germinate independently, each with probability #%. As a percentage, how likely is it that exactly one germinates?",
    "A machine tests # components independently. The chance that each fails is #%. What is the probability of a single failure in the entire group, in percent?"
  ],
  union: [
    "Among # devices, # support voice input, # support touch input and # support both. What percentage support voice input or touch input or both?",
    "A library surveyed # patrons. It found # who read fiction, # who read history and # who read both. What percentage read at least one of these genres?",
    "A school has # pupils. Of them, # are in the choir, # play on a sports team and # do both. What is the probability in percent that a uniformly selected pupil belongs to the choir or a sports team or both?"
  ],
  conditional: [
    "A film club has # viewers who watch comedies and dramas, # who watch only comedies, # who watch only dramas and # who watch neither. What percentage of comedy viewers watch dramas?",
    "Surveyors found # households with cats and dogs, # with only cats, # with only dogs and # with neither. Of the households with cats, what percentage have dogs too?",
    "A software firm has # clients using both backup and search, # using backup alone, # using search alone and # using neither. Among backup clients, what percentage also use search?"
  ],
  expectation: [
    "A nursery has # saplings, each with a #% chance of flowering this year. What is the expected number that flower this year?",
    "A studio sends # invitations. Each has a #% probability of producing a booking. How many bookings are expected?",
    "A scanner reviews # sheets. The chance that any given sheet is marked for further review is #%. What is the expected number of marked sheets?"
  ],
  parallelRate: [
    "A ceramics workshop uses kilns that finish # and # tiles per hour respectively. Both run continuously at their stated rates. How many hours of simultaneous work produce # tiles altogether?",
    "A centre processes mail on lines handling # and # letters per hour. They start together and each works at capacity until the batch is finished. How many hours are needed for # letters?",
    "A pair of painters cover # and # square metres per hour respectively. Each works continuously on a different surface. How many hours do they work together to cover # square metres in all?"
  ],
  workforce: [
    "A warehouse uses # forklifts to move a shipment in # hours. How many hours would # equally fast forklifts need for the same shipment under perfect work sharing?",
    "A translation project is completed by # people in # hours. With # translators working at the same individual rate from the beginning and no overhead, how many hours does the evenly divided project take?",
    "A drilling job takes # identical machines # hours. If the same work splits evenly among # machines at the original rate per machine with no downtime, what is its duration in hours?"
  ],
  faster: [
    "A conveyor previously moved a load across a warehouse in # minutes. It now runs #% faster along the full route. How many minutes does the trip take?",
    "A machine processes a batch in # minutes. Its rate in items per minute rises by #%. How many minutes will a batch of the same size take now?",
    "A survey flight used to last # minutes at a fixed speed. A new aircraft flies the same route at a speed #% higher. What is its flight time in minutes?"
  ],
  handoff: [
    "A depot has # deliveries to log. An operator records # per hour for # hours. A relief operator records the remainder alone at # per hour. How many hours does the relief operator work?",
    "A farm needs # metres of fence repaired. A contractor completes # metres per hour for # hours and then leaves. A replacement works at # metres per hour. How many hours does the replacement spend finishing the fence?",
    "An order calls for # printed covers. The main press prints # per hour for # hours before stopping. A backup press finishes at # per hour. How many hours is the backup press in use?"
  ],
  reservoir: [
    "A pool has a capacity of # cubic metres and contains # cubic metres. A supply pipe delivers # cubic metres per hour and an outlet removes # cubic metres per hour continuously. How many hours remain until the pool is full?",
    "A hopper can store # kilograms and already holds # kilograms. Material arrives at # kilograms per hour and is used at # kilograms per hour. With constant rates, how many hours until the hopper reaches capacity?",
    "A recording system holds up to # GB and currently contains # GB. It receives # GB per hour while archiving removes # GB per hour. At these steady rates, how many hours does it take to fill?"
  ],
  pages: [
    "A computer uses memory pages of size # bytes. A file of # bytes is placed at a page boundary with no extra headers. How many pages does the file data span?",
    "A page contains # usable bytes. How many pages must a process reserve at minimum for a buffer of # bytes that begins at the first address on a page?",
    "A program uses a page size of # bytes and scans an array occupying # consecutive bytes. Its first byte is page-aligned. How many different pages must it visit?"
  ],
  tlb: [
    "A memory load starts with a # ns TLB lookup. Reading RAM takes # ns per word. The hit rate in the TLB is #%. Its single-level backing page table resides in RAM. All data reads access RAM. Assuming no overlap or page faults, what is the average time per load in ns?",
    "A processor searches the TLB in # ns, then uses main memory with a read time of # ns. The TLB hits on #% of translations. A miss uses a single-level page table in memory. With resident pages, serial reads and no data cache, what is the mean word access time in ns?",
    "A TLB probe lasts # ns and a memory access lasts # ns. The probability of a TLB hit is #%. The system stores a single-level page table and all requested data in memory. Ignoring page faults and assuming no overlapping operations or data cache, how many ns does a load take on average?"
  ],
  roundRobin: [
    "A round-robin processor permits # ms per turn. The initial ready jobs are a compiler with # ms of work followed by a profiler with # ms. No job blocks and no other work arrives. Switching is free. After how many ms does the compiler complete?",
    "A single CPU gives each ready process a round-robin quantum of # ms. K and L arrive together, requiring # and # ms of CPU time respectively. K runs first. There is no overhead, blocking or additional work. What is the time from K's arrival to its completion in ms?",
    "The system uses # ms round-robin slices on a single core. A sorting job requiring # ms starts before a ready lookup job requiring # ms. Neither job blocks or incurs switch time, and they are the only jobs. What is the elapsed time in ms until the sort completes?"
  ],
  semaphore: [
    "A monitoring tool reports # permits on a counting semaphore. A producer posts # permits, then a consumer successfully takes #. How many permits should the tool show afterward?",
    "A connection pool has # unused slots tracked by a semaphore. The service frees # slots before accepting # new connections, each using a slot. How many unused slots does the semaphore show now?",
    "The initial value of a counting semaphore is #. A log shows # calls to release followed by # calls to acquire. Each call succeeds for a single permit and the log is complete. What is the final semaphore value?"
  ],
  cache: [
    "A direct-mapped cache holds # lines. Each memory block contains # bytes. A register supplies decimal byte address # for a load. What zero-based cache line will be accessed?",
    "A processor's direct-mapped cache can hold # data blocks of # bytes apiece. Which slot is selected for decimal byte address # if the slot index starts at zero?",
    "A direct-mapped memory cache uses # entries with # bytes in each. A read requests the byte at decimal address #. Give the index of its entry using zero-based numbering."
  ],
  tree: [
    "A binary tree spans # levels from its root through its bottom level. Every level is full. How many nodes are contained in that tree?",
    "A visitor traverses a perfect binary tree with # levels, counting the root level. How many node visits does a traversal that visits each node exactly once make?",
    "A perfect binary tree contains # nodes on each path from its root to a leaf, including both endpoints. How many nodes belong to the tree as a whole?"
  ],
  graph: [
    "An association has # offices. Each office has a direct private line to # different offices. A line connects in both directions and there are no duplicates. How many lines does the association maintain?",
    "A meeting has # guests. Each guest exchanges contact details with # different guests. Each pair makes the exchange at most once. What is the total number of exchanges?",
    "A map has # villages, each joined directly to # other villages by footpaths. Each footpath works both ways with at most a single path per pair. How many direct footpaths are shown?"
  ],
  upper: [
    "A sorted table has # temperatures below a warning level, # equal to it and # higher. With the coldest at index zero, what index holds the first reading higher than the warning level?",
    "An ascending vector stores # keys smaller than a pivot, # matching keys and # larger keys. Where should an equal key be inserted to come just after all the matches? Give a zero-based index.",
    "A sequence sorted from low to high includes # values under a bound, # exactly on it and # over it. Which zero-based array index marks the start of the over-bound values?"
  ],
  ring: [
    "An input stream fills all # entries in a circular queue. Its next unread entry is at index #. Reading consumes # entries from the front. Which zero-based index is next if movement is forward with wraparound?",
    "A full ring of # packets has the first packet awaiting transmission in slot #. It sends # packets in FIFO order, advancing through increasing slot numbers and wrapping to zero. Which slot is due next?",
    "A circular queue is full with capacity #. Its current front lies at position #. After # successful dequeues, where is the front? Give the zero-based position for a queue that advances upward and wraps."
  ],
  division: [
    "In modern C++, a signed int total is # and the divisor, also an int, is #. What integer is assigned by quotient = total / divisor?",
    "A C++ program using modern signed integer division evaluates (#) / # with operands of type int. What value does it compute?",
    "A modern C++ method returns numerator / denominator. It receives the signed integer arguments # and # respectively. What is the method's integer result?"
  ],
  bitSet: [
    "A driver reads the unsigned decimal value # from its status word. It switches bit # on and leaves everything else intact. With bits numbered from zero at the least significant end, what number does the word now represent?",
    "A device controller holds an unsigned bit mask of # in decimal. A user enables the setting at position #. Other bits are preserved. Positions start at zero on the right. What decimal value is stored?",
    "An unsigned integer initially contains #. A routine sets the bit at index # to true and preserves the rest of the bits. Index zero is the low bit. What is the resulting integer in decimal?"
  ],
  loop: [
    "A timing loop begins with the counter at #. It executes a pass only if that counter is less than #, and adds # after each pass. How many passes occur?",
    "A script begins at column #. It reads columns strictly before column # at a stride of # columns, including its starting column. How many columns does it read?",
    "A sensor logs a reading at tick # and repeats while the current tick is strictly below #. The tick increases by # between readings. How many readings does it log in all?"
  ],
  storage: [
    "A local C++ array is declared as Packet buffer[#][#]. A Packet object occupies # bytes. What is sizeof(buffer) in bytes?",
    "A C++ application stores # layers of # elements each in a built-in array. An element takes # bytes. What is the total size in bytes of this array?",
    "A C++ engineer defines an array for # rows of # records each, laid out contiguously with # bytes per record. How many bytes does the array itself occupy?"
  ],
  reference: [
    "A C++ code path initializes int width to #. Its resize function takes width by non-const reference and is called # times. Each invocation increases the argument by #. What value does width hold afterward?",
    "In a C++ test, an int named size starts at # and an int& named handle refers to size. A loop performs # additions to handle, each of amount #. What does the test read from size now?",
    "A C++ account starts with an int balance of #. A helper takes balance as an int& on each of # calls. The helper adds # to the parameter each time. What balance remains with the caller?"
  ]
};

const X = {
  graph: [
    "An exhibition involves # galleries, each paired with # different galleries for shared events. Every pair hosts a single event. How many shared events are there in all?",
    "A data centre has # racks and each rack connects directly to # distinct other racks. The cables work in both directions without parallel connections. How many cables are used?",
    "A puzzle has # dots, each joined to # other dots by straight lines. No pair shares more than one line. How many lines join the dots?"
  ],
  workforce: [
    "A digitization run takes # document feeders # hours. How many hours would # feeders need for the same run if they are equally fast and share the work without overhead?",
    "A team of # proofreaders completes a collection in # hours. How long in hours would # proofreaders require if the collection divides evenly and everyone works at the same rate?",
    "An archive can be copied by # identical drives working for # hours. With perfect sharing of data and no overhead, how many hours would the copy take using # such drives?"
  ],
  pages: [
    "A virtual page has space for # bytes. A table starts at the beginning of a page and occupies # contiguous bytes. How many distinct pages contain a portion of the table?",
    "A system reserves memory in pages with # usable bytes apiece. The request is for a page-aligned region of # bytes. How many pages must the operating system provide at minimum?",
    "A server uses pages of # bytes. Its decoder scans a page-aligned input block of # bytes from start to finish. How many pages does it visit?"
  ],
  loop: [
    "A progress indicator begins at mark #. While the current mark is strictly below #, it flashes and then moves forward by # marks. How many flashes occur?",
    "An inspector visits shelf # first and proceeds while the shelf number is less than #. Each visit increases the shelf number by #. How many shelves does the inspector visit?",
    "A trace routine initializes its offset to #. As long as the offset remains below #, it writes a trace entry and increments the offset by #. What is the number of trace entries written?"
  ],
  merge: [
    "An event processor combines sorted feeds containing # and # timestamps. All timestamps are distinct. It compares the front timestamps and emits the earlier of them until either feed runs out. What is the greatest possible number of timestamp comparisons?",
    "A merge takes a sorted list of # names and a sorted list of # names. Every name is distinct. It compares the current heads, takes the earlier name in alphabetical order and copies any leftover names directly. What is the worst-case number of name comparisons?",
    "A sorter receives runs of # and # sorted entries with globally distinct keys. It compares the front entries and removes the smaller until a run empties. What is the maximum number of key comparisons before that happens?"
  ],
  hamming: [
    "A binary Hamming codeword contains # payload bits and must tolerate any single-bit error by correcting it. The format has no extra overall parity bit. How many Hamming check bits are required at minimum?",
    "A binary Hamming code protects a payload of # bits. The decoder must correct an error at any single position in the encoded block. What is the fewest check bits needed when overall parity is omitted?",
    "A designer wants single-error correction for a binary Hamming block that carries # information bits. The design excludes a separate overall parity bit. What is the minimum redundancy in check bits?"
  ]
};

const Y = {
  sqlCount: [
    "A table called goods has # rows. The supplier field is NULL in # rows, and other rows can share a supplier. Which number is produced by SELECT COUNT(supplier) FROM goods?",
    "The SQL table arrivals stores # shipments. There are # NULL entries in the receiver column and repeated names elsewhere in that column. What value does SELECT COUNT(receiver) FROM arrivals return?",
    "A survey table named feedback contains # responses. The rating column is NULL in # responses and some actual ratings occur several times. What is the output of SELECT COUNT(rating) FROM feedback?"
  ],
  roles: [
    "A production has # eligible actors for # different characters. Each character must be assigned to a different actor. How many complete assignments can the director make?",
    "A newsroom has # photographers and # named assignments. Any photographer can handle any assignment but cannot take multiple assignments. How many arrangements fill every assignment?",
    "A shelter has # volunteers interested in # distinct shifts. It must use a different volunteer for each shift. How many possible rosters cover all shifts?"
  ],
  expectation: [
    "A manufacturer packs # boxes. Each independently passes a weight check with probability #%. What is the expected number of boxes that pass?",
    "A clinic books # appointments. Each patient has an independent #% chance of arriving on time. How many punctual arrivals are expected?",
    "A network carries # independent messages. Each message has a #% probability of crossing a particular link. What is the expected number of messages crossing that link?"
  ],
  committee: [
    "A donor has # paintings available for a show. The show will feature # paintings, including a set of size # promised in advance from that collection. How many different selections satisfy the promise, ignoring order?",
    "From # eligible editors a journal chooses a board of #. The publisher has already appointed # of those editors to the board. How many final boards can retain those appointments if only membership matters?",
    "A chef can select from # desserts and needs a set of #. The number already requested by the customer from that menu is #. How many different sets can include all requested desserts?"
  ],
  parallelRate: [
    "A pair of copying stations process # and # disks per hour respectively. Both remain busy throughout an order for # disks. How many hours from the common start time will the order take?",
    "A plant has bottling lines with steady rates of # and # bottles per hour. They run at full capacity together until # bottles are ready. How many hours does the run last?",
    "A pair of sorters process # and # parcels per hour respectively. They work on separate parcels at full speed from start to finish. How many hours will it take to sort # parcels in all?"
  ],
  avl: [
    "A database uses an AVL search tree of height #. Height is measured by the number of edges from the root to a deepest leaf. What is the lowest possible node count?",
    "In an AVL tree the deepest leaf lies # edges below the root. At least how many nodes must the tree have, counting both internal nodes and leaves?",
    "An AVL index contains a record at each node. Its longest root-to-leaf path has # edges. What is the smallest number of records the index can store while keeping this height?"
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
    if (round < 7) return item;
    const { a, expected, choices } = item;
    let pos = 0;
    const prompt = templates[section][topic][round - 7].replaceAll('#', () => a[pos++]);
    if (pos !== a.length) throw new Error('Question data and stem disagree');
    return { prompt, a, expected, choices };
  });
  if (remaining.size) throw new Error('Missing source topic');
  return result;
}

export function reserveQuiz(seed, round) {
  if (!Number.isInteger(round) || round < 7 || round > 9) throw new RangeError('Invalid quiz round');
  let seen = new Set();
  // Replay the earlier forms so any reserve form can be requested first.
  for (let r = 0; r <= round; r++) {
    // Expire the oldest scalar instances only when the source domain is full.
    // AVL offers six possible heights, while the two perfect trees per round
    // share fourteen possible level counts.
    if (r >= 6) seen.delete([...seen].find(key => key.startsWith('avl/')));
    if (r >= 7) {
      const oldest = [...seen].filter(key => key.startsWith('tree/')).slice(0, 2);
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
