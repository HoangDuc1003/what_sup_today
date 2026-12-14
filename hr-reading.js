// Learner-facing decision cards. Deciding and explaining precedes any run.
// In each cue group, matching several synonyms still counts as a single clue.
const HrReading=(()=>{
  const more=[
    {at:"bits",id:"parity",title:"Phát hiện vị trí một bit sai",words:"parity correction information symbols hamming",
      rule:"Với n bit dữ liệu, r bit kiểm tra phải phân biệt n+r vị trí sai và một trường hợp nguyên vẹn. Tìm r nhỏ nhất có 2^r ≥ n+r+1. Giả sử tối đa một lỗi, không thêm bit chẵn lẻ toàn cục.",
      code:"if(a[0]<1 || a[0]>1000000000)return LLONG_MIN;\nll r=0; while((1LL<<r)<a[0]+r+1)++r; return r;",
      example:{a:[11],b:[],k:0,y:4}},
    {at:"cpprecall",id:"balanced",title:"Số nút tối thiểu của AVL",words:"avl height balance fewest minimum nodes",
      rule:"Đếm chiều cao theo cạnh. Để cây vừa cao h vừa ít nút, hai cây con phải cao h−1 và h−2. Lấy N(−1)=0, N(0)=1 và N(h)=1+N(h−1)+N(h−2).",
      code:"if(a[0]<0 || a[0]>89)return LLONG_MIN;\nll x=0,y=1; for(ll i=0;i<a[0];i++){ll z=x+y+1; x=y; y=z;} return y;",
      example:{a:[4],b:[],k:0,y:12}}
  ].map(c=>({...c,mode:"number",base:false,specific:[],markers:[]}));

  // Vietnamese reasoning, then independent clues in English. The last line
  // is a change of constraint to test whether the learner can reject a method.
  const programs={
    streak:[
      "Hai phép đo cùng vị trí phải gần nhau. Nếu một vị trí sai thì có được bù bằng vị trí khác không?",
      "Không. Mỗi cặp số được ghép sẵn theo vị trí. Điều kiện cao hơn hoặc thấp hơn nhiều nhất k chính là |a[i]−b[i]| ≤ k. Dấu bằng ở đây chỉ biên hợp lệ. Nó không ấn định số đoạn. Xét riêng từng vị trí, giữ độ dài đoạn hợp lệ kết thúc tại đây. Nếu xét tổng cả đoạn thì một sai lệch riêng chưa đủ để cắt.",
      "Tìm đoạn dài nhất khi mỗi máy chỉ được lệch chuẩn tối đa k. Nếu một ngày lệch quá k, đoạn nào còn có thể đi qua ngày đó?",
      [8,"differ|differs|difference*|deviation*|apart|gap|absolute|discrepanc*|tolerance|within k|exceed* k|distance|off by|farther|mismatch*|miss by|tolerated|within the limit|in either direction|absolute value|larger by|no farther"],
      [7,"longest|largest number of consecutive|most consecutive|longest run|maximum length|greatest length|longest possible|maximum number|in a row|most positions|greatest number|longest stretch"],
      [8,"consecutive|stretch|consecutively|contiguous|continu*|unbroken|uninterrupted|run|row|sequence|segment|adjacent|streak|interval|subarray"],
      [4,"every|each|at any|never|at a|at no|at all|all|throughout|position*|correspond*|aligned|same index|side by side"],
      [14,"tolerance|tolerable|not more than k apart|above or below|below or above|farther than|more than k units|more than k apart|at most k apart|no further than|at most k units|off by|within k units|either side|minus k|plus k|both readings|at every|each time|at each|corresponding|absolute value|both values|paired readings|either direction"],
      [-24,"b is empty|array b empty|b is unused|no second array|b has length zero|b will be empty|second array is empty|differ in length|different lengths|own length|unequal length*|assigned once|may differ|not necessarily equal|each used once|at most once|at least k|split*|partition*|without repeat*|no two|no repeated|twice|distinct|duplicate*|total cost|sum|kth|ordered pair*"]
    ],
    complement:[
      "Các chỉ số được chọn độc lập từ hai phía hay phải ghép cả danh sách? Có cấm trùng chỉ số?",
      "Dùng k làm tổng đích. Đếm mọi cặp có tổng bằng k. Cặp có thứ tự phân biệt hai vai trò, không yêu cầu sắp xếp theo độ lớn. Trừ cặp trên đường chéo nếu bị cấm. Nếu mỗi vật chỉ được dùng một lần trên toàn danh sách thì phải xét ghép đôi.",
      "Lấy một tín chỉ từ sổ đỏ, một từ sổ xanh để đủ k. Mỗi người có hai sổ. Vì sao phải biết cả người sở hữu khi đếm?",
      [8,"sum*|add*|total*|combined|together|plus|exactly k|equal* k|reach k|target|amount to k"],
      [8,"different indices|distinct indices|different index|distinct positions|different position*|same index|indices differ|indices must|same position|not equal|i != j|i ≠ j|different owner*|different player*|different station*|different source*|same owner|same person|different people|different items|distinct owner*"],
      [4,"how many|number of|count*|ways|choices|ordered|pairs|possibilities|combinations"],
      [2,"one from|one value|one element|one entry|one item|from each|from b|different|distinct|separately|coincide|same|twice"],
      [6,"pairs|pair of indices|distinct pairs|cross*|ordered choice*|ordered pair*|each pair of indices|one from each|equality|equal to k|amount k|target*|desired sum|total k|two different"],
      [-8,"consecutive|contiguous|intervals|at least k|no more than k|kth|k th|at most k|rank|minimum number|maximum number|k different pair*|k pairs|k distinct pair*|in a row|uninterrupted|unbroken|longest|adjacent|neighbor*|neighbour*"]
    ],
    pairing:[
      "Có hai tập, một phía chỉ chấp nhận một khoảng giá trị của phía kia. Một phần tử đã ghép có được tái sử dụng?",
      "Trùng giá trị vẫn có thể là hai vật riêng. Nếu hai danh sách có độ dài khác nhau thì không thể so sánh đồng thời từng vị trí. Chỉ dùng cửa sổ khi đề bắt giữ một đoạn liên tiếp. Ở đây cần tối đa số cặp rời nhau. Sắp xếp, ghép ứng viên sớm nhất còn hợp lệ để dành ứng viên lớn hơn cho các yêu cầu sau. Nếu hỏi tổng số cách ghép, lập luận tham lam này không đủ.",
      "Mỗi lịch hẹn nhận đúng một xe từ giờ hẹn tới k phút sau. Nên ưu tiên xe vừa đủ giờ hay để xe đó chờ?",
      [9,"at most once|can only be used once|used once|used only once|use once|only one pair|one pair|just one|no more than once|one to one|one per|single use|cannot be reused|each used|can be used|may be used|only be assigned|different element*|once|distinct partner*|only once|not be reused|at most one|cannot be shared|may not be shared|can serve one|not shared|can receive|one use|single partner|no reuse|one other|each at most|limited to one|one recipient|one assignment|one match|at most a single|not used again"],
      [5,"pair*|match*|assign*|allocation|partner*|serve*|satisfied|accommodate*|fulfil*|redeem*|recipient*|requests|receive*|meets|provide*|tolerance|available times|requirement*|fit into"],
      [4,"maximum number|maximum possible|greatest number|largest number|as many|how many|most|maximum size|maximize|maximise|largest possible"],
      [4,"at least|at most k|no more than k|within|later|earlier|inclusive|smaller|larger|between|not less|up to k|at or after|not exceed|through|exceed*|from b"],
      [4,"within k|later than|at or after|increase* by|extended by|receive*|earlier than|wide as|above it|by at most|k minutes|wait up to|waiting time|allowed delay|unused|tolerance|time window"],
      [-10,"per day|per date|per time|credits|payout|from day|each day|days|ends|fit in|budget|contiguous|total cost|consecutive|adjacent|continuous|ordered pairs|sum to|totalling|kth|k th|profit*|reward*|subarray|segment"]
    ],
    equalPrefix:[
      "So sánh tổng của hai dãy trên cùng đoạn có độ dài tối thiểu. Các số âm có phá tính đơn điệu không?",
      "Hai cặp đầu cuối khác nhau tạo ra hai đoạn riêng, kể cả khi chúng chồng lấn. Yêu cầu phân biệt các đoạn không cấm giá trị lặp trong một đoạn. Lấy hiệu, đếm cặp tổng tiền tố bằng nhau và trì hoãn đầu trái đến khi đủ độ dài. So hai trung bình cùng số phần tử cũng quy về so hai tổng. Chỉ xét từng cặp ở cùng vị trí sẽ bỏ sót phần bù.",
      "Hai tài khoản có cùng mức thay đổi sau ít nhất k ngày. Vì sao không thể dừng ngay khi một tài khoản vượt tài khoản còn lại?",
      [12,"at least k|k or more|no shorter than k|at least as long as k|k consecutive|not less than k|minimum length|length k or|k or longer|length at least|minimum of k"],
      [10,"equals|equal changes|equal amounts|same total*|same sum*|equal sum*|equal total*|unchanged|balance*|identical total*|mean*|average*|end up equal|net change|sum*|cancel*|as much|as many|tie|ties|match exactly|same amount|identical net|same net|net gain*|net result*|identical sum*|equal net|same overall|break even|lead unchanged|remain* the same|draw|identical changes"],
      [3,"interval*|subarray*|period*|section*|block*|consecutive|stretch*|contiguous|range*|window*|segment*|span*|slices"],
      [3,"how many|count*|number of|ways|different start*"],
      [-7,"maximum length|longest|exactly k|no repeated|no two|without duplicates|partition*|at most once|only once|ordered pair*|kth|k th"]
    ],
    window:[
      "Có hai ràng buộc cùng lúc trên đoạn, một về tổng và một về trùng lặp. Chi phí có luôn không âm?",
      "Kiểm tra đề có bắt giữ nguyên một đoạn liên tiếp không. Nếu được đổi thứ tự và ghép từng vật, hãy xét hướng ghép cặp. Giữ tần suất và tổng. Dịch trái đến khi cả hai điều kiện cùng đúng. Với số âm, việc bỏ đầu trái có thể làm tổng tăng nên phải chứng minh lại.",
      "Mỗi nhóm chỉ được xuất hiện một lần trong đoạn, tổng chi không vượt ngân sách. Khi đã hết trùng nhưng vẫn quá tiền, làm gì?",
      [9,"twice|unique|distinct|duplicate*|repeated|repeat*|different|at most once|only once|no two|at most one|more than once|same label|same type|same value|same id|same key|no recurrence|unused|only one|forbidden"],
      [5,"budget|capacity|total*|combined|sum*|together|fit|battery|consumes|in all|at most k|no more than k|up to k|cannot exceed|does not exceed|exceed* k"],
      [10,"consecutive|contiguous|single run|continuous|uninterrupted|segment|stretch|subarray|interval|in a row|unbroken|window|block|fixed order"],
      [2,"longest|maximum|largest|greatest|most|length"],
      [-16,"by at most k|differ by|difference between|absolute difference|by no more than|per day|per date|per hour|overlap*|from b|own length|different lengths|unequal lengths|independent lengths|cannot be shared|at least k|order* pair*|pairs|kth|k th|exactly k|sum to k|different indices|different owners|distinct indices"]
    ],
    cover:[
      "Chọn tối đa k tâm trên một trục. Đề muốn giảm khoảng cách xa nhất hay chọn cặp có khoảng cách đứng thứ k?",
      "Đề này cho một danh sách còn các tâm được tự chọn. Thử bán kính r rồi đếm số đoạn dài 2r cần để phủ tất cả điểm. Nếu vị trí tâm bị giới hạn trong một danh sách cho sẵn, cách đặt tâm ở x+r có thể sai.",
      "Có k trạm phát trên một đường thẳng. Khi bán kính tăng, số trạm tối thiểu có thể tăng theo không?",
      [6,"nearest|closest|cover*|within|radius|range|reach*|distance|farthest|furthest|deviation*|departure|maximum error|largest error|away|absolute"],
      [5,"coordinate*|location*|line|anywhere|place*|position*|points|integer* of your choice|at most k|up to k|cent*|sites|choose k|install*|on a straight|station*|facility|locations"],
      [4,"minimize|minimise|minimum|smallest|least|lowest|as small|shortest possible|reduce"],
      [14,"b is empty|b will be empty|no second array|b is unused|b is not used|any integer|arbitrary integer|entire line|as many as|every point|unlimited"],
      [8,"within r|radius|nearest|smallest nonnegative|minimum nonnegative|least nonnegative|common radius|all points|at most k different|at most k distinct|up to k integer|least common|minimum possible maximum|place up to|cover all|unlimited copies|all locations"],
      [-13,"position k|index k|pair*|at least k|every combination|kth|k th|rank|exactly k|consecutive|partition*|every pair|each pair|ordered pairs|sum of|from b|adjacent|rectang*|columns|grid|longest|uninterrupted|row major|shortest path"]
    ],
    deadlines:[
      "Mỗi việc chiếm một chỗ và có hạn cuối riêng. Có thể đổi thứ tự thực hiện không?",
      "Viết thành bất đẳng thức. Hạn của việc i là a[i], nên tổng số việc có hạn không quá d được chọn phải ≤ k×d. Phân biệt sức chứa mỗi kỳ với hạn mức của cả lịch. Giới hạn thời gian chạy chương trình không phải hạn hoàn thành một việc. Được bỏ việc không có nghĩa phải nghỉ sau khi nhận việc. Xét hạn tăng dần. Đến hạn d chỉ còn k×d chỗ, nên loại phần thưởng nhỏ nhất khi quá tải. Nếu việc dài ngắn khác nhau, số chỗ không còn đại diện được thời gian.",
      "Mỗi ngày có k chỗ. Đến ngày d, vì sao một việc đã chọn trước đó vẫn có thể bị thay thế bởi việc mới?",
      [15,"deadline*|by day|on or before|no later|through day|last day|per day|per date|by time|per slot|latest|due|before or|by its|day*|date*|shift*|per time|periods|before time|per batch|per turn|per session|each hour|by the end of|until time|time slot*|at or before|each round|each period|every period|per year|each week|per round|per unit|per hour"],
      [4,"earn*|profit*|point*|score*|value*|pay*|reward*|income|gain*|benefit*|worth|money|credit*|revenue|fee*|total"],
      [4,"jobs|job|task*|assign*|order*|complete*|finish*|schedul*|process*|one unit|one slot|takes one|one time|per period|unit of time|seats"],
      [11,"per day|per date|per slot|per hour|each date|deadline*|each time|each period|from day|seats|every row|through a|units per|k jobs|k tasks|k assignments|k items|k events|k slots|each night|per night|per shift|each shift|each slot|on or before|per interval|each turn|every turn|per period|per week|per unit|no later"],
      [15,"through a|up to a|ending at a|ends at a|before a|no later than a|by the time|by time a|first a|last a|one slot|one place|takes one unit|by the end of|per issue|per round|k seats|k places|k units per|k jobs per|k items per|by its deadline|k machines|per interval|deadline*|within a|per batch|per release|per edition"],
      [-25,"at least k|k or more|longest|must skip|forced to skip|unavailable|cooldown*|next b|following b|must wait|after taking|consecutive|contiguous|uninterrupted|unbroken|stretch|subarray*|row major|adjacent|kth|k th"]
    ],
    paths:[
      "Mỗi bước đi theo một cung. Đề hỏi số hành trình ngắn nhất, có phân biệt hai cung trùng đầu cuối không?",
      "Duyệt theo tầng, cộng số đường khi cùng đạt khoảng cách tốt nhất. Nếu hai cạnh tốn chi phí khác nhau, tầng đầu tiên chạm đích chưa chắc rẻ nhất.",
      "Có hai chuyến bay khác nhau giữa cùng hai thành phố. Khi đếm hành trình ít chặng nhất, việc gộp hai chuyến thành một làm mất gì?",
      [20,"modulo|mod|remainder|parallel edge*|parallel link*|directed|one way|one directional"],
      [5,"shortest|fewest|minimum number|fastest|as few|minimum length|fewest possible|short as possible|least number"],
      [5,"edge*|link*|path*|roads|route*|hops|vertex|vertices|node*|connect*|transition*|move*|network|arcs|step*|direction*|from a|walks|ways"],
      [-9,"grid|row major|column*|cell*|orthogonal*"]
    ],
    bitCycles:[
      "Tổng trên cả một khoảng số nguyên, mỗi lần hai bit kề nhau cùng bật lại đóng góp một. Cặp chồng lên nhau có được tính tiếp?",
      "Đếm theo vị trí cặp bit và lấy số chu kỳ đủ cộng phần dư. Nếu chỉ đếm bao nhiêu số có chứa cặp, một số có hai cặp không được cộng hai lần.",
      "Trong một chuỗi ba bit cùng bật, có bao nhiêu ranh giới kề nhau đều sáng? Làm sao đếm theo cột bit thay vì duyệt từng số?",
      [29,"binary|base two|base 2|binary digit*|base two digits|pairs of ones|set bits|bit pattern*|bit position*|adjacent bits|pairs of bits|bit representation*"],
      [5,"adjacent|neighbor*|neighbour*|next to|consecutive|touch*|overlap*|boundary|boundaries"],
      [5,"arrays are empty|both empty|a and b are empty|zero through k|from zero to k|length zero|both of length zero|empty arrays|zero length|digit*|representation*|integers from|each integer"]
    ],
    cooldown:[
      "Chọn một mục làm mất quyền chọn các mục kế tiếp. Có phải giữ nguyên thứ tự ban đầu không?",
      "Nếu một lựa chọn loại các ngày sau, giữ nguyên trật tự. So bỏ mục i với nhận điểm rồi nhảy qua khoảng cấm. Trạng thái phải biết còn mấy lần chọn. Nếu được xếp lại tự do theo hạn cuối thì bước nhảy mất ý nghĩa.",
      "Mỗi công việc đã nhận buộc nghỉ một số buổi tiếp sau. Vì sao chỉ giữ tổng điểm tốt nhất tại i vẫn chưa đủ?",
      [12,"cooldown|skip*|following|next|rest|jump*|unavailable|inaccessible|ineligible|banned|overlap*|rest*|restrict*|occupies|wait for|cannot take|must miss|block*|prevent*|must pass|not allowed|ignore|forbid*|off limits|pass over|sit out"],
      [4,"earn*|profit*|point*|score*|pay*|reward*|gain*|value*|benefit*|worth|maximum total|credit*|collect*"],
      [4,"at most k|up to k|no more than k|left to right|in order|choose|pick|select*|accept*|take|stop|stops|increasing order"],
      [18,"jump forward|next b|followed by b|following b|b i rounds|b i turns|b i periods|b i positions|b i steps|b i slots|b i moves|b i opportunities|b i events|b i items|cool down|cannot select|cannot pick|must pass|must then wait|must wait|must rest|may not select|b i days|b i subsequent|b i following|b i more|b i later|i b i|must skip|until day|sit out|cooldown*|pass over|unavailable|cannot be chosen|ineligible"],
      [-13,"overlapping intervals|k or more|consecutive rounds|at least k|deadline*|seats|through a|row major|grid|orthogonal|consecutive segment|without repeat*|different indices|in a row"]
    ],
    rankDist:[
      "Xét mọi cặp chéo hai dãy và lấy khoảng cách đứng thứ k. Hai khoảng cách bằng nhau có chiếm hai thứ hạng?",
      "Ngưỡng nhỏ nhất để có ít nhất k cặp chính là khoảng cách thứ k. Với ngưỡng d, đếm tất cả cặp có khoảng cách không quá d rồi tìm d đầu tiên đủ k cặp. Nếu đề bắt ghép rời nhau thì số cặp này không dùng được.",
      "Hai cặp có cùng độ lệch được xếp liền nhau. Nếu đổi yêu cầu thành độ lệch phân biệt thứ k thì vì sao cách đếm cũ sai?",
      [14,"kth|k th|rank*|position k|index k|k smallest|k in the|k in this|observation k|entry k|element k|number k|k when|place k|item k|k of the|k counting|order statistic"],
      [5,"sorted|sort|ordered|ascending|nondecreasing|non decreasing|ties|multiplicity|increasing order|smallest to largest|low to high|duplicates"],
      [4,"absolute*|difference*|distance*|gap*|deviation*|error*|apart|separation*"],
      [6,"all pairs|every pair|each pair|combination*|from b|one from each|pairwise|each element|all possible|each possible"],
      [16,"at least k distinct|k different pairing*|k different pairs|at least k pairs|k distinct pairs|k closest|pair distances|all combinations|k pairs|k distances|k gaps|k differences|at least k combinations|k matching pairs"],
      [8,"at least k|minimum d|smallest nonnegative|smallest d|minimum possible d|smallest integer d|at least the required|threshold"],
      [6,"pair*|all combinations|every combination|each combination|reused|can appear|may appear|any number of|all choices"],
      [-10,"ordered pair*|combined value|sum to|sum is|adds up to|consecutive|contiguous|unbroken|longest|at most once|each used once|at most k|cover*"]
    ],
    grid:[
      "Chi phí khi vào ô phụ thuộc việc còn quyền miễn phí hay không. Đến cùng ô với giá thấp hơn đã chắc tốt hơn chưa?",
      "Giữ hai khoảng cách cho mỗi ô và chạy Dijkstra trên trạng thái có hoặc chưa dùng quyền. Không nối ô cuối hàng với đầu hàng sau. Chi phí âm sẽ phá điều kiện của Dijkstra.",
      "Hai đường đến cùng một ô, đường rẻ hơn đã dùng phiếu miễn phí. Có thể bỏ ngay đường còn lại không?",
      [23,"grid|row major|rectang*|column*|orthogonal*|cells|matrix|four direction*|cardinal|diagonal*|upper left|top left|bottom right|lower right"],
      [4,"waive*|free|coupon|cost*|fee*|blocked|obstacle*|wall*|impassable|toll*|pay*|charge*|costs"]
    ],
    partition:[
      "Phải dùng hết dãy, chia thành đúng k phần không rỗng. Có thể mô tả lời giải bằng điểm cắt cuối không?",
      "Chỉ dùng khi k là số phần phải tạo, không phải ngưỡng chênh lệch trong mỗi phần. Thử mọi điểm cắt cuối. Cộng độ rộng đoạn cuối với chi phí tối ưu của phần trước. Sắp xếp dãy ban đầu có thể làm mất các đoạn hợp lệ.",
      "Khi mỗi đoạn đóng góp hiệu lớn nhất và nhỏ nhất, có thể luôn cắt ở bước nhảy lớn nhất không? Thử tự tìm phản ví dụ.",
      [13,"k consecutive groups|k stretches|k subsequences|k intervals|k sections|k contiguous parts|k chunks|k parts|k batches|k runs|k subarray*|k contiguous pieces|partition*|split*|divide*|k cuts|nonempty|non empty|not empty|break into|k groups|k pieces|k blocks|k segments|k containers|k non*"],
      [5,"consecutive|contiguous|segment*|group*|interval*|part*|block*|section*|chunk*|piece*|batch*|original order|subarray*|in order"],
      [6,"largest and smallest|largest minus|maximum minus|min* and max*|max* and min*|smallest and largest|spread*|range|largest value|smallest value|highest and lowest|greatest and least|difference between|width"],
      [3,"sum*|penalt*|total*|minimum|minimize|minimise|cost*"],
      [-10,"at least k|at most k|kth|k th|each pair|every pair|from b|nearest"]
    ]
  };
  // The order of quantities, not their values, is part of each rule.
  const quantities={
    division:["số bị chia, số chia","quotient|divid*|divis*|/|truncat*|integer arithmetic|signed int*|round* toward* zero"],
    repeat:["giá trị đầu, cận trên mở, bước","stride|loop*|iteration*|execut*|advanc*|increment*|step*|below|strictly less|every|moves ahead|jump*|while|visits|until|+=|counter*|increase*|repeats|offset"],
    work:["số người cũ, thời gian cũ, số người mới","same work|same task|same job|same rate|same speed|identical|equally|hours|same individual|pace|evenly|person hours|worker*|same output|division of labor|employ*|days|at this rate|constant rate|twice as many|work divided|at this pace|how long|same amount|in place of|equal* productive|workers|crew*|people|employee*|staff|person*|workload|work* alone|instead|technicians|machines|helpers|workforce"],
    parallel:["năng suất A, năng suất B, khối lượng","together|concurrent*|both|joint*|simultaneous*|combined|per hour|in parallel|respectively|at once|at the same time|same time|each hour|per minute|per second|per day|per unit time|both stay|respective*|working at|combined rate|joint rate|units an hour|an hour each"],
    roles:["số ứng viên, số vị trí","roles|assign*|rank*|ordered|offices|posts|positions|distinct|different|place*|slot*|winner*|prize*|medal*|permutation*|no ties|podium|award*"],
    groups:["tổng số, số cần chọn, số đã cố định","group*|subset*|committee*|team*|panel*|required|mandatory|preselect*|preassigned|already|compulsory|must include|must contain|must be included|unordered|chosen|choose|selection*|include*|guaranteed|reserved|attendee*|final groups|selected|certain|preselected|confirmed|must attend|fixed|set of"],
    reference:["giá trị ban đầu, số lượt, mức tăng","&|alias*|reference*|refer* to|another name|same object|same variable"],
    size:["số hàng, số cột, byte mỗi phần tử","sizeof|two dimensional|columns|array*|matrix|elements|entry occupies|each element|per cell|each cell|grid"],
    setbit:["giá trị đầu, vị trí cần bật","bit*|mask*|flag*|least significant|unsigned|binary|shift* left|low order|set the"],
    pages:["byte mỗi trang, số byte cần dùng","pages|page*|frames|chunks|blocks|allocation*|allocate*|granularity|page aligned"],
    line:["số dòng, byte mỗi dòng, địa chỉ","cache*|direct mapped|address*|mapped|line index"],
    permit:["giá trị đầu, lượt nhả, lượt lấy","semaphore*|permit*|signal*|acquire*|release*|post*|wait*|token*|lock*|releases"],
    rr:["thời lượng lát, CPU của A, CPU của B","quantum|round robin|time slice*|quanta|cpu|burst*|preempt*|scheduler"],
    tree:["số tầng tính cả gốc","perfect|level*|full tree|full binary|every leaf|complete binary|each internal|every internal|tree*|root|hierarchy"],
    edges:["số đỉnh, bậc mỗi đỉnh","degree*|undirected|edge*|link*|network*|vert*|neighbo*|two way|connect*|handshake*|bidirectional|mutual|partner*|peer*|physical|both directions|shakes hands|cables|friends|acquaintance*|directly|channels|mesh|opponent*|games|match* against|interact*|shakes|meets|exchange*|other members|other people|colleague*|other players|other samples|different other*|pairwise|unordered pairs|collaborate*|directly linked|distinct others|different others|pairs meet|contacts|peering|road*|two directions|both ways|direct link*|direct connection*|pair* meet|two ends|play* against|each paired|shared events|each pair|every pair|paired with|each node"],
    upper:["số nhỏ hơn, số bằng, số lớn hơn","upper bound|upperbound|nondecreasing|sorted|strictly greater|strictly larger|larger than|greater than|equal to|less than|smaller than|first position|ascending|increasing|below|above|threshold|non decreasing|index|position|strictly after|before|ordered|earliest|strictly beyond|before the target|lower than|come before|lesser"],
    merge:["độ dài dãy trái, độ dài dãy phải","merg*|comparison*|compar*|two sorted|interleav*|sorted list*|sorted array*|worst case"],
    front:["sức chứa, đầu hiện tại, số lần lấy","circular|queue*|ring|wrap*|modulo|dequeue*|head|oldest|fifo|front|cyclic|rotat*"],
    tlb:["độ trễ tra cứu, độ trễ RAM, tỷ lệ trúng","tlb|translation*|hit rate|hit*|ram|memory access*|page table*|cache hit*"],
    count:["tổng số dòng, số dòng thiếu","null*|missing|count|populated|nonempty|non null|nonmissing"],
    inner:["số bản ghi khóa chung bên trái, số bên phải","join*|matching key*|same key|matches|relational|pair* of rows|tables|same id|matching rows"],
    outer:["số dòng khóa chung trái, số dòng khóa chung phải, dòng trái không khớp","join*|unmatched|outer|no match|no matching|not match*|without match*|same key|matching key*|no counterpart|left table"],
    having:["số nhóm A, cỡ A, số nhóm B, cỡ B, ngưỡng","having|group*|at least|aggregat*|each|per|threshold|count*|one row|minimum|sql|rows|qualif*|return*"],
    page:["tổng số dòng, số bỏ qua, giới hạn","offset|skip*|limit|fetch*|pagination|query|discard*|result*|records|rows|sql"],
    multiset:["số vật loại A, số vật loại B, số vật loại C","identical|indistinguishable|copies|word*|anagram*|permutation*|arrange*|orderings|same color|same colour|strings|rearrange*|letter*|sequences|symbol*|character*|codes|alphabet|linear|pattern*|alike|beads|of each shape|look the same"],
    circle:["số đối tượng","circular|circle|ring|rotation*|cycle*|arbitrary start*|starting point|around|round table|clockwise|rotat*|cyclic|necklace|seating|wheel|reflections|loop*|reverse order|starting*|no fixed start|no first|reversal*|orientation*"],
    draw:["số vật loại A, số vật loại B","numerator*|fraction*|lowest terms|reduced|without replacement|without returning|no replacement|one of each|coprime|different colors|different colours"],
    once:["số lần thử, phần trăm thành công","exactly one|just one|only one|single success|single failure|one failure|single event|precisely one|one success|once|one and only one|one time|in one trial|one of the|one hit|one positive"],
    union:["tổng số, số thuộc A, số thuộc B, số thuộc cả hai","at least one|either|union|or both|or more|in total|or|inclusive|overlap*"],
    conditional:["cả hai, chỉ A, chỉ B, không thuộc","given|among|conditional*|neither|also|known|of those|belong* to neither|only|provided that|restricted to"],
    expectation:["số lần thử, phần trăm thành công","expect*|on average|mean number|average number|long run|mean count|average count|mean value|average"],
    faster:["thời gian cũ, phần trăm tăng tốc độ","faster|speed*|increase*|improve*|throughput|boost*|more per|rises|minute*|percent*|quicker|productivity|rate rises|higher|upgrade*"],
    stages:["tổng khối lượng, tốc độ đầu, thời gian đầu, tốc độ sau","remaining|rest|remainder|takes over|finish*|switch*|stops|after|alone|replac*|first|then"],
    flow:["sức chứa, mức đầu, tốc độ vào, tốc độ ra","flow*|inflow|outflow|capacity|tank|leak*|drain*|fill*|lit*|reservoir*|full|exit*|leaves|empty|empties|net rate|holds|pipe*"],
    parity:["số bit dữ liệu","parity|correct*|hamming|check bits|redundan*|error*|single bit"],
    balanced:["chiều cao tính theo cạnh","avl|height balanced|minimum number of nodes|fewest|minimum possible|balanced search tree"]
  };
  const distinctions={
    permit:"semaphore*|permit*|token*|acquire*|wait*|post*|signal*|release*",
    line:"direct mapped|cache line*|cache|memory address*|byte address*|line number",tlb:"tlb|translation lookaside|hit ratio|memory access*|hit rate",reference:"&|alias*|reference*",
    work:"same work|same job|same task|crew*|workers|same amount|no overhead|hours|equally|evenly|same pace|same efficiency|same speed|workload|how long|same output|days|labor",parallel:"together|simultaneous*|concurrent*|in parallel|combined rate|jointly|combined|both|per hour|per minute|per second|respectively|per day",
    groups:"must include|committee*|panel*|mandatory|compulsory|unordered|preassigned|required|must be included|subset*|groups|already|confirmed|must attend|must contain|include*|no assigned roles|preselected|selected|chosen|delegation*|fixed",
    multiset:"indistinguishable|same type|same shape|identical|anagram*|rearrange*|same color|same colour|copies|sequences|sequence|distinct arrangements|permutation*|same kind|characters|symbols|rearrang*|alike|linear arrangements|look the same|of each shape|patterns|beads",front:"circular|ring|queue|fifo|wrap*|dequeue*|oldest",
    once:"exactly once|exactly one|only once|only one|just one|precisely one|single failure|single success",draw:"numerator|lowest terms|without replacement|fraction|reduced",
    expectation:"expected|on average",rr:"quantum|round robin",upper:"upper bound|strictly greater|nondecreasing|sorted|ascending|first position|first index|first value|first element|first entry|first number|above the|exceeds|beyond|larger than|strictly after|strictly beyond|earliest|earliest index|first greater|first larger|first strictly|larger value|first occurrence",
    roles:"named|role*|offic*|position*|appointment*|ordered|post*|candidate*|slot*|assignment*|job*|rank*|award*|prizes|ways|schedule*|distinct jobs|different jobs|different times|different positions|interview*|without repetition|seat*|winner*|medals|no ties|numbered|arrange*|order matters|label*|layout*|different place*|topics|allocations|complete allocations|positions|spaces|unique posts",
    edges:"undirected|partner*|peer*|both directions|neighbors|neighbours|bidirectional|mutual|degree*|handshake*|friend*|opponent*|games|road*|both ways|direct connection*|matches against|compet* against|meets|exchange*|directly|each vertex|edge*|cables|each paired|every pair|each pair|paired with|colleagues|unordered pairs|pairwise|pair* once|with each other|other members|other samples|handshakes|two way|connected|links|no pair|each joined|joined to|each linked|direct* links|other vertices|other dots|each other",
    inner:"inner join|join*|tables|matching rows|same key",
    page:"offset|pagination|limit|fetch*|skip*|query|requested page",count:"null*|non null",outer:"left join|left outer|unmatched",
    setbit:"bit*|flag*",tree:"perfect",balanced:"avl",merge:"comparisons|merg*",conditional:"given|neither|among",
    flow:"drain*|inflow|capacity|tank|full",union:"either|at least one",stages:"remaining|takes over|remainder",
    size:"sizeof|matrix|array*|object*|column*|two dimensional",repeat:"loop*|stride|iteration*|increment*|step*|advances|every|while|repeatedly|moves ahead|moves forward|ahead by|after each|between readings|records a reading|taken|strictly below|length of each step|passes through|repeated*|advanc*|each step|before each|each time|cursor|jumps|counter*|repeats|increase*|execut*|times does|passes|emits"
  };
  const cards=[...HrRecall.cards,...more].map(c=>{
    if(c.mode==="program"){
      const [ask,decision,transfer,...signals]=programs[c.id];
      return {...c,signals,ask,decision,transfer};
    }
    const [params,clue]=quantities[c.id];
    const signals=[[5,clue]];
    if(distinctions[c.id])signals.push([4,distinctions[c.id]]);
    const contrary={
      permit:"stride|iteration*|jumps ahead|advances|loop*|round robin|quantum|ms|time slice*",
      parallel:"array*|row*|size*|bytes|quantum|cpu|round robin|processes|time slice*|burst*|memory|address*|stride",
      faster:"probability|probabilities|chance*|independent*|trial*|success*|failure*",
      inner:"directly|both ways|two way|joined to|footpath*|pair*|each joined|other dots|other vertices|undirected",
      draw:"denominator|signed integer*|integer result|divis*|divid*|quotient|/|argument*|operand*",
      front:"semaphore*|permit*|acquire*|signal*|release*",
      size:"stride|repeat*|jumps|iterations|until|step*|advances",
      flow:"then leaves|replaces|replacement|takes over|finishes the|remaining",
      conditional:"or both|at least one|either|one or both",
      once:"pairwise|comparisons|different other*|ways|schedule*|assign*|slots|roles|available|arrange*|possible|fill|permutation*|position*|distinct times|different times",
      count:"join*|pair* of rows|two tables",
      merge:"pairwise|each pair|different other*|unordered pairs|connected|two way",
      groups:"per hour|workload|hours|days|pace|overhead|how long",
      multiset:"hours|duration|how long|time needed|workload|per hour|no overhead",
      page:"byte*|cache|identical|copies|advances|increments|step*|moves forward|ahead by|byte offset|starts at|while|iteration*|every|each check|strictly after|strictly greater|sorted array|above the target|earliest|last equal|nondecreasing",
      work:"per hour|per minute|per day|per second|together|both|jointly|respectively|semaphore*|token*|group*|chosen|committee*|ways|selections|can be formed",
      roles:"undirected|handshake*|links|partners|connected|two way|both directions|peers|opponent*|games|handshakes|every pair|paired with|road*|both ways|direct links|connections|each pair",
      pages:"people|ways|assignments|offices|numbered slots|allocations|different topics|layouts|labelled|labeled",
      repeat:"panel*|groups|committee*|how many ways|selected|selections|ordered query|sorted|ascending|nondecreasing|&|alias*|reference*|bound to|per hour|per minute|per day|both stay|time ordered|strictly after",
      upper:"loop*|while|advances|ahead by|strictly below|between readings|each time|advanc*|step*|stride|iterations|every time|after each|moves forward|repeats"
    }[c.id];
    if(contrary)signals.push([-6,contrary]);
    const check={
      once:"Nếu chỉ một lần hỏng, hãy đếm cả số vị trí có thể hỏng. Xét xem các lần thử có độc lập hay không.",
      division:"Từ numerator có thể chỉ một đối số trong phép chia. Đọc kiểu toán hạng trước khi suy ra phép tính.",
      roles:"Đổi hai vật giữa hai vị trí. Nếu kết quả đổi thì phải xét thứ tự, kể cả khi đề gọi các vị trí là các ô trống.",
      groups:"Phân biệt tổng số người được chọn với số chỗ còn lại sau khi cố định thành viên.",
      repeat:"Phân biệt số lượt lặp với bài chỉ hỏi vị trí trong một danh sách đã sắp xếp.",
      reference:"Nếu vòng lặp sửa một tham chiếu, câu hỏi có thể cần giá trị cuối của biến gốc thay vì số lần chạy.",
      permit:"Đếm thay đổi tài nguyên theo từng thao tác. Số người thực hiện không phải là số tài nguyên còn lại.",
      inner:"Có khóa trùng thì hãy đếm tích số dòng ở hai phía trước. Từ NULL có thể chỉ mô tả khóa hợp lệ.",
      tlb:"Xác nhận đề đang hỏi thời gian truy cập trung bình và một lần tra cứu có thể trượt.",
      edges:"Một trận, một lần bắt tay hay một lần so sánh cặp đều có thể được tính ở cả hai đầu. Phân biệt đếm một lần với phân vai có thứ tự.",
      upper:"Vị trí đầu tiên sau mốc bằng tổng số phần tử trước mốc và tại mốc.",
      multiset:"Nếu đề hỏi số cách sắp xếp, hoán đổi hai phần tử cùng loại có tạo ra chuỗi mới không? Hãy loại số lần đếm trùng.",
      parallel:"Hai nguồn hoạt động đồng thời cùng xử lý khối lượng chung. Xác định đơn vị của mỗi tốc độ trước khi cộng."
    }[c.id];
    return {...c,params,signals,check};
  });
  const forBlock=b=>b?.planVersion>=2?cards.filter(c=>c.at===b.kind||c.at===b.id):[];
  return {cards,forBlock};
})();
