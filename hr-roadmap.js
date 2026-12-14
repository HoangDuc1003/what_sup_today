// A read-only view of the existing sprint. No second queue or progress store.
const HrRoadmap=(()=>{
  "use strict";
  const H=HrSprint;
  const goals={
    13:["Đo đầu vào, chuẩn bị công cụ","Giữ bản tự làm đầu tiên; phân biệt lỗi đọc đề, ý tưởng, code và thời gian."],
    14:["Luyện theo lỗi, bổ sung nền tảng","Tự chọn cấu trúc dữ liệu, thử ca biên; kiểm lại bộ nhớ và SQL cơ bản."],
    15:["Mock S và chữa có bằng chứng","Làm 60′ độc lập, lưu kết quả trước khi xem lời giải; thử một biến thể sau chữa."],
    16:["Sửa lỗi còn lặp","Chọn drill theo lỗi đã ghi. Chỉ dùng giờ thêm khi vẫn chưa tự giải được biến thể."],
    17:["Mock A và kiểm tra chuyển giao","Đo lại với đề mới; ghi mốc nộp và AC, không cộng kết quả sau chữa vào lượt đầu."],
    18:["Củng cố cách giải và chi phí","Nêu bất biến và độ phức tạp trước khi viết; đối chiếu trên dữ liệu nhỏ."],
    19:["Mock M, giữ bản đầu","Đối chiếu lỗi và thời gian với các lượt trước, có xét độ khó của đề."],
    20:["Ôn từ trí nhớ, kiểm lại trên bài mới","Làm lại lỗi đến hạn trong giờ chữa, rồi đổi dữ kiện để kiểm tra hiểu thật."],
    21:["Mock B và rà nền tảng","Ghi riêng trắc nghiệm và code; dùng nhóm sai nhiều để chọn nội dung chữa."],
    22:["Sửa điểm yếu cuối","Ưu tiên lỗi có bằng chứng; giờ tùy chọn có thể bỏ nếu đã tự kiểm lại được."],
    23:["Mock L và bản chữa cuối","Lượt mới L0, đủ giờ, có proof và bản chữa. Ghi phần chưa vững để ôn nhẹ."],
    24:["Củng cố, tránh nhồi kiến thức","Một drill cuối; giải thích và đổi dữ kiện của các lỗi còn lặp."],
    25:["Ôn nhẹ và chốt bước tiếp theo","Nhớ lại hai lỗi quan trọng, kiểm công cụ và thư mời; kết thúc đúng giờ, không thêm mock."]
  };
  const phase=day=>day<15?"01 · Đo đầu vào":day<24?"02 · Luyện, đo, chữa":"03 · Củng cố";
  const sum=blocks=>blocks.reduce((out,b)=>{
    out[H.isExtra(b)?"extra":"core"]+=b.size;
    return out;
  },{core:0,extra:0});
  const advice={
    reading:"Viết lại input/output và thử ca biên tự tạo trước khi làm bài mới.",
    knowledge:"Ghi đúng định nghĩa còn thiếu rồi tự tạo một ca thử.",
    pattern:"Đổi một ràng buộc và tìm phản ví dụ cho hướng giải ban đầu.",
    submission:"Kiểm lại ngôn ngữ, bản đang lưu và kết quả nộp cho từng câu.",
    logic:"Trong giờ chữa: tìm phản ví dụ nhỏ, nêu bất biến rồi giải một biến thể. Chỉ mở rộng DP khi lỗi thật đòi hỏi.",
    cost:"Trong giờ chữa: suy ra số phép tính từ giới hạn, so với vét cạn trên dữ liệu nhỏ.",
    edge:"Trong giờ chữa: giữ ca sai nhỏ nhất, thêm rỗng, trùng và giá trị sát giới hạn.",
    language:"Trong giờ chữa: tự viết lại thao tác API gây lỗi rồi dùng trong bài mới.",
    debug:"Trong giờ chữa: so với lời giải vét cạn và tìm bước đầu tiên kết quả lệch.",
    clock:"Trong lượt sau: quét đề, đổi câu sau 5′ bế tắc, giữ 5′ cuối kiểm tra lần nộp."
  };
  function build({today,data,plan,oaDate=null}){
    if(data.mode!=="nvidia")return {days:[],baseline:{core:0,extra:0},remaining:{core:0,extra:0},recorded:0,independentMocks:0,next:null,guidance:{cause:"",topic:"",text:""}};
    const rows=H.rows(data).filter(r=>r.iso<=today);
    const measured=rows.filter(H.usable);
    const cause=H.focus(measured);
    const mixed=measured.findLast(r=>H.mock(r.kind)&&H.bank(r).length);
    const topic=mixed?H.grade(mixed).missed[0]?.[0]||"":"";
    const guidance={cause,topic,text:advice[cause]||
      (measured.length?"Giữ tải chính; kiểm lại trên bài mới. Giờ thêm chỉ dùng khi vẫn còn lỗi lặp.":"Chưa có lượt độc lập hợp lệ để chọn điểm yếu. Bắt đầu bằng chẩn đoán và ghi kết quả thật.")};
    const days=[];
    for(let d=13;d<=25;d++){
      const iso="2026-12-"+d, actual=plan[iso];
      const version=actual?.planVersion||H.edition(iso);
      const baseline=sum(H.schedule(iso,version).map(b=>({...b,iso,planVersion:version})));
      const blocks=(actual?.blocks||[]).map(b=>({...b,extra:H.isExtra(b),status:
        b.run?.end?"recorded":b.run?"active":b.id&&data.done[b.id]?"done":b.id?"pending":"free"}));
      const rest=!!(actual?.off||data.off[iso]);
      const taper=actual?.taper||!actual&&iso>=today&&oaDate&&iso<=oaDate&&H.add(iso,1)>=oaDate;
      const after=actual?.after||!actual&&iso>=today&&oaDate&&iso>oaDate;
      const status=iso<today?"past":rest?"rest":after?"after":taper?"taper":iso===today?"active":"upcoming";
      const open=iso>=today?blocks.filter(b=>b.id&&!b.run?.end&&!data.done[b.id]&&
        (b.run||!["rest","taper","after"].includes(status))):[];
      const recall=iso>=today&&!rest&&!after&&!taper?H.recallFocus(rows,iso).map(r=>({id:r.id,iso:r.iso,cause:H.causes[r.cause]})):[];
      days.push({iso,title:goals[d][0],goal:goals[d][1],phase:phase(d),status,blocks,baseline,remaining:sum(open),recall,
        planVersion:actual?.planVersion||null});
    }
    const total=field=>days.reduce((v,d)=>({core:v.core+d[field].core,extra:v.extra+d[field].extra}),{core:0,extra:0});
    const next=Object.values(plan).filter(d=>d.iso>=today).sort((a,b)=>a.iso.localeCompare(b.iso))
      .map(d=>H.remaining(d,data).next).find(Boolean)||null;
    return {days,baseline:total("baseline"),remaining:total("remaining"),next,guidance,
      recorded:rows.filter(r=>r.end).length,independentMocks:measured.filter(r=>H.mock(r.kind)).length,readiness:H.readiness(rows,data.hrSprint?.exams)};
  }
  return {build};
})();
