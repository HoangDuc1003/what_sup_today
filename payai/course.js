const PayCourse=(()=>{
"use strict";
const sites=[
["Xưởng Java","Xây API chuyển tiền","Nhận lệnh chuyển tiền hợp lệ, kiểm soát quyền truy cập và kiểm thử với PostgreSQL.","CI chạy verify trên PostgreSQL, nâng cấp giữ dữ liệu cũ và từ chối truy cập sai quyền.","w00-setup w01-immutable-record w04-errors-money w06-m0-init w06-m0-db w06-m0-tests w08-m2-bola"],
["Ngân hàng","Bảo toàn số dư","Ghi sổ kép, gửi lại lệnh an toàn và đối soát khi có lỗi.","Lỗi trước commit và mất phản hồi sau commit đều cho đúng một lần chuyển. Người khác chạy v0.1 từ README.","w05-deadlock-lab w07-m1-ledger w07-m1-transfer w10-m4-idempotency w11-m5-outbox w13-m7-reconciliation"],
["Phòng AI","Huấn luyện mô hình","Học Python, xây mốc so sánh và huấn luyện mạng nơ-ron chấm điểm giao dịch.","Chốt lựa chọn trên validation với tối đa 20 cảnh báo/ngày trước khi chấm test. Giải thích ca bỏ sót.","w10-m4-risk-tdd nv-py-semantics nv-ml-basics nv-ml-pipeline"],
["Xưởng ONNX","Đưa AI vào Java","Chạy mô hình trong Java và theo dõi cảnh báo mà không tác động đến số dư.","Điểm Python và Java khớp trong ngưỡng. Đếm cả lệnh quá hạn chưa có điểm. Khôi phục worker và đối soát.","w10-m4-state-machine w11-m5-idempotent-consumer w13-m7-logging"],
["Trạm hiệu năng","Đo và tối ưu hệ thống","Đo p99 dưới tải, tìm điểm nghẽn và kiểm chứng một thay đổi.","Tái lập phép đo A/B. Phân trang không mất hoặc lặp ID. Sửa một lỗi mới qua PR và phản hồi review.","w16-m8-k6 w16-m8-flamegraph w16-perf-report nv-bench-harness nv-nsight"],
["Học viện","Phát hành và bảo vệ dự án","Diễn tập sự cố, đóng gói bản chạy thử và trình bày quyết định kỹ thuật.","Xử lý sự cố do người khác chọn trong 45 phút, báo tác động, phục hồi và đối soát. Bảo vệ số đo từ bản sạch.","w12-docker-image w13-video-readme w13-tag-v1 w16-cv w16-star-bank"]
].map(([name,title,goal,exam,legacy],i)=>({name,title,goal,exam,legacy:legacy.split(" "),i}));
const refs={
spring:["Spring • Dịch vụ REST","https://spring.io/guides/gs/rest-service/"],
test:["Spring Boot • Testcontainers","https://docs.spring.io/spring-boot/reference/testing/testcontainers.html"],
review:["Google • Review mã nguồn","https://google.github.io/eng-practices/review/reviewer/looking-for.html"],
auth:["OWASP • Quyền truy cập từng đối tượng","https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/"],
lock:["PostgreSQL • Khóa và deadlock","https://www.postgresql.org/docs/current/explicit-locking.html"],
idem:["Stripe • Idempotency","https://docs.stripe.com/api/idempotent_requests"],
retry:["AWS • Thử lại an toàn","https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/"],
outbox:["AWS • Transactional outbox","https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html"],
py:["Python • Cú pháp và mô-đun","https://docs.python.org/3/tutorial/"],
ibm:["IBM • Dữ liệu AML tổng hợp","https://github.com/IBM/AML-Data"],
leak:["scikit-learn • Tránh rò rỉ dữ liệu","https://scikit-learn.org/stable/common_pitfalls.html"],
ap:["scikit-learn • Average precision","https://scikit-learn.org/stable/modules/generated/sklearn.metrics.average_precision_score.html"],
torch:["PyTorch • Huấn luyện và đánh giá","https://docs.pytorch.org/tutorials/beginner/basics/quickstart_tutorial.html"],
export:["PyTorch • Xuất ONNX","https://docs.pytorch.org/docs/stable/onnx.html"],
java:["ONNX Runtime • Suy luận trong Java","https://onnxruntime.ai/docs/get-started/with-java.html"],
profile:["PyTorch • Đọc profiler","https://docs.pytorch.org/tutorials/recipes/recipes/profiler_recipe.html"],
load:["Grafana k6 • Ngưỡng kiểm thử","https://grafana.com/docs/k6/latest/using-k6/thresholds/"],
sre:["Google SRE • Giám sát dịch vụ","https://sre.google/sre-book/monitoring-distributed-systems/"],
incident:["Google SRE • Phân tích sự cố","https://sre.google/sre-book/postmortem-culture/"],
paper:["GFP • Đặc trưng đồ thị thời gian thực","https://arxiv.org/abs/2402.08593"],
lab:["AiTA Lab • Hướng nghiên cứu","https://aita-lab.github.io/contact/"],
nv:["NVIDIA • Yêu cầu JR2031426","https://nvidia.wd5.myworkdayjobs.com/en-US/NVIDIAExternalCareerSite/job/Vietnam-Hanoi/AI-Acceleration-and-Optimization-Intern---2027_JR2031426"]
};
// These checks reuse part of each 90-minute verification session.
const checks={
 "pay-w01-2": {
  "key": "A",
  "minutes": 10,
  "goal": "So sánh hai DTO trùng dữ liệu bằng == và equals, rồi tra lại khóa trong Map."
 },
 "pay-w02-2": {
  "key": "B",
  "minutes": 15,
  "goal": "Lần theo constructor từ service tới repository, thử thiếu một bean trong test và lưu nguyên nhân cùng kết quả sau sửa."
 },
 "pay-w04-2": {
  "key": "C",
  "minutes": 25,
  "goal": "Dùng hai phiên PostgreSQL cùng trừ 80 từ 100. So bản ghi cố định và UPDATE có điều kiện. Chứng minh chỉ một lệnh được ghi sổ."
 },
 "pay-w04-4": {
  "key": "D",
  "minutes": 15,
  "goal": "Nhóm ba bút toán theo ví bằng Stream và so với GROUP BY trong SQL. Giải thích vai trò của List và Map."
 },
 "pay-w06-2": {
  "key": "E",
  "minutes": 20,
  "goal": "Làm đầy hàng đợi hữu hạn. Kiểm sự kiện bị từ chối vẫn chờ xử lý, sau đó thử lại và đối chiếu ID."
 },
 "pay-w14-1": {
  "key": "F",
  "minutes": 15,
  "goal": "Dùng cùng bản JFR để so mẫu cấp phát và heap sau GC. Nêu dữ kiện còn thiếu trước khi kết luận rò rỉ."
 },
 "pay-w15-2": {
  "key": "G",
  "minutes": 20,
  "goal": "Đếm câu SQL cho một trang 2 và 20 cảnh báo. Loại truy vấn theo từng dòng, kiểm lại thứ tự ID và quyền đọc."
 }
};
const weeks=[],tasks=[];
// Each row is a 90-minute implementation and a 90-minute challenge.
function week(title,out,refsForWeek,topic,...rows){
  const n=weeks.length+1,site=Math.floor((n-1)/3);
  const w={n,site,title,out,topic,refs:refsForWeek.split(" "),rows:[]};
  rows.forEach(([name,build,verify],i)=>{
    const t={id:`pay-w${String(n).padStart(2,"0")}-${i+1}`,n,i,site,name,build,verify};
    const check=checks[t.id];
    if(check){
      t.check=check;
      t.verify+=" Tự kiểm "+check.key+" · "+check.minutes+" phút trong buổi này. "+check.goal;
    }
    tasks.push(t);w.rows.push(t);
  });
  weeks.push(w);
}
week("API chạy được từ máy sạch","Bản chạy thử có CI và hợp đồng HTTP","spring test review","HashMap",
["Khởi tạo PayAI","Dùng Spring Initializr tạo dự án Java 21, Maven, Web và Validation. Tạo GET /api/status trả về tên dịch vụ và trạng thái.","Chạy mvnw.cmd test rồi mvnw.cmd spring-boot:run. Lưu phản hồi HTTP 200 và một test MockMvc kiểm tra JSON."],
["Định nghĩa lệnh chuyển tiền","Viết record TransferRequest gồm from, to, amountMinor và currency. Chỉ hỗ trợ VND nguyên, không dùng double.","Test số âm, 0, tràn số, sai loại tiền và tự chuyển. Nêu giới hạn số tiền và cách xử lý từng lỗi."],
["Từ ticket mơ hồ đến hợp đồng HTTP","Nhận yêu cầu “chuyển tiền nhanh, báo lỗi dễ hiểu”. Hỏi rõ đơn vị tiền, ai được gửi và kết quả khi nhấn hai lần. Ghi giả định chưa xác nhận. Dựng POST /api/transfers giả lập.","Viết ba ví dụ Given/When/Then với JSON hợp lệ, thiếu trường, sai kiểu. Chạy MockMvc kiểm tra 400 và ProblemDetail. Để hành vi retry cho chương 5."],
["Thiết lập kiểm tra cho mỗi PR","Chạy ./mvnw verify (Windows dùng mvnw.cmd verify) trên PR. Ghi cách chạy lại và sơ đồ request → service → kho dữ liệu.","Lưu hai lượt CI trước và sau sửa một test đỏ. Từ chương 2 kiểm tra cả báo cáo tích hợp, tránh bỏ sót test."]);
week("Cơ sở dữ liệu thật trong test","Schema có phiên bản và kiểm thử tích hợp","test lock","Hai con trỏ",
["Khởi động PostgreSQL","Dùng Compose và Flyway tạo V1 accounts, V2 transfers với khóa ngoại, CHECK và mã tiền. Tách dữ liệu mẫu khỏi migration.","So DB trống lên V2 với V1 đã có ví mẫu lên V2. Đối chiếu schema, ID và số dư cũ. Thử ghi số dư âm."],
["Lưu lệnh chờ xử lý","Lưu lệnh ở trạng thái PENDING bằng Spring JDBC. Dùng tham số truy vấn và trả về mã định danh. Chưa thay đổi số dư.","Kiểm tra lệnh còn tồn tại sau khi khởi động lại và lệnh sai không tạo bản ghi rác."],
["Đọc mã và giữ tương thích API","Lần theo POST từ controller đến câu SQL. Thêm GET /api/transfers/{id} với DTO riêng. Ghi trường nào thuộc hợp đồng và trường nào có thể đổi.","Test 200 và 404. Thêm cột nội bộ rồi chạy lại client cũ và so JSON. Trace phải chỉ đúng nơi đọc DB và nơi chuyển DTO."],
["Kiểm thử bằng Testcontainers","Chạy POST → GET trên PostgreSQL Testcontainers trong CI. Cấu hình Failsafe chạy *IT ở integration-test và verify.","Xem target/failsafe-reports có test thật. Cố ý làm sai kỳ vọng để verify thất bại rồi sửa và chạy lại."]);
week("Xác thực và phân quyền","Bộ test chặn truy cập chéo tài khoản","auth test review","Cửa sổ trượt",
["Vẽ ranh giới tin cậy","Liệt kê tài sản, người gọi và điểm cần kiểm tra quyền. Chỉ dùng danh tính và số dư giả lập trong môi trường local.","Viết bảng chủ tài khoản, người khác và khách chưa đăng nhập × tạo lệnh, đọc lệnh. Chốt kết quả mong đợi."],
["Nhận danh tính từ máy chủ","Dùng Spring Security Resource Server với issuer thử nghiệm. Kiểm tra chữ ký, issuer, audience và thời hạn, không tin userId do client truyền.","Bổ sung test tích hợp cho token hợp lệ, hết hạn và sai audience. Không đưa token hoặc khóa riêng vào repo."],
["Giới hạn quyền theo ví","Ràng buộc ví nguồn với principal cho cả truy vấn đọc và ghi, áp dụng ở service. Kiểm tra người nhận tồn tại.","Chạy đủ ma trận quyền. Xác nhận yêu cầu bị chặn không tạo giao dịch và không tiết lộ chủ ví."],
["Review thay đổi và chốt v0.0","Dùng 30 phút cuối đọc diff của bạn học hoặc một PR Java công khai đã gộp. Che nhận xét có sẵn. Viết một câu hỏi về tính đúng, một test đề xuất và mức ưu tiên. Không gửi ra ngoài.","Đối chiếu nhận xét thật. Áp dụng một phát hiện vào test quyền hoặc log của mình. Lưu link diff, điều mình đoán sai, mã truy vết và demo từ máy sạch."]);
week("Ghi sổ kép nguyên tử","Một giao dịch thành công có hai bút toán cân bằng","lock test","Ngăn xếp",
["Mô hình hóa bút toán","Tạo bảng entries bất biến gắn transfer_id, account_id và số tiền có dấu. Tách số dư mở đầu để đối soát.","Viết SQL tìm lệnh đã ghi sổ có số dòng khác hai hoặc tổng khác 0, kể cả lệnh thiếu cả hai dòng."],
["Trừ và cộng trong một transaction","Khóa hai tài khoản theo thứ tự ID cố định, kiểm tra đủ tiền rồi ghi hai bút toán, cập nhật số dư và trạng thái một lần.","Chuyển 30 từ A=100 sang B=20. Kiểm tra A=70, B=50, tổng 120 và lệnh thiếu tiền không có bút toán."],
["Mô phỏng lỗi giữa hai lần ghi","Gọi service qua Spring proxy. Ném IOException sau ghi nợ, trước ghi có. Dự đoán trước, quan sát rồi cấu hình rollback cho lỗi này.","Chạy lại cùng test. Số dư và bút toán phải như cũ. Giải thích khác biệt giữa checked exception và RuntimeException."],
["Đối soát dữ liệu","Tính lại số dư từ số dư đầu và bút toán. Viết công cụ chỉ đọc báo cáo sai lệch theo ví và giao dịch.","Chạy với dữ liệu sạch rồi fixture lệch một đơn vị. Phải định vị được đúng ví và không tự sửa sổ."]);
week("Gửi lại và tranh chấp đồng thời","Có thể lặp yêu cầu mà không ghi tiền hai lần","idem retry lock","Tìm kiếm nhị phân",
["Định nghĩa khóa chống lặp","Ràng buộc duy nhất trên người gửi, loại thao tác và Idempotency-Key. Lưu dấu vân tay nội dung chuẩn hóa và kết quả cùng transaction.","Cùng khóa cùng lệnh trả cùng ID. Đổi số tiền trả lỗi xung đột. Hai người dùng khác nhau không nhận kết quả của nhau."],
["Thử mất phản hồi sau commit","Giả lập mất kết nối sau commit. Gửi lại cùng khóa với số lần thử hữu hạn, backoff và jitter.","Đếm đúng một lần chuyển tiền và một cặp bút toán. Lưu chuỗi sự kiện phân biệt timeout và rollback."],
["Kiểm thử ví nóng","Dùng barrier cho 32 luồng cùng rút 10 từ ví có 100, mỗi lệnh một khóa. Chạy thêm lượt cùng khóa và lượt chuyển ngược chiều.","Đợt rút có đúng 10 lệnh thành công, không số dư âm. Đợt trùng chỉ ghi một lần. Báo cả lỗi khóa và timeout."],
["Tài liệu hóa chính sách retry","Phân loại lỗi nghiệp vụ, lỗi tạm thời và kết quả chưa rõ. Ghi ADR về thứ tự khóa, thời hạn lưu khóa và cách truy vấn lại.","Chạy lặp ít nhất 10 vòng, lưu seed và báo cáo đối soát. Giải thích cách tái hiện một lỗi cạnh tranh."]);
week("Chuyển sự kiện đến hệ thống AI","Luồng sự kiện có thể phát lại sau khi dừng dịch vụ","outbox retry ibm","Hàng đợi",
["Lưu sự kiện cùng giao dịch","Viết bản ghi TransferPosted trong outbox ngay khi ghi sổ. Dùng event_id và schema_version, chỉ giữ dữ liệu giả cần chấm điểm.","Kiểm tra rollback không sinh sự kiện và mỗi giao dịch đã commit có đúng một sự kiện nguồn."],
["Xây worker phát sự kiện","Đọc theo lô nhỏ từ PostgreSQL, đánh dấu sau khi xử lý. Lưu attempt_count và thời điểm thử lại. Tạm dùng consumer nội bộ.","Dừng worker sau xử lý trước khi xác nhận. Khởi động lại và chứng minh có thể nhận trùng."],
["Khử trùng và cô lập lỗi","Ghi dấu event_id cùng kết quả consumer trong một transaction. Cách ly sự kiện sai schema sau số lần thử giới hạn.","Phát lại 100 sự kiện hai lần. Chỉ có 100 kết quả. Một sự kiện sai không cản sự kiện tốt và có thể xử lý lại."],
["Chốt bản giao dịch v0.1","Từ hai DB riêng có A=100, B=20, chuyển 30. Lỗi trước commit hoặc mất phản hồi sau commit. Dự đoán rồi retry cùng khóa. Xuất báo cáo bằng test hoặc SQL cho hai ca.","Đối chiếu bằng tools/check-payai-ledger.cjs của bộ học. Mỗi ca kết thúc 70/50, hai bút toán, một outbox. Dành 30 phút nhờ bạn chạy README. Nếu tự chạy, ghi rõ."]);
week("Python và dữ liệu giao dịch","Bộ dữ liệu theo thời gian và test chống nhìn trước","py ibm leak","Sắp xếp",
["Đọc dữ liệu bằng Python","Tạo venv, học hàm, list, dict, đọc CSV với csv.DictReader và viết pytest cho 20 dòng mô phỏng từ PayAI.","Tính tổng theo tài khoản và đối chiếu bằng SQL. Test dòng thiếu trường và trường số sai kiểu."],
["Hiểu dữ liệu AML tổng hợp","Lấy mẫu IBM AML-Data theo điều kiện sử dụng. Ghi nguồn, giấy phép, cột, thời gian, tỷ lệ nhãn và đơn vị tiền.","Tạo data card, đếm số nhãn dương theo ngày và kiểm tra trùng dòng. Nếu thiếu nhãn, mở rộng mẫu trước khi huấn luyện."],
["Chia tập theo thời gian","Cắt train, validation và test theo mốc ngày tăng dần. Giữ nguyên thứ tự thời gian, tách timestamp trùng cùng phía. Khóa tập test.","Lưu mốc cắt và checksum. Kiểm tra không chồng thời gian, đủ hai lớp ở mỗi tập, chỉ fit bộ chuẩn hóa trên train."],
["Tạo đặc trưng quá khứ","Tính số giao dịch đi và tổng tiền cùng loại trong 1 giờ trước t, cùng log số tiền hiện tại. Xử lý cả nhóm cùng timestamp rồi mới cập nhật lịch sử.","Thêm giao dịch tương lai và thay nhãn. Vector quá khứ phải bất biến. Kiểm tra tay cửa sổ [t−1h, t) bằng 5 dòng."]);
week("Mô hình đối chứng","Bảng so sánh theo ngân sách cảnh báo","ap leak ibm","Heap và top K",
["Đặt ngân sách kiểm tra","Chọn ví dụ tối đa 20 cảnh báo/ngày. Viết hàm tính precision@K, recall@K theo ngày rồi tổng hợp và AP trên toàn tập.","Với 10 giao dịch, 2 dương và top 3 trúng một, precision là 1/3 và recall là 1/2. Ghi cách xử lý ngày rỗng."],
["So sánh quy tắc đơn giản","Xếp hạng theo số tiền trong từng loại tiền hoặc tần suất. Lưu cùng danh sách ID và nhãn để mọi mô hình đánh giá trên cùng mẫu.","Báo tỷ lệ dương, AP, số cảnh báo và recall@20 trên validation. Giải thích vì sao accuracy có thể rất cao dù bỏ sót hết."],
["Huấn luyện hồi quy logistic","Viết pipeline chuẩn hóa và LogisticRegression. Lưu random seed, phiên bản thư viện và tên đặc trưng.","So sánh có và không cân bằng lớp trên validation. Lưu confusion matrix ở ngưỡng chọn từ validation."],
["Phân tích cảnh báo sai và bỏ sót","Trên validation, lấy tối đa 10 cảnh báo sai và 10 ca bỏ sót. Ghi số thực có, nhóm nguyên nhân và phân biệt lỗi dữ liệu với giới hạn mô hình.","Chọn hai ca để viết test cho dữ liệu đầu vào hoặc xếp hạng. Giữ kín tập test. Đề xuất thay đổi kèm điều kiện bác bỏ."]);
week("Tự huấn luyện với PyTorch","Checkpoint MLP và báo cáo mô hình","torch ap profile","Ma trận",
["Học tensor qua một batch","Chuyển đặc trưng sang float32. Dựng Dataset, DataLoader và một lớp Linear. Tự tính một logit trước khi dùng autograd.","Kiểm tra shape, dtype, gradient hữu hạn và kết quả phép nhân trên ví dụ hai đặc trưng."],
["Viết vòng lặp huấn luyện","Dựng MLP nhỏ Linear → ReLU → Linear. Dùng BCEWithLogitsLoss, zero_grad, backward, step. Thử học thuộc 32 mẫu đủ hai lớp.","Vẽ loss theo epoch. Kiểm tra tham số thực sự thay đổi và giải thích vì sao không sigmoid hai lần."],
["Chọn checkpoint","Huấn luyện với ba seed, dừng sớm theo AP validation. Dùng eval và inference_mode khi đánh giá. Lưu state_dict cùng schema.","Nạp lại trên CPU, đối chiếu dự đoán. Báo trung bình và khoảng dao động, lưu cả lần kém nhất."],
["Đánh giá trên tập giữ kín","Chốt trước múi giờ, xử lý hòa theo ID, tối đa 20 cảnh báo/ngày. Chọn quy tắc, logistic hoặc MLP theo recall trên validation. Nếu hòa ưu tiên đơn giản. Khóa commit và danh sách ID trước khi chấm test một lượt.","Lưu AP, recall@20, số ngày không có ca dương, số mẫu theo ngày, sai dương và sai âm. Đối chiếu baseline và giới hạn nhãn AML mô phỏng. MLP ở bài ONNX là mẫu học tích hợp."]);
week("Chuyển mô hình sang ONNX","Cùng một vector cho điểm nhất quán trên Python và JVM","export java torch","Ánh xạ chỉ số",
["Khóa hợp đồng đầu vào","Lưu thứ tự đặc trưng, đơn vị tiền, cách xử lý thiếu, mean, scale và phiên bản. Tạo bộ 100 mẫu gồm biên và trường hợp bình thường.","Đảo hai cột phải bị phát hiện. So sánh thủ công một dòng từ giá trị thô đến tensor chuẩn hóa."],
["Xuất mô hình ở chế độ đánh giá","Xuất MLP PyTorch sang ONNX, cố định phiên bản opset tương thích. Đưa chuẩn hóa và sigmoid vào đúng một nơi.","Đối chiếu PyTorch với ONNX Runtime Python cho 100 mẫu, lưu sai số tuyệt đối lớn nhất và các mẫu sát ngưỡng."],
["Chấm điểm trên JVM","Nạp một OrtSession khi ứng dụng khởi động, quản lý vòng đời tensor bằng try-with-resources. Gắn model_version vào kết quả.","Chạy 1.000 lần trên CPU. Kiểm tra shape sai trả lỗi rõ ràng và tài nguyên được đóng."],
["Đối chiếu Java và Python","Cho Java đọc cùng fixture và so với Python trong CI. Đặt mục tiêu ban đầu max |Δscore| ≤ 10⁻⁵ cho float32.","Lưu giá trị thực, kiểm tra cả quyết định đổi phía tại ngưỡng. Nếu sai, định vị ở tiền xử lý, mô hình hay hậu xử lý."]);
week("Chấm điểm sau khi ghi sổ","Chế độ quan sát không can thiệp giao dịch","java outbox sre","Ngăn xếp phụ",
["Tạo đặc trưng trực tuyến","Tính lại cửa sổ từ sự kiện, loại bản ghi trùng. Định nghĩa xử lý sự kiện đến muộn và tỷ giá không có trong mô phỏng.","So sánh vector với Python trên luồng đảo thứ tự, trùng giờ và giao dịch đầu tiên của ví."],
["Nối consumer với ONNX","Ghi risk_scores theo khóa event_id và model_version. Giữ suy luận ngoài transaction ghi sổ. Ghi thời điểm sự kiện, đặc trưng và kết quả.","Theo một trace từ API đến điểm. Phát lại sự kiện không tăng số dòng cùng phiên bản."],
["Tạo hàng chờ rà soát","Liệt kê cảnh báo top K theo ngày đã kết thúc, giới hạn quyền xem. Phân biệt điểm thời gian thực với xếp hạng cuối ngày.","Test đồng điểm với quy tắc phụ cố định. Kiểm tra cảnh báo không tự động khóa ví, đảo tiền hay gắn nhãn người dùng."],
["Xử lý khi mô hình hỏng","Thử thiếu tệp, sai schema và quá hạn xử lý. Đưa vào trạng thái chờ chấm lại, có giới hạn hàng đợi và cảnh báo.","Tắt mô hình trong lúc chuyển tiền. Khôi phục, xử lý backlog và đối soát. Không gán điểm 0 khi chưa có kết quả."]);
week("Vận hành phiên bản mô hình","Bản v0.2 theo dõi được và có thể quay lui","sre incident review","Máy trạng thái",
["Đặt chỉ số vận hành","Chốt hạn D. Trong nhóm giao dịch đã đến hạn, tính tỷ lệ có điểm trong D trên toàn bộ nhóm. Đếm cả giao dịch chưa có điểm ở mẫu số. Theo dõi tuổi outbox và lỗi.","Dừng worker. Với 8 đúng hạn, 1 trễ, 1 mất, kết quả là 80%. Khi chưa có lệnh đến hạn hiển thị chưa đủ dữ liệu. Đối chiếu bằng SQL."],
["Theo dõi chất lượng đầu vào","Đo tỷ lệ thiếu và phân phối score theo phiên bản. Mô phỏng thay đổi phân phối số tiền ở một luồng riêng.","Chỉ ra thay đổi phân phối. Phân biệt drift với giảm recall khi chưa có nhãn."],
["So sánh hai phiên bản","Chạy song song phiên bản A và B trên cùng bản sao sự kiện. Kiểm tra checksum và schema trước khi nạp, giữ A để rollback.","So khác biệt điểm và độ trễ. Thử tệp không tương thích, A phải tiếp tục phục vụ."],
["Diễn tập quay lui","Viết hướng dẫn phát hiện, tắt B, trở lại A và xử lý lại backlog. Chốt điều kiện rollback trước khi chạy.","Đo thời gian khôi phục và số sự kiện còn thiếu. Lưu log xác nhận không ghi lại tiền khi chạy lại mô hình."]);
week("Đường cơ sở hiệu năng","Bộ chạy tải k6 có thể lặp lại","load sre","Xếp hạng và top K",
["Chốt kịch bản đo","Ghi CPU, RAM, JDK, DB, seed, tỷ lệ ví nóng và cấu hình pool. Tách dữ liệu đo khỏi dữ liệu test ML.","Chạy smoke test và đối soát. Chọn ngưỡng p99, lỗi và thời hạn cảnh báo dựa vào lần chạy đầu, ghi rõ là mục tiêu lab."],
["Tạo tải có tốc độ đến cố định","Chạy k6 constant-arrival-rate, tách warm-up và retry. Giữ tốc độ, so số VU quá ít với đủ VU. Ghi CPU máy phát, JVM và DB.","So số lượt dự kiến, thực chạy, dropped_iterations và commit. Chỉ dùng lượt chuẩn không rớt vòng để so A/B. Nếu quá tải, hạ tốc độ và đo lại."],
["Đo hai đường xử lý","Chạy API riêng và API kèm worker với cùng cấu hình. Đo độ trễ client, thời gian chờ chấm điểm và throughput thành công riêng.","Lưu p50, p95, p99, lỗi, timeout, CPU và RAM. Không gộp thời gian API với thời gian đến khi có điểm."],
["Tái lập kết quả","Chạy ít nhất ba lượt đo mỗi cấu hình, ghi thời lượng và số mẫu. Báo median p99 từng lượt cùng khoảng dao động.","Giữ log thô và cờ cấu hình. Kiểm tra đối soát và đặt k6 thresholds khiến CI báo lỗi khi vi phạm."]);
week("Tối ưu có đối chứng","Một thay đổi có số đo trước và sau","profile lock load","Độ phức tạp",
["Xác định điểm nghẽn","Lấy JFR và EXPLAIN ANALYZE trên dữ liệu thử. Đo thời gian preprocessing và suy luận riêng. Chỉ chọn một điểm nóng.","Lưu trace và giả thuyết có thể sai. Giải thích chỉ số nào sẽ thay đổi nếu giả thuyết đúng."],
["Thay đổi một biến","Thử index cho truy vấn cửa sổ hoặc tái sử dụng vùng đệm phù hợp với trace. Giữ nguyên tải, dữ liệu và phần cứng.","Chạy A/B theo thứ tự xen kẽ, ít nhất ba cặp. Ghi tác động đến p99, CPU, RAM và số lỗi."],
["Thử bác bỏ giả thuyết hiệu năng","Dùng lại kịch bản A/B, thay phân bố ví nóng. Dự đoán điểm nghẽn có dịch chuyển không rồi đối chiếu trace với p99.","Loại lượt máy phát quá tải. Kiểm tra số dư, điểm và lỗi. Chỉ thử gom lô thay cho bài này nếu suy luận là nút thắt."],
["Quyết định giữ hay bỏ","Tổng hợp bảng kết quả, đối soát số dư và parity. Nếu không vượt dao động tự nhiên hoặc tăng lỗi, quay lại bản cũ.","Viết ADR một trang với lệnh chạy lại. Chỉ mở nhánh GPU nếu profiler cho thấy chi phí tính toán đủ lớn."]);
week("Giao tính năng trên mã có sẵn","PR phân trang tương thích và một ticket sửa lỗi độc lập","review lock load","Cửa sổ thời gian",
["Đọc codebase và chốt yêu cầu","Nhận ticket “mở trang sau bị lặp cảnh báo”. Trên phiên bản chương 12, lần từ API tới SQL, chốt thứ tự khi bằng điểm và hành vi khi có điểm đến muộn. Ghi điều chưa rõ trước khi sửa.","Dùng 5 dòng, mỗi trang 2 dòng, có hai điểm bằng nhau sát ranh giới. Tạo test tái hiện thiếu hoặc trùng khi chèn một điểm mới giữa hai lần đọc. Nếu chưa có phân trang, dựng ca kiểm thử hợp đồng trước."],
["Giao một thay đổi tương thích","Phân trang trên một lượt xếp hạng ngày đã cố định. Dùng thứ tự điểm giảm, ID tăng và con trỏ gắn với phiên bản lượt chạy. Giữ cách gọi cũ trong thời gian chuyển đổi.","Đọc hết các trang phải trả đúng tập ID, mỗi ID một lần. Kiểm tra trang rỗng, điểm bằng nhau, sai phiên bản và quyền đọc. Ghi cách trở lại API cũ."],
["Đọc PR và xử lý phản hồi","Viết PR ngắn cho thay đổi phân trang. Nhờ bạn học đổi vai review. Trong phiên cuối, tự đánh giá lại nếu không có bạn và ghi rõ giới hạn. Dùng lại kịch bản k6 thay cho một báo cáo mới.","So p99, lỗi và kế hoạch truy vấn ở cùng tải. Ghi một phản biện, lý do chấp nhận hoặc bác bỏ, commit sửa và test. Tách số liệu lab khỏi dự đoán khi tải tăng."],
["Sửa lỗi từ ticket của người khác","Nhờ bạn giao một lỗi mới chỉ có triệu chứng và tiêu chí chấp nhận. Tái hiện trên nhánh riêng, viết test đỏ, sửa nhỏ nhất, mở PR. Giới hạn ba giờ.","Đính kèm lệnh, log đỏ và xanh, rủi ro và phản hồi review. Nếu tự tạo lỗi, ghi rõ chưa được đánh giá độc lập."]);
week("Phát hành an toàn","Gói chạy local có hướng dẫn khôi phục","incident auth test","Đồ thị phụ thuộc",
["Đóng gói dịch vụ","Dựng Compose gồm API, PostgreSQL và worker. Chạy không phải root, cấu hình bằng biến môi trường, chỉ mở cổng local cần thiết.","Tạo DB trống, chạy migration, health check và smoke test. Thử thiếu cấu hình để thấy thông báo rõ."],
["Rà soát trước phát hành","Kiểm tra quyền, log, giới hạn tài nguyên, dependency và dữ liệu trong image. Đảm bảo bộ mẫu có quyền phân phối.","Lưu checklist và xử lý lỗi nghiêm trọng. Kiểm tra không có bí mật hoặc giao dịch thật trong lịch sử công khai."],
["Khôi phục dữ liệu","Sao lưu DB mô phỏng, phục hồi vào DB mới, kiểm tra schema, sổ cái, outbox và risk_scores trước khi mở dịch vụ.","Đo thời gian phục hồi, số bản ghi mất theo mốc sao lưu và kết quả đối soát. Không thử trên dữ liệu thật."],
["Diễn tập sự cố","Nhờ bạn chọn kín một lỗi trên máy thử, như dừng worker hoặc sai cấu hình mô hình. Trong 45 phút phát hiện, báo tác động, phục hồi và đối soát.","Ghi mốc thời gian, số sự kiện còn thiếu và số dư. Viết test hồi quy và nhờ người khác chạy lại hướng dẫn. Ghi rõ phần cần trợ giúp."]);
week("Hồ sơ kỹ sư","Repo, demo và CV dựa trên số đo","review nv sre","Hệ thống hàng đợi",
["Viết README cho người review","Đưa vấn đề, sơ đồ luồng, lệnh chạy, giới hạn và bảng kết quả có nguồn lên đầu. Tách tài liệu dài thành ADR.","Nhờ người khác hoặc tự thử từ thư mục sạch. Ghi thời gian đến giao dịch đầu và sửa chỗ bị kẹt."],
["Quay demo kỹ thuật","Trong 3 phút, cho thấy chuyển tiền, mất phản hồi, retry, điểm AI và rollback. Dùng dữ liệu giả, ẩn thông tin cá nhân.","Gắn mốc thời gian và link đến test cho từng khẳng định. Kiểm tra video có thể xem mà không cần môi trường dev."],
["Đối chiếu hồ sơ với vị trí","Viết ba dòng CV có số đo từ repo. Đối chiếu Java backend và AI systems với yêu cầu thực tế. Dẫn một PR, một lần đo tải và một biên bản phục hồi của PayAI.","Đánh dấu kỹ năng còn thiếu so với tin tuyển dụng đã chọn. Không tự nhận kinh nghiệm triển khai ngân hàng thực."],
["Phỏng vấn thử có câu hỏi bất ngờ","Dùng một phiên để giải bài chưa thấy do người khác chọn. Trong 45 phút, làm rõ đề, nêu cách đơn giản, lập trình, kiểm thử và giải thích chi phí. Dùng thời gian còn lại cho demo tiếng Anh.","Ghi thời gian, ca biên bị bỏ sót, mức gợi ý. Trả lời 90 giây về một quyết định thật rồi xử lý một yêu cầu thay đổi bất ngờ. Lưu rubric của người nghe hoặc ghi tự kiểm."]);
week("Bảo vệ dự án","Bản v1.0 và biên bản tự đánh giá","review incident nv","Phỏng vấn tổng hợp",
["Nâng cấp trên dữ liệu phiên bản cũ","Nhận một thay đổi schema mới. Nâng cấp bản có dữ liệu mô phỏng từ phiên bản cũ, kiểm tra rollout và đường phục hồi khi nâng cấp lỗi.","So ID, số dư, bút toán, outbox trước và sau. Gửi lại cùng khóa cũ không được ghi nợ thêm. Lưu log, thời gian và mọi gợi ý đã dùng."],
["Phỏng vấn thiết kế","Trong 45 phút, vẽ lại luồng khi tải tăng 10 lần. Thảo luận pool, backpressure, ordering, ngưỡng cảnh báo và lỗi mô hình.","Nêu giới hạn từng lớp bằng số đo. Giải thích điều kiện cần để tách worker hay thêm broker."],
["Chạy bộ nghiệm thu cuối","Từ clone sạch, chạy test quyền, trùng lệnh, đối soát, leakage, parity, tải và rollback. Ghi kết quả từng nhóm cùng commit.","Nếu sai số dư, sai quyền hoặc dùng dữ liệu tương lai, hoãn phát hành và sửa trước. Tách các chỉ số chưa đo."],
["Bảo vệ phiên bản v1.0","Nhờ người khác chọn lỗi trên bản clone sạch, dùng 45 phút để phát hiện, báo tác động, phục hồi và đối soát. Tận dụng kịch bản chương 16 nhưng đổi nguyên nhân. Dành thời gian còn lại cho demo và phản biện.","Xuất sáu mốc minh chứng, nêu phần chưa tái lập và mức gợi ý. Chỉ gắn tag khi đạt điều kiện. Nếu còn lỗi chặn, lưu kế hoạch sửa và ngày thử lại. XP không xác nhận thứ hạng."]);
const practice=[[["#1 Two Sum","https://leetcode.com/problems/two-sum/"],["#49 Group Anagrams","https://leetcode.com/problems/group-anagrams/"],"How does a teammate run your service on a clean machine?"],[["#125 Valid Palindrome","https://leetcode.com/problems/valid-palindrome/"],["#167 Two Sum II - Input Array Is Sorted","https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/"],"Which constraint belongs in PostgreSQL and why?"],[["#3 Longest Substring Without Repeating Characters","https://leetcode.com/problems/longest-substring-without-repeating-characters/"],["#424 Longest Repeating Character Replacement","https://leetcode.com/problems/longest-repeating-character-replacement/"],"Why is authentication insufficient to access an account?"],[["#20 Valid Parentheses","https://leetcode.com/problems/valid-parentheses/"],["#739 Daily Temperatures","https://leetcode.com/problems/daily-temperatures/"],"What happens if the process stops after the debit?"],[["#704 Binary Search","https://leetcode.com/problems/binary-search/"],["#33 Search in Rotated Sorted Array","https://leetcode.com/problems/search-in-rotated-sorted-array/"],"How do you distinguish a retry from a second payment?"],[["#102 Binary Tree Level Order Traversal","https://leetcode.com/problems/binary-tree-level-order-traversal/"],["#994 Rotting Oranges","https://leetcode.com/problems/rotting-oranges/"],"What happens when the worker sees the same event twice?"],[["#56 Merge Intervals","https://leetcode.com/problems/merge-intervals/"],["#57 Insert Interval","https://leetcode.com/problems/insert-interval/"],"Which features were actually available at decision time?"],[["#347 Top K Frequent Elements","https://leetcode.com/problems/top-k-frequent-elements/"],["#215 Kth Largest Element in an Array","https://leetcode.com/problems/kth-largest-element-in-an-array/"],"How would you rank alerts if analysts can review only twenty per day?"],[["#54 Spiral Matrix","https://leetcode.com/problems/spiral-matrix/"],["#73 Set Matrix Zeroes","https://leetcode.com/problems/set-matrix-zeroes/"],"When would you choose logistic regression over an MLP?"],[["#36 Valid Sudoku","https://leetcode.com/problems/valid-sudoku/"],["#238 Product of Array Except Self","https://leetcode.com/problems/product-of-array-except-self/"],"How would you locate a difference between Python and Java scores?"],[["#155 Min Stack","https://leetcode.com/problems/min-stack/"],["#150 Evaluate Reverse Polish Notation","https://leetcode.com/problems/evaluate-reverse-polish-notation/"],"Can a model outage affect balances in your design?"],[["#198 House Robber","https://leetcode.com/problems/house-robber/"],["#309 Best Time to Buy and Sell Stock with Cooldown","https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/"],"How do you roll back one model without losing audit history?"],[["#703 Kth Largest Element in a Stream","https://leetcode.com/problems/kth-largest-element-in-a-stream/"],["#973 K Closest Points to Origin","https://leetcode.com/problems/k-closest-points-to-origin/"],"What does p99 hide when clients time out?"],[["#128 Longest Consecutive Sequence","https://leetcode.com/problems/longest-consecutive-sequence/"],["#11 Container With Most Water","https://leetcode.com/problems/container-with-most-water/"],"What evidence would make you revert this optimization?"],[["#567 Permutation in String","https://leetcode.com/problems/permutation-in-string/"],["#121 Best Time to Buy and Sell Stock","https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"],"What happens to page two if a higher score arrives after page one?"],[["#207 Course Schedule","https://leetcode.com/problems/course-schedule/"],["#210 Course Schedule II","https://leetcode.com/problems/course-schedule-ii/"],"What did the recovery drill prove and what did it miss?"],[["#621 Task Scheduler","https://leetcode.com/problems/task-scheduler/"],["#981 Time Based Key-Value Store","https://leetcode.com/problems/time-based-key-value-store/"],"What did you build yourself and which test supports that claim?"],[["#146 LRU Cache","https://leetcode.com/problems/lru-cache/"],["#200 Number of Islands","https://leetcode.com/problems/number-of-islands/"],"How would you handle ten times the load while preserving correctness?"]];
const variants=[
 "Đo đầu vào. Tìm cặp khoản thu có tổng cho trước. Cấm dùng một dòng hai lần, kể cả khi số tiền bằng nhau.",
 "Phát hiện ID trùng nhưng payload khác trong một lần quét. Thử đầu vào rỗng và hai ID giống nhau ở cuối.",
 "Đối chiếu hai danh sách ID đã sắp xếp, trả ID thiếu ở mỗi bên. Xử lý cả danh sách rỗng.",
 "Tìm đoạn yêu cầu liên tiếp dài nhất không lặp khóa. Thử hai khóa giống nhau liền nhau.",
 "Từ chuỗi BEGIN, WRITE và ROLLBACK lồng nhau, liệt kê lệnh còn hiệu lực. Từ chối đóng khối thừa.",
 "Tìm sự kiện đầu tiên tại hoặc sau mốc t trong log đã sắp xếp. Thử ba mốc trùng và trường hợp hết log.",
 "Xử lý hàng đợi có giao dịch trùng và một lần thất bại tạm thời. Thử lại hữu hạn, giữ thứ tự lệnh độc lập.",
 "Gộp các khoảng worker ngừng hoạt động để tránh đếm hai lần. Nêu quy ước khi hai khoảng chạm nhau.",
 "Chọn tối đa 20 cảnh báo khác ID mỗi ngày. Xử lý đồng điểm theo ID và thử ngày chỉ có 3 cảnh báo.",
 "Tìm dòng và cột sai đầu tiên giữa hai ma trận đặc trưng trong ngưỡng sai số. Thử lệch kích thước.",
 "Đổi thứ tự cột theo schema bằng bảng chỉ số. Từ chối cột thiếu và cột trùng trước khi suy luận.",
 "Tính tuổi lớn nhất của hàng đợi tại mỗi lần thêm hoặc lấy sự kiện ra. Kiểm tra hàng đợi rỗng.",
 "Cho log trạng thái chấm điểm, đếm đúng hạn, trễ và thiếu sau khi loại trùng. Kiểm tra sự kiện đúng hạn sát biên.",
 "Giữ k mẫu chậm nhất khi đọc log theo luồng. Trả kết quả ổn định khi bằng nhau và khi ít hơn k dòng.",
 "Tìm chuỗi phút vi phạm SLO liên tiếp dài nhất từ log lộn xộn. Xử lý phút bị trùng.",
 "Đếm lệnh trong cửa sổ một giờ với nhiều dòng cùng thời điểm. Không tính dòng hiện tại hoặc dòng tương lai.",
 "Lập thứ tự khởi động dịch vụ từ danh sách phụ thuộc. Báo vòng lặp và hỗ trợ dịch vụ độc lập.",
 "Lập lịch retry có thời gian chờ và giới hạn số lần. Nêu vì sao xóa khóa khỏi cache chưa đủ bảo vệ số dư."
];
weeks.forEach((w,i)=>{w.transfer=variants[i];w.gate=w.n%3===0?sites[w.site].exam:"";w.drills=practice[i].slice(0,2);w.english=practice[i][2];});

// Illustrative CPU exercise. Inputs are available before the current label.
// The label is generated independently of the classifier's parameters.
function coach(epochs,k){
 let seed=718;
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const last=[],data=[];
 const sigmoid=z=>1/(1+Math.exp(-z));
 for(let time=0;time<8*240;time++){
   const account=Math.floor(rand()*8),amount=rand()*2-1;
   const history=(last[account]||[]).filter(t=>time-t<=10);
   const recent=history.length;
   const y=+(rand()<sigmoid(-4.4+1.8*amount+1.05*recent));
   data.push({x:[1,amount,(recent-1)/2],y,time});
   last[account]=[...history,time];
 }
 const train=data.slice(0,1440),val=data.slice(1440),weights=[0,0,0],losses=[];
 const predict=({x})=>sigmoid(weights.reduce((v,w,j)=>v+w*x[j],0));
 for(let i=0;i<=epochs;i++){
   let loss=0;
   const grad=[0,0,0];
   for(const r of train){
     const p=predict(r);
     loss-=Math.log(r.y?p:1-p);
     for(let j=0;j<3;j++)grad[j]+=(p-r.y)*r.x[j];
   }
   losses.push(loss/train.length);
   if(i<epochs)for(let j=0;j<3;j++)weights[j]-=.8*grad[j]/train.length;
 }
 const count=rows=>rows.reduce((sum,r)=>sum+r.y,0);
 function hits(score){
   let result=0;
   for(const day of [val.slice(0,240),val.slice(240)])result+=count(day.sort((a,b)=>score(b)-score(a)||a.time-b.time).slice(0,k));
   return result;
 }
 return {epochs,k,weights,losses,hits:hits(predict),rule:hits(r=>r.x[1]),positives:count(val)};
}


// The original week number remains the chapter key for saves, quizzes and reviews.
// 18 chapters × three study days. The middle day has two separate project sessions.
const start="2026-12-28",dayMs=86400000;
function capacity(iso){
 if(iso==="2027-01-01"||iso>="2027-02-04"&&iso<="2027-02-10")return 0;
 if(iso==="2027-01-02")return 2;
 if(iso==="2027-01-03")return 1;
 return [0,1,2,1,1,2,1][new Date(iso).getUTCDay()];
}
const days=Array.from({length:70},(_,i)=>{
 const iso=new Date(Date.parse(start)+i*dayMs).toISOString().slice(0,10);
 return {iso,date:iso.slice(5).split("-").reverse().join("/"),week:1+Math.floor(i/7),
   weekday:["T2","T3","T4","T5","T6","T7","CN"][i%7],jobs:[],extras:[],minutes:0};
});
const active=days.filter(d=>capacity(d.iso)),byId={};
const english=["Hỏi rõ yêu cầu","Viết PR dưới 120 từ","Demo 90 giây và trả lời câu hỏi"];
function extra(i,kind,n,label,minutes){
 const id=kind+"-"+n+(kind==="english"?"-"+(i%3+1):"");
 active[i].extras.push({kind,n,label,minutes,id});
 active[i].minutes+=minutes;
}
let cursor=0;
active.forEach((d,i)=>{
 const count=capacity(d.iso);
 d.jobs=tasks.slice(cursor,cursor+count);
 cursor+=count;
 d.jobs.forEach(t=>byId[t.id]=d);
 d.minutes=180*count;
 extra(i,"english",1+Math.floor(i/3),english[i%3],30);
});
// Baseline before the first drill. Start one drill early in chapter 2 so that
// the last transfer still follows the previous drill by at least seven days.
extra(0,"transfer",1,"Đo đầu vào",45);
weeks.forEach((w,i)=>{
 extra(i<2?3*i:i===2?5:3*(i-1),"drill",w.n,w.drills[0][0],45);
 if(i)extra(i===17?53:3*(i+1),"transfer",w.n,"Biến thể bài DSA "+i,45);
});
const calendar=Array.from({length:10},(_,i)=>{
 const rows=days.slice(i*7,i*7+7);
 return {n:i+1,days:rows,hours:rows.reduce((a,d)=>a+d.minutes,0)/60};
});
const schedule={start,end:days.at(-1).iso,calendar,byId,capacity};
return {weeks,tasks,sites,refs,coach,schedule};
})();
