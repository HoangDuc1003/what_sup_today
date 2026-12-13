// Small practice controls inside the existing timetable. No new account or network storage.
const HrView=(()=>{
  "use strict";
  const H=HrSprint, today=()=>isoOf(todayUTC()), runs=()=>H.rows(data);
  const titles={diag:"Chẩn đoán · 2 câu mới",tools:"C++ · STL và biên số",py:"Python · viết hàm",
    memory:"C/C++ · bộ nhớ",sem:"Python · sửa lỗi",systems:"C++ · đồng thời",collections:"Python · collections",
    repair:"Chữa S và thử biến thể",limits:"Chữa M và kiểm tra chi phí",transfer:"Chữa L và chuyển giao",
    drill:"Tự giải · bài mới",bits:"C++ · bit cơ bản",json:"Python · JSON",debug:"Python · kiểm thử",recall:"Ôn hai lỗi lặp",
    reviewA:"Chữa A và thử biến thể",reviewB:"Chữa B và thử biến thể",proc:"OS · process và thread",
    arch:"Systems · cache và locality",lifetime:"C/C++ · lifetime và UB",vm:"OS · bộ nhớ ảo",
    cppcore:"C++ · RAII và object",schedule:"OS · lập lịch",osreview:"OS · nhớ lại và tự giải thích",
    debugcpp:"C/C++ · tìm và sửa lỗi",cpprecall:"DSA · chọn cấu trúc dữ liệu",recap:"Ôn lỗi và kiểm tra nền tảng",
    pyreview:"Python · đọc log và collections",pyrecall:"Python · tự viết lại thao tác cốt lõi",
    pyA:"Python · list",pyB:"Python · chuỗi",pyC:"Python · deque",pyD:"Python · dict và dữ liệu",
    pyE:"Python · Counter và sort",pyF:"Python · đếm và thứ tự",pyG:"Python · tập hợp",pyH:"Python · subset"};
  const limit=r=>H.budget(r.kind,r.planVersion??1);
  const label=b=>H.mock(b.kind)?"Mock nội bộ "+b.kind+" · "+H.questions(b.kind,b.id).length+" câu":titles[b.kind];
  const key=r=>r.start+"-"+r.id;
  const live=r=>r&&!r.end&&Date.now()-r.start<limit(r)*60000;
  const next=day=>Object.values(nvPlan).filter(x=>x.iso>=day.iso).flatMap(x=>x.blocks)
    .find(b=>b.id&&!b.run?.end&&!isDone(b.id));
  const button=(act,id,txt,main=false)=>'<button type="button" class="btn '+(main?"hr-go":"")+'" data-hr="'+act+'" data-hr-id="'+esc(id)+'">'+esc(txt)+'</button>';
  function item(b){
    const r=b.run, k=b.kind, task=TASKS[b.id], blind=H.isBlind(k);
    const available=b.iso===today()&&!isDone(b.id);
    const blindNote=H.mock(k)?"60′ độc lập · mục tiêu 2 AC. Giữ 5′ cuối rà nộp. Khối chữa riêng 60′ gồm chữa 20′, biến thể 35′, proof 5′.":
      H.python(k)?"20′ tự viết Python + 10′ kiểm thử, chữa và ghi proof. Ghi đúng mức hỗ trợ.":"45′ độc lập + 15′ tự chữa. Ghi lúc chốt ý, viết, debug và nộp.";
    const note=blind?blindNote:task.t+" "+task.dod+(b.planVersion===2&&b.id.startsWith("nv-")?" Buổi này lấy một phần vừa "+b.size+"′; chỉ tích cả task khi đạt đầy đủ tiêu chí.":"");
    const fixes=H.follows;
    const source=fixes[k]&&runs().findLast(x=>x.kind===fixes[k]);
    const previous=source?.end&&!source.reviewed?source:null;
    const blocked=!!fixes[k]&&(!source?.end||!source.reviewed);
    const repair=previous&&available?button("fix",key(previous),"Chữa "+fixes[k]+" · 20′",true):"";
    const actions=r?.end?button("detail",key(r),"Xem kết quả")+(r.reviewed?"":button("fix",key(r),"Ghi bản chữa")):
      r?button("open",key(r),"Tiếp tục · ghi kết quả",true):available&&!blocked?button("start",b.id,"Bắt đầu · "+H.budget(k,b.planVersion)+"′",true):"";
    return '<div class="hr-item" data-hr-task="'+esc(b.id)+'"><b>'+esc(b.language)+' · '+b.size+' phút · '+esc(b.id)+'</b><p>'+esc(note)+'</p>'+
      (blocked&&!repair&&!r?'<p>Hoàn thành và ghi bản chữa mock '+esc(fixes[k])+' trước khi mở bài kiểm lại.</p>':"")+
      (r?.end?'<p>'+esc(result(r))+'</p>':"")+'<div class="btnrow">'+repair+actions+'</div></div>';
  }
  const result=r=>H.lang(r.kind)+" · L"+r.level+" · "+({new:"mới",seen:"đã xem",repeat:"ôn lại"})[r.novelty]+" · "+
    r.q.map((q,i)=>"Q"+(i+1)+" "+H.outcomes[q.result]).join(", ")+" · "+H.causes[r.cause];
  function summary(day){
    const done=runs().filter(r=>r.end), {cpp:measured,eligible}=H.stats(data);
    const width=Math.min(3,Math.floor(measured.length/2));
    const latest=measured.slice(-width), prior=measured.slice(-2*width,-width);
    const lost=a=>a.reduce((s,r)=>s+(r.lost||0),0);
    const counts=(a,c)=>a.filter(r=>r.cause===c).length;
    const compare=Object.keys(H.causes).filter(c=>c!=="none"&&counts([...prior,...latest],c))
      .map(c=>H.causes[c]+" "+(prior.length?counts(prior,c)+"/"+prior.length+" → ":"")+counts(latest,c)+"/"+latest.length).join(" · ");
    const m=done.filter(r=>H.mock(r.kind)), trend=m.map(r=>r.kind+" "+H.solved(r)+"/"+r.q.length+(H.qualifies(r)?" ✓":"")).join(" · ");
    const due=done.filter(r=>r.cause!=="none"&&[1,3,7].some(n=>H.add(r.iso,n)===day.iso));
    const legacy=Object.entries(data.hrSprint||{}).filter(([k])=>/^2026-12-/.test(k));
    const oldResults={pass:"qua test",sample:"qua ví dụ",wrong:"sai",error:"lỗi chạy",timeout:"quá giờ",unfinished:"chưa nộp"};
    const remaining=day.blocks.filter(b=>b.id&&!b.run?.end&&!isDone(b.id)).reduce((n,b)=>n+b.size,0);
    const headline=day.iso<today()?"Lịch sử":day.off?"Ngày nghỉ":day.taper?"Ôn nhẹ · tối đa 25′":day.after?"Chuyển sang luyện phỏng vấn":remaining?"Còn "+remaining+"′ theo lịch":"Không cần học bù";
    const lead=day.priority?"Sửa trước · "+H.causes[day.priority]:measured.length?"Kiểm tra trên bài mới":"Chưa đủ dữ liệu C++ L0";
    return '<section class="hr-summary"><strong>'+H.status+'</strong><p>'+headline+' · '+lead+'</p>'+
      (due.length?'<p>Ôn trong giờ chữa · đổi dữ liệu hoặc ràng buộc của '+due.map(r=>esc(r.id)).join(", ")+'</p>':"")+
      '<details><summary>Nhật ký lỗi và thể lệ · '+done.length+' lượt</summary>'+
      '<p>13–25/12 là cửa sổ luyện. Lịch tăng cường tối đa 180′/ngày, ngày 25 là 120′; ngày đã bắt đầu giữ lịch cũ. Có 5 mock dự kiến, mỗi mock có khối chữa riêng. Bài dự phòng thay bài đã gặp, không cộng thêm chỉ tiêu.</p>'+
      '<p>Ưu tiên kỹ năng dùng lại được và lỗi đã đo; 20/80 không phải tỷ lệ bao phủ đề. Form Spring nêu HackerRank 60′. Số câu, điểm, trừ điểm và ngôn ngữ từng câu còn chờ xác nhận. Summer là đợt riêng. JD yêu cầu viết và debug Python.</p>'+
      '<p>Nếu cho C++, tiếp tục. Nếu chỉ cho Python, chuyển dạng đã hiểu sang Python và đo lại. Nếu khác nhau, theo từng câu. Không sử dụng trợ lý trong bài thi.</p>'+
      '<p>'+esc(compare?"Lượt C++ mới L0 có lỗi chính · "+compare:"Chưa ghi nhận lỗi trong các lượt C++ mới, L0.")+
      (prior.length&&[...prior,...latest].every(r=>r.lost!=null)?" · Phút mất "+lost(prior)+" → "+lost(latest):"")+
      (prior.length?" · Hai nhóm liên tiếp, "+width+" lượt mỗi nhóm. Xem lại độ khó trước khi kết luận.":"")+'</p>'+
      (trend?'<p>Mock tự ghi · '+esc(trend)+' · '+(eligible?"Hai phiên liên tiếp đạt mục tiêu nội bộ.":"Cần hai phiên liên tiếp đạt mục tiêu.")+' Dấu ✓ cần 2 AC đúng giờ, L0, rà nộp, giải thích và đã chữa. Không phải điểm chuẩn.</p>':"")+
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
  function logForm(r){
    const k=r.kind, qs=H.questions(k,r.id,r.alt,r.pair),multi=qs.length>1;
    const links=qs.map((slug,i)=>'<a class="btn" target="_blank" rel="noopener noreferrer" href="https://www.hackerrank.com/challenges/'+slug+'/problem">Câu '+(i+1)+' ↗</a>').join(" ");
    const start='<div class="hr-bar"><b id="hrClock" role="timer"></b> '+links+'</div>';
    const instructions=H.mock(k)?"L0 · Quét 3–5′, chọn thứ tự. Đổi câu sau 5′ bế tắc. Giữ 5′ rà nộp. Hết giờ mới chữa.":
      k==="diag"?"Quét cả hai, chọn câu có hướng rõ trước. 45′ làm độc lập, 15′ giữ bản đầu và chữa.":k==="drill"?"Tự giải 45′. Sau đó dành 15′ kiểm tra biên, sửa và ghi proof.":
      /^py[A-H]$/.test(k)?"20′ tự viết Python, giữ bản đầu. Dùng 10′ còn lại kiểm tra dữ liệu biên, sửa và ghi proof. Hết giờ ghi đúng kết quả, không kéo dài để đủ AC.":
      H.follows[k]?"Sau 20′ chữa, tự giải biến thể C++ trong 35′. Dành 5′ đối chiếu và lưu proof.":TASKS[r.id].t+" "+TASKS[r.id].dod;
    return start+'<p>'+esc(instructions)+'</p>'+(qs.length?'<p>Chỉ mở Problem. Gặp đề quen thì ghi đúng trạng thái. Giữ bản đầu trước khi sửa.</p>':"")+
      (qs.length&&!r.alt?button("swap",key(r),"Đã gặp · đổi đề, giữ đồng hồ"):"")+
      '<form><p>Ghi trong 5′ cuối · mốc tính từ đầu phiên, bỏ trống nếu chưa đo.</p>'+
      Array.from({length:qs.length||1},(_,i)=>'<fieldset><legend>Câu '+(i+1)+'</legend><div class="hr-fields">'+
        select("result"+i,"Kết quả trong giờ",qs.length?H.outcomes:{local:"Đã kiểm đúng tại máy / tự giải thích",partial:"Một phần",wrong:"Sai / lỗi",open:"Chưa xong"})+input("idea"+i,"Chốt ý · phút")+input("run"+i,"Chạy lần đầu")+input("sample"+i,"Đúng mẫu")+
        input("submit"+i,"Nộp lần đầu")+input("ac"+i,"AC · phút")+'</div><details><summary>Lần nộp đầu và chuyển câu</summary><div class="hr-fields">'+
        input("open"+i,"Mở câu")+input("first"+i,"Kết quả đầu",false,"text")+input("wrong"+i,"Số lần sai")+input("change"+i,"Lý do đổi câu",false,"text")+'</div></details></fieldset>').join("")+
      '<div class="hr-fields">'+select("novelty","Loại lượt",{new:"Mới, chưa gặp",repeat:"Làm lại",seen:"Đã xem lời giải"})+
      select("level","Hỗ trợ cao nhất",["L0 · Tự làm","L1 · Tra cứu","L2 · Chiến lược","L3 · Mã giả","L4 · Mã một phần","L5 · Đáp án"])+
      select("cause","Lỗi chính",H.causes)+input("impl","Viết mã · phút")+input("debug","Debug · phút")+input("lost","Phút mất vì lỗi")+'</div>'+
      (multi?'<details '+(H.mock(k)?"open":"")+'><summary>Phân bổ thời gian</summary><div class="hr-fields">'+
        input("scan","Quét đề · phút")+input("order","Thứ tự làm",false,"text")+input("idle","Phút bế tắc")+input("abandoned","Phút bỏ dở")+
        input("review","Phút rà nộp")+input("score","Điểm nếu có",false,"text")+'</div><label><input type="checkbox" name="checked"> Đã kiểm tra trạng thái từng lần nộp</label></details>':"")+
      input("detail","Lỗi cụ thể và ca biên",false,"text")+input("pattern","Kỹ năng vừa dùng",false,"text")+
      input("proof","Proof · đường dẫn bản đầu hoặc ghi chú kết quả",true,"text")+
      (r.planVersion===2&&r.id.startsWith("nv-")?'<label><input type="checkbox" name="criteriaMet"> Tôi đã đạt đầy đủ mục “Đạt khi” của task. Nếu mới hoàn thành phần ôn trong buổi này, để trống; nhật ký vẫn được lưu.</label>':"")+
      '<p>Kết quả tự khai. Bài mới L0 mới dùng để đo. Không nhập thông tin riêng hoặc đề tuyển dụng. Không ghi AC cho test chạy tại máy.</p>'+
      '<button type="submit" class="btn hr-go">Lưu bản đầu</button></form>';
  }
  function tick(){
    if(!dlg?.open||mode!=="open")return;
    const ms=current.start+limit(current)*60000-Date.now(),seconds=Math.ceil(ms/1000);
    const el=dlg.querySelector("#hrClock");
    if(el)el.textContent=seconds>0?Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0"):"Hết giờ · ghi kết quả";
  }
  const draftId=r=>"hr-draft-"+key(r)+(r.end?"-fix":r.alt?"-alt":"");
  function draftInput(){
    const form=dlg.querySelector("form");
    if(form)try{sessionStorage.setItem(draftId(current),JSON.stringify(Object.fromEntries(new FormData(form))));}catch{}
  }
  function scoreLine(r){
    if(!H.questions(r.kind,r.id).length)return "";
    const c=H.scorecard(r);
    return "<p>Đã nộp có mốc giờ "+c.submitted+"/"+r.q.length+" · AC đầu "+(c.first==null?"—":c.first+"′")+
      " · "+(H.measured(r)?c.solved+" câu tự giải trong giờ":"Lượt ôn hoặc có hỗ trợ")+
      (r.pivot==null?"":" · Kiểm lại câu "+(r.pivot+1))+"</p>";
  }
  function show(r,action){
    current=r;mode=action;
    let html;
    if(!r.end)html=logForm(r);
    else if(action==="fix"&&!r.reviewed)html='<p>'+esc(result(r))+'</p><form>'+
      (H.mock(r.kind)?'<p>20′ · Chọn 1–2 lỗi tốn điểm nhất, sửa lỗi chính trước và kiểm lại trên bài mới.</p>'+
        '<label>Câu cần kiểm lại<select class="field" name="pivot">'+r.q.map((q,i)=>'<option value="'+i+'" '+
          (i===r.q.findIndex(x=>x.result!=="ac")?"selected":"")+'>Câu '+(i+1)+' · '+H.outcomes[q.result]+'</option>').join("")+'</select></label>':"")+
      '<label>Ca sai nhỏ nhất → nguyên nhân → sửa → test lại<textarea name="fix" class="field" rows="4" required maxlength="260"></textarea></label>'+
      '<label><input type="checkbox" name="explained"> Tôi đã giải thích bất biến, độ phức tạp và giới hạn bằng tiếng Anh trong 60–90 giây.</label>'+
      '<p>Giữ bản sửa riêng. Kiểm tra lại trên biến thể mới sau 1, 3 và 7 ngày.</p><button class="btn hr-go" type="submit">Lưu bản chữa</button></form>';
    else html='<p>'+esc(result(r))+'</p>'+scoreLine(r)+'<p>Proof · '+esc(r.proof)+'</p>'+
      r.q.map((q,i)=>'<p>Q'+(i+1)+' · Mở / ý tưởng / chạy / mẫu / nộp / AC (phút) · '+[q.open,q.idea,q.run,q.sample,q.submit,q.ac].map(blank).join(" / ")+
        ' · '+esc(q.first)+' · số lần sai '+blank(q.wrong)+' · '+esc(q.change)+'</p>').join("")+
      '<p>Viết / debug / phút mất · '+[r.impl,r.debug,r.lost].map(blank).join(" / ")+' · '+esc(r.detail)+'</p>'+
      '<p>Quét / bế tắc / bỏ dở / rà · '+[r.scan,r.idle,r.abandoned,r.review].map(blank).join(" / ")+' · '+esc(r.order)+' · '+esc(r.score)+'</p>'+
      '<p>'+esc(r.fix||"Chưa chữa")+'</p>'+(r.reviewed?"":button("fix",key(r),"Chữa sau giờ"));
    dlg.innerHTML='<div class="hr-content"><div class="hr-title"><h2 id="hrTitle">'+esc(r.id+" · "+H.lang(r.kind))+'</h2>'+button("close","","Đóng")+'</div>'+html+'</div>';
    const form=dlg.querySelector("form");
    if(form)try{
      const draft=JSON.parse(sessionStorage.getItem(draftId(r)))||{};
      for(const field of form.elements)if(field.name&&Object.hasOwn(draft,field.name)){
        if(field.type==="checkbox")field.checked=draft[field.name]==="on";
        else field.value=draft[field.name];
      }
    }catch{}
    if(!dlg.open)dlg.showModal();
    dlg.scrollTop=0;tick();
  }
  function storeRun(r){
    const normalized=H.normalize({runs:{[key(r)]:r}}).runs?.[key(r)];
    if(!normalized||!!r.end!==!!normalized.end||!!r.reviewed!==!!normalized.reviewed)throw Error("Dữ liệu không hợp lệ");
    ((data.hrSprint??={}).runs??={})[key(r)]=normalized;
    saveData();render();return normalized;
  }
  function handle(e){
    const btn=e.target.closest("[data-hr]");if(!btn)return;
    const {hr:act,hrId:id}=btn.dataset;
    if(act==="close"){dlg.close();return;}
    if(act==="start"){
      const b=sprintBlock(id);
      if(!b||b.run||isDone(id)||b.iso!==today())return;
      if(H.follows[b.kind]&&!runs().findLast(x=>x.kind===H.follows[b.kind])?.reviewed){toast("Hoàn thành và chữa mock trước khi mở bài kiểm lại.");return;}
      if(runs().some(live)||timer.endAt||timer.left>0&&timer.left<timer.dur){toast("Còn một lượt đang chạy. Hãy chốt lượt đó trước.");return;}
      if(nowMin()+b.size>21*60+15){toast("Đã muộn. Nghỉ và giữ lịch ngày mai, không học bù.");return;}
      const r=storeRun({id,iso:b.iso,slot:b.slot,kind:b.kind,start:Date.now(),planVersion:b.planVersion,pair:H.retest(b.kind,runs())});
      show(r,"open");return;
    }
    const r=data.hrSprint?.runs?.[id]; if(!r)return;
    if(act==="swap"&&!r.end&&!r.alt){show(storeRun({...r,alt:true}),"open");return;}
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
      if(!f.fix?.trim())return;
      storeRun({...r,reviewed:now,fix:f.fix,explained:!!f.explained,pivot:n("pivot")});clear();dlg.close();return;
    }
    const q=Array.from({length:H.questions(r.kind,r.id).length||1},(_,i)=>({
      open:n("open"+i),idea:n("idea"+i),run:n("run"+i),sample:n("sample"+i),submit:n("submit"+i),
      ac:n("ac"+i),first:f["first"+i],wrong:n("wrong"+i),change:f["change"+i],result:f["result"+i]}));
    const error=msg=>{let p=dlg.querySelector("[role=alert]");if(!p){p=document.createElement("p");p.setAttribute("role","alert");e.target.append(p);}p.textContent=msg;p.scrollIntoView({block:"nearest"});};
    if(H.mock(r.kind)&&now-r.start<3600000)return error("Chờ hết 60′ để chốt mock. Dùng thời gian còn lại rà nộp.");
    if(!f.proof?.trim())return error("Cần vị trí lưu bản đầu hoặc kết quả có thể đối chiếu.");
    if(q.some(x=>!H.validTimes(x)||[x.open,x.idea,x.run,x.sample,x.submit].some(t=>t>limit(r))||x.result==="ac"&&(x.submit==null||x.ac==null||x.ac>Math.min(limit(r),Math.ceil((now-r.start)/60000)))))
      return error("Kiểm tra thứ tự các mốc. AC cần phút nộp và phút qua hết test trong giờ.");
    if((n("impl")||0)+(n("debug")||0)>limit(r)||["lost","scan","idle","review","abandoned"].some(k=>n(k)>limit(r)))return error("Tổng phút viết và debug vượt khung.");
    const entry={...r,end:now,q,level:+f.level,novelty:f.novelty,cause:f.cause,proof:f.proof,detail:f.detail,pattern:f.pattern,
      impl:n("impl"),debug:n("debug"),lost:n("lost"),scan:n("scan"),order:f.order,idle:n("idle"),abandoned:n("abandoned"),review:n("review"),score:f.score,checked:!!f.checked,criteriaMet:!!f.criteriaMet};
    const pass=H.completesTask(entry);
    if(pass&&!data.proof[r.id]&&!isDone(r.id)){
      data.proof[r.id]={url:isUrl(f.proof)?f.proof:"",reason:H.lang(r.kind)+" · L0 · "+f.proof,q:[],at:r.iso};
      data.done[r.id]=1;data.at[r.id]=r.iso;
      recordActivity("task.completed","task",r.id,"schedule",{kind:isNvId(r.id)?"be":"drill",proof:true});
    }
    const saved=storeRun(entry);clear();dlg.close();
    if(!H.mock(r.kind))show(saved,"fix");
    else toast("Đã lưu lượt thi. Chữa riêng ở khối tiếp theo.");
  }
  function init(){
    dlg=document.getElementById("hrLog");
    document.addEventListener("click",handle);
    dlg.addEventListener("input",draftInput);
    dlg.addEventListener("submit",submit);
    setInterval(tick,1000);
  }
  return {init,item,next,label,summary};
})();
