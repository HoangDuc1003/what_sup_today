"use strict";
// One lesson is one graph node. IDs are independent of the order in a course.
// The non-Harvard tracks are PayAI reading paths, not official lecture titles.
const PayLibrary=(()=>{
 const courses=[],nodes=new Map();
 function course(id,name,url,rows){
  const lessons=rows.map(([key,title,note,practice,indices,extra=false,source],i)=>{
   const tasks=indices.map(n=>PayCourse.tasks[n]);
   const item={id:key,title,note,practice,tasks,course:id,essential:!extra,url:source||url,links:[]};
   nodes.set(key,item);return item;
  });
  courses.push({id,name,url,lessons});
 }
 function path(...ids){
  for(let i=1;i<ids.length;i++){
   const a=nodes.get(ids[i-1]),b=nodes.get(ids[i]);
   if(!a.links.includes(b.id))a.links.push(b.id);
   if(!b.links.includes(a.id))b.links.push(a.id);
  }
 }
 function harvard(id,name,subject,video,rows){
  const root="https://cs50.harvard.edu/"+subject+"/";
  course(id,name,root,rows);
  const lessons=courses.at(-1).lessons;
  lessons.forEach((l,i)=>{
   l.url=root+"weeks/"+i+"/";
   l.video="https://video.cs50.io/"+video[i];
   l.exercise=root+(subject==="ai"?"projects/"+i+"/":i===9?"project/":"psets/"+i+"/");
  });
 }
 harvard("cs50p","Harvard CS50P","python",[
  "JP7ITIXGpHk","_b6NgY_pMdw","-7xg8pGcP6w","LW7g1169v7w","MztLZWibctI",
  "tIrcxwLqzjQ","KD-Yoel6EVQ","hy3sd9MOAcc","e4fwY9ZsxPw","6pgodt1mezg"
 ],[
  ["python","Functions, Variables","Tách dữ liệu vào, giá trị trả về và tác dụng phụ. Vì sao in ra khác với trả về?","Viết hàm nhận một giao dịch và trả số tiền VND nguyên.",[24]],
  ["conditions","Conditionals","Chọn nhánh xử lý khi dữ liệu thiếu hoặc nằm đúng biên.","Phân loại dòng hợp lệ, thiếu ví và có số tiền bằng 0.",[24]],
  ["loops","Loops","Theo dõi biến tích lũy sau từng vòng lặp. Một ví có thể xuất hiện nhiều lần.","Cộng theo ví bằng dict và đối chiếu tay với 5 dòng.",[24,27]],
  ["exceptions","Exceptions","Bắt lỗi chuyển kiểu tại nơi biết số dòng để tránh mất ngữ cảnh.","Tách dòng CSV lỗi, ghi nguyên nhân và kiểm tổng số dòng.",[24,25]],
  ["libraries","Libraries","Phân biệt mô-đun chuẩn và gói cài trong môi trường ảo.","Tách hàm đọc dữ liệu thành mô-đun có thể import mà không đọc tệp.",[24]],
  ["unit-tests","Unit Tests","Đầu ra có thể kiểm bằng dữ liệu cố định mà không cần chạy cả pipeline.","Dùng pytest kiểm tổng, trường thiếu và dòng sai kiểu.",[24,26]],
  ["csv","File I/O","Dùng tên cột để đọc CSV. Dấu phẩy trong chuỗi có ngoặc kép làm split đơn giản sai thế nào?","Thực hành đọc CSV bằng Python và đối chiếu với SQL.",[24,25,27]],
  ["regex","Regular Expressions","Mẫu ký tự kiểm hình dạng, chưa cho biết ví có tồn tại.","Nhận diện ID ví sai mẫu và ghi lại số dòng.",[24,25],true],
  ["oop","Object-Oriented Programming","Khi nào nên nhóm dữ liệu và quy tắc trong cùng một kiểu?","So cách tổ chức Transaction bằng lớp và bằng dict trên cùng bộ test.",[24,27],true],
  ["etc","Et Cetera","Xét kiểu dữ liệu, đối số và cách duyệt dữ liệu theo nhu cầu.","Thay danh sách bằng generator rồi đo bộ nhớ khi đọc tệp lớn.",[24,27],true]
 ]);
 // Approximate minutes, rounded from final cue in Harvard lectureN.srt.
 [106,56,81,45,77,51,92,125,168,149].forEach((minutes,i)=>courses[0].lessons[i].minutes=minutes);
 harvard("cs50ai","Harvard CS50 AI","ai",[
  "WbzNRTTrX0g?screen=0Towr-pBuzw","HWQLez87vqM?screen=TpMZeDdiNN8","D8RRq3TbtHU?screen=B8mmqm46G80",
  "qK46ET1xk2A?screen=FuiKloIZRhM","-g0iJjnO2_w?screen=xpyjJYdb5yg","J1QD9hLDEDY?screen=qNDOwwNlCD0","QAZc9xsQNjQ?screen=ieuSvyhRv6o"
 ],[
  ["search","Search","Biểu diễn trạng thái và phép chuyển.","Vẽ đường ngắn nhất từ lỗi worker đến phục hồi.",[47],true],
  ["knowledge","Knowledge","Tách sự kiện quan sát được khỏi điều suy ra.","Viết quy tắc cảnh báo rồi thử phản ví dụ.",[29],true],
  ["probability","Uncertainty","Xác suất có điều kiện phụ thuộc tỷ lệ nền.","Đổi tỷ lệ nhãn dương và tính lại precision.",[28]],
  ["optimization","Optimization","Hàm mục tiêu cần phản ánh giới hạn tài nguyên.","Chọn ngưỡng dưới giới hạn 20 cảnh báo mỗi ngày.",[28],true],
  ["learning","Learning","Dữ liệu để chọn mô hình cần tách khỏi tập đánh giá cuối.","So quy tắc và logistic trên cùng validation.",[28,30]],
  ["networks","Neural Networks","Trọng số thay đổi sau từng bước tối ưu.","Kiểm MLP có học thuộc được 32 mẫu không.",[33]],
  ["language","Language","Văn bản có thể mang tín hiệu xuất hiện sau quyết định.","Kiểm tra thời điểm tạo mô tả trước khi dùng làm đặc trưng.",[27],true]
 ]);
 const ref=k=>PayCourse.refs[k][1];
 course("micrograd","Karpathy · micrograd","https://github.com/karpathy/micrograd",[
  ["derivative","Đạo hàm cục bộ","Độ dốc cho biết đầu ra đổi thế nào quanh điểm hiện tại.","Ước lượng đạo hàm x² tại x=3 bằng sai phân.",[32],false,ref("karpathy")],
  ["backprop","Lan truyền ngược","Một biến được dùng hai lần nhận hai đóng góp gradient.","Vẽ đồ thị x*x+x và so gradient với autograd.",[32,33]],
  ["neuron","Neuron và MLP","Ghép các phép toán vô hướng thành một mạng nhỏ.","So đầu ra một neuron với Linear cùng trọng số.",[33],true]
 ]);
 const torch="https://docs.pytorch.org/tutorials/beginner/basics/";
 course("torch","PyTorch Fundamentals",torch+"intro.html",[
  ["tensors","Tensor và đại số tuyến tính","Shape quyết định phép nhân hợp lệ.","Nhân tay ma trận 2×2 với vector.",[32],false,torch+"tensorqs_tutorial.html"],
  ["batch","Dataset và DataLoader","Một batch cuối có thể ngắn hơn dự kiến.","Đọc 33 dòng với batch 32.",[32],false,torch+"data_tutorial.html"],
  ["transforms","Biến đổi dữ liệu","Đầu vào cần cùng thang đo.","Thử fit lại scaler trên test và giải thích sai lệch.",[26,36],true,torch+"transforms_tutorial.html"],
  ["pytorch","PyTorch · xây mạng","Linear trả logits trước khi tính loss.","In shape sau mỗi lớp MLP.",[33],false,torch+"buildmodel_tutorial.html"],
  ["autograd","Autograd","Gradient tích lũy giữa các lượt backward.","So hai bước có và không zero_grad.",[32,33],false,torch+"autogradqs_tutorial.html"],
  ["train","Tối ưu trọng số","Loss giảm trên train chưa đảm bảo tổng quát hóa.","Vẽ loss và AP validation cùng epoch.",[33,34],false,torch+"optimization_tutorial.html"],
  ["checkpoint","Lưu và nạp","Cấu trúc và trọng số phải khớp khi phục hồi.","Nạp lại trên CPU rồi so điểm.",[34,37],false,torch+"saveloadrun_tutorial.html"]
 ]);
 const pg="https://www.postgresql.org/docs/current/";
 course("postgres","PostgreSQL và Transaction",pg+"mvcc.html",[
  ["transaction","Transaction","Ghi nợ, ghi có và outbox cần chung ranh giới commit.","Gây lỗi giữa hai bút toán và đối soát.",[4,12,13,14,15,18,20],false,pg+"tutorial-transactions.html"],
  ["isolation","Isolation · MVCC","Hai phiên có thể thấy các snapshot khác nhau.","Lặp lại SELECT sau commit từ phiên khác ở hai mức cô lập.",[7,13,18],false,ref("isolation")],
  ["locking","Locking","Ghi có điều kiện và khóa tường minh có cách chờ khác nhau.","So số hàng cập nhật với SELECT FOR UPDATE.",[13,16,18,19],false,ref("lock")],
  ["deadlock","Deadlock","Một vòng chờ khóa có thể làm một giao dịch bị hủy.","So A→B và B→A trước và sau khi thống nhất thứ tự khóa.",[18,19],false,ref("lock")],
  ["plan","Kế hoạch truy vấn","Chỉ mục có chi phí ghi và lưu trữ.","So kế hoạch đọc nhiều và ít dòng.",[6,52,53,57],true,pg+"using-explain.html"]
 ]);
 const java="https://docs.oracle.com/javase/tutorial/essential/concurrency/";
 course("java","Java Concurrency",java,[
  ["threads","Thread và executor","Số luồng chạy khác số kết nối sẵn có.","Đổi kích thước pool và đo thời gian chờ.",[18,21],false,java+"executors.html"],
  ["race","Race Condition","Kết quả phụ thuộc thứ tự xen kẽ giữa đọc và ghi.","Dùng barrier cho hai luồng đọc trước khi ghi.",[13,18],false,java+"interfere.html"],
  ["sync","Synchronization","Monitor gắn với đối tượng trong một JVM.","So hai luồng chung monitor với hai tiến trình dùng DB chung.",[18,19],false,java+"sync.html"],
  ["memory","Memory ordering","Khả năng quan sát một lần ghi cần quan hệ happens-before.","Vẽ thứ tự ghi và đọc quanh Thread.join().",[18],true,java+"memconsist.html"]
 ]);
 const os="https://pages.cs.wisc.edu/~remzi/OSTEP/";
 course("ostep","OSTEP · Hệ điều hành",os,[
  ["scheduling","Thread scheduling","Lịch CPU ảnh hưởng thời gian chờ và chuyển ngữ cảnh.","So độ trễ khi tăng số luồng CPU-bound.",[18,49],true,os+"cpu-sched.pdf"],
  ["contention","Contention","Chờ tài nguyên chung giới hạn song song.","Giữ tải cố định, tăng tỷ lệ ví nóng và đo thời gian chờ.",[18,19,54],false,os+"threads-locks.pdf"],
  ["cache","CPU cache và tính cục bộ","Thứ tự truy cập bộ nhớ ảnh hưởng cache miss.","Đo duyệt mảng theo hàng và theo cột.",[18,53],true,os+"vm-paging.pdf"],
  ["durability","Khôi phục sau lỗi","Dữ liệu cần nhất quán sau khi tiến trình dừng.","Đối chiếu snapshot trước và sau phục hồi.",[5,62,68],false,os+"file-journaling.pdf"]
 ]);
 const ml="https://developers.google.com/machine-learning/crash-course/";
 course("ml","Machine Learning Fundamentals",ml,[
  ["processing","Data Processing","Giá trị thiếu khác giá trị bằng 0.","Thử hai quy tắc xử lý thiếu và đếm dòng đổi.",[24,25,45]],
  ["leakage","Data leakage","Chỉ dùng dữ liệu đã có khi ra quyết định.","Thay dữ liệu tương lai rồi so vector quá khứ.",[26,27,34,35],false,ref("leak")],
  ["features","Feature Engineering","Một đặc trưng cần có định nghĩa thời gian chính xác.","Thử giao dịch cùng timestamp ở biên cửa sổ.",[27,40]],
  ["logistic","Logistic Regression","Logit và xác suất khác thang đo.","So xác suất với sigmoid của logit.",[30,32],false,ml+"logistic-regression"],
  ["metrics","Precision và recall","Kết quả phụ thuộc ngưỡng và ngân sách.","So top 5 và top 20 trên cùng dữ liệu.",[28,31,35,42],false,ref("pr")],
  ["drift","Phân phối đầu vào","Drift chưa đủ kết luận chất lượng giảm.","Đổi phân phối số tiền và vẽ histogram.",[45],true]
 ]);
 const ort="https://onnxruntime.ai/docs/";
 course("ort","ONNX Runtime",ort,[
  ["onnx","ONNX","Đồ thị xuất cần opset tương thích với runtime.","Xuất mô hình nhỏ rồi đối chiếu 100 mẫu.",[36,37],false,ref("export")],
  ["jvm","Java Inference","Tensor và session có vòng đời khác nhau.","Dùng mô hình mẫu hoặc bản export, đo 1.000 lượt suy luận.",[38,39,41],false,ref("java")],
  ["parity","Sai số và ngưỡng","Chênh lệch nhỏ vẫn có thể đảo quyết định.","Tạo mẫu sát ngưỡng và đảo hai cột.",[36,39,46]],
  ["ortperf","Điều chỉnh luồng","Nhiều luồng suy luận có thể tranh CPU với API.","Thử hai cấu hình với cùng batch.",[50,53],true,ort+"performance/tune-performance/threading.html"]
 ]);
 course("perf","Performance Engineering","https://ocw.mit.edu/courses/6-172-performance-engineering-of-software-systems-fall-2018/",[
  ["baseline","Baseline","Đối chứng cần cùng máy, dữ liệu và cách làm nóng.","Đo ba lượt API khi tắt worker.",[19,48,51],false,ref("load")],
  ["throughput","Throughput","Tải gửi vào khác số commit duy nhất mỗi giây.","Đếm commit và dropped iterations cùng cửa sổ.",[19,49,50],false,ref("load")],
  ["profiling","Profiling","Thời gian CPU và chờ khóa cần bằng chứng khác nhau.","So trace và p99 dưới cùng tải.",[52,54,58]],
  ["correctness","Tính đúng sau tối ưu","Lợi ích tốc độ chỉ có ý nghĩa khi kết quả còn đúng.","Chạy lại parity và đối soát sau mỗi thay đổi.",[53,55,70]],
  ["gpu","CPU và GPU","Chi phí truyền dữ liệu có thể lớn hơn phần tính.","So latency cả lượt và riêng kernel theo batch.",[55],true,ref("cs336")]
 ]);
 // Project-specific reading branches for chapters outside the ten courses.
 course("systems","Kiến trúc PayAI",ref("review"),[
  ["api","Spring Boot và Java Core","Hợp đồng HTTP cần giữ ổn định qua thay đổi.","So phản hồi từ bản sạch và CI.",[0,1,2,3,6,7,56,57],false,ref("spring")],
  ["access","Phân quyền","Danh tính và quyền trên ví là hai câu hỏi khác nhau.","Đối chiếu quyền của chủ ví và người khác trong bộ test.",[8,9,10,11,61],false,ref("auth")],
  ["retry","Idempotency","Lặp lại một ý định cần giữ một kết quả.","Thử mất phản hồi sau commit và gửi lại cùng khóa.",[16,17,18,23],false,ref("idem")],
  ["events","Hệ thống phân tán · Outbox","Giao sự kiện có thể lặp dù chỉ ghi sổ một lần.","Phát lại một lô hai lần và đếm kết quả.",[20,21,22,23,40,41,43],false,ref("outbox")],
  ["slo","Độ tin cậy","Cần tính cả các sự kiện chưa có điểm.","Dừng worker và tính lại mẫu số.",[43,44,46,47,60,69],false,ref("sre")],
  ["incident","Phục hồi","Khởi động lại chưa chứng minh dữ liệu đã đúng.","Đo thời gian đến khi đối soát xong.",[59,62,63,68,70,71],false,ref("incident")],
  ["review","Review kỹ thuật","Một kết luận cần phép thử người khác chạy lại được.","Nhờ người khác chạy README trên máy sạch.",[56,58,59,60,61,64,65,66,67,69,71],true]
 ]);
 for(const c of courses)path(...c.lessons.map(l=>l.id));
 path("race","transaction","isolation","locking","deadlock","contention","throughput","profiling");
 path("python","csv","processing","features","logistic","pytorch","onnx","jvm");
 path("api","transaction","retry","events","features","parity","correctness","incident");
 path("memory","cache","profiling");path("learning","logistic","derivative","autograd");
 return {courses,nodes,related:t=>[...nodes.values()].filter(n=>n.tasks.includes(t))};
})();
