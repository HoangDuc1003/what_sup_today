// Short, optional questions inside the existing review time. Never imported
// by the simulator, never written to task completion or to the OA score.
const HrPractice=(()=>{
  "use strict";
  const drills={
    choose:["Chọn cách giải",3,
      "Tìm đoạn dài nhất có tổng ≤ 5. Bạn định co đầu trái ngay khi tổng vượt 5. Nếu dãy có cả số âm, bước đó còn luôn đúng không?",
      ["Đúng vì cuối đoạn chỉ tăng","Sai vì phần sau có thể kéo tổng xuống","Đúng nếu bỏ hết số âm trước"],
      1,"Xét [8, −4]. Bỏ 8 ngay sẽ mất đáp án dài 2. Với chi phí không âm, thêm phần tử không thể làm tổng giảm.",
      "Nêu điều kiện làm cửa sổ trượt đúng rồi tự thay một ràng buộc để phá điều kiện đó."],
    number:["Trắc nghiệm định lượng",3,
      "Một pipeline xử lý cùng khối lượng trong 60 phút. Thông lượng tăng 25%. Tự tính thời gian mới trước khi mở các lựa chọn.",
      ["45 phút","48 phút","75 phút"],1,
      "Thời gian mới bằng 60 / 1,25 = 48 phút. 45 phút chỉ đúng nếu thời gian giảm 25%.",
      "Ghi đại lượng, đơn vị và lý do loại đáp án gần nhất."],
    recall:["Nhớ lại sau một ngày",3,
      "Không nhìn bản chữa. Một hàm trả vị trí đầu tiên lớn hơn x trong mảng đã sắp xếp. Bạn sẽ đổi dữ kiện nào để phân biệt nó với vị trí đầu tiên lớn hơn hoặc bằng x?",
      ["Đưa x vào mảng nhiều lần","Chỉ thay độ dài mảng khi x lớn hơn mọi phần tử","Bỏ mọi phần tử bằng x"],0,
      "Chọn [2, 4, 4, 7] và x = 4. Hai vị trí đếm từ 0 là 3 và 1. Khi x vắng mặt, hai cách tìm cùng trả một mốc.",
      "Sau 1, 3 và 7 ngày, dùng dữ liệu khác và giải thích dấu so sánh trước khi mở ghi chú."],
    python:["C++17 · top-k và comparator",4,
      "In 3 nhãn xuất hiện nhiều nhất. Khi hòa, nhãn nhỏ theo bảng chữ cái đứng trước. Viết từ trí nhớ cách xử lý trường hợp hòa ở vị trí thứ ba.",
      ["Cắt 3 nhãn bất kỳ rồi sắp xếp","Chỉ so tần suất","Sắp xếp tất cả theo (−tần suất, nhãn) rồi lấy 3"],2,
      "Dùng unordered_map đếm tần suất, vector chứa các cặp, sort theo tần suất giảm rồi nhãn tăng. Nếu cắt trước, nhãn đúng có thể đã mất khi hòa ở biên.",
      "Tự nhập rrrqqpj và jprrrqq. Cả hai phải cho r 3, q 2, j 1. Ghi thời gian và số lần tra cú pháp vào proof."],
    cpp:["C++17 và STL",3,
      "Cần kiểm tra khóa k có tồn tại trong unordered_map<int,int> m. Giá trị 0 hợp lệ. Phép kiểm nào đúng và không làm thay đổi bảng?",
      ["m[k] != 0","m.find(k) != m.end()","m[k] >= 0"],1,
      "operator[] chèn khóa thiếu và tạo giá trị 0. Kiểm tra m[k] cũng lẫn khóa thiếu với khóa đã có giá trị 0.",
      "Tạo ba ca gồm khóa thiếu, giá trị 0 và khác 0. Kiểm size() trước và sau từng lần tìm."],
    check:["Tự tạo ca phá lỗi",3,
      "Hàm tìm tổng lớn nhất của hai phần tử ở hai vị trí khác nhau. Nếu trừ 5 khỏi mọi phần tử của mảng có ít nhất hai số, đáp án thay đổi thế nào?",
      ["Giảm 10","Giảm 5","Phụ thuộc cặp lớn nhất"],0,
      "Mọi cặp cùng giảm 10 nên thứ tự các tổng giữ nguyên. [4,4,1] cho 8 còn [−1,−1,−4] cho −2, giúp bắt lỗi khởi tạo đáp án bằng 0.",
      "Dự đoán trong 45 giây, chạy hai ca trong 90 giây và ghi kết quả trong 45 giây. Qua hai ca vẫn cần kiểm các biên khác."],
    os:["Linux và tiến trình",3,
      "Cha tạo pipe rồi fork. Cha ghi một byte, đóng đầu ghi rồi chờ con. Con giữ cả hai đầu và đọc chặn đến EOF. Sau byte đầu tiên, con cần làm gì để thoát được?",
      ["Gọi wait() trong con","Đọc thêm một lần mà giữ nguyên cả hai đầu","Đóng đầu ghi của con trước vòng đọc"],2,
      "Tiến trình con cũng thừa hưởng đầu ghi. Khi pipe cạn và vẫn có đầu ghi mở, read() chờ. Sau khi mọi đầu ghi đã đóng, lần đọc trên pipe cạn trả 0.",
      "Vẽ mỗi đầu đọc và đầu ghi sau fork. Chỉ ra chính xác cha chờ gì, con chờ gì."],
    submit:["Rà nộp theo từng phần",3,
      "Đề 60 phút có phần đầu khóa ở phút 25. Phút 22, bạn vừa sửa câu A đã nộp. Câu B vẫn bí. Bạn ưu tiên việc gì?",
      ["Đợi phút 55 quay lại","Thử lại A, lưu và xác nhận bản mới trước khi phần này khóa","Đóng trình duyệt để dừng giờ"],1,
      "Nếu có đồng hồ từng phần, phải kiểm tra phiên bản và trạng thái nộp trước mốc riêng. Cách nộp cụ thể theo giao diện và thể lệ của bài thi.",
      "Tự xét hai điểm riêng. Đã nhận đúng hạn khóa chưa? Đã xác nhận đúng bản chưa? Hai thao tác này chưa xác nhận AC."],
    store:["PostgreSQL và retry",4,
      "Hai worker cùng ghi một kết quả bất biến có khóa (run_id, case_id). Một worker mất phản hồi sau COMMIT rồi thử lại. Cách nào chặn hai hàng trùng?",
      ["SELECT trước khi ghi là đủ","Thêm một lần retry","Khóa chính ghép và INSERT … ON CONFLICT DO NOTHING RETURNING *"],2,
      "Hai SELECT cùng lúc đều có thể thấy trống. Dùng khóa chính ghép. Nếu INSERT không trả dòng, đọc lại bằng câu SELECT riêng ở Read Committed và so nội dung. Tùy hợp đồng API, có thể trả 409 khi nội dung khác.",
      "Thử hai kết nối và một retry. Phải còn đúng một dòng. Điều này không chứng minh tác vụ bên ngoài chỉ chạy một lần."],
    performance:["Đo regression",4,
      "Cùng 5 case A–E. V1 mất 100, 150, 200, 800, 900 ms. V2 mất 110, 160, 210 ms và timeout hai case cuối. Median của lượt thành công giảm. Có thể kết luận gì?",
      ["Ba cặp cùng thành công đều chậm thêm 10 ms","V2 nhanh hơn 20% trên cùng dữ liệu","Timeout có thể bỏ qua khi đánh giá"],0,
      "p50 của nhóm thành công giảm từ 200 xuống 160 ms vì hai case khó rời khỏi nhóm. Ghép theo case_id, tỷ lệ thành công còn 3/5 và cả ba cặp chậm hơn. Báo riêng hai timeout.",
      "Viết ba dòng kết quả gồm số cặp, chênh lệch trên từng cặp và tỷ lệ thành công. Không suy rộng p95 từ ba cặp."],
    interview:["Trình bày bằng tiếng Anh",3,
      "Version B looks faster. Would you ship it? Hãy trả lời trong 90 giây trước khi chọn cách mô tả kết quả.",
      ["I'd ship it because the average dropped.","I'd compare matched cases, report failures and repeat the measurement.","I'd omit failures to keep the chart simple."],1,
      "20 giây đầu nêu quyết định. Trong 30 giây tiếp theo chỉ vào dữ liệu hoặc test của chính bạn. 40 giây cuối giải thích giới hạn và kế hoạch đo lại với cùng tải, seed và môi trường.",
      "Ghi âm. Kiểm lại ba ý gồm quyết định, bằng chứng kiểm tra được và giới hạn. Chưa đo thì nói rõ đó là kế hoạch. Dữ liệu giả lập phải được ghi nhãn."]
  };
  const daily={13:"number",14:"choose",15:"submit",16:"os",17:"python",18:"check",19:"cpp",20:"recall",21:"submit",22:"os",23:"check",24:"python",25:"recall"};
  const project={"nv-run-store":"store","nv-run-compare":"performance","nv-run-demo":"interview"};
  function html(id){
    if(!id||!Object.hasOwn(drills,id)||HrSprint.hasUnfinished(HrSprint.rows(data)))return "";
    const [title,mins,prompt,options]=drills[id];
    return '<details class="hr-mini" data-mini="'+esc(id)+'"><summary>Tự kiểm · '+mins+'′ · '+esc(title)+'</summary>'+
      '<p class="small">Dùng trong giờ chữa đã có. Tự trả lời trước. Kết quả chỉ hiện trong thẻ này.</p>'+
      '<p>'+esc(prompt)+'</p><details><summary>Chọn và đối chiếu</summary><div class="hr-choices">'+
      options.map((text,i)=>'<button type="button" class="btn" data-choice="'+i+'">'+esc(text)+'</button>').join("")+
      '</div><p class="hr-reply" role="status"></p></details></details>';
  }
  function handle(e){
    const btn=e.target.closest("[data-choice]"),box=btn?.closest("[data-mini]");
    if(!box||HrSprint.hasUnfinished(HrSprint.rows(data)))return;
    const [,,,options,correct,why,proof]=drills[box.dataset.mini];
    for(const item of box.querySelectorAll("[data-choice]"))item.disabled=true;
    const good=+btn.dataset.choice===correct;
    box.querySelector(".hr-reply").textContent=(good?"Đúng. ":"Cần xem lại. "+options[correct]+". ")+why+" "+proof;
  }
  return {drills,handle,forDay:day=>["active","past"].includes(day.status)?html(daily[Number(day.iso.slice(-2))]):"",
    forProject:id=>html(project[id])};
})();
