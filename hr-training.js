// In-place practice, using the existing task IDs and the same daily time budget.
const HrTraining=(()=>{
  "use strict";
  const H=HrSprint,E=HrEvidence,V=HrValidation, today=()=>isoOf(todayUTC());
  const busy=()=>H.hasUnfinished(H.rows(data))||!!V.pending(data,Date.now());
  const pairs=[
    ["Chọn đoạn có tổng không vượt hạn mức. Có khoản hoàn lại thì sao?",
      "Cửa sổ hay tiền tố","Với phí không âm, tăng đầu trái chỉ làm tổng giảm hoặc giữ nguyên. Với tổng đúng K và số âm, đếm các tiền tố bằng tổng hiện tại trừ K.",
      "Viết hai con trỏ O(n). Đổi yêu cầu sang tổng đúng K, viết bảng đếm O(n) trung bình. Khởi tạo một tiền tố rỗng.",
      "Với [8, −4] và hạn 5, loại 8 sớm làm mất đoạn dài 2. Đếm đoạn tổng đúng K không giải bài tổng ≤ K."],
    ["Đổi ít đồng nhất để trả 6 bằng các đồng 1, 3, 4. Có thể luôn lấy đồng lớn nhất?",
      "Tham lam hay quy hoạch động","Chọn cục bộ cần chứng minh đổi chỗ. Với số đồng không giới hạn, lưu số đồng ít nhất cho từng tổng nhỏ hơn.",
      "Khởi tạo f[0]=0. Với mỗi tổng, thử đồng cuối hợp lệ. O(số mệnh giá × tổng). Thử lại nếu mỗi đồng chỉ dùng một lần.",
      "4+1+1 tốn ba đồng, 3+3 chỉ cần hai. Duyệt tổng tăng có thể tái sử dụng đồng đã chọn."],
    ["Ít lần chuyển trạm nhất có luôn đến nhanh nhất? Thêm một tuyến chậm đi thẳng.",
      "BFS hay Dijkstra","BFS chốt số cạnh nhỏ nhất theo lớp khi mỗi cạnh cùng chi phí. Dijkstra chốt khoảng cách nhỏ nhất còn lại với trọng số không âm.",
      "Viết hàng đợi O(V+E), sau đó dùng heap và bỏ bản ghi cũ khi chi phí thay đổi. O((V+E) log V) trên đồ thị đơn.",
      "Đi thẳng tốn 9, qua hai chặng tốn 2+2. Cạnh âm phá lập luận chốt đỉnh của Dijkstra."],
    ["Ghép hai kiện có tổng khối lượng K. Đếm mọi cặp chỉ số hay số chuyến không dùng lại kiện?",
      "Đếm cặp hay ghép rời","Một kiện có thể tham gia nhiều cặp chỉ số. Khi ghép rời, mỗi lần ghép phải tiêu thụ một kiện đang chờ.",
      "Duyệt một lần. Tìm K−x trước khi tăng số lượng x, hoặc trừ một đối tác khi ghép rời. O(n) trung bình.",
      "Bốn kiện cùng nặng 3 với K=6 có sáu cặp nhưng chỉ hai chuyến. Không áp dụng quy tắc này cho tổng tùy ý ≤ K."],
    ["Chọn máy rẻ nhất trong bảng đã xếp. Nếu cần tìm tốc độ ít nhất để kịp hạn thay vì tra bảng?",
      "Tra mảng hay tìm trên miền đáp án","Chứng minh mọi giá trị sau một ngưỡng đều hợp lệ. Giữ một biên sai và một biên đúng.",
      "Viết hàm kiểm tra độc lập rồi chia đôi miền. Tra mảng O(log n), kiểm n việc mỗi lượt tốn O(n log R).",
      "Tốc độ chỉ hợp lệ nếu chia hết cho 3 tạo đúng–sai xen kẽ. Không chia đôi khi chưa có tính đơn điệu."],
    ["Lập lịch việc dài một ô có hạn cuối và điểm. Nếu có thêm thời gian chờ giữa hai việc cùng loại?",
      "Hạn chót hay thời gian chờ","Không có ràng buộc phụ, giữ tổng điểm cao nhất trong số ô đã có. Thời gian chờ lại giới hạn lúc một loại được phép chạy.",
      "Sắp theo hạn và bỏ điểm nhỏ nhất khi quá số ô, O(n log n) cho việc một ô có điểm dương. Thử vẽ thêm hàng đợi thời điểm mở khóa.",
      "Hai việc A đều hạn 2, phải có một ô nghỉ giữa hai lần A. Hai ô không còn đủ cho cả hai."],
    ["Tính tổng phí của mọi đoạn liên tiếp. Mỗi giao dịch góp bao nhiêu lần?",
      "Tính từng phần tử hay gộp mọi đoạn","Chỉ số i từ 0 có i+1 cách chọn đầu và n−i cách chọn cuối. Mỗi cặp đầu cuối tạo đúng một đoạn.",
      "Cộng a[i] × (i+1) × (n−i) trong O(n), kiểm cận tràn trước khi nhân. So với hai vòng lặp trên mảng ngắn.",
      "Trong [2,5], tổng hai phần tử là 7 nhưng tổng mọi đoạn là 14. Đổi tổng thành cực đại thì công thức đóng góp này sai."]
  ];
  const blank=[
    "Đọc n số và in tổng 64 bit. Kiểm cả dãy rỗng và tổng vượt int.",
    "Đếm mã bằng unordered_map. Tra một mã vắng, kích thước bảng phải giữ nguyên.",
    "Sắp bản ghi giảm theo điểm, hòa thì tăng theo mã. Tự viết comparator và thử hai bản ghi bằng nhau.",
    "Viết hai phép tìm vị trí ≥ x và > x trên vector đã sắp. Kiểm cả khi không tìm thấy.",
    "Cài hàng đợi và ngăn xếp. Xóa đến rỗng rồi thử đọc an toàn.",
    "Dùng deque giữ tối đa k phần tử gần nhất. Thử k bằng 0.",
    "Giữ k số lớn nhất bằng min-heap. Kiểm phần tử lặp và k lớn hơn n.",
    "Xóa phần tử chẵn khỏi vector. Tránh dùng iterator hết hiệu lực, thử hai số chẵn kề nhau.",
    "Tách một dòng văn bản, đếm từ và trả danh sách từ phân biệt đã sắp.",
    "Viết hàm thay đổi vector qua tham chiếu và hàm chỉ đọc. Thử hai biến cùng trỏ một dữ liệu.",
    "Tổng hợp hai thao tác từng gây lỗi biên dịch. Chạy ba ca tự đặt trước khi đối chiếu."
  ];
  // Answer-free task statements; public learning, not a hidden exam bank.
  const foundation={
    memory:"12′ C++: với mảng [6,9,12,15], viết hàm nhận địa chỉ và số phần tử để tính tổng; thử độ dài 0, 1, 4. Giải thích giới hạn truy cập. 8′ SQL: bảng (device,value) gồm (a,5), (a,NULL), (b,7); tự viết truy vấn đếm dòng và đếm value theo device rồi đối chiếu bằng tay.",
    proc:"Vẽ bộ nhớ của một process có hai thread; với biến chung x=0, mỗi thread tăng x một lần, liệt kê một lịch xen kẽ làm mất lượt tăng. Nêu tài nguyên chung và riêng; mô tả cách đồng bộ rồi kiểm bằng lịch xen kẽ.",
    systems:"Với hai thread cùng cập nhật bộ đếm 100 lần, tự mô phỏng các thao tác đọc, tăng, ghi và một lịch làm mất lượt tăng. Không chạy mã có data race C++. Viết một cách đồng bộ; vẽ tình huống lấy hai khóa theo thứ tự ngược nhau và cách loại vòng chờ.",
    bits:"20′ C++17: tự viết test/set/clear/toggle bằng uint32_t, powerOfTwo, Kernighan, reverseBits 32 bit và XOR tìm phần tử duy nhất. Kiểm 0, 1, bit 31, toàn bit 1, số âm trong mảng; từ chối chỉ số dịch ngoài [0,31]. Nêu độ phức tạp và bọc phép bit trước so sánh.",
    arch:"Dùng cùng một ma trận 512×512, tự viết hai thứ tự duyệt để tính checksum. Đo nhiều lượt, ghi kiểu dữ liệu, kích thước và điều kiện đo; giải thích vì sao một thứ tự có thể kém locality. Không bịa chênh lệch hiệu năng.",
    lifetime:"Viết ví dụ vector thêm phần tử sau khi giữ iterator; không dereference iterator không còn hợp lệ. Tự sửa để lấy lại vị trí an toàn. Thử vector rỗng, một phần tử và nhiều lần tăng kích thước; giải thích lúc lifetime kết thúc.",
    vm:"Giả sử page size 4096 byte; tách page và offset cho địa chỉ 0, 4095, 4096, 8195. Tự viết samePage(uint64_t a, uint64_t b) bằng mask hoặc dịch 12 bit; test sát biên. Với chuỗi trang 1,2,1,3,2,4, tự vẽ LRU với 2 và 3 frame, đếm fault và giải thích khác cache miss.",
    cppcore:"Viết hàm C++ tạo tài nguyên có chủ sở hữu và hai đường thoát sớm. Dùng tài nguyên quản lý vòng đời tự động, chạy cả hai nhánh; giải thích lúc giải phóng và thử trường hợp dữ liệu đầu vào rỗng.",
    schedule:"Ba process có (arrival,burst) là (0,5), (1,3), (2,1). Tự vẽ FCFS và RR quantum=2, quy ước tiến trình vừa đến vào hàng đợi trước tiến trình hết quantum. Tính waiting và turnaround từng process, rồi đổi quantum thành 3.",
    osreview:"Chọn một lỗi hệ thống từ nhật ký nếu đã có; đổi dữ kiện và tự giải lại. Nếu chưa có, vẽ LRU 2 frame cho 1,2,3,1,4,2 và RR quantum=2 cho burst 4,3,2 cùng đến lúc 0; lưu phép tính và giải thích.",
    debugcpp:"Viết hàm cộng hai số int có thể vượt giới hạn int, và hàm duyệt ngược vector rỗng hoặc một phần tử. Tự đặt ca biên, chạy với cảnh báo trình biên dịch; lưu một ca lỗi nhỏ, bản sửa và lý do."
  };
  const foundationFor=b=>foundation[b?.kind]||"Tự thực hiện một mục tiêu của task đã đọc trước khi bắt đầu. Ghi đầu vào, kết quả dự đoán, một ca biên, kết quả chạy và điều kiện áp dụng.";
  // V4: public, answer-free construction lab. A session seed fixes the three
  // cases, so reload, clock changes and sync cannot silently replace the task.
  // These are diagnostic predictions, NOT execution of the learner's code or OA.
  const lab=(()=>{
    const days=["signed","window","pair","capacity","paths","deadline","partition","signed","paths","window","partition"];
    const rnd=seed=>{
      let x=seed>>>0;
      return (lo,hi)=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return lo+Math.floor(x/4294967296*(hi-lo+1));};
    };
    const seed=r=>Array.from(r.iso+"|"+r.id+"|"+r.start+"|"+r.labVersion).reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261);
    const arr=(R,n,a,b)=>Array.from({length:n},()=>R(a,b));
    const count=(map,x)=>map.get(x)||0;
    const models={
      signed:{
        prompt:"Cho dãy số nguyên a (có thể âm), số k và m≥1. Đếm số đoạn liên tiếp không rỗng có tổng đúng k và độ dài ít nhất m. n≤200.000, |a[i]|, |k|≤10⁹. Trả về số nguyên 64 bit.",
        fixed:[{a:[],k:0,m:1},{a:[0,0,1,-1,0],k:0,m:2}],
        make:R=>({a:arr(R,R(3,9),-3,3),k:R(-3,3),m:R(1,5)}),
        solve:({a,k,m})=>{const p=[0],freq=new Map();for(const x of a)p.push(p.at(-1)+x);let ans=0;for(let j=m;j<p.length;j++){const x=p[j-m];freq.set(x,count(freq,x)+1);ans+=count(freq,p[j]-k);}return ans;},
        hint:"Dùng vét cạn O(n²) để kiểm trên dãy nhỏ. Với P[j] là tổng j phần tử đầu, chỉ thêm P[j-m] vào bảng tần suất trước khi đếm P[j]-k. Bất biến: bảng chứa đúng các đầu đoạn có độ dài đủ. O(n) trung bình, O(n) bộ nhớ; long long cho tổng và số đoạn.",
        wrong:"Cửa sổ co theo tổng không đơn điệu khi có số âm; đếm mọi tổng tiền tố lại quên giới hạn độ dài."
      },
      window:{
        prompt:"Mỗi công việc i có mã a[i] và phí không âm b[i]. Tìm độ dài đoạn liên tiếp dài nhất không có hai mã trùng và tổng phí ≤k. Hai dãy cùng độ dài n≤200.000; k≥0, phí≤10⁹. Đoạn rỗng cho 0.",
        fixed:[{a:[],b:[],k:0},{a:[1,2,1,3,4],b:[0,4,0,1,1],k:4}],
        make:R=>{const n=R(3,10);return {a:arr(R,n,1,5),b:arr(R,n,0,5),k:R(0,13)};},
        solve:({a,b,k})=>{const f=new Map();let l=0,sum=0,ans=0;for(let r=0;r<a.length;r++){sum+=b[r];f.set(a[r],count(f,a[r])+1);while(sum>k||count(f,a[r])>1){sum-=b[l];f.set(a[l],count(f,a[l])-1);l++;}ans=Math.max(ans,r-l+1);}return ans;},
        hint:"Giữ đồng thời tổng phí và tần suất mã trong cửa sổ. Sau khi thêm phải co đến khi cả hai điều kiện đúng. Chỉ mã vừa thêm có thể làm phát sinh trùng. Vì phí không âm, loại đầu không làm tổng tăng. O(n) trung bình, O(n) bộ nhớ.",
        wrong:"Một điều kiện đúng chưa đủ; nếu dùng if thay while, nhiều phần tử sai có thể vẫn còn."
      },
      pair:{
        prompt:"Hai dãy a,b có cùng n≤200.000; i là chủ sở hữu. Đếm cặp có thứ tự (i,j) với i≠j và a[i]+b[j]=k. Phần tử có thể lặp hoặc âm. |a[i]|,|b[i]|,|k|≤10⁹. Trả số nguyên 64 bit.",
        fixed:[{a:[],b:[],k:0},{a:[2,2,2],b:[3,3,3],k:5}],
        make:R=>{const n=R(2,9);return {a:arr(R,n,-3,3),b:arr(R,n,-3,3),k:R(-3,3)};},
        solve:({a,b,k})=>{const f=new Map();for(const x of b)f.set(x,count(f,x)+1);return a.reduce((ans,x,i)=>ans+count(f,k-x)-Number(x+b[i]===k),0);},
        hint:"Đếm tần suất toàn bộ b. Với mỗi i cộng số b[j]=k-a[i], rồi trừ đúng một nếu chính b[i] khớp. O(n) trung bình, O(n) bộ nhớ. Không xóa tất cả bản ghi trùng.",
        wrong:"Đếm cả đường chéo i=j hoặc ghép mỗi phần tử đúng một lần là hai bài khác."
      },
      capacity:{
        prompt:"Chia dãy tải không âm a thành tối đa k nhóm liên tiếp không rỗng. Tối thiểu hóa tải lớn nhất của nhóm. 1≤k≤n≤200.000; a[i]≤10⁹. Trả số nguyên 64 bit.",
        fixed:[{a:[0,0,0],k:1},{a:[7,2,5,10,8],k:2}],
        make:R=>{const n=R(2,8);return {a:arr(R,n,0,12),k:R(1,n)};},
        solve:({a,k})=>{let lo=a.reduce((m,v)=>Math.max(m,v),0),hi=a.reduce((s,v)=>s+v,0);while(lo<hi){const mid=Math.floor((lo+hi)/2);let groups=1,sum=0;for(const v of a){if(sum+v>mid){groups++;sum=0;}sum+=v;}if(groups<=k)hi=mid;else lo=mid+1;}return lo;},
        hint:"Với tải giới hạn T, tham lam kéo dài nhóm tới khi thêm phần tử sẽ vượt T; cách đó dùng ít nhóm nhất. Nếu ≤k thì T khả thi, mọi T lớn hơn cũng vậy. Tìm nhị phân từ max(a) đến sum(a), O(n log(sum(a)+1)); dùng long long.",
        wrong:"Chia theo số phần tử hoặc lấy ceil(tổng/k) không đủ vì ràng buộc liên tiếp."
      },
      paths:{
        prompt:"Đồ thị có hướng n đỉnh đánh số 0…n-1, cạnh [u,v,w] trọng số không âm. Từ đỉnh 0 tới n-1, được miễn phí tối đa một cạnh. Tìm tổng phí nhỏ nhất; không tới được trả -1. n,m≤200.000, w≤10⁹.",
        fixed:[{n:3,e:[[0,1,5]]},{n:4,e:[[0,1,5],[1,3,5],[0,2,1],[2,3,10],[0,3,12]]}],
        make:R=>{const n=R(2,6),e=[];for(let u=0;u<n;u++)for(let v=0;v<n;v++)if(u!==v&&R(0,2)===0)e.push([u,v,R(0,9)]);return {n,e};},
        // These small diagnostic cases use a dense Dijkstra implementation;
        // the feedback specifies a heap for the actual constraints.
        solve:({n,e})=>{const d=Array(2*n).fill(Infinity),used=new Set(),g=Array.from({length:n},()=>[]);for(const [u,v,w] of e)g[u].push([v,w]);d[0]=0;for(let i=0;i<2*n;i++){let p=-1;for(let j=0;j<2*n;j++)if(!used.has(j)&&(p<0||d[j]<d[p]))p=j;if(p<0||!Number.isFinite(d[p]))break;used.add(p);const v=p%n,spent=p>=n;for(const [q,w] of g[v]){const to=q+(spent?n:0);d[to]=Math.min(d[to],d[p]+w);if(!spent)d[q+n]=Math.min(d[q+n],d[p]);}}const a=Math.min(d[n-1],d[2*n-1]);return Number.isFinite(a)?a:-1;},
        hint:"Mỗi đỉnh có hai trạng thái: chưa dùng quyền miễn phí / đã dùng. Đi cạnh thường giữ trạng thái, miễn phí chuyển 0→1 một lần. Dijkstra trên đồ thị mở rộng với heap; O((n+m) log(n+m)) thời gian với heap lưu bản ghi cũ, O(n+m) bộ nhớ. Lấy min hai trạng thái đích.",
        wrong:"Chọn đường rẻ nhất thông thường rồi bỏ cạnh lớn nhất của riêng đường đó không đảm bảo tối ưu."
      },
      deadline:{
        prompt:"Công việc i cần một ô thời gian, hạn cuối d[i] (ngày d vẫn được làm), thưởng p[i]≥0. Có k ô mỗi ngày, bắt đầu ngày 1. Chọn tập việc không lặp có tổng thưởng lớn nhất; d=0 không làm được. n≤200.000, k≥1, d,p≤10⁹.",
        fixed:[{d:[0,0],p:[9,10],k:1},{d:[1,1,1,2],p:[5,4,10,7],k:2}],
        make:R=>{const n=R(3,8);return {d:arr(R,n,0,4),p:arr(R,n,0,15),k:R(1,3)};},
        // Sorting the chosen list is sufficient for the tiny UI cases; the
        // real algorithm uses a min heap.
        solve:({d,p,k})=>{const selected=[];for(const i of d.map((_,i)=>i).sort((i,j)=>d[i]-d[j])){selected.push(p[i]);selected.sort((a,b)=>a-b);if(selected.length>d[i]*k)selected.shift();}return selected.reduce((s,v)=>s+v,0);},
        hint:"Sắp theo hạn tăng, thêm việc vào min-heap thưởng. Nếu số việc đã chọn vượt k×d, bỏ thưởng nhỏ nhất. Mọi tiền tố đã xét giữ được lịch khả thi. O(n log n), O(n) bộ nhớ. Tránh tràn k×d (chặn tại n trước khi nhân hoặc dùng long long).",
        wrong:"Chọn thưởng lớn nhất nhưng không kiểm hạn, hoặc chỉ cho một ô/ngày khi k>1, đều sai."
      },
      partition:{
        prompt:"Chia dãy a thành đúng k đoạn liên tiếp không rỗng. Chi phí đoạn = max − min. Tối thiểu hóa tổng chi phí. 1≤k≤n≤300; |a[i]|≤10⁹. Trả số nguyên 64 bit.",
        fixed:[{a:[-7],k:1},{a:[1,9,2,8],k:2}],
        make:R=>{const n=R(2,8);return {a:arr(R,n,-9,9),k:R(1,n)};},
        solve:({a,k})=>{const n=a.length;let prev=Array(n+1).fill(Infinity);prev[0]=0;for(let t=1;t<=k;t++){const next=Array(n+1).fill(Infinity);for(let j=t;j<=n;j++){let mn=Infinity,mx=-Infinity;for(let i=j-1;i>=t-1;i--){mn=Math.min(mn,a[i]);mx=Math.max(mx,a[i]);next[j]=Math.min(next[j],prev[i]+mx-mn);}}prev=next;}return prev[n];},
        hint:"dp[t][j] = chi phí nhỏ nhất chia j phần tử đầu thành đúng t đoạn. Thử mọi vị trí bắt đầu đoạn cuối, cập nhật min/max khi lùi i; dp[0][0]=0, trạng thái khác vô cực. O(k n²), O(n) bộ nhớ nếu cuộn hàng.",
        wrong:"Tham lam cắt tại chênh lệch hai phần tử kề lớn nhất không tối ưu cho chi phí max−min của cả đoạn."
      }
    };
    const family=r=>days[Number(r.iso?.slice(-2))-14];
    const exercise=r=>{
      if(r?.labVersion!==1||r.planVersion!==3||r.slot!==2||!/^2026-12-(1[4-9]|2[0-4])$/.test(r.iso))return null;
      const model=models[family(r)];if(!model)return null;
      const R=rnd(seed(r));
      return {prompt:model.prompt,cases:[...model.fixed,model.make(R)].map(v=>JSON.parse(JSON.stringify(v)))};
    };
    const grade=r=>{
      const x=exercise(r);if(!x||!r.lab||!r.end)return null;
      const model=models[family(r)];
      const expected=x.cases.map(model.solve);
      return {family:family(r),expected,correct:expected.reduce((n,v,i)=>n+Number(r.lab.answers[i]===v),0),hint:model.hint,wrong:model.wrong};
    };
    // Exposed for CI to cross-check against independent brute-force oracles.
    // Never use these public cases as a sealed exam.
    return {exercise,grade,models,days,rnd};
  })();
  function labForm(r){
    const x=lab.exercise(r);if(!x)return "";
    return '<section class="hr-history" data-v4-lab><b>V4 · 7′ xây lời giải</b><p class="small" data-v4-status role="status">Mở ở phút 28. Chưa xem đáp án.</p>'+
      '<fieldset data-v4-fields hidden><legend>3′ vét cạn · 2′ tối ưu · 2′ dự đoán và chốt</legend><p>'+esc(x.prompt)+'</p>'+
      x.cases.map((c,i)=>'<p style="overflow-wrap:anywhere">Ca '+(i+1)+' · '+esc(JSON.stringify(c))+'</p><label>Kết quả ca '+(i+1)+'<input class="field" type="text" inputmode="numeric" name="lab'+i+'" maxlength="20" autocomplete="off"></label>').join("")+
      '<label>Bất biến / ý tưởng / độ phức tạp (không bắt buộc)<textarea class="field" name="labReason" maxlength="260" rows="2"></textarea></label>'+
      '<button type="button" class="btn" data-v4-seal>Chốt dự đoán một lần</button><p class="small">Bỏ trống nếu chưa biết. Đây là bài luyện dự đoán, không chạy code và không tính điểm OA.</p></fieldset></section>';
  }
  function labReview(r){
    if(busy())return "";
    const g=lab.grade(r);if(!g)return r.labVersion===1?'<p class="small">V4 · chưa chốt dự đoán trong giờ; không tính điểm.</p>':"";
    const x=lab.exercise(r);
    return '<details class="hr-history" data-v4-review open><summary>V4 · dự đoán đúng '+g.correct+'/3 (không phải AC)</summary><p>'+esc(x.prompt)+'</p>'+
      x.cases.map((c,i)=>'<p style="overflow-wrap:anywhere">Ca '+(i+1)+' · '+esc(JSON.stringify(c))+'<br>Bản đầu: '+esc(String(r.lab.answers[i]??"Bỏ trống"))+' · Đúng: '+g.expected[i]+'</p>').join("")+
      '<p>Bản giải thích: '+esc(r.lab.reason||"Chưa ghi")+'</p><p><b>Hướng suy luận:</b> '+esc(g.hint)+'</p><p><b>Phản ví dụ:</b> '+esc(g.wrong)+'</p><p>Trong giờ chữa đã có, tự đổi dữ kiện và viết lại cách giải; chưa chứng minh code đúng chỉ bằng ba dự đoán. Nếu muốn kiểm code C++/Python của mình trên nhiều ca, xem README mục V4 Local Judge; chọn họ <code>'+esc(g.family)+'</code>. Dùng thay phần tự kiểm của giờ chữa, không thêm giờ.</p></details>';
  }
  const milestones=[
    ["CLI Python","Chuẩn hóa cùng một đầu vào cho kết quả ổn định. Test thiếu khóa và xác định kiểu trả về."],
    ["Đọc JSONL","Trộn bản ghi hợp lệ, hỏng và trùng. Đếm số dòng nhận và từ chối, giữ nguyên tệp đầu vào."],
    ["PostgreSQL","Chạy migration trên DB trống, thử chèn trùng. Lưu kế hoạch truy vấn và lý do chọn chỉ mục."],
    ["REST","Tạo, liệt kê, xem và so sánh run. Test phân trang, 404, 409 và đầu vào lỗi."],
    ["Worker có giới hạn","Mô phỏng timeout, hủy và lỗi một phần. Đo số tác vụ đồng thời tối đa và độ trễ."],
    ["Retry an toàn","Gửi trùng sau khi mất phản hồi. Kiểm một kết quả duy nhất cho mỗi cặp run và case."],
    ["Docker","Khởi động bằng một lệnh trên môi trường sạch. Quan sát khi thiếu cấu hình hoặc DB chưa sẵn sàng."],
    ["Test tự động","Gài một lỗi, giữ test đỏ rồi xanh. Lưu kết quả CI và lệnh tái hiện."],
    ["Log và số đo","Lần theo một yêu cầu có retry qua run_id và case_id. Đếm lỗi, tách dữ liệu mô phỏng."],
    ["Đo thay đổi hiệu năng","Ghép theo case_id, so kết quả, thời gian và chi phí nếu đo được. Báo ca thiếu và timeout riêng."],
    ["Bảng so sánh","Hiển thị phiên bản A/B, chênh lệch và ca bị chậm. Kiểm trạng thái trống, thiếu dữ liệu và liên kết log."],
    ["Demo tiếng Anh","Thử lại từ bản clone sạch. Trình bày một quyết định, một lỗi thật và giới hạn trong 90 giây."]
  ];
  const stages=["core","store","async","tools","compare","demo"];
  function project(id){
    const i=stages.indexOf(id.slice(7));
    if(busy()||i<0)return "";
    return milestones.slice(2*i,2*i+2).map(([name,proof],j)=>'<p><b>'+(2*i+j+1)+'. '+esc(name)+'</b> · '+esc(proof)+'</p>').join("");
  }
  function concept(day){
    if(busy()||day.planVersion!==3||!["active","past"].includes(day.status))return "";
    const n=Number(day.iso.slice(-2))-14,[question,title,rule,code,trap]=pairs[n%pairs.length];
    return '<details class="hr-roadmap-note hr-concept"><summary>35′ kỹ thuật · viết từ trang trắng</summary>'+
      '<p><b>8′ C++17</b> · '+esc(blank[n])+' Tắt gợi ý, ghi số lần biên dịch và phút chạy được đầu tiên.</p>'+
      '<p><b>20′ kiến thức hôm nay</b> · '+esc(foundationFor(day.blocks?.find(b=>b.slot===2)))+'</p>'+
      '<p><b>7′ V4 · xây lời giải</b> · Trong lượt mới, ba ca kiểm riêng mở ở phút 28. Tự vét cạn, tìm bất biến và chốt dự đoán trước phút 35. Dưới đây là ví dụ phân biệt cách giải để học trước, không phải đề sẽ sinh.</p><p>'+esc(question)+'</p>'+
      '<details><summary>Đối chiếu sau khi tự trả lời</summary><b>'+esc(title)+'</b><p>'+esc(rule)+'</p><p>'+esc(code)+'</p><p>'+esc(trap)+'</p></details></details>';
  }
  const cppPractice=b=>"C++17 · "+H.cppTopic(b)+" · Medium. 20′ tự giải L0: 2′ đọc và nêu ràng buộc, 14′ code/debug, 4′ kiểm biên và nộp. 10′ còn lại giữ bản đầu, thu nhỏ ca sai, đối chiếu vét cạn và ghi proof. Không xem lời giải trước khi chốt.";
  function practice(b){
    if(b.kind==="cppOA")return cppPractice(b);
    if(b.planVersion!==3)return "";
    if(b.slot===2)return "10′ tự nhớ lại rồi 35′ kỹ thuật. Gõ C++17 từ trang trắng trong 8′, làm nền tảng 20′, rồi 7′ V4: tự xây lời giải và dự đoán ba ca. Chỉ đối chiếu sau khi chốt lượt. Đọc bài học trước, đóng tài liệu khi bấm Bắt đầu; đề tự làm hiện ngay trong lượt 35′.";
    if(b.slot===0)return (H.mock(b.kind)?"Mock luyện tập":"Medium · hướng tới AC trong 20–30′")+
      ". Tự làm 60′ gồm đọc thể lệ, chọn thứ tự, viết, chạy và 5′ rà nộp. Trong lúc quét đề, dùng tối đa 90 giây mỗi bài: viết contract, vét cạn trên ca nhỏ, nút thắt theo constraints và bất biến. Tự đặt ca phá lời giải sai. Lưu bản đầu trước khi chữa.";
    if(b.slot===1)return "25′ chữa lượt chính: 5′ thu nhỏ ca sai, 8′ giải thích nguyên nhân và so với vét cạn, 8′ sửa/test ca biên, 4′ ghi điều kiện áp dụng. Sau đó bấm giờ 20′ để tự giải biến thể không xem lời giải."+(H.isExtra(b)?" Có thể nghỉ nếu đã sửa và kiểm lại được.":"");
    const task={sem:"Dự đoán sửa list qua alias rồi viết lại với bản sao.",json:"Đọc log JSON, tách dòng hỏng và kiểm số bản ghi hợp lệ.",
      debug:"Viết test Python cho rỗng, trùng và dữ liệu sai.",pyreview:"Viết lại bài C++ gần nhất bằng Python và đối chiếu dữ liệu nhỏ."}[b.kind];
    return (task||"Tự viết Python, chạy một ca thường và một ca biên.")+" 20′ làm bài, 10′ lưu bản đầu, kết quả test và lời giải thích.";
  }
  const labels={Unknown:"Chưa đo",Observed:"Đã đo",Retained:"Nhớ lại được",TransferConfirmed:"Đã giải được biến thể"};
  function progress(){
    if(busy())return "";
    const states=E.states(data,today()),show=x=>x??"—";
    const labRuns=H.rows(data).filter(r=>r.end&&!r.manual&&r.labVersion===1&&r.iso<=today());
    const results=labRuns.map(r=>({iso:r.iso,g:lab.grade(r)})).filter(v=>v.g);
    const labSummary=results.length?results.reduce((s,v)=>s+v.g.correct,0)+"/"+(results.length*3)+" dự đoán đúng trong "+results.length+" lượt đã chốt":"Chưa chốt lượt V4";
    return '<details class="hr-coach"><summary>Bằng chứng theo kỹ năng · '+states.length+' nhóm</summary>'+
      '<p>V4 · '+esc(labSummary)+' · '+(labRuns.length-results.length)+' lượt chưa chốt dự đoán. Không tính vào AC hay hạng OA.</p>'+
      '<p>Chỉ tính bài mới L0 xác nhận không dùng mẫu. Dấu — là chưa đo. Cần ít nhất 3 lần và có số phút mất để xếp ưu tiên theo dữ liệu.</p>'+
      (states.length?states.map(s=>'<article class="hr-history"><strong>'+esc(E.skills[s.skillId]||s.skillId)+'</strong> · '+labels[s.confidenceLevel]+
        '<p>Tự làm đạt '+(s.successRate?s.successRate.passed+"/"+s.successRate.total:"—")+' · Có trợ giúp '+s.assistedAttempts+'/'+s.attempts+
        ' · Ôn đúng '+s.retentionEvidence.length+' · Biến thể '+s.transferEvidence.length+'</p>'+
        '<p>Trung vị viết / biên dịch (phút) '+show(s.medianImplementationTime)+' / '+show(s.medianCompileTime)+
        ' · Lỗi cú pháp / WA / TLE '+[s.syntaxErrorCount,s.wrongAnswerCount,s.timeLimitExceededCount].map(show).join(" / ")+'</p>'+
        '<p>Lần gần nhất '+esc(s.lastPracticed)+' · Ôn tiếp '+esc(show(s.nextReview))+'</p></article>').join(""):'<p>Chưa có bản đầu hợp lệ. Bắt đầu bằng bài tự làm trong lịch.</p>')+'</details>';
  }
  function retrieval(iso){
    if(iso!==today()||busy()||data.off[iso]||nvPlan[iso]?.taper||nvPlan[iso]?.after)return "";
    const due=H.recallFocus(H.rows(data),iso);
    if(!due.length)return "";
    return '<details class="hr-coach hr-due"><summary>Ôn từ trí nhớ · '+due.length+' lượt đến hạn</summary>'+
      '<p>Dùng tối đa 10′ trong giờ ôn có sẵn. Viết điều đã sai, một ca kiểm thử và cách sửa trước khi đối chiếu.</p>'+
      due.map(({run,id,iso:from})=>{
        const k=iso+"@"+run,old=data.hrSprint.reviews?.[k],r=data.hrSprint.runs[run];
        return '<article class="hr-history" data-retention="'+esc(k)+'"><b>'+esc(id)+' · '+esc(from)+'</b>'+
          (old?'<p>Bản nhớ lại · '+esc(old.answer)+'</p><p>Đối chiếu · '+esc([H.causes[r.cause],r.detail,r.fix].filter(Boolean).join(" · "))+'</p>'+
            (old.result?'<p>Đã ghi · '+({independent:"Đúng, tự nhớ",help:"Có trợ giúp",miss:"Chưa nhớ"})[old.result]+'</p>':
             '<div class="btnrow">'+[["independent","Đúng, tự nhớ"],["miss","Chưa nhớ"],["help","Có trợ giúp"]].map(([v,t])=>'<button class="btn" type="button" data-retrieve="'+v+'">'+t+'</button>').join("")+'</div>'):
           '<textarea class="field" rows="3" maxlength="260" aria-label="Bản tự nhớ lại"></textarea><button type="button" class="btn" data-retrieve="answer">Lưu rồi đối chiếu</button>')+'</article>';
      }).join("")+'</details>';
  }
  function retrieve(btn){
    const box=btn.closest("[data-retention]"),k=box.dataset.retention,iso=today(),run=k.slice(11),at=Date.now();
    if(busy()||iso!==k.slice(0,10)||!retrieval(iso)||!H.recallFocus(H.rows(data),iso).some(r=>r.run===run))return;
    const result=btn.dataset.retrieve,old=data.hrSprint.reviews?.[k],answer=box.querySelector("textarea")?.value.trim();
    if(old?.result||old&&result==="answer")return;
    if(!old&&!answer){toast("Viết bản tự nhớ lại trước khi đối chiếu.");return;}
    const v=old?{...old,result,rated:at}:{at,answer,run};
    const kept=E.reviews({[k]:v},data.hrSprint.runs)[k];
    if(!kept)return;
    (data.hrSprint.reviews??={})[k]=kept;
    saveData();render();
    const panel=document.querySelector("#todayCard .hr-due");if(panel)panel.open=true;
    if(document.getElementById("hrRoadmap").open)HrRoadmapView.refresh();
  }
  function validation(){
    if(busy())return "";
    const rows=V.history(data.hrSprint?.exams);
    return '<details class="hr-coach hr-exam"><summary>Đề riêng 60′ · '+rows.filter(x=>x.valid).length+' lượt hợp lệ</summary>'+
      '<p>Chỉ dùng đề mới do người ra đề độc lập giữ đáp án và test ẩn. Dùng thay lượt 60′ hôm đó. Bài công khai và mô phỏng máy chỉ để luyện.</p>'+
      '<p>Nhập phiếu mở đề của giám khảo để khóa bài học. Hết giờ, nhập phiếu chấm cùng khóa. Đối chiếu toàn bộ mã khóa với người ra đề. Chữ ký chỉ xác nhận nguồn khóa; không chứng minh danh tính, tính độc lập, đồng hồ hay người thực sự làm bài.</p>'+
      '<label>Phiếu JSON có chữ ký<input class="field" type="file" data-exam-verify accept=".json,application/json"></label>'+
      rows.map(r=>'<p>'+esc(r.iso+" · "+r.kind+" · "+(r.phase==="graded"?r.correct+"/"+r.total+" · AC "+r.code+"/"+r.codeTotal:r.phase==="open"?"Đã mở, chờ chấm":"Thiếu xác minh")+
        (r.missingOpen?" · Thiếu phiếu mở":r.conflict?" · Phiếu xung đột":r.qualified?" · Đủ điều kiện xét hạng nội bộ":" · Chưa đủ điều kiện")+(r.key?" · Khóa "+r.key.slice(0,16):""))+'</p>'+(r.key?'<details><summary>Mã khóa đầy đủ để đối chiếu</summary><p style="overflow-wrap:anywhere">'+esc(r.key)+'</p></details>':"")).join("")+'</details>';
  }
  let checking=false,lockDialog;
  function guard(){
    if(!lockDialog)return;
    const exam=V.pending(data,Date.now());
    if(!exam){
      if(lockDialog.open){lockDialog.close();render();}
      return;
    }
    const seconds=Math.ceil((exam.start+3600000-Date.now())/1000);
    lockDialog.textContent="Đề riêng "+exam.id+" · "+Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0")+" · Làm trên môi trường của giám khảo. Mở lại bài học khi hết 60′.";
    if(!lockDialog.open){
      for(const d of document.querySelectorAll("dialog[open]"))d.close();
      lockDialog.showModal();
    }
  }
  const checked=new Set();
  async function verifyStored(){
    if(checking)return;
    checking=true;
    try{
      const pending=Object.values(data.hrSprint?.exams||{}).filter(e=>!V.verified(e)&&!checked.has(V.canonical(e)));
      for(const e of pending){
        checked.add(V.canonical(e));
        await V.verify(e);
      }
      if(pending.length){guard();render();}
    }finally{checking=false;}
  }
  function init(){
    lockDialog=document.createElement("dialog");lockDialog.className="hr-lock";
    lockDialog.setAttribute("aria-label","Đề độc lập đang mở");document.body.append(lockDialog);
    lockDialog.addEventListener("cancel",e=>e.preventDefault());
    document.addEventListener("click",e=>{const btn=e.target.closest("[data-retrieve]");if(btn)retrieve(btn);});
    document.addEventListener("change",async e=>{
      const input=e.target.closest("[data-exam-verify]"),file=input?.files?.[0];if(!file||busy())return;
      try{
        if(file.size>65536)throw Error();
        const v=JSON.parse(await file.text());
        if(!await V.verify(v)||v.body.start>Date.now()||v.body.graded>Date.now()||busy())throw Error();
        const root=data.hrSprint??={};
        root.exams=V.merge(root.exams,{[v.signature]:v});
        await saveData();guard();render();
        if(document.getElementById("hrRoadmap").open)HrRoadmapView.refresh();
        toast("Đã kiểm chữ ký. Mã khóa "+v.key.slice(0,16));
      }catch{toast("Phiếu không hợp lệ, chưa đến giờ hoặc không xác minh được chữ ký.");}
      input.value="";
    });
    setInterval(()=>{guard();verifyStored();},1000);
  }
  return {lab,labForm,labReview,cppPractice,foundationFor,blankFor:iso=>blank[Number(iso.slice(-2))-14],questionFor:iso=>pairs[(Number(iso.slice(-2))-14)%pairs.length][0],init,verifyStored,guard,progress,retrieval,validation,project,practice,concept,pairs,milestones,busy};
})();
