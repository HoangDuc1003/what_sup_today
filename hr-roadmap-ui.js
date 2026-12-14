// Roadmap and small lessons share the existing task/run data. Opening them never saves progress.
const HrRoadmapView=(()=>{
  "use strict";
  const H=HrSprint;
  let dialog,selected,lesson,blockedAtOpen=false;
  const today=()=>isoOf(todayUTC());
  const unfinished=()=>HrTraining.busy();
  const minutes=n=>n>=60?(Math.floor(n/60)+" giờ"+(n%60?" "+n%60+"′":"")):n+"′";
  const clock=n=>String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0");
  const button=(action,id,label)=>'<button type="button" class="btn" data-roadmap="'+action+'" data-roadmap-id="'+esc(id)+'">'+esc(label)+'</button>';
  const lookup=id=>Object.values(nvPlan).flatMap(d=>d.blocks).find(b=>b.id===id);
  const cards=b=>typeof HrLessons==="undefined"?[]:HrLessons.forBlock(b);
  const dateLabel=iso=>iso.slice(-2)+"/12";
  const statusText={past:"Đã qua",rest:"Ngày nghỉ",taper:"Ôn nhẹ · tối đa 25′",after:"Sau OA · dừng sprint",active:"Hôm nay",upcoming:"Sắp tới"};
  const blockText={recorded:"Đã ghi kết quả",active:"Đang làm · cần chốt",done:"Task đã hoàn thành",free:"Đã có bằng chứng hoặc đã cắt",pending:"Chưa bắt đầu"};
  function lessonButton(b){
    if(!cards(b).length)return "";
    return unfinished()?'<span class="small">Chốt lượt đang mở trước khi xem bài học.</span>':button("lesson",b.id,"Bài học · tự kiểm");
  }
  function criterion(b){
    if(H.isCppDsa(b))return HrTraining.practice(b);
    if(b.planVersion===3)return HrTraining.practice(b)+(H.mock(b.kind)?" Vượt 80% từng đề và đạt ít nhất 2 AC.":"");
    if(H.mock(b.kind))return "Đo 60′ độc lập; lưu điểm từng phần, mốc nộp/AC và bản đầu. Mục tiêu nội bộ: trên 80% từng đề, ít nhất 2 AC đúng giờ; chữa ở khối riêng.";
    if(H.follows[b.kind])return "Chữa mock "+H.follows[b.kind]+" trước; ghi ca sai nhỏ nhất → nguyên nhân → sửa, rồi tự giải biến thể mới và lưu proof.";
    if(b.kind==="diag"||b.kind==="drill")return (H.difficulty(b)?H.difficulty(b)+" · tối đa 45′, ưu tiên đúng trước nhanh. L0 vẫn là tự làm. ":"")+"45′ tự làm + 15′ kiểm thử/chữa; ghi bản đầu, mức hỗ trợ và lỗi chính. Chưa AC vẫn ghi đúng kết quả.";
    if(/^py[A-H]$/.test(b.kind))return "20′ tự viết + 10′ kiểm thử/chữa; phân biệt kết quả tại máy và AC, bài mới và bài đã xem.";
    const list=unfinished()?[]:cards(b);
    return list.length?list.map(c=>c.check).join(" "):"Tự giải thích, kiểm lại trên dữ kiện mới và lưu bằng chứng trong giới hạn buổi học. Chỉ tích cả task khi đạt đủ Đạt khi.";
  }
  // Let a late starter review prior fundamentals without scheduling a make-up
  // task. A drill still queued for a future day stays sealed until attempted.
  function archive(day){
    if(day.iso>=today()||unfinished())return "";
    const prior=H.plan(H.first,{mode:"nvidia",off:{},done:{},at:{},cut:[]},id=>!!TASKS[id],null)[day.iso];
    const pending=new Set(Object.values(nvPlan).flatMap(d=>d.blocks.filter(b=>!b.run?.end).map(b=>b.id)));
    const lessons=(prior?.blocks||[]).filter(b=>!H.isExtra(b)&&!pending.has(b.id)).flatMap(b=>HrReading.forBlock(b));
    return lessons.length?'<details class="hr-archive"><summary>Ôn kiến thức ngày '+dateLabel(day.iso)+' · '+lessons.length+' thẻ</summary>'+
      '<p>Chỉ xem thẻ cần thiết trong giờ chữa. Việc đọc không tạo lượt làm, điểm hay task học bù.</p>'+HrView.reviewCards(lessons)+'</details>':"";
  }
  function dayHTML(day){
    const info='<p class="hr-roadmap-eyebrow">'+esc(day.phase)+' · '+esc(statusText[day.status])+'</p>'+
      '<h3>'+dateLabel(day.iso)+' · '+esc(day.title)+'</h3><p>'+esc(day.goal)+'</p>';
    const load='<p class="small">Khung gốc: '+minutes(day.baseline.core)+' chính'+(day.baseline.extra?' + '+minutes(day.baseline.extra)+' tùy chọn':'')+
      '. Còn trong lịch: '+minutes(day.remaining.core)+' chính'+(day.remaining.extra?' + '+minutes(day.remaining.extra)+' tùy chọn':'')+'.</p>';
    const quiet=day.status==="past"&&!day.blocks.length?'<p>Chưa có lượt sprint được ghi cho ngày này. Không tạo việc học bù.</p>':
      day.status==="rest"?'<p>Giữ ngày nghỉ. Không dồn buổi học sang ngày sau.</p>':
      day.status==="taper"?'<p>Theo ngày OA đã xác nhận: chỉ nhớ lại lỗi chính và kiểm công cụ, tối đa 25′. Không thêm mock.</p>':
      day.status==="after"?'<p>Chuyển sang hàng đợi dài hạn và chuẩn bị phỏng vấn.</p>':"";
    const blocks=day.blocks.map(b=>{
      const available=unfinished()?[]:cards(b), before=available.flatMap(c=>c.prerequisites);
      const prerequisite=before.length?[...new Set(before)].join("; "):H.follows[b.kind]?"Đã lưu kết quả và bản chữa mock "+H.follows[b.kind]:
        H.mock(b.kind)?"Có môi trường chạy và nơi lưu bản đầu; chọn bộ chưa từng xem.":"Đọc input/output; chuẩn bị môi trường và nơi lưu bản đầu.";
      const protocol=H.protocol(b);
      const flow=protocol.length?'<details><summary>Quy trình theo phút</summary><ol>'+protocol.map(([m,t])=>'<li>'+m+'′ · '+esc(t)+'</li>').join("")+'</ol></details>':"";
      return '<li class="hr-roadmap-block"><div class="hr-roadmap-block-head"><span>'+clock(b.from)+'–'+clock(b.from+b.size)+
        '</span><span class="hr-tag'+(b.extra?' hr-tag-extra':'')+'">'+(b.extra?'Tùy chọn':'Chính')+' · '+b.size+'′</span></div>'+
        '<h4>'+esc(b.id?HrView.label(b):"Nghỉ · không thêm việc")+'</h4><p class="small">'+esc(blockText[b.status])+ (b.id?' · '+esc(b.id):'')+'</p>'+
        (b.id?'<p><b>Cần trước:</b> '+esc(prerequisite)+'</p><p><b>Tự kiểm:</b> '+esc(criterion(b))+'</p>'+flow+lessonButton(b):'')+'</li>';
    }).join("");
    return info+load+quiet+archive(day)+HrTraining.retrieval(day.iso)+HrTraining.concept(day)+
      (blocks?'<ol class="hr-roadmap-blocks">'+blocks+'</ol>':"")+(!day.recall.length?HrPractice.forDay(day):"")+
      '<div class="btnrow">'+button("day",day.iso,"Xem lịch ngày "+dateLabel(day.iso))+'</div>';
  }
  function followupHTML(){
    if(unfinished()||typeof NV_AGENT_WEEKS==="undefined")return "";
    return '<details class="hr-roadmap-followup"><summary>Sau sprint · một dự án xuyên suốt, chặng 3–8</summary><p>Agent Run Comparison · đi theo hàng đợi hiện tại. 12 mốc trên 6 task có sẵn. Mỗi mốc cần quyết định thiết kế, commit, test lỗi, số đo và phần trình bày tiếng Anh.</p><ol>'+
      NV_AGENT_WEEKS.map(ph=>{
        const id=NV_PHASES[ph].taskIds.find(id=>id.startsWith("nv-run-")),task=TASKS[id];
        return '<li><b>'+esc(NV_PHASES[ph].name||ph)+'</b><p>'+esc(task?.t||"")+'</p><p class="small">'+esc(task?.dod||"")+'</p>'+HrTraining.project(id)+HrPractice.forProject(id)+'</li>';
      }).join("")+'</ol></details>';
  }
  function overview(){
    const model=HrRoadmap.build({today:today(),data,plan:nvPlan,oaDate:NV_OA_DATE});
    if(!model.days.length)return;
    if(!model.days.some(d=>d.iso===selected))selected=H.inWindow(today())?today():H.last;
    const day=model.days.find(d=>d.iso===selected);
    lesson=null;blockedAtOpen=unfinished();
    if(blockedAtOpen){
      dialog.innerHTML='<div class="hr-roadmap-head"><h2 id="hrRoadmapTitle">Đang đo độc lập</h2>'+button("close","","Đóng")+'</div><p class="hr-roadmap-body">Chốt bản đầu trước khi mở bài học và kết quả cũ.</p>'+
        "";
      if(!dialog.open)dialog.showModal();
      return;
    }
    const gate=blockedAtOpen?"Đang đo độc lập":{unmeasured:"Chưa đủ mock",building:"Đang đo",S:"S · 2 mock","S+":"S+ · 3 mock"}[model.readiness.rank];
    dialog.innerHTML='<div class="hr-roadmap-head"><div><p class="hr-roadmap-eyebrow">NVIDIA · 13–25/12/2026</p><h2 id="hrRoadmapTitle">Roadmap · học gì, kiểm ra sao</h2></div>'+button("close","","Đóng")+'</div>'+
      '<div class="hr-roadmap-body"><div class="hr-roadmap-stats">'+
      '<div><b>'+minutes(model.baseline.core)+'</b><span>khung học chính</span></div>'+
      '<div><b>'+minutes(model.remaining.core)+'</b><span>chính còn trong lịch</span></div>'+
      '<div><b>'+minutes(model.remaining.extra)+'</b><span>tùy chọn còn lại / '+minutes(model.baseline.extra)+'</span></div>'+
      '<div><b>'+model.independentMocks+'</b><span>mock mới L0 đã tự ghi</span></div></div>'+
      '<p class="small"><b>Chuẩn nội bộ:</b> '+esc(gate)+' · S cần 2 đề riêng liên tiếp ≥90%, S+ cần 3 đề ≥95%. Mỗi chuỗi cần cả đề hỗn hợp và thuần code vào ngày khác nhau, tối thiểu 2 AC mỗi đề, có giải thích và rà nộp. Không quy đổi ra xác suất đỗ.</p>'+
      '<p class="small">Khung gốc gồm 13 ngày. Lịch thực tế theo tiến độ, ngày nghỉ và phiên đã bắt đầu. 25/12 là cuối sprint; ngày thi và ngôn ngữ còn chờ thư mời.</p>'+
      '<details class="hr-roadmap-note hr-no-sample"><summary><b>Tập giải không xem ví dụ · trong giờ đã xếp</b></summary>'+
      '<p>Trước khi chạy, che phần ví dụ. Dành 90 giây ghi đại lượng cần tìm, điều kiện giữ đúng và một ca biên tự tạo. Nếu hai cách đều có vẻ đúng, thử đổi một ràng buộc để loại một cách.</p>'+
      '<p>Khi chữa, mở Xem kết quả. Chọn một thẻ liên quan, tự giải thích lại từ đầu và ghi điều khiến mình đổi hướng. Dùng tối đa 4 phút khi chữa drill hoặc 5 phút khi chữa mock. Đề đã xem đáp án chỉ dùng để ôn.</p></details>'+
      HrTraining.validation()+HrTraining.progress()+
      '<aside class="hr-roadmap-note"><b>'+esc(model.guidance.cause?'Ưu tiên · '+H.causes[model.guidance.cause]:'Bước tiếp theo')+'</b><p>'+esc(model.guidance.text)+
      (!blockedAtOpen&&model.guidance.topic?' Nhóm cần chữa trong mock hỗn hợp mới nhất: '+esc(model.guidance.topic)+'.':'')+'</p>'+
      (model.next?'<p class="small">Theo lịch: '+dateLabel(model.next.iso)+' · '+esc(HrView.label(model.next))+'</p>':'')+'</aside>'+
      '<nav class="hr-roadmap-days" aria-label="Chọn ngày trong roadmap">'+model.days.map(d=>
        '<button type="button" data-roadmap="select" data-roadmap-id="'+d.iso+'" aria-pressed="'+(d.iso===selected)+'"'+
        (d.iso===selected?' class="is-selected"':'')+'><b>'+dateLabel(d.iso)+'</b><span>'+esc(statusText[d.status])+'</span></button>').join("")+'</nav>'+
      '<section class="hr-roadmap-day" aria-label="Chi tiết ngày đã chọn">'+dayHTML(day)+'</section>'+followupHTML()+
      '<p class="small">'+model.recorded+' lượt đã ghi. Hoàn thành lịch, chạy đúng ví dụ và điểm mô phỏng không phải xác suất đỗ. Dùng các lượt mới tự làm để đánh giá tiến bộ.</p></div>';
    if(!dialog.open)dialog.showModal();
  }
  function openLesson(id){
    if(unfinished()){toast("Chốt lượt bấm giờ đang mở trước khi xem bài học.");return;}
    const b=lookup(id),list=b&&cards(b);
    if(!list?.length)return;
    lesson=id;blockedAtOpen=false;
    dialog.innerHTML='<div class="hr-roadmap-head"><div><p class="hr-roadmap-eyebrow">'+esc(id)+' · '+b.size+' phút</p><h2 id="hrRoadmapTitle">Bài học · tự kiểm</h2></div>'+button("close","","Đóng")+'</div>'+
      '<div class="hr-roadmap-body"><p>Đọc, thử và đối chiếu trong giới hạn buổi học. Nếu đang đo độc lập, đóng bài học trước khi bắt đầu.</p>'+
      list.map(c=>'<article class="hr-lesson"><h3>'+esc(c.title)+'</h3><p>'+esc(c.goal)+'</p><p class="small">Cần trước: '+esc(c.prerequisites.join("; "))+'</p>'+
        '<ol>'+c.steps.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ol><p><b>Đạt trong buổi:</b> '+esc(c.check)+'</p>'+
        '<p class="hr-recall"><b>Tự trả lời trước:</b> '+esc(c.recall)+'</p><details><summary>Đã tự trả lời · mở đối chiếu</summary><p>'+esc(c.answer)+'</p>'+
        (c.code?'<pre><code>'+esc(c.code.text)+'</code></pre><p class="small">Kết quả mẫu: '+esc(c.code.output)+'</p>':'')+'</details>'+
        [c.source,...c.related||[]].filter(s=>s?.url?.startsWith("https://")).map(s=>'<a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.title)+' ↗</a>').join(" · ")+'</article>').join("")+
      '<p class="small">Đọc thẻ không tự tích task. Với lab dài, buổi này chỉ lấy một phần; cần đủ tiêu chí của task gốc trước khi xác nhận hoàn thành.</p>'+button("back","","Về roadmap")+'</div>';
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
  }
  function init(){
    dialog=document.getElementById("hrRoadmap");
    dialog.addEventListener("click",HrPractice.handle);
    document.addEventListener("click",e=>{
      const btn=e.target.closest("[data-roadmap]");if(!btn)return;
      const action=btn.dataset.roadmap,id=btn.dataset.roadmapId;
      if(action==="close"){dialog.close();return;}
      if(action==="lesson"){openLesson(id);return;}
      if(action==="day"&&/^2026-12-(1[3-9]|2[0-5])$/.test(id)){
        dialog.close();state.view=clampView(fromIso(id));render();return;
      }
      if(action==="select")selected=id;
      if(["open","select","back"].includes(action))overview();
    });
    setInterval(()=>{
      if(!dialog.open)return;
      const blocked=unfinished();
      if(blocked&&(lesson||!blockedAtOpen)){
        dialog.close();toast("Chốt lượt đang mở trước khi xem bài học.");
      }else if(!lesson&&blocked!==blockedAtOpen)overview();
    },1000);
  }
  return {init,lessonButton,refresh:overview};
})();
