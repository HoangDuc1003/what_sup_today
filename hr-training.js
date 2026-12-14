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
    bits:"Không tra bảng, viết biểu diễn 8-bit của 5, 12, 13; dự đoán AND, OR, XOR và dịch bit. Viết hàm tìm phần tử xuất hiện một lần khi mọi phần tử khác xuất hiện hai lần; thử dữ liệu rỗng theo contract đã chọn và dữ liệu có số âm.",
    arch:"Dùng cùng một ma trận 512×512, tự viết hai thứ tự duyệt để tính checksum. Đo nhiều lượt, ghi kiểu dữ liệu, kích thước và điều kiện đo; giải thích vì sao một thứ tự có thể kém locality. Không bịa chênh lệch hiệu năng.",
    lifetime:"Viết ví dụ vector thêm phần tử sau khi giữ iterator; không dereference iterator không còn hợp lệ. Tự sửa để lấy lại vị trí an toàn. Thử vector rỗng, một phần tử và nhiều lần tăng kích thước; giải thích lúc lifetime kết thúc.",
    vm:"Giả sử page size 4096 byte; tách page và offset cho địa chỉ 0, 4095, 4096, 8195. Với chuỗi trang 1,2,1,3,2,4, tự vẽ LRU với 2 và 3 frame, đếm fault và giải thích khác cache miss.",
    cppcore:"Viết hàm C++ tạo tài nguyên có chủ sở hữu và hai đường thoát sớm. Dùng tài nguyên quản lý vòng đời tự động, chạy cả hai nhánh; giải thích lúc giải phóng và thử trường hợp dữ liệu đầu vào rỗng.",
    schedule:"Ba process có (arrival,burst) là (0,5), (1,3), (2,1). Tự vẽ FCFS và RR quantum=2, quy ước tiến trình vừa đến vào hàng đợi trước tiến trình hết quantum. Tính waiting và turnaround từng process, rồi đổi quantum thành 3.",
    osreview:"Chọn một lỗi hệ thống từ nhật ký nếu đã có; đổi dữ kiện và tự giải lại. Nếu chưa có, vẽ LRU 2 frame cho 1,2,3,1,4,2 và RR quantum=2 cho burst 4,3,2 cùng đến lúc 0; lưu phép tính và giải thích.",
    debugcpp:"Viết hàm cộng hai số int có thể vượt giới hạn int, và hàm duyệt ngược vector rỗng hoặc một phần tử. Tự đặt ca biên, chạy với cảnh báo trình biên dịch; lưu một ca lỗi nhỏ, bản sửa và lý do."
  };
  const foundationFor=b=>foundation[b?.kind]||"Tự thực hiện một mục tiêu của task đã đọc trước khi bắt đầu. Ghi đầu vào, kết quả dự đoán, một ca biên, kết quả chạy và điều kiện áp dụng.";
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
      '<p><b>7′ phân biệt cách giải</b> · '+esc(question)+' Ghi điều kiện, bất biến, chi phí và một ca làm cách chọn sai.</p>'+
      '<details><summary>Đối chiếu sau khi tự trả lời</summary><b>'+esc(title)+'</b><p>'+esc(rule)+'</p><p>'+esc(code)+'</p><p>'+esc(trap)+'</p></details></details>';
  }
  function practice(b){
    if(b.planVersion!==3)return "";
    if(b.slot===2)return "10′ tự nhớ lại rồi 35′ kỹ thuật. Gõ C++17 từ trang trắng trong 8′, làm một mục trong bài học 20′ và so hai cách giải 7′. Đọc bài học trước, đóng tài liệu khi bấm Bắt đầu; đề tự làm hiện ngay trong lượt 35′.";
    if(b.slot===0)return (H.mock(b.kind)?"Mock luyện tập":"Medium · hướng tới AC trong 20–30′")+
      ". Tự làm 60′ gồm đọc thể lệ, chọn thứ tự, viết, chạy và 5′ rà nộp. Tự đặt ca kiểm thử. Lưu bản đầu trước khi chữa.";
    if(b.slot===1)return "25′ chữa lượt chính. Thu nhỏ ca sai, so với vét cạn và lưu test chống lặp lỗi. Sau đó bấm giờ 20′ để tự giải biến thể."+(H.isExtra(b)?" Có thể nghỉ nếu đã sửa và kiểm lại được.":"");
    const task={sem:"Dự đoán sửa list qua alias rồi viết lại với bản sao.",json:"Đọc log JSON, tách dòng hỏng và kiểm số bản ghi hợp lệ.",
      debug:"Viết test Python cho rỗng, trùng và dữ liệu sai.",pyreview:"Viết lại bài C++ gần nhất bằng Python và đối chiếu dữ liệu nhỏ."}[b.kind];
    return (task||"Tự viết Python, chạy một ca thường và một ca biên.")+" 20′ làm bài, 10′ lưu bản đầu, kết quả test và lời giải thích.";
  }
  const labels={Unknown:"Chưa đo",Observed:"Đã đo",Retained:"Nhớ lại được",TransferConfirmed:"Đã giải được biến thể"};
  function progress(){
    if(busy())return "";
    const states=E.states(data,today()),show=x=>x??"—";
    return '<details class="hr-coach"><summary>Bằng chứng theo kỹ năng · '+states.length+' nhóm</summary>'+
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
  return {foundationFor,blankFor:iso=>blank[Number(iso.slice(-2))-14],questionFor:iso=>pairs[(Number(iso.slice(-2))-14)%pairs.length][0],init,verifyStored,guard,progress,retrieval,validation,project,practice,concept,pairs,milestones,busy};
})();
