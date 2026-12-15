// Small practice controls inside the existing timetable. No new account or network storage.
const HrView=(()=>{
  "use strict";
  const H=HrSprint, today=()=>isoOf(todayUTC()), runs=()=>H.rows(data);
  const titles={diag:"Chẩn đoán · 2 câu mới",tools:"C++ và xác suất cơ bản",py:"Python · viết hàm",
    memory:"Bộ nhớ và SQL cơ bản",sem:"Python · sửa lỗi",systems:"C++ · đồng thời",collections:"Python · collections",
    repair:"Chữa S và thử biến thể",limits:"Chữa M và kiểm tra chi phí",transfer:"Chữa L và chuyển giao",
    drill:"Tự giải · bài mới",bits:"C++ · bit cơ bản",json:"Python · JSON",debug:"Python · kiểm thử",recall:"Ôn hai lỗi lặp",
    reviewA:"Chữa A và thử biến thể",reviewB:"Chữa B và thử biến thể",proc:"OS · process và thread",
    arch:"Systems · cache và locality",lifetime:"C/C++ · lifetime và UB",vm:"OS · bộ nhớ ảo",
    cppcore:"C++ · RAII và object",schedule:"OS · lập lịch",osreview:"OS · nhớ lại và tự giải thích",
    debugcpp:"C/C++ · tìm và sửa lỗi",cpprecall:"DSA · chọn cấu trúc dữ liệu",recap:"Ôn lỗi và kiểm tra nền tảng",
    pyreview:"Python · đọc log và collections",pyrecall:"Python · tự viết lại thao tác cốt lõi",
    pyA:"Python · list",pyB:"Python · chuỗi",pyC:"Python · deque",pyD:"Python · dict và dữ liệu",
    pyE:"Python · Counter và sort",pyF:"Python · đếm và thứ tự",pyG:"Python · tập hợp",pyH:"Python · subset"};
  const limit=H.limit;
  const difficultyLabel=b=>H.difficulty(b)?" · "+H.difficulty(b):"";
  const label=b=>b.kind==="cppOA"?"C++17 · "+H.cppTopic(b)+difficultyLabel(b):b.planVersion===3&&b.slot===1?(H.isExtra(b)?"Luyện thêm · ":"")+"Chữa và thử biến thể"+difficultyLabel(b):H.difficulty(b)?(H.isExtra(b)?"Luyện thêm":"Tự giải · bài mới")+difficultyLabel(b):H.isExtra(b)?"Luyện thêm · C++ 60′":H.mock(b.kind)?"Mock nội bộ "+b.kind+" · "+(H.bank(b).length+H.coding(b).length)+" câu":
    (b.planVersion===1?{tools:"C++ · STL và biên số",memory:"C/C++ · bộ nhớ"}[b.kind]:null)||titles[b.kind];
  const coach={
    knowledge:"Viết lại định nghĩa còn thiếu và một ví dụ tự tạo.",
    pattern:"Đổi một ràng buộc để phân biệt hai cách giải.",
    submission:"Rà ngôn ngữ, bản lưu và trạng thái từng lần nộp.",
    reading:"Trước khi viết, nêu kiểu trả về và tự đặt một ca biên.",
    logic:"Dùng dữ liệu nhỏ để bác bỏ ý tưởng sai. Giải thích vì sao bản sửa luôn đúng.",
    cost:"Từ giới hạn lớn nhất, tính số bước và tìm thao tác STL đắt nhất.",
    edge:"Lưu ca sai nhỏ nhất. Thử lại với phần tử trùng và giá trị sát giới hạn.",
    language:"Gõ lại đúng thao tác gây lỗi từ trí nhớ, rồi dùng nó trong bài mới.",
    debug:"So với cách vét cạn trên bộ nhỏ, tìm vị trí đầu tiên hai kết quả khác nhau.",
    clock:"Nếu kẹt 5 phút thì đổi câu. Giữ 5 phút cuối để kiểm tra lần nộp."
  };
  const key=r=>r.start+"-"+r.id;
  const live=r=>r&&!r.end&&Date.now()-r.start<limit(r)*60000;
  const next=day=>Object.values(nvPlan).filter(x=>x.iso>=day.iso)
    .map(x=>H.remaining(x,data).next).find(Boolean);
  const button=(act,id,txt,main=false)=>'<button type="button" class="btn '+(main?"hr-go":"")+'" data-hr="'+act+'" data-hr-id="'+esc(id)+'">'+esc(txt)+'</button>';
  // Keep 30-minute slices actionable when the underlying lab spans several hours.
  const practice={
    tools:"20′ tự viết phép cộng 64-bit, xóa phần tử và kiểm ca biên; 10′ liệt kê không gian mẫu nhỏ, phân biệt xác suất có điều kiện và độc lập. Mở Bài học để tự kiểm từng phần.",
    memory:"20′ phân biệt mảng/con trỏ và sửa lifetime; 10′ tự tính SELECT, WHERE, COUNT với NULL trên bảng nhỏ. Đây là phần ôn nền trước mock, không hoàn thành cả lab SQL hay bộ nhớ.",
    proc:"10′ vẽ process và hai thread, 15′ dự đoán thứ tự in khi có và không có wait, 5′ ghi điều kiện đảm bảo thứ tự và tài nguyên dùng chung.",
    systems:"10′ viết hai lịch xen kẽ làm mất một lượt tăng, 15′ sửa bằng khóa chung rồi thử, 5′ giải thích thứ tự lấy khóa để tránh vòng chờ.",
    bits:"5′ biểu diễn nhị phân, 15′ viết mask, powerOfTwo, Kernighan, reverseBits và XOR unique; 5′ thử 0, bit 31, toàn bit 1 và chỉ số dịch ngoài miền; 5′ giải thích bất biến và độ phức tạp.",
    arch:"5′ dự đoán cache line, 15′ so sánh hai thứ tự duyệt cùng ma trận, 5′ kiểm checksum và 5′ ghi điều kiện đo.",
    lifetime:"10′ vẽ vòng đời vector, 15′ sửa đoạn dùng iterator cũ sau khi thêm phần tử, 5′ giải thích khi nào cần lấy lại iterator.",
    vm:"10′ tách số trang và offset, tự viết samePage với uint64_t và thử 4095/4096; 15′ tự chạy LRU trên cùng chuỗi với 2 và 3 khung, 5′ phân biệt lỗi trang với cache miss.",
    cppcore:"5′ tìm chủ sở hữu tài nguyên, 15′ thay con trỏ sở hữu bằng RAII, 5′ thử trả về sớm, 5′ giải thích thời điểm giải phóng.",
    schedule:"10′ vẽ lịch FIFO và RR cho 3 tiến trình, 15′ tính thời gian chờ và đáp ứng khi đổi quantum, 5′ so lại bằng tay.",
    osreview:"Chọn lỗi OS trong hai mock, đổi kích thước trang hoặc thứ tự khóa. 20′ giải lại từ đầu, 5′ giải thích, 5′ đối chiếu. Nếu chưa có lỗi, tự chạy LRU và RR trên bộ số mới.",
    debugcpp:"10′ tìm lỗi signed/unsigned và cộng tràn, 10′ tạo ca sai nhỏ nhất rồi sửa, 5′ thử biên lớn, 5′ ghi khác biệt trước và sau.",
    cpprecall:"10′ chọn cấu trúc cho FIFO, top-k và tra cứu trùng, 15′ viết thao tác chính, 5′ nêu cận chặt và ca xấu nhất. Tách rõ Θ và O.",
    recap:"30′ làm lại các câu sai hoặc bỏ trống trong hai mock hỗn hợp, ưu tiên nhóm mất nhiều câu. 25′ thay dữ kiện và kiểm bằng cách khác, 5′ lưu lỗi còn lặp. Ghi là lượt ôn.",
    pyrecall:"5′ nhớ cú pháp, 15′ viết hàm cộng điểm theo tên, sắp theo tổng giảm rồi tên tăng. 5′ thử rỗng, trùng và hòa. 5′ lưu mã cùng kết quả."
  };
  function shortPractice(b){
    if(b.kind==="cppOA")return HrTraining.cppPractice(b);
    if(b.planVersion===3)return HrTraining.practice(b);
    if(b.planVersion!==2)return "";
    if(H.follows[b.kind])return "Chữa mock 20′. Chọn câu code tốn nhiều thời gian, tự giải biến thể 35′, rồi lưu bản đầu và ca kiểm 5′. Nếu sai trắc nghiệm, giải thích lại câu sai trước khi đổi dữ kiện.";
    return practice[b.kind]||"";
  }
  // Short transfer questions added after the audit. The offline solver has
  // no access to these prompts or explanations. Pick one within the review.
  const variants={
    front:["Băng chuyền có 12 ô đánh số từ 0. Ô đầu là 9, lấy đi 5 kiện. Kiện tiếp theo nằm ở đâu?","Ô 2. Sau mỗi lần lấy, đầu hàng tăng một rồi quay vòng. Tính (9 + 5) % 12, đừng cộng thêm một."],
    repeat:["Tệp có 23 byte. Đọc từ vị trí 2, mỗi lần nhảy 5 byte. Đọc được bao nhiêu lần?","5 lần ở 2, 7, 12, 17, 22. Nếu giảm độ dài xuống 22, chỉ còn 4 lần. Chỉ số cuối phải nhỏ hơn độ dài."],
    groups:["Chọn 5 trong 10 module, có 2 module bắt buộc. Có bao nhiêu bản cài khác nhau?","Còn 3 chỗ cho 8 module. C(8,3) = 56 vì thứ tự cài không tạo thêm một tập mới."],
    having:["Ba khách có lần lượt 2, 5, 5 đơn. Trả một dòng cho mỗi khách có ít nhất 5 đơn. Đếm khách hay đơn?","2 dòng. GROUP BY customer_id HAVING COUNT(*) >= 5. Điều kiện được xét sau khi gom nhóm."],
    once:["Cảm biến báo độc lập trong hai lần thử, mỗi lần có xác suất 40%. Xác suất chỉ báo một lần là bao nhiêu?","48%. Hai thứ tự rời nhau, mỗi thứ tự có xác suất 0,4 × 0,6. Nếu đề hỏi ít nhất một lần thì kết quả là 64%."],
    draw:["Rút 2 thẻ khác nhau từ 3 thẻ xanh và 5 thẻ đen. Xác suất có cả hai màu có tử số tối giản bằng bao nhiêu?","15. Có 3 × 5 cặp khác màu trên C(8,2) = 28 cặp. Xác suất ở lần lấy sau phụ thuộc thẻ đã lấy."],
    setbit:["Mở rộng · Cần bao nhiêu bit kiểm tra để sửa một lỗi bit bất kỳ cho 10 bit dữ liệu, không có bit chẵn lẻ bổ sung?","4 bit. Cần phân biệt trường hợp nguyên vẹn và mỗi vị trí lỗi. Tìm r nhỏ nhất sao cho 2^r ≥ 10 + r + 1. Với r = 3 chỉ có 8 trạng thái, r = 4 có 16."],
    tree:["Mở rộng · Cây AVL cao 3 cạnh có ít nhất bao nhiêu nút? Cây rỗng cao −1.","7. Để ít nút nhất, hai cây con cao h−1 và h−2. Bắt đầu N(−1)=0, N(0)=1 rồi cộng 1 cho gốc. Các mức tiếp theo là 2, 4, 7."],
    streak:["Chuỗi kiểm định có kết quả đạt, đạt, lỗi, đạt. Muốn biết chuỗi đạt dài nhất, cần giữ những gì?","Giữ độ dài chuỗi đang xét và kỷ lục. Một lỗi cắt đứt mọi chuỗi đi qua nó. Kết quả là 2, cuối lượt biến đang xét bằng 1."],
    window:["Tìm đoạn dài nhất có phí không âm, tổng không quá K và không trùng mã. Khi nào dịch đầu trái?","Khi tổng vượt K hoặc mã mới đã xuất hiện. Trừ phí và giảm tần suất cho đến khi cả hai điều kiện cùng đúng. Nếu có phí âm, phải xét lại tính đơn điệu."],
    equalPrefix:["Hai sổ có giao dịch âm và dương. Đếm đoạn dài ít nhất k có cùng tổng. Vì sao không co cửa sổ theo tổng?","Thêm phần tử âm có thể hạ tổng. Lấy hiệu rồi dùng hai tổng tiền tố bằng nhau. Khi xét r, thêm tiền tố r−k vào bảng trước khi đếm để nhận cả đoạn dài đúng k."],
    deadlines:["Một ngày làm được một việc. Ba việc có cặp (hạn, điểm) là (1,4), (1,8), (2,6). Có nên giữ việc đầu tiên?","Không. Xét lần lượt theo hạn và loại điểm nhỏ nhất khi quá sức chứa. Giữ 8 và 6 được 14. Cách này giả định mỗi việc chiếm đúng một ô."],
    partition:["Chia [1,8,9] thành đúng hai đoạn không rỗng sao cho tổng độ rộng nhỏ nhất. Có thể đổi thứ tự không?","Phải giữ thứ tự. Hai cách cắt có chi phí 1 và 7. Với dãy dài, thử mọi vị trí bắt đầu của đoạn cuối rồi cộng chi phí tối ưu của phần trước."]
  };
  function lessons(r){
    if(!r?.end||runs().some(x=>!x.end))return "";
    return reviewCards(HrReading.forBlock(r));
  }
  function reviewCards(cards){
    if(runs().some(x=>!x.end))return "";
    if(!cards.length)return "";
    const practice=cards.map(c=>c.transfer?[c.transfer,c.ask+" "+c.decision]:variants[c.id]).filter(Boolean);
    const identify=c=>(c.ask?'<p><b>'+esc(c.ask)+'</b></p><p>'+esc(c.decision)+'</p>':'<p>'+esc(c.params)+'</p>')+
      (c.check?'<p>'+esc(c.check)+'</p>':'');
    const vec=v=>"["+v.join(", ")+"]";
    return '<section class="hr-lessons"><strong>Thử lại từ trí nhớ · '+cards.length+' thẻ</strong>'+
      '<p>Chọn thẻ liên quan đến lỗi trong giờ chữa đã có. Đoán kết quả, tự viết lại rồi mới mở phần đối chiếu. Đổi một dữ kiện và giải thích khi nào cách này sai.</p>'+
      (practice.length?'<p><b>Không xem mẫu · Chọn một tình huống, tự nêu hướng giải và một trường hợp khiến hướng đó sai.</b></p>'+practice.map(([question,answer])=>
        '<details class="hr-transfer"><summary>'+esc(question)+'</summary><p>'+esc(answer)+'</p></details>').join("")+'<p><b>Thẻ liên quan</b></p>':"")+
      cards.map(c=>{
        const x=c.example;
        const input="a = "+vec(x.a)+(c.mode==="program"?", b = "+vec(x.b)+", k = "+x.k:"");
        return '<details data-lesson="'+esc(c.id)+'"><summary>'+esc(c.title)+'</summary>'+
          identify(c)+'<p>'+esc(c.rule)+'</p>'+
          '<code>'+esc(input)+'</code><details><summary>Đối chiếu kết quả và C++17</summary>'+
          '<p>Kết quả mong đợi <b>'+x.y+'</b>. Dùng <code>ll</code> cho <code>long long</code> và <code>V</code> cho <code>vector&lt;ll&gt;</code>. LLONG_MIN báo đầu vào ngoài phạm vi ví dụ.</p>'+
          '<pre><code>'+esc("ll solve(V a, V b, ll k){\n"+c.code+"\n}")+'</code></pre></details></details>';
      }).join("")+'</section>';
  }
  function item(b){
    const r=b.run, k=b.kind, task=TASKS[b.id], blind=H.isBlind(k);
    const available=b.iso===today()&&!isDone(b.id);
    const blindNote=k==="cppOA"?HrTraining.cppPractice(b):H.mock(k)?"60′ độc lập · trên 80% số câu và ít nhất 2 AC. Đề 3 câu cần 3/3. Giữ 5′ cuối rà nộp. Khối chữa riêng 60′ gồm chữa 20′, biến thể 35′, proof 5′.":
      H.python(k)?"20′ tự viết Python + 10′ kiểm thử, chữa và ghi proof. Ghi đúng mức hỗ trợ.":"45′ độc lập + 15′ tự chữa. Ghi lúc chốt ý, viết, debug và nộp.";
    const mixed=H.bank(b).length;
    const slice=shortPractice(b);
    const note=b.planVersion===3?slice+(H.mock(k)?" Mục tiêu trên 80% từng đề, tối thiểu 2 AC.":""):mixed?(mixed+" trắc nghiệm + 2 code · Mốc "+H.minimum(mixed+2)+"/"+(mixed+2)+". "+blindNote):H.isExtra(b)?"Chỉ làm khi còn lỗi lặp hoặc chưa kiểm lại được bằng bài mới. Nếu đã vững, nghỉ khối này. "+blindNote:blind?blindNote:slice||task.t+" "+task.dod+(b.planVersion===2&&b.id.startsWith("nv-")?" Buổi này lấy một phần vừa "+b.size+"′; chỉ tích cả task khi đạt đầy đủ tiêu chí.":"");
    const count=r?.end&&!r.manual?HrReading.forBlock(r).length:0;
    const access=count?" · Có "+count+" thẻ tự kiểm trong kết quả":"";
    const fixes=H.follows;
    const source=fixes[k]?runs().findLast(x=>x.kind===fixes[k]):b.planVersion===3&&b.slot===1?runs().findLast(x=>x.iso===b.iso&&x.slot===0):null;
    const previous=source?.end&&!source.manual&&!source.reviewed?source:null;
    const repair=previous&&available&&!HrTraining.busy()?button("fix",key(previous),"Chữa "+(fixes[k]||"bản đầu")+(b.planVersion===3?" · 25′":" · 20′")):"";
    const finish=isDone(b.id)?'<span class="small">Đã xong</span>':button("done",b.id,"Xong",true);
    const actions=r?.manual?"":(!r||r.end)&&HrTraining.busy()?"":r?.end?button("detail",key(r),"Xem kết quả")+(r.reviewed?"":button("fix",key(r),"Ghi bản chữa")):
      r?button("open",key(r),"Tiếp tục · "+limit(b)+"′"):available?button("start",b.id,"Bắt đầu · "+limit(b)+"′"):"";
    return '<div class="hr-item" data-hr-task="'+esc(b.id)+'"><b>'+esc(b.language)+difficultyLabel(b)+' · '+b.size+' phút · '+esc(b.id)+'</b><p>'+esc(note+access)+'</p>'+
      (r?.end&&!r.manual?'<p>'+esc(result(r))+'</p>':"")+'<div class="btnrow">'+finish+actions+repair+HrRoadmapView.lessonButton(b)+'</div></div>';
  }
  const result=r=>H.lang(r.kind)+difficultyLabel(r)+" · L"+r.level+" · "+({new:"mới",seen:"đã xem",repeat:"ôn lại"})[r.novelty]+" · "+
    r.q.map((q,i)=>"Q"+(i+1)+" "+H.outcomes[q.result]).join(", ")+" · "+H.causes[r.cause];
  function coachPanel(day){
    if(day.iso!==today()||day.off||day.taper||day.after)return "";
    const c=H.coaching(day,data);
    if(c.busy)return '<p class="small">Đang đo độc lập · chốt bản đầu trước khi mở chữa bài.</p>';
    const rank={unmeasured:"Chưa có điểm đề riêng",building:"Đang tích lũy bằng chứng",S:"S · 2 mock", "S+":"S+ · 3 mock"}[c.readiness.rank];
    const evidence=c.readiness.last.map(m=>m.kind+" "+(m.valid?m.correct+"/"+m.total+" · code "+m.code+"/"+m.codeTotal:"không đủ điều kiện đo")+(m.qualified?" · đủ điều kiện":"")).join(" | ");
    const recall=c.recall.length?"Tự nhớ lại trước khi đối chiếu trong roadmap · "+c.recall.map(x=>x.id).join(" · "):"Chưa có lỗi đến hạn hợp lệ.";
    const optional=c.optional==="rest"?" Khối thêm: ưu tiên nghỉ; không có lỗi độc lập gần đây cần luyện thêm.":
      c.optional==="targeted"?" Khối thêm: chỉ dùng nếu biến thể vẫn sai.":c.optional==="unknown"?" Khối thêm: chưa đủ dữ liệu; ưu tiên đo trong giờ chính, không luyện thêm theo phỏng đoán.":"";
    const top=c.top.map(x=>H.causes[x.cause]+" · "+x.count+" lượt · "+x.minutes+"′ đã ghi"+(x.unknown?" + "+x.unknown+" lượt chưa đo":"")+(x.topic?" · có chủ đề đã ghi":" · chưa đủ căn cứ chọn chủ đề")).join(" | ");
    return '<details class="hr-coach"><summary>Chế độ luyện tối ưu · '+esc(rank)+'</summary>'+
      '<p><b>Bước đo:</b> '+esc(c.independent?"Bài mới L0; nêu contract, bất biến, chi phí; lưu lần đầu.":"Chẩn đoán trước; chưa suy ra điểm yếu từ bài có hướng dẫn.")+'</p>'+
      '<p><b>80/20:</b> '+esc(top||"Chưa có lỗi độc lập chưa xử lý trong ba lượt gần nhất.")+'</p>'+
      '<p><b>Ôn đến hạn:</b> '+esc(recall)+' Dùng trong giờ ôn đã xếp, không thêm giờ.</p>'+
      '<p><b>Luật chữa:</b> một ca sai nhỏ → nguyên nhân → sửa → biến thể không nhìn đáp án. Hết giờ dừng; không đuổi theo AC.</p>'+
      '<p><b>Proof:</b> bản đầu | ca hỏng | nguyên nhân | bản sửa | test mới | L0–L5. Mốc chưa đo để trống.</p>'+
      '<p><b>Mock gần nhất:</b> '+esc(evidence||"Chưa có lượt ghi")+'. S: 2 đề khác nhau ≥90%; S+: 3 đề khác nhau ≥95%. Cả hai cần phiếu mở và chấm cùng khóa, đề hỗn hợp và đề thuần code, tất cả câu code AC trong giờ và đã chữa. Chữ ký không tự chứng minh tính độc lập. Không phải điểm chuẩn NVIDIA.</p>'+
      '<p class="small">Nghỉ đúng khung, không dồn buổi đã qua.'+esc(optional)+'</p>'+HrTraining.progress()+HrTraining.validation()+'</details>';
  }
  function stretchPanel(day){
    if(day.iso!==today())return "";
    const f=H.fastTrack(day,data);
    if(!f)return "";
    return '<details class="hr-coach"><summary>Thử thách Medium · '+f.count+' AC nhanh · '+f.minutes+'′</summary>'+
      '<p>Đã tiết kiệm '+f.saved+'′ từ lượt đo; vẫn giữ 15′ chữa mỗi bài. Sau khi ghi bản chữa và làm các task chính còn lại, chọn tối đa một bài chưa gặp, hoặc nghỉ. Tự làm L0, không xem lời giải. Đây là luyện thêm, không tự cộng điểm hoặc tích task.</p>'+
      f.problems.map(p=>'<p><a target="_blank" rel="noopener noreferrer" href="'+esc(p.url)+'">'+esc(p.title)+' ↗</a></p>').join("")+
      '</details>';
  }
  function summary(day){
    const done=runs().filter(r=>r.end&&!r.manual), {cpp:measured,eligible}=H.stats(data);
    const width=Math.min(3,Math.floor(measured.length/2));
    const latest=width?measured.slice(-width):[], prior=width?measured.slice(-2*width,-width):[];
    const lost=a=>a.reduce((s,r)=>s+(r.lost||0),0);
    const counts=(a,c)=>a.filter(r=>r.cause===c).length;
    const compare=Object.keys(H.causes).filter(c=>c!=="none"&&counts([...prior,...latest],c))
      .map(c=>H.causes[c]+" "+(prior.length?counts(prior,c)+"/"+prior.length+" → ":"")+counts(latest,c)+"/"+latest.length).join(" · ");
    const m=done.filter(r=>H.mock(r.kind)), trend=m.map(r=>{
      const g=H.grade(r);
      return r.kind+" "+(H.usable(r)?g.correct+"/"+g.total+(H.qualifies(r)?" ✓":"")+(H.unassisted(r)?" (không mẫu)":""):"lịch sử / không đủ điều kiện đo");
    }).join(" · ");
    const mixed=m.findLast(r=>H.usable(r)&&H.bank(r).length);
    const weak=mixed&&H.grade(mixed).missed[0];
    const due=H.recallFocus(done,day.iso);
    const inRun=runs().some(r=>!r.end);
    const legacy=Object.entries(data.hrSprint||{}).filter(([k])=>/^2026-12-/.test(k));
    const oldResults={pass:"qua test",sample:"qua ví dụ",wrong:"sai",error:"lỗi chạy",timeout:"quá giờ",unfinished:"chưa nộp"};
    const {core:remaining,extra}=H.remaining(day,data);
    const headline=day.iso<today()?"Lịch sử":day.off?"Ngày nghỉ":day.taper?"Ôn nhẹ · tối đa 25′":day.after?"Chuyển sang luyện phỏng vấn":extra?"Còn "+remaining+"′ chính + "+extra+"′ tùy chọn":remaining?"Còn "+remaining+"′ theo lịch":"Đã xong lịch";
    if(inRun)return '<section class="hr-summary"><div class="hr-summary-head"><strong>Đang đo độc lập</strong><button class="btn" type="button" data-roadmap="open">Roadmap · đã khóa</button></div>'+
      runs().filter(x=>!x.end).map(x=>button("open",key(x),"Tiếp tục · "+x.id)+button("done",x.id,"Xong",true)).join("")+'</section>';
    const lead=inRun?"Chốt lượt đang mở trước khi học thêm":day.priority?"Sửa trước · "+H.causes[day.priority]:measured.length?"Kiểm tra trên bài mới":"Chưa đủ dữ liệu C++ L0";
    return '<section class="hr-summary"><div class="hr-summary-head"><strong>'+H.status+'</strong><button type="button" class="btn" data-roadmap="open">Roadmap · 13 ngày</button></div><p>'+headline+' · '+lead+'</p>'+
      (!inRun&&weak&&remaining?'<p>Trong giờ chữa, ôn '+esc(weak[0])+' trước · '+weak[1]+' câu sai hoặc bỏ trống ở '+mixed.kind+'. Tự giải thích rồi đổi dữ kiện và làm lại.</p>':"")+
      (!inRun&&day.priority&&remaining?'<p>'+esc(coach[day.priority])+'</p>':"")+
      (!inRun&&!day.off&&!day.taper&&!day.after&&remaining&&due.length?'<p>Nhớ lại lỗi khi chữa · '+due.map(r=>esc(r.id)).join(", ")+'</p>':"")+HrTraining.retrieval(day.iso)+coachPanel(day)+stretchPanel(day)+
      '<details><summary>Nhật ký lỗi và thể lệ · '+done.length+' lượt</summary>'+
      '<p>13–25/12 là cửa sổ luyện. Lịch tăng cường tối đa 180′/ngày, ngày 25 là 120′; ngày đã bắt đầu giữ lịch cũ. Có 5 mock dự kiến, mỗi mock có khối chữa riêng. Bài dự phòng thay bài đã gặp, không cộng thêm chỉ tiêu.</p>'+
      '<p>80/20 · Ưu tiên lỗi gây mất nhiều phút nhất trong ba lượt C++ mới tự làm. Nếu bằng nhau, chọn lỗi lặp. Bốn khối thêm dành cho lỗi còn tồn tại. Form Spring nêu HackerRank 60′. Số câu, điểm, trừ điểm và ngôn ngữ từng câu còn chờ xác nhận. Summer là đợt riêng. Từ 14/12, thay khối Python chưa bắt đầu bằng DSA C++17; học Python cho JD sau OA.</p>'+
      '<p>Nếu cho C++, tiếp tục. Nếu chỉ cho Python, chuyển dạng đã hiểu sang Python và đo lại. Nếu khác nhau, theo từng câu. Không sử dụng trợ lý trong bài thi.</p>'+
      '<p>'+esc(compare?"Lượt C++ mới L0 có lỗi chính · "+compare:"Chưa ghi nhận lỗi trong các lượt C++ mới, L0.")+
      (prior.length&&[...prior,...latest].every(r=>r.lost!=null)?" · Phút mất "+lost(prior)+" → "+lost(latest):"")+
      (prior.length?" · Hai nhóm liên tiếp, "+width+" lượt mỗi nhóm. Xem lại độ khó trước khi kết luận.":"")+'</p>'+
      (trend?'<p>Mock tự ghi · '+esc(trend)+' · '+(eligible?"Hai phiên liên tiếp đạt mục tiêu nội bộ.":"Cần hai phiên liên tiếp đạt mục tiêu.")+' Dấu ✓ cần trên 80% từng đề và ít nhất 2 AC đúng giờ, L0, rà nộp, giải thích và đã chữa. Không phải điểm chuẩn.</p>':"")+
      done.slice().reverse().map(r=>'<div class="hr-history">'+button("detail",key(r),r.iso.slice(8)+" · "+r.id)+' '+esc(result(r))+(r.reviewed?"":button("fix",key(r),"Chữa"))+'</div>').join("")+
      runs().filter(r=>!r.end).map(r=>button("open",key(r),"Lượt đang mở · "+r.id)).join("")+
      legacy.map(([iso,x])=>'<p>'+esc(iso)+' · Python cũ · '+
        esc(Object.hasOwn(oldResults,x.result)?oldResults[x.result]:x.started?"đã bắt đầu":"đã ghi chuẩn bị")+
        (x.minutes?" · "+x.minutes+"′":"")+(x.fix?" · "+esc(x.fix):"")+'</p>').join("")+
      '<p>Chỉ nhập ghi chú luyện tập. Proof, mốc giờ và lỗi sẽ có trong file xuất và đồng bộ nếu đã cấu hình. Tự lưu mã gốc riêng.</p></details></section>';
  }
  let dlg, current, mode;
  const blank=v=>v??"—";
  const input=(name,label,required=false,type="number")=>'<label>'+esc(label)+'<input name="'+name+'" class="field" type="'+type+'" '+
    (type==="number"?'step="any" min="0" max="999"':'maxlength="260"')+(required?" required":"")+'></label>';
  const select=(name,label,obj)=>'<label>'+label+'<select class="field" name="'+name+'" required><option value="">Chọn</option>'+
    Object.entries(obj).map(([k,v])=>'<option value="'+k+'">'+esc(v)+'</option>').join("")+'</select></label>';
  function quiz(r){
    const list=H.bank(r);
    if(!list.length)return "";
    return '<p>Đề luyện theo tường thuật 20'+r.paper.slice(1)+' · 3′ quét, 21′ trắc nghiệm, 31′ code, 5′ rà. Câu trống tính sai. Lựa chọn được lưu và khóa khi hết giờ.</p>'+
      '<details class="hr-quiz" open><summary>Trắc nghiệm · <span id="hrCount"></span></summary>'+
      list.map(([,question,options],i)=>'<fieldset><legend>'+(i+1)+'. '+esc(question)+'</legend>'+
        options.map((label,j)=>'<label><input type="radio" name="mcq'+i+'" value="'+j+'" '+(r.answers[i]===j?"checked":"")+'> '+esc(label)+'</label>').join("")+'</fieldset>').join("")+'</details>';
  }
  function feedback(r){
    if(!H.mock(r.kind))return "";
    const g=H.grade(r), list=H.bank(r), need=Math.max(0,g.need-g.correct);
    const tally='<p><b>'+g.correct+'/'+g.total+' · '+(100*g.correct/g.total).toFixed(1)+'%</b> · '+(need?'Cần thêm '+need+' câu để vượt 80%':'Vượt 80%')+
      (list.length?' · Trắc nghiệm '+g.right+'/'+list.length:'')+' · Code mới L0 '+g.code+'/'+r.q.length+'</p>';
    const codeNote=g.code<2?"<p>Cần thêm "+(2-g.code)+" AC độc lập cho phần code. Chữa câu chưa đạt trước khi tăng độ khó.</p>":"";
    if(!list.length)return tally+codeNote;
    const errors=list.map(([topic,prompt,choices,key,why],i)=>{
      const v=r.answers[i];
      if(v===key)return "";
      return '<li><b>'+esc(topic)+' · '+(i+1)+'</b> '+esc(prompt)+'<br>'+esc(choices[v]??"Bỏ trống")+' → <b>'+esc(choices[key])+'</b>. '+esc(why)+'</li>';
    }).join("");
    return tally+codeNote+(errors?'<details open><summary>Chữa trắc nghiệm · '+esc(g.missed.map(([k,n])=>k+" "+n).join(" · "))+'</summary><ul>'+errors+'</ul></details>':"");
  }
  // A local exercise has no online submission or platform AC to measure.
  // Keep the same run schema, required evidence and explicit completion gate.
  const quickLog=r=>!H.mock(r.kind)&&H.coding(r).length===0;
  const localResults={local:"Đã kiểm đúng tại máy / tự giải thích",partial:"Một phần",wrong:"Sai / lỗi",open:"Chưa xong"};
  const noveltyOptions={new:"Mới, chưa gặp",repeat:"Làm lại",seen:"Đã xem lời giải"};
  const levelOptions=["L0 · Tự làm","L1 · Tra cứu","L2 · Chiến lược","L3 · Mã giả","L4 · Mã một phần","L5 · Đáp án"];
  function quickForm(r){
    return '<form class="hr-quick" data-hr-quick="true">'+HrTraining.labForm(r)+
      '<p class="hr-quick-lead"><b>Ghi nhanh · khoảng 30–60 giây</b><br>Chỉ ghi kết quả bản đầu trong giờ. Không cần nhập mốc chưa đo.</p>'+
      '<div class="hr-fields">'+select("result0","Kết quả trong giờ",localResults)+
      select("level","Hỗ trợ cao nhất",levelOptions)+select("novelty","Loại lượt",noveltyOptions)+
      select("cause","Lỗi chính",H.causes)+
      select("skillId","Kỹ năng chính (tùy chọn)",HrEvidence.skills).replace(" required","")+'</div>'+
      '<label>Proof · ghi chú kết quả hoặc đường dẫn bản đầu<textarea name="proof" class="field" rows="2" maxlength="260" required placeholder="Đã làm được gì? Còn vướng gì?"></textarea></label>'+
      (r.planVersion>=2&&r.id.startsWith("nv-")?'<label class="hr-quick-check"><input type="checkbox" name="criteriaMet"> Đã đạt đầy đủ mục “Đạt khi” của task gốc (không chỉ phần ôn).</label>':"")+
      '<details class="hr-quick-more"><summary>Ghi thêm nếu đã đo (không bắt buộc)</summary>'+
      input("detail","Lỗi cụ thể / ca biên",false,"text")+input("pattern","Kỹ năng vừa dùng",false,"text")+
      '<div class="hr-fields">'+input("idea0","Chốt ý · phút")+input("run0","Chạy lần đầu · phút")+
      input("impl","Viết mã · phút")+input("debug","Debug · phút")+input("lost","Phút mất vì lỗi")+
      input("compileAttempts","Số lần biên dịch")+input("compileMinutes","Phút biên dịch thành công đầu tiên")+
      input("syntaxErrors","Số lỗi cú pháp")+
      select("syntaxSeverity","Mức lỗi cú pháp",{none:"Không",minor:"Nhẹ",severe:"Chặn chạy"}).replace(" required","")+
      '</div><label><input type="checkbox" name="noSamples"> Tự kiểm bằng ca mới, không xem hay chạy ví dụ công khai.</label></details>'+
      '<p class="small">Không tự xác nhận hoàn thành, không tính điểm OA và không tạo AC. Có thể xem hoặc ghi bản chữa trong Nhật ký lỗi sau khi lưu.</p>'+
      '<button type="submit" class="btn hr-go">Lưu bản đầu</button></form>';
  }
  function logForm(r){
    const k=r.kind, qs=H.coding(r),multi=qs.length>1;
    const links=qs.map((slug,i)=>'<a class="btn" target="_blank" rel="noopener noreferrer" href="'+esc(H.problemUrl(slug))+'">Câu '+(i+1)+' ↗</a>').join(" ");
    const start='<div class="hr-bar"><b id="hrClock" role="timer"></b> '+links+'</div><p id="hrStage" class="small"></p>'+
      '<div class="btnrow">'+button("done",r.id,"Xong",true)+'</div><p class="small">Xong ngay, không cần khai báo. Biểu mẫu đo kết quả bên dưới chỉ dùng nếu muốn lưu số liệu.</p>';
    const instructions=k==="cppOA"?HrTraining.cppPractice(r):r.planVersion===3?(r.slot===2?"C++17 từ trang trắng 8′, thực hành 20′ và tự so hai cách giải 7′. "+HrTraining.blankFor(r.iso)+" "+HrTraining.foundationFor(r)+" "+(r.labVersion===1?"Bài tự xây lời giải mở trong 7′ cuối.":HrTraining.questionFor(r.iso)):r.slot===1?"Đã chữa 25′. Tự giải biến thể trong 20′ rồi lưu bản đầu.":HrTraining.practice(r)):H.mock(k)?(H.bank(r).length?"L0 · 3′ quét, 21′ MCQ, 31′ code, 5′ rà. Điều chỉnh trong giới hạn 60′; hết giờ mới chữa.":"L0 · 5′ quét, 50′ code, 5′ rà. Đổi câu sau 5′ bế tắc. Hết giờ mới chữa."):
      k==="diag"?"Quét cả hai, chọn câu có hướng rõ trước. 45′ làm độc lập, 15′ giữ bản đầu và chữa.":k==="drill"?(H.difficulty(r)?H.difficulty(r)+" · C++17, L0. Nếu đã gặp, đổi đề dự phòng. ":"")+"Tự giải 45′. Sau đó dành 15′ kiểm tra biên, sửa và ghi proof.":
      /^py[A-H]$/.test(k)?"20′ tự viết Python, giữ bản đầu. Dùng 10′ còn lại kiểm tra dữ liệu biên, sửa và ghi proof. Hết giờ ghi đúng kết quả, không kéo dài để đủ AC.":
      H.follows[k]?"Khối chữa 20′ đã làm trước khi mở lượt này. Tự giải biến thể trong 35′; sau cutoff lưu proof trong 5′ còn lại.":shortPractice(r)||TASKS[r.id].t+" "+TASKS[r.id].dod;
    const flow=H.activeProtocol(r);
    const timed=flow.length?'<details><summary>Quy trình thời gian</summary><ol>'+flow.map(([m,t])=>'<li>'+m+'′ · '+esc(t)+'</li>').join("")+'</ol></details>':"";
    if(quickLog(r))return start+'<p>'+esc(instructions)+'</p>'+timed+quickForm(r);
    return start+'<p>'+esc(instructions)+'</p>'+timed+(qs.length?'<p>Chỉ đọc mô tả và ràng buộc. Che ví dụ công khai, tự đặt ca biên và ghi hướng giải trước khi chạy. Gặp đề quen thì ghi đúng trạng thái. Giữ bản đầu trước khi sửa.</p>':"")+
      (qs.length&&!r.alt?button("swap",key(r),"Đã gặp · đổi đề, giữ đồng hồ"):"")+
      '<form>'+quiz(r)+HrTraining.labForm(r)+'<p>Ghi trong 5′ cuối · mốc tính từ đầu phiên. Bỏ trống mốc chưa đo. Nếu tự đặt ca kiểm thử, chỉ ghi phút chạy đầu tiên.</p>'+
      Array.from({length:qs.length||1},(_,i)=>'<fieldset><legend>Câu '+(i+1)+'</legend><div class="hr-fields">'+
        select("result"+i,"Kết quả trong giờ",qs.length?H.outcomes:{local:"Đã kiểm đúng tại máy / tự giải thích",partial:"Một phần",wrong:"Sai / lỗi",open:"Chưa xong"})+input("idea"+i,"Chốt ý · phút")+input("run"+i,"Chạy lần đầu")+input("sample"+i,"Qua mẫu công khai")+
        input("submit"+i,"Nộp lần đầu")+input("ac"+i,"AC · phút")+'</div>'+(qs.length?'<div class="btnrow hr-stamps"><button type="button" class="btn" data-hr-stamp="submit'+i+'">Ghi phút nộp</button><button type="button" class="btn" data-hr-stamp="ac'+i+'">Ghi phút AC</button></div>':"")+'<details><summary>Lần nộp đầu và chuyển câu</summary><div class="hr-fields">'+
        input("open"+i,"Mở câu")+input("first"+i,"Kết quả đầu",false,"text")+input("wrong"+i,"Số lần sai")+input("change"+i,"Lý do đổi câu",false,"text")+'</div></details></fieldset>').join("")+
      '<details><summary>Đo kỹ năng · để trống nếu chưa đo</summary><div class="hr-fields">'+
      select("skillId","Kỹ năng chính",HrEvidence.skills).replace(" required","")+
      input("compileAttempts","Số lần biên dịch")+input("compileMinutes","Phút biên dịch thành công đầu tiên")+
      input("syntaxErrors","Lỗi cú pháp")+input("wa","Số lần sai đáp án")+input("tle","Số lần quá giờ")+
      select("syntaxSeverity","Lỗi cú pháp",{none:"Không",minor:"Nhẹ",severe:"Chặn chạy hoặc nộp"}).replace(" required","")+
      '</div></details>'+
      '<div class="hr-fields">'+select("novelty","Loại lượt",{new:"Mới, chưa gặp",repeat:"Làm lại",seen:"Đã xem lời giải"})+
      select("level","Hỗ trợ cao nhất",["L0 · Tự làm","L1 · Tra cứu","L2 · Chiến lược","L3 · Mã giả","L4 · Mã một phần","L5 · Đáp án"])+
      select("cause","Lỗi chính",H.causes)+input("impl","Viết mã · phút")+input("debug","Debug · phút")+input("lost","Phút mất vì lỗi")+'</div>'+
      (multi?'<details '+(H.mock(k)?"open":"")+'><summary>Phân bổ thời gian</summary><div class="hr-fields">'+
        input("scan","Quét đề · phút")+input("order","Thứ tự mở câu code · 2 → 1",false,"text")+input("idle","Phút bế tắc")+input("abandoned","Phút bỏ dở")+
        input("review","Phút rà nộp")+input("score","Điểm nếu có",false,"text")+'</div><label><input type="checkbox" name="checked"> Đã kiểm tra trạng thái từng lần nộp</label>'+
        (H.mock(k)?'<label><input type="checkbox" name="noSamples"> Tôi đã tự giải toàn bộ đề mà không xem hay chạy ví dụ công khai.</label>':"")+'</details>':"")+
      (!H.mock(k)?'<label><input type="checkbox" name="noSamples"> Tôi đã tự làm mà không dùng ví dụ công khai.</label>':"")+
      input("detail","Lỗi cụ thể và ca biên",false,"text")+input("pattern","Kỹ năng vừa dùng",false,"text")+
      input("proof","Proof · đường dẫn bản đầu hoặc ghi chú kết quả",true,"text")+
      (r.planVersion>=2&&r.id.startsWith("nv-")?'<label><input type="checkbox" name="criteriaMet"> Tôi đã đạt đầy đủ mục “Đạt khi” của task. Nếu mới hoàn thành phần ôn trong buổi này, để trống; nhật ký vẫn được lưu.</label>':"")+
      '<p>Kết quả tự khai. Bài mới L0 mới dùng để đo. Không nhập thông tin riêng hoặc đề tuyển dụng. Không ghi AC cho test chạy tại máy.</p>'+
      '<button type="submit" class="btn hr-go">Lưu bản đầu</button></form>';
  }
  function tick(){
    if(!dlg?.open||mode!=="open")return;
    const ms=current.start+limit(current)*60000-Date.now(),seconds=Math.ceil(ms/1000);
    const el=dlg.querySelector("#hrClock");
    const count=dlg.querySelector("#hrCount");
    if(count){
      count.textContent=current.answers.filter(v=>v!==null).length+"/"+current.answers.length;
      if(ms<=0)for(const field of dlg.querySelectorAll(".hr-quiz input:not(:disabled)"))field.disabled=true;
    }
    if(el)el.textContent=seconds>0?Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0"):"Hết giờ · ghi kết quả";
    const phase=dlg.querySelector("#hrStage"),step=H.stage(current,Date.now());
    if(phase)phase.textContent=step.text+(step.ended?"":" · "+Math.floor(step.seconds/60)+":"+String(step.seconds%60).padStart(2,"0"));
    for(const stamp of dlg.querySelectorAll("[data-hr-stamp]"))stamp.disabled=step.ended;
    const fields=dlg.querySelector("[data-v4-fields]");
    if(fields){
      const r=data.hrSprint?.runs?.[key(current)]||current,elapsed=Date.now()-r.start;
      const opened=elapsed>=28*60000||!!r.lab;
      fields.hidden=!opened;
      const locked=!!r.lab||!!r.end||elapsed>=35*60000;
      for(const input of fields.querySelectorAll("input,textarea,button"))input.disabled=locked||!opened;
      if(r.lab){
        r.lab.answers.forEach((a,i)=>{fields.querySelector('[name="lab'+i+'"]').value=a??"";});
        fields.querySelector('[name="labReason"]').value=r.lab.reason;
      }
      dlg.querySelector("[data-v4-status]").textContent=r.lab?"Đã khóa bản đầu · đáp án chỉ hiện sau khi chốt lượt.":
        locked?"Hết giờ · chưa chốt; không tính kết quả.":opened?"7′ tự xây lời giải · chốt một lần trước cutoff.":"Mở ở phút 28. Chưa xem đáp án.";
    }
  }
  const draftId=r=>"hr-draft-"+key(r)+(r.end?"-fix":r.alt?"-alt":"");
  function draftInput(e){
    if(e.target.matches(".hr-quiz input")){
      const r=data.hrSprint?.runs?.[key(current)], now=Date.now();
      if(!r||r.end||now<r.start||now-r.start>=3600000){
        if(r)show(r,r.end?"detail":"open");
        return;
      }
      const answers=r.answers.slice();
      answers[+e.target.name.slice(3)]=+e.target.value;
      current=storeRun({...r,answers,answeredAt:now},false);
      tick();return;
    }
    const form=dlg.querySelector("form");
    if(form)try{sessionStorage.setItem(draftId(current),JSON.stringify(Object.fromEntries([...new FormData(form)].filter(([k])=>!k.startsWith("mcq")))));}catch{}
  }
  function scoreLine(r){
    if(!H.questions(r.kind,r.id).length)return "";
    const c=H.scorecard(r);
    return "<p>Đã nộp có mốc giờ "+c.submitted+"/"+r.q.length+" · AC đầu "+(c.first==null?"—":c.first+"′")+
      (H.unassisted(r)?" · Tự ghi không dùng mẫu":"")+" · "+(H.measured(r)?c.solved+" câu tự giải trong giờ":"Lượt ôn hoặc có hỗ trợ")+
      (r.pivot==null?"":" · Kiểm lại câu "+(r.pivot+1))+"</p>";
  }
  function show(r,action){
    current=r;mode=action;
    let html;
    if(!r.end)html=logForm(r);
    else if(r.manual)html='<p>Đã xong · không ghi số liệu đo.</p>';
    else if(action==="fix"&&!r.reviewed)html=feedback(r)+'<p>'+esc(result(r))+'</p><form>'+
      (H.mock(r.kind)?'<p>Chọn 1–2 lỗi tốn điểm nhất, sửa lỗi chính trước và kiểm lại trên bài mới.</p>'+
        '<label>Câu cần kiểm lại<select class="field" name="pivot">'+r.q.map((q,i)=>'<option value="'+i+'" '+
          (i===r.q.findIndex(x=>x.result!=="ac")?"selected":"")+'>Câu '+(i+1)+' · '+H.outcomes[q.result]+'</option>').join("")+'</select></label>':"")+
      '<label>Ca sai nhỏ nhất → nguyên nhân → sửa → test lại<textarea name="fix" class="field" rows="4" required maxlength="260"></textarea></label>'+
      '<details><summary>Kiểm tra hiểu và chuyển sang bài khác</summary>'+
      input("invariant","Điều luôn đúng",false,"text")+input("complexity","Độ phức tạp và giới hạn",false,"text")+
      input("counterexample","Phản ví dụ cho cách sai",false,"text")+input("prevention","Test ngăn tái phát",false,"text")+
      input("variant","Nếu đây là biến thể mới, điều kiện nào đã thay đổi?",false,"text")+'</details>'+
      '<label><input type="checkbox" name="explained"> Tôi đã giải thích bất biến, độ phức tạp và giới hạn bằng tiếng Anh trong 60–90 giây.</label>'+
      '<p>Giữ bản sửa riêng. Kiểm tra lại trên biến thể mới sau 1, 3, 7 và 14 ngày.</p><button class="btn hr-go" type="submit">Lưu bản chữa</button></form>';
    else html=feedback(r)+'<p>'+esc(result(r))+'</p>'+scoreLine(r)+'<p>Proof · '+esc(r.proof)+'</p>'+
      r.q.map((q,i)=>'<p>Q'+(i+1)+' · Mở / ý tưởng / chạy / mẫu / nộp / AC (phút) · '+[q.open,q.idea,q.run,q.sample,q.submit,q.ac].map(blank).join(" / ")+
        ' · '+esc(q.first)+' · số lần sai '+blank(q.wrong)+' · '+esc(q.change)+'</p>').join("")+
      '<p>Viết / debug / phút mất · '+[r.impl,r.debug,r.lost].map(blank).join(" / ")+' · '+esc(r.detail)+'</p>'+
      '<p>Quét / bế tắc / bỏ dở / rà · '+[r.scan,r.idle,r.abandoned,r.review].map(blank).join(" / ")+' · '+esc(r.order)+' · '+esc(r.score)+'</p>'+
      '<p>'+esc([r.invariant,r.complexity,r.counterexample,r.prevention,r.variant].filter(Boolean).join(" · "))+'</p>'+
      '<p>'+esc(r.fix||"Chưa chữa")+'</p>'+(r.reviewed?"":button("fix",key(r),"Chữa sau giờ"));
    if(r.end&&!r.manual)html+=HrTraining.labReview(r)+lessons(r);
    dlg.innerHTML='<div class="hr-content"><div class="hr-title"><h2 id="hrTitle">'+esc(r.id+" · "+H.lang(r.kind))+'</h2>'+button("close","","Đóng")+'</div>'+html+'</div>';
    const form=dlg.querySelector("form");
    if(form)try{
      const draft=JSON.parse(sessionStorage.getItem(draftId(r)))||{};
      for(const field of form.elements)if(field.name&&!field.name.startsWith("mcq")&&Object.hasOwn(draft,field.name)){
        if(field.type==="checkbox"){
          // Old local drafts could contain a public-sample timestamp. Do not
          // turn that conflict into a positive attestation when hiding the field.
          field.checked=draft[field.name]==="on"&&!(quickLog(r)&&field.name==="noSamples"&&String(draft.sample0??"").trim()!=="");
        }
        else field.value=draft[field.name];
      }
    }catch{}
    if(!dlg.open)dlg.showModal();
    dlg.scrollTop=0;tick();
  }
  function storeRun(r,redraw=true){
    const normalized=H.normalize({runs:{[key(r)]:r}}).runs?.[key(r)];
    if(!normalized||!!r.end!==!!normalized.end||!!r.reviewed!==!!normalized.reviewed)throw Error("Dữ liệu không hợp lệ");
    ((data.hrSprint??={}).runs??={})[key(r)]=normalized;
    saveData();if(redraw)render();return normalized;
  }
  // A single click can complete any task, with or without a running timer.
  // Keep a closed, unmeasured record for sprint slots so the schedule and
  // cross-device merge do not resurrect the active timer or change the plan.
  function complete(id,kind){
    if(!id)return;
    const pending=runs().filter(r=>r.id===id&&!r.end);
    const b=sprintBlock(id), now=Date.now();
    if(!pending.length&&b&&b.iso===today()&&!b.run&&!isDone(id)){
      pending.push({id,iso:b.iso,slot:b.slot,kind:b.kind,start:now,paper:b.paper,
        planVersion:b.planVersion,...(b.tier?{tier:b.tier}:{})});
    }
    for(const r of pending){
      const k=key(r), saved=H.normalize({runs:{[k]:{...r,manual:true,end:Math.max(now,r.start)}}}).runs?.[k];
      if(!saved?.manual||!saved.end)throw Error("Invalid manual completion");
      ((data.hrSprint??={}).runs??={})[k]=saved;
    }
    const newlyDone=markTaskDone(id,kind||(id.startsWith("oa-")?"drill":"be"));
    if(dlg?.open&&current?.id===id)dlg.close();
    saveData();render();
    if(newlyDone)celebrate(id);
  }
  function handle(e){
    const seal=e.target.closest("[data-v4-seal]");
    if(seal){
      if(!dlg?.open||mode!=="open"||!dlg.contains(seal)||!current)return;
      const r=data.hrSprint?.runs?.[key(current)],now=Date.now();
      if(!r||r.end||r.lab||r.labVersion!==1||HrValidation.pending(data,now))return;
      const fields=dlg.querySelector("[data-v4-fields]");
      if(!fields)return;
      const raw=[0,1,2].map(i=>fields.querySelector('[name="lab'+i+'"]').value.trim());
      if(raw.some(v=>v!==""&&(!/^[+-]?\d+$/.test(v)||!Number.isSafeInteger(Number(v))))){toast("Nhập số nguyên hoặc để trống.");return;}
      const lab={at:now,answers:raw.map(v=>v===""?null:Number(v)),reason:fields.querySelector('[name="labReason"]').value};
      const next=HrEvidence.labState({...r,lab});
      if(!next.lab){toast("Chốt ít nhất một dự đoán trong phút 28–35; hết giờ thì dừng.");return;}
      current=storeRun({...r,...next},false);
      tick();return;
    }
    const stamp=e.target.closest("[data-hr-stamp]");
    if(stamp){
      const r=data.hrSprint?.runs?.[key(current)],minute=H.stampMinute(r,Date.now());
      const name=stamp.dataset.hrStamp;
      if(minute==null||! /^(submit|ac)[0-9]+$/.test(name)){toast("Hết giờ đo; nhập mốc đã ghi thật, không tạo mốc mới.");return;}
      const field=dlg.querySelector('input[name="'+name+'"]');
      if(!field||field.value!==""){toast("Đã có mốc; giữ thời điểm thật của lần đầu.");return;}
      if(name.startsWith("ac")){
        const submit=dlg.querySelector('input[name="submit'+name.slice(2)+'"]');
        if(!submit||submit.value===""||Number(submit.value)>minute){toast("Ghi phút nộp thật trước khi ghi AC.");return;}
      }
      field.value=String(minute);draftInput({target:field});return;
    }
    const btn=e.target.closest("[data-hr]");if(!btn)return;
    const {hr:act,hrId:id}=btn.dataset;
    if(act==="close"){dlg.close();return;}
    if(act==="done"){complete(id);return;}
    if(act==="start"){
      const b=sprintBlock(id);
      if(!b||b.run||isDone(id)||b.iso!==today()||HrTraining.busy())return;
      if(H.hasUnfinished(runs())||timer.endAt||timer.left>0&&timer.left<timer.dur){toast("Còn một lượt đang chạy. Hãy chốt lượt đó trước.");return;}
      const r=storeRun({id,iso:b.iso,slot:b.slot,kind:b.kind,start:Date.now(),paper:b.paper,planVersion:b.planVersion,pair:H.retest(b.kind,runs()),...(b.tier?{tier:b.tier}:{}),...(b.planVersion===3&&b.slot===2?{labVersion:1}:{})});
      show(r,"open");return;
    }
    const r=data.hrSprint?.runs?.[id]; if(!r)return;
    if(!H.mayOpen(runs(),r)){toast("Chốt mọi lượt đang mở trước khi xem kết quả hoặc lời giải cũ.");return;}
    if(act==="swap"&&!r.end&&!r.alt){
      if(!live(r)){toast("Đã hết giờ. Hãy ghi kết quả của bộ hiện tại.");return;}
      show(storeRun({...r,alt:true}),"open");return;}
    if(act==="fix"&&H.mock(r.kind)&&Date.now()-r.start<3600000){toast("Đợi hết 60 phút mới chữa mock.");return;}
    show(r,r.end?act:"open");
  }
  function submit(e){
    e.preventDefault();
    const r=data.hrSprint?.runs?.[key(current)],now=Date.now();
    if(!r||!!r.end!==!!current.end||r.reviewed)return;
    const f=Object.fromEntries(new FormData(e.target));
    const clear=()=>{try{sessionStorage.removeItem(draftId(r));}catch{}};
    const n=k=>f[k]?Number(f[k]):null;
    if(r.end){
      if(!H.mayOpen(runs(),r)){toast("Chốt lượt đang mở trước khi ghi bản chữa.");return;}
      if(!f.fix?.trim())return;
      storeRun({...r,reviewed:now,fix:f.fix,explained:!!f.explained,pivot:n("pivot"),...HrEvidence.reviewFields(f)});clear();dlg.close();return;
    }
    const quick=quickLog(r);
    const q=Array.from({length:H.coding(r).length||1},(_,i)=>({
      open:n("open"+i),idea:n("idea"+i),run:n("run"+i),sample:n("sample"+i),submit:n("submit"+i),
      ac:n("ac"+i),first:f["first"+i],wrong:n("wrong"+i),change:f["change"+i],result:f["result"+i]}));
    const error=msg=>{let p=dlg.querySelector("[role=alert]");if(!p){p=document.createElement("p");p.setAttribute("role","alert");e.target.append(p);}p.textContent=msg;p.scrollIntoView({block:"nearest"});};
    if(quick&&(!Object.hasOwn(localResults,f.result0)||!Object.hasOwn(noveltyOptions,f.novelty)||
      !Object.hasOwn(H.causes,f.cause)||!/^[0-5]$/.test(f.level??"")||
      q.some(v=>v.sample!=null||v.submit!=null||v.ac!=null)))
      return error("Chọn kết quả, loại lượt, mức hỗ trợ và lỗi chính. Lượt tự kiểm tại máy không ghi mẫu công khai, nộp bài hoặc AC.");
    if(H.mock(r.kind)&&now-r.start<3600000)return error("Chờ hết 60′ để chốt mock. Dùng thời gian còn lại rà nộp.");
    if(!f.proof?.trim())return error("Cần vị trí lưu bản đầu hoặc kết quả có thể đối chiếu.");
    for(const name of ["compileAttempts","syntaxErrors","wa","tle"]){
      if(n(name)!=null&&!Number.isInteger(n(name)))return error("Số lần phải là số nguyên.");
    }
    if(n("compileMinutes")>Math.min(limit(r),(now-r.start)/60000))return error("Phút biên dịch vượt lượt đo.");
    const entry={...r,skillId:f.skillId,compileAttempts:n("compileAttempts"),compileMinutes:n("compileMinutes"),
      syntaxSeverity:f.syntaxSeverity,syntaxErrors:n("syntaxErrors"),wa:n("wa"),tle:n("tle"),end:now,q,level:+f.level,novelty:f.novelty,cause:f.cause,proof:f.proof,detail:f.detail,pattern:f.pattern,
      impl:n("impl"),debug:n("debug"),lost:n("lost"),scan:n("scan"),order:f.order,idle:n("idle"),abandoned:n("abandoned"),review:n("review"),score:f.score,checked:!!f.checked,noSamples:!!f.noSamples,criteriaMet:!!f.criteriaMet};
    if(entry.noSamples&&q.some(v=>v.sample!=null))return error("Đã có mốc qua mẫu công khai. Hãy kiểm tra lại mốc này hoặc bỏ xác nhận không dùng mẫu.");
    const issue=H.sessionError(entry);
    if(issue)return error(issue);
    const pass=H.completesTask(entry);
    if(pass&&!data.proof[r.id]&&!isDone(r.id)){
      data.proof[r.id]={url:isUrl(f.proof)?f.proof:"",reason:H.lang(r.kind)+" · L0 · "+f.proof,q:[],at:r.iso};
      data.done[r.id]=1;data.at[r.id]=r.iso;
      recordActivity("task.completed","task",r.id,"schedule",{kind:isNvId(r.id)?"be":"drill",proof:true});
    }
    const saved=storeRun(entry);clear();dlg.close();
    // V4's feedback still opens after sealing the run. Other local sessions
    // stop after one submit; their original result and optional review remain
    // available from the history (including spaced retrieval).
    if(!H.mock(r.kind)&&(!quick||r.labVersion===1)&&H.mayOpen(runs(),saved))show(saved,"fix");
    else toast(quick?"Đã lưu bản đầu. Xem hoặc ghi bản chữa trong Nhật ký lỗi.":"Đã lưu bản đầu. Chữa sau khi chốt mọi lượt đang mở.");
  }
  function init(){
    dlg=document.getElementById("hrLog");
    HrRoadmapView.init();
    document.addEventListener("click",handle);
    dlg.addEventListener("input",draftInput);
    dlg.addEventListener("submit",submit);
    setInterval(tick,1000);
  }
  function afterSprint(iso){
    if(H.hasUnfinished(runs()))return '<section class="hr-summary">'+runs().filter(x=>!x.end).map(x=>button("open",key(x),"Tiếp tục · "+x.id)+button("done",x.id,"Xong",true)).join("")+'</section>';
    return '<section class="hr-summary">'+HrTraining.retrieval(iso)+'<details><summary>Ôn OA và đề riêng · '+esc(H.readiness(runs(),data.hrSprint?.exams).rank.replace("unmeasured","chưa đo").replace("building","đang luyện"))+'</summary>'+HrTraining.progress()+HrTraining.validation()+'</details></section>';
  }
  return {init,item,next,label,summary,reviewCards,afterSprint,complete};
})();
