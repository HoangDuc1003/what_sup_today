// Short, original exercises for the existing sprint blocks. These are learning
// aids, not a predictor of OA performance or a bank of assessment solutions.
const HrLessons=(()=>{
  "use strict";
  const source=(title,url)=>({title,url});
  const py="https://docs.python.org/3/", cpp="https://eel.is/c++draft/";
  const os="https://pages.cs.wisc.edu/~remzi/OSTEP/";
  const cards=[
    {
      id:"cpp-safe-sum",at:["tools"],minutes:20,title:"C++ · kiểu số và vòng lặp an toàn",
      goal:"Tự viết tổng 64-bit và xóa phần tử mà không dùng iterator đã mất hiệu lực.",
      prerequisites:["Vòng lặp, vector<int>, hàm trả về"],
      steps:["4′ dự đoán kết quả trước khi chạy ví dụ.","9′ tự viết tổng và vòng xóa các số âm; thử rỗng, toàn âm và tổng lớn.","5′ giải thích kiểu của biến tích lũy và iterator sau erase.","2′ lưu bản đầu, test và lỗi đã sửa."],
      check:"Tổng hai phần tử 1.500.000.000 là 3.000.000.000; lọc {-3,4,-1,0,7} còn {4,0,7}; giải thích được cả hai mà không mở tài liệu.",
      recall:"Gán kết quả cuối vào long long có đủ để tránh tràn ở các phép cộng trung gian không?",
      answer:"Không. Kiểu phép tính trung gian mới quyết định. Với accumulate, dùng giá trị khởi tạo 0LL; với erase, lấy iterator mà hàm trả về rồi mới tiếp tục vòng lặp.",
      source:source("C++ working draft · accumulate",cpp+"accumulate"),
      related:[source("C++ working draft · vector modifiers",cpp+"vector.modifiers")],
      code:{language:"cpp",text:'#include <iostream>\n#include <numeric>\n#include <vector>\nint main() {\n  std::vector<int> values{1500000000, 1500000000};\n  std::cout << std::accumulate(values.begin(), values.end(), 0LL) << "\\n";\n  std::vector<int> a{-3, 4, -1, 0, 7};\n  for (auto it = a.begin(); it != a.end(); ) {\n    if (*it < 0) it = a.erase(it);\n    else ++it;\n  }\n  for (int x : a) std::cout << x << " ";\n  std::cout << "\\n";\n}',output:"3000000000\n4 0 7"}
    },
    {
      id:"counting-baseline",at:["tools"],minutes:10,title:"Toán · đếm và xác suất cơ bản",
      goal:"Phân biệt thứ tự, hoàn lại và độc lập trước khi chọn công thức.",
      prerequisites:["Phân số, quy tắc nhân"],
      steps:["3′ liệt kê chọn hai ca test từ sáu ca: có vai trò và không có vai trò.","4′ rút hai thẻ từ 2 xanh, 4 cam: so trường hợp có và không hoàn lại.","3′ tính xác suất ít nhất một lỗi bằng biến cố đối; ghi rõ giả thiết độc lập."],
      check:"Tự liệt kê được không gian mẫu nhỏ, giải thích vì sao phải hoặc không phải chia 2; đổi số lượng thẻ rồi tính lại.",
      recall:"Nếu lần rút đầu không hoàn lại, xác suất màu ở lần thứ hai có giữ nguyên bất kể kết quả đầu không?",
      answer:"Không. Thành phần hộp thay đổi theo kết quả đầu. Tính theo từng nhánh có điều kiện; chỉ nhân hai xác suất biên khi đã có căn cứ độc lập.",
      source:source("MIT 6.042J · đếm, xác suất và xác suất có điều kiện","https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/pages/readings/")
    },
    {
      id:"cpp-bounds",at:["memory"],minutes:20,title:"C/C++ · con trỏ và độ dài mảng",
      goal:"Truyền rõ độ dài và chỉ truy cập khi đối tượng còn sống.",
      prerequisites:["Mảng, địa chỉ, chỉ số bắt đầu từ 0"],
      steps:["4′ vẽ vùng nhớ của mảng {6,9,12,15} và các chỉ số hợp lệ.","9′ viết hàm nhận con trỏ kèm độ dài; thử độ dài 0, 1 và 4.","5′ chỉ ra khác biệt giữa sizeof mảng tại chỗ và tham số mảng.","2′ lưu một ca biên cùng lời giải thích."],
      check:"Không đọc phần tử khi n=0; không trả địa chỉ biến cục bộ; không đoán số phần tử từ sizeof con trỏ.",
      recall:"Chữ số trong tham số int a[10] có buộc người gọi luôn truyền đúng mười phần tử không?",
      answer:"Tham số mảng được điều chỉnh thành con trỏ; chữ số đó không mang độ dài thực vào hàm. Truyền độ dài riêng hoặc dùng kiểu chứa kích thước phù hợp.",
      source:source("C++ working draft · function parameters",cpp+"dcl.fct"),
      code:{language:"cpp",text:'#include <cstddef>\n#include <iostream>\nlong long sum(const int* a, std::size_t n) {\n  long long total = 0;\n  for (std::size_t i = 0; i < n; ++i) total += a[i];\n  return total;\n}\nint main() {\n  int a[]{6, 9, 12, 15};\n  std::cout << sum(a, 0) << " " << sum(a, 1) << " " << sum(a, 4) << "\\n";\n}',output:"0 6 42"}
    },
    {
      id:"sql-first-pass",at:["memory"],minutes:10,title:"SQL · dòng, nhóm và NULL",
      goal:"Dự đoán một truy vấn nhỏ bằng bảng tay trước khi chạy.",
      prerequisites:["Bảng, dòng, SELECT và điều kiện"],
      steps:["3′ lập nhóm theo device và đếm cả dòng lẫn value không NULL.","3′ đổi bộ lọc trước GROUP BY sang HAVING rồi dự đoán khác biệt.","2′ vẽ các cặp khớp khi JOIN có khóa trùng ở hai bảng.","2′ diễn giải COMMIT/ROLLBACK bằng một giao dịch chuyển tiền."],
      check:"Viết được bảng kết quả với một NULL và một khóa trùng; giải thích lọc dòng khác lọc nhóm. Đây là ôn nhập môn, chưa chứng minh đã thành thạo SQL.",
      recall:"Vì sao COUNT(*) và COUNT(value) có thể khác nhau trong cùng một nhóm?",
      answer:"COUNT(*) đếm mọi dòng; COUNT(value) chỉ đếm value không NULL. WHERE loại dòng trước gom nhóm, HAVING lọc nhóm sau đó. JOIN giữ từng cặp dòng khớp, không tự bỏ trùng.",
      source:source("PostgreSQL · aggregate functions","https://www.postgresql.org/docs/current/tutorial-agg.html"),
      related:[source("PostgreSQL · COUNT and aggregates","https://www.postgresql.org/docs/current/functions-aggregate.html"),source("PostgreSQL · joins","https://www.postgresql.org/docs/current/tutorial-join.html"),source("PostgreSQL · transactions","https://www.postgresql.org/docs/current/tutorial-transactions.html")],
      code:{language:"sql",text:"WITH samples(device, value) AS (\n  VALUES ('a', 5), ('a', NULL), ('b', 7)\n)\nSELECT device, COUNT(*) AS rows_seen, COUNT(value) AS values_seen\nFROM samples\nGROUP BY device\nHAVING COUNT(*) >= 2\nORDER BY device;",output:"a | 2 | 1"}
    },
    {
      id:"os-threads",at:["proc"],minutes:30,title:"OS · một process, nhiều thread",
      goal:"Theo dõi dữ liệu dùng chung và trạng thái thực thi riêng.",
      prerequisites:["Hàm, ngăn xếp lời gọi, biến cục bộ"],
      steps:["8′ vẽ một process chứa hai thread cùng cập nhật hàng đợi.","12′ đánh dấu stack, thanh ghi và địa chỉ heap trên sơ đồ.","7′ thử ba thứ tự chạy và chỉ ra kết quả nào cần đồng bộ.","3′ giải thích sơ đồ bằng tiếng Anh và lưu lại."],
      check:"Phân biệt được dùng chung không gian địa chỉ với chạy cùng lúc; không mặc định thứ tự thực thi từ thứ tự tạo thread.",
      recall:"Hai thread có cùng đọc một đối tượng heap nhưng vẫn có stack riêng được không?",
      answer:"Có. Đối tượng heap có thể nằm trong không gian địa chỉ dùng chung; mỗi thread vẫn có luồng điều khiển, trạng thái thanh ghi và stack riêng.",
      source:source("OSTEP · Concurrency: An Introduction",os+"threads-intro.pdf")
    },
    {
      id:"os-critical-section",at:["systems"],minutes:30,title:"Đồng thời · bảo vệ bất biến",
      goal:"Sửa cả thao tác đọc–sửa–ghi bằng cùng một cơ chế đồng bộ.",
      prerequisites:["Process/thread, dữ liệu dùng chung"],
      steps:["8′ mô phỏng hai lượt tăng bộ đếm bằng ba bước đọc, tính, ghi trên giấy.","12′ đặt một khóa chung quanh toàn bộ thao tác; thử hai lịch xen kẽ khác.","7′ vẽ hai khóa A/B và đổi mọi đường chạy về cùng thứ tự lấy khóa.","3′ lưu bất biến và một lịch làm sai bản đầu."],
      check:"Giải thích được vì sao khóa riêng cho từng thread không bảo vệ cùng dữ liệu; không dùng một lần chạy đúng để kết luận không có race.",
      recall:"Bảo vệ riêng lệnh ghi có đủ cho thao tác đọc–tăng–ghi không?",
      answer:"Không. Phải bảo vệ toàn bộ thao tác cần tính nguyên tử và các truy cập cạnh tranh liên quan. Một lịch chạy thuận lợi không chứng minh chương trình đồng thời luôn đúng.",
      source:source("OSTEP · Locks",os+"threads-locks.pdf")
    },
    {
      id:"cpp-bit-invariants",at:["bits"],minutes:30,title:"Bit · đọc biểu diễn và kiểm bất biến",
      goal:"Chọn AND, OR, XOR theo tác dụng trên từng bit.",
      prerequisites:["Nhị phân, kiểu unsigned"],
      steps:["6′ viết tay 12 và 10 ở dạng 4 bit.","12′ dự đoán AND/OR/XOR rồi tự kiểm bằng chương trình ngắn.","8′ thử 0, hai số bằng nhau và bit cao; kiểm tra miền giá trị trước dịch bit.","4′ ghi lý do của x XOR x và x XOR 0."],
      check:"Giải thích kết quả từng cột bit, không dùng mẹo XOR cho bài có điều kiện lặp khác với giả thiết.",
      recall:"Vì sao XOR không phải phép cộng thông thường?",
      answer:"XOR xét từng bit độc lập và không có nhớ sang bit kế tiếp; phép cộng thông thường có carry. Trước khi dùng, phải chứng minh bất biến của bài toán.",
      source:source("C++ working draft · bitwise XOR",cpp+"expr.xor"),
      code:{language:"cpp",text:'#include <iostream>\nint main() {\n  unsigned a = 12, b = 10;\n  std::cout << (a & b) << " " << (a | b) << " " << (a ^ b) << "\\n";\n  std::cout << (a ^ a) << " " << (a ^ 0u) << "\\n";\n}',output:"8 14 6\n0 12"}
    },
    {
      id:"locality-experiment",at:["arch"],minutes:30,title:"Cache · giả thuyết và phép đo",
      goal:"So hai thứ tự truy cập trên cùng dữ liệu với kết quả kiểm được.",
      prerequisites:["Mảng hai chiều, vòng lặp lồng nhau"],
      steps:["6′ dự đoán locality của hai thứ tự duyệt một ma trận lưu liên tiếp.","12′ chạy cùng dữ liệu, cùng kiểu số và cùng checksum; giữ kết quả đo thô.","8′ đổi kích thước và lặp phép đo, ghi số lần và môi trường.","4′ phân biệt quan sát lần chạy này với quy luật chung."],
      check:"Hai cách cho cùng checksum; báo số đo thực hoặc ghi chưa đo, không tự suy ra speedup từ lý thuyết.",
      recall:"Cùng độ phức tạp O(n) có bảo đảm cùng thời gian chạy không?",
      answer:"Không. Thứ tự truy cập, vùng làm việc, cache và nhiều chi phí khác ảnh hưởng thời gian. Locality là giả thuyết cần kiểm bằng phép đo có đối chứng.",
      source:source("OSTEP · cache management and locality",os+"vm-beyondphys-policy.pdf")
    },
    {
      id:"cpp-vector-lifetime",at:["lifetime"],minutes:30,title:"C++ · iterator sau thay đổi vùng nhớ",
      goal:"Không dùng lại con trỏ hoặc iterator sau khi vector tái cấp phát.",
      prerequisites:["Vector, capacity, chỉ số"],
      steps:["6′ đánh dấu phần tử và iterator trước thao tác reserve.","12′ sửa code để lưu vị trí hợp lệ rồi lấy lại phần tử sau thay đổi.","8′ thử reserve lớn hơn capacity và xóa một phần tử.","4′ nêu khi nào chỉ số cũng không còn chỉ đúng phần tử cũ."],
      check:"Phân biệt tái cấp phát với xóa/chèn làm dịch vị trí; không dereference iterator cũ để thử xem có còn đúng không.",
      recall:"Giá trị từng phần tử vẫn giống cũ có làm iterator trước tái cấp phát hợp lệ lại không?",
      answer:"Không. Tái cấp phát đổi vùng chứa nên iterator, con trỏ và tham chiếu cũ mất hiệu lực. Cần lấy lại từ container; nếu đã chèn/xóa, phải xét lại cả chỉ số.",
      source:source("C++ working draft · vector modifiers",cpp+"vector.modifiers"),
      code:{language:"cpp",text:'#include <iostream>\n#include <vector>\nint main() {\n  std::vector<int> a{8, 11, 14};\n  const std::size_t position = 1;\n  a.reserve(a.capacity() + 8);\n  std::cout << a.at(position) << "\\n";\n}',output:"11"}
    },
    {
      id:"os-address-translation",at:["vm"],minutes:30,title:"Bộ nhớ ảo · trang và offset",
      goal:"Tách địa chỉ theo kích thước trang rồi kiểm phép ghép ngược.",
      prerequisites:["Chia nguyên, phần dư, lũy thừa hai"],
      steps:["8′ dùng trang 1024 byte, tách ba địa chỉ 0, 1023 và 2057.","12′ ghép số trang × kích thước + offset để kiểm từng kết quả.","7′ vẽ trang hợp lệ chưa ở RAM và đường xử lý page fault.","3′ giải thích khác biệt giữa page fault và truy cập địa chỉ không hợp lệ."],
      check:"Offset nằm trong [0, pageSize); thay pageSize vẫn tính đúng; không đồng nhất page fault với chương trình chắc chắn bị dừng.",
      recall:"Nếu đổi kích thước trang thì cả số trang và offset có thể thay đổi không?",
      answer:"Có. Số trang là thương, offset là số dư theo kích thước trang đang dùng. Ghép ngược phải khôi phục đúng địa chỉ ban đầu.",
      source:source("OSTEP · Paging: Introduction",os+"vm-paging.pdf")
    },
    {
      id:"cpp-raii",at:["cppcore"],minutes:30,title:"C++ · chủ sở hữu và RAII",
      goal:"Cho tuổi thọ đối tượng quản lý tuổi thọ tài nguyên.",
      prerequisites:["Scope, constructor/destructor, con trỏ"],
      steps:["7′ vẽ chủ sở hữu của một đối tượng cấp phát động.","12′ viết ví dụ unique_ptr, thử return sớm trong hàm.","7′ dùng move để chuyển quyền sở hữu và phân biệt con trỏ quan sát.","4′ giải thích vì sao không delete lại tài nguyên đã được quản lý."],
      check:"Chỉ rõ ai giải phóng tài nguyên trên mọi đường return; không dùng đối tượng sau khi chủ sở hữu đã hủy.",
      recall:"RAII có chỉ hoạt động ở đường kết thúc bình thường của hàm không?",
      answer:"Không. Tài nguyên gắn với đối tượng quản lý và được dọn khi đối tượng hết tuổi thọ, gồm return sớm và stack unwinding thông thường; không phải bảo đảm cho mọi kiểu kết thúc tiến trình.",
      source:source("C++ working draft · unique_ptr",cpp+"unique.ptr")
    },
    {
      id:"os-round-robin",at:["schedule"],minutes:30,title:"Lập lịch · đáp ứng và chờ",
      goal:"Tính từ timeline cụ thể, ghi rõ giả thiết của thuật toán.",
      prerequisites:["Process/thread, thời điểm đến, CPU burst"],
      steps:["7′ lập bảng A/B/C cùng đến 0, burst 3/6/2, bỏ qua overhead.","12′ vẽ FCFS và RR quantum 2; đánh dấu lần chạy đầu và lần kết thúc.","7′ tính response, turnaround và waiting; kiểm waiting = turnaround − burst.","4′ đổi một thời điểm đến rồi giải thích điều cần vẽ lại."],
      check:"Không nhầm response time với waiting time; khi đổi quantum hoặc thời điểm đến thì dựng lại timeline.",
      recall:"Một tiến trình đã được chạy một lần có thể vẫn phải chờ thêm không?",
      answer:"Có. Response chỉ đo tới lần được chạy đầu; waiting cộng các khoảng sẵn sàng nhưng chưa được cấp CPU. Hai chỉ số trả lời hai câu hỏi khác nhau.",
      source:source("OSTEP · Scheduling: Introduction",os+"cpu-sched.pdf")
    },
    {
      id:"os-retrieval",at:["osreview"],minutes:30,title:"OS · nhớ lại trên dữ kiện mới",
      goal:"Kiểm lại nguyên nhân sai mà không học thuộc đáp án mock.",
      prerequisites:["Đã học process/thread, trang và lập lịch"],
      steps:["5′ chọn một lỗi OS đã ghi; che bản chữa.","15′ đổi dữ kiện rồi vẽ lại timeline hoặc bảng trang từ đầu.","7′ giải thích điều kiện áp dụng và một trường hợp khác kết quả.","3′ ghi phần còn chưa chắc để ôn ở mốc kế tiếp."],
      check:"Có bản tự giải mới và lý do; nếu chưa có lỗi đã ghi, làm timeline ba tiến trình thay vì tự gán điểm nền tảng.",
      recall:"Chỉ nhớ đáp án của bộ số trước có đủ để xác nhận đã hiểu cách lập lịch không?",
      answer:"Chưa. Cần dựng lại được các bước khi thay burst, thời điểm đến hoặc quantum và giải thích vì sao kết quả thay đổi.",
      source:source("OSTEP · Scheduling: Introduction",os+"cpu-sched.pdf")
    },
    {
      id:"cpp-debug-boundary",at:["debugcpp"],minutes:30,title:"C++ · tìm lỗi bằng ca biên nhỏ",
      goal:"Tạo ca phản ví dụ trước khi sửa và kiểm lại sau sửa.",
      prerequisites:["Kiểu số nguyên, điều kiện, vòng lặp"],
      steps:["6′ chọn một lỗi số học hoặc chỉ số từ nhật ký.","12′ thu nhỏ đầu vào tới ca nhỏ nhất vẫn sai; ghi kết quả mong đợi.","8′ sửa, chạy lại ca nhỏ và ca sát giới hạn lớn.","4′ giải thích lỗi nằm ở phép tính trung gian hay điều kiện biên."],
      check:"Có ca trước sửa thất bại và sau sửa thành công; không dùng kết quả chạy có undefined behavior làm quy tắc ngôn ngữ.",
      recall:"Một biểu thức đã tràn signed int có được sửa bằng cách cast kết quả sang long long ở cuối không?",
      answer:"Không. Cần làm phép tính trong miền đủ lớn ngay từ toán hạng; cast sau phép tính không sửa được hành vi không xác định đã xảy ra.",
      source:source("C++ working draft · expressions and undefined behavior",cpp+"expr.pre")
    },
    {
      id:"ds-selection",at:["cpprecall"],minutes:30,title:"DSA · chọn cấu trúc từ thao tác",
      goal:"Giải thích lựa chọn bằng thao tác cần hỗ trợ và cận chi phí.",
      prerequisites:["Queue, stack, heap, hash map"],
      steps:["7′ ghi ba yêu cầu: FIFO, lấy phần tử ưu tiên, đếm tần suất.","12′ viết thao tác thêm/lấy/tra cứu trên ví dụ nhỏ của mỗi yêu cầu.","7′ nêu ca xấu nhất và khi nào thứ tự đầu ra quan trọng.","4′ giải thích một lựa chọn tưởng phù hợp nhưng làm sai thứ tự."],
      check:"Chọn cấu trúc từ yêu cầu chứ không từ tên bài; phân biệt cận trung bình và xấu nhất.",
      recall:"Có phải cứ cần tra cứu là hash map luôn bảo đảm O(1) ở mọi trường hợp không?",
      answer:"Không. Cần phân biệt kỳ vọng/trung bình với bảo đảm xấu nhất; còn phải xét yêu cầu thứ tự, phép so sánh và miền khóa.",
      source:source("C++ working draft · unordered containers",cpp+"unord.req")
    },
    {
      id:"python-alias",at:["sem"],minutes:30,title:"Python · tham chiếu và thay đổi tại chỗ",
      goal:"Dự đoán aliasing và chọn bản sao đúng mức.",
      prerequisites:["List, phép gán, hàm"],
      steps:["6′ dự đoán ví dụ trước khi chạy.","12′ so phép gán, list.copy và một list lồng nhau do bạn tự tạo.","8′ đổi hàm có đối số mặc định mutable sang None và gọi hai lần.","4′ lưu ca nhỏ chứng minh bản sửa không giữ trạng thái ngoài ý muốn."],
      check:"Giải thích vì sao shallow copy không tự sao chép mọi đối tượng con; hai lần gọi độc lập không dính list mặc định cũ.",
      recall:"Gán b = a có tạo list mới chứa các phần tử của a không?",
      answer:"Không, hai tên cùng tham chiếu một list. copy tạo list ngoài mới, còn các phần tử bên trong vẫn có thể cùng tham chiếu đối tượng cũ.",
      source:source("Python FAQ · aliasing and mutable objects",py+"faq/programming.html#why-did-changing-list-y-also-change-list-x"),
      code:{language:"python",text:'a = [[2], [5]]\nb = a.copy()\nb[0].append(9)\nb.append([7])\nprint(a)\nprint(b)',output:"[[2, 9], [5]]\n[[2, 9], [5], [7]]"}
    },
    {
      id:"python-json-validation",at:["json"],minutes:30,title:"Python · parse và kiểm dữ liệu JSON",
      goal:"Tách lỗi cú pháp JSON khỏi dữ liệu sai schema.",
      prerequisites:["Dict, list, exception, kiểu dữ liệu"],
      steps:["6′ dự đoán kiểu Python sau khi parse object, array, null và boolean.","12′ viết hàm đọc trường count; từ chối thiếu trường, bool và số âm.","8′ thử JSON hỏng và dữ liệu hợp cú pháp nhưng sai kiểu.","4′ lưu input/output và lý do từ chối."],
      check:"Bộ kiểm không nhận true như số nguyên; phân biệt được parse lỗi với validation lỗi.",
      recall:"json.loads chạy được có chứng minh dữ liệu đã đúng kiểu và đúng miền cho ứng dụng không?",
      answer:"Chưa. Parse chỉ xử lý biểu diễn JSON. Sau đó phải kiểm cấu trúc, kiểu, trường bắt buộc và miền giá trị theo yêu cầu của hàm.",
      source:source("Python · json",py+"library/json.html"),
      code:{language:"python",text:'import json\ndef read_count(text):\n    obj = json.loads(text)\n    value = obj.get("count") if isinstance(obj, dict) else None\n    if type(value) is not int or value < 0:\n        raise ValueError("count must be a nonnegative integer")\n    return value\nprint(read_count(\'{"count": 4}\'))\nfor text in [\'{"count": true}\', \'{"count": -1}\', \'{}\']:\n    try:\n        read_count(text)\n    except ValueError:\n        print("invalid")',output:"4\ninvalid\ninvalid\ninvalid"}
    },
    {
      id:"python-small-tests",at:["debug"],minutes:30,title:"Python · test bắt đúng lỗi",
      goal:"Chứng minh test thất bại trên lỗi cụ thể rồi thành công sau sửa.",
      prerequisites:["Hàm, assert, exception"],
      steps:["6′ chọn một hàm 5–10 dòng của bạn và viết đặc tả ngắn.","12′ thêm ca rỗng, một phần tử, trùng, dữ liệu sai kiểu nếu cần.","8′ cố ý gài một lỗi biên và xác nhận có test bắt được.","4′ khôi phục bản đúng, lưu lệnh chạy và kết quả."],
      check:"Ít nhất một test đỏ khi gài lỗi; kết quả mong đợi không được tính bằng chính hàm đang kiểm.",
      recall:"Test gọi lại cùng thuật toán để tạo expected có thể bỏ sót lỗi gì?",
      answer:"Hai bên có thể lặp cùng giả định sai. Với dữ liệu nhỏ, tính tay hoặc dùng một cách độc lập làm đối chứng.",
      source:source("Python · unittest",py+"library/unittest.html")
    },
    {
      id:"python-log-review",at:["pyreview"],minutes:30,title:"Python · đọc lỗi và kiểm collection",
      goal:"Từ traceback tìm ca nhỏ và phân loại lỗi dữ liệu hoặc logic.",
      prerequisites:["List, dict, đọc traceback"],
      steps:["6′ chọn một lỗi Python đã lưu, đọc traceback từ vị trí cuối có liên quan.","12′ thu nhỏ dữ liệu và dự đoán từng kiểu trung gian.","8′ thử rỗng, thiếu khóa và một giá trị lặp.","4′ ghi nguyên nhân, bản sửa và một test ngăn tái diễn."],
      check:"Có input tối thiểu tái hiện; không bắt mọi exception rồi bỏ qua kết quả.",
      recall:"Nếu chỉ thêm try/except để chương trình không dừng thì đã chứng minh kết quả đúng chưa?",
      answer:"Chưa. Cần xác định yêu cầu cho dữ liệu lỗi, xử lý có chủ đích và kiểm cả kết quả đầu ra lẫn trường hợp bị từ chối.",
      source:source("Python · errors and exceptions",py+"tutorial/errors.html")
    },
    {
      id:"python-final-recall",at:["pyrecall"],minutes:30,title:"Python · viết lại từ trang trắng",
      goal:"Gộp điểm theo tên rồi sắp xếp ổn định theo đặc tả.",
      prerequisites:["Dict, vòng lặp, sorted và tuple key"],
      steps:["5′ tự ghi chữ ký hàm và quy tắc hòa điểm.","15′ viết từ đầu: tổng giảm, tên tăng; không mở lời giải cũ.","5′ thử rỗng, lặp tên và hòa điểm.","5′ lưu bản đầu và đánh dấu đúng mức trợ giúp."],
      check:"Có test cho cả tổng giảm và tên tăng; không dùng vòng lặp nhiều tầng khi chỉ cần gộp một lượt.",
      recall:"Đảo toàn bộ kết quả sorted có luôn giữ tên tăng khi hòa điểm không?",
      answer:"Không. Đảo danh sách cũng đảo thứ tự tên trong nhóm hòa. Dùng khóa gồm âm tổng điểm và tên để diễn tả hai hướng sắp xếp riêng.",
      source:source("Python · sorting key",py+"library/functions.html#sorted")
    },
    {
      id:"python-list-review",at:["pyA"],phase:"review",minutes:10,title:"Chữa Python · list và kết quả trả về",
      goal:"Kiểm thao tác thay đổi list và giá trị trả về của nó.",
      prerequisites:["Đã chốt lượt Python list"],
      steps:["3′ thu nhỏ lỗi list trong bản đầu.","5′ tự kiểm append, pop và sort trên dữ liệu mới.","2′ lưu khác biệt giữa biến đổi tại chỗ và giá trị trả về."],
      check:"Không gán kết quả list.sort() trở lại list; kiểm list rỗng trước pop khi yêu cầu cho phép rỗng.",
      recall:"Vì sao a = a.sort() thường làm hỏng bước xử lý tiếp theo?",
      answer:"sort sắp list tại chỗ và trả None; phép gán khiến tên a trỏ tới None thay vì list.",
      source:source("Python tutorial · lists",py+"tutorial/datastructures.html")
    },
    {
      id:"python-string-review",at:["pyB"],phase:"review",minutes:10,title:"Chữa Python · chuỗi và kiểm điều kiện",
      goal:"Thay đổi chuỗi bằng kết quả mới và kiểm đúng toàn bộ điều kiện.",
      prerequisites:["Đã chốt lượt Python chuỗi"],
      steps:["3′ chọn một lỗi xử lý chuỗi trong bản đầu.","5′ thử chuỗi rỗng, một ký tự và nhiều loại ký tự.","2′ nêu rõ cần kiểm bất kỳ ký tự hay mọi ký tự."],
      check:"Phân biệt any với all và việc chuỗi không sửa tại chỗ; ghi giả thiết ASCII/Unicode nếu bài có giới hạn.",
      recall:"Chuỗi mới do replace trả về có tự thay giá trị biến cũ không?",
      answer:"Không. str bất biến; giữ kết quả trả về nếu muốn dùng phiên bản mới.",
      source:source("Python · string methods",py+"library/stdtypes.html#string-methods")
    },
    {
      id:"python-deque-review",at:["pyC"],phase:"review",minutes:10,title:"Chữa Python · thứ tự hai đầu deque",
      goal:"Dự đoán thứ tự phần tử sau mỗi thao tác.",
      prerequisites:["Đã chốt lượt Python deque"],
      steps:["3′ viết trạng thái deque sau từng lệnh của một ví dụ mới.","5′ thử appendleft/popleft và trường hợp deque rỗng.","2′ giải thích đầu nào tương ứng với FIFO đang dùng."],
      check:"Đầu thêm/lấy nhất quán với đặc tả; không dùng pop nhầm đầu.",
      recall:"Muốn FIFO, thêm bên phải thì lấy ở đầu nào?",
      answer:"Lấy bên trái. Trước khi lấy cần xử lý trường hợp rỗng theo yêu cầu của bài.",
      source:source("Python · collections.deque",py+"library/collections.html#collections.deque"),
      code:{language:"python",text:'from collections import deque\nq = deque([4, 7])\nq.append(9)\nq.appendleft(2)\nprint(q.popleft())\nprint(list(q))',output:"2\n[4, 7, 9]"}
    },
    {
      id:"python-dict-review",at:["pyD"],phase:"review",minutes:10,title:"Chữa Python · dữ liệu thiếu và dict",
      goal:"Xác định chính sách khi khóa thiếu trước khi truy cập.",
      prerequisites:["Đã chốt lượt Python dict"],
      steps:["3′ thu nhỏ dữ liệu lỗi còn một hoặc hai bản ghi.","5′ thử khóa thiếu, giá trị 0 và danh sách rỗng.","2′ ghi khi nào dùng get, khi nào cần báo thiếu dữ liệu."],
      check:"Không gộp thiếu khóa với giá trị hợp lệ bằng 0; kết quả phải theo đặc tả đã viết.",
      recall:"if not d.get(key) có phân biệt được khóa thiếu với giá trị 0 không?",
      answer:"Không. Kiểm key in d hoặc dùng sentinel nếu cần phân biệt thiếu khóa với giá trị hợp lệ có tính falsy.",
      source:source("Python tutorial · dictionaries",py+"tutorial/datastructures.html#dictionaries")
    },
    {
      id:"python-counter-review",at:["pyE"],phase:"review",minutes:10,title:"Chữa Python · đếm và thứ tự hòa",
      goal:"Ghi rõ quy tắc sắp xếp khi các tần suất bằng nhau.",
      prerequisites:["Đã chốt lượt Python Counter/sort"],
      steps:["3′ tìm một nhóm có tần suất bằng nhau.","5′ tự viết khóa sắp xếp tổng hợp và kiểm bộ số mới.","2′ nêu vì sao thứ tự chèn không thay cho tie-break của đề."],
      check:"Kết quả cùng tần suất vẫn tuân theo quy tắc hòa đã chọn, không phụ thuộc ngẫu nhiên vào đầu vào.",
      recall:"Muốn tần suất giảm rồi nhãn tăng, khóa sắp xếp cần thể hiện gì?",
      answer:"Thể hiện riêng hai thứ tự, chẳng hạn (-count, label). Chỉ reverse toàn bộ tuple sẽ đảo cả thứ tự nhãn.",
      source:source("Python · sorting HOWTO",py+"howto/sorting.html"),
      code:{language:"python",text:'from collections import Counter\ncounts = Counter(["z", "a", "z", "m", "a"])\nprint(sorted(counts.items(), key=lambda item: (-item[1], item[0])))',output:"[('a', 2), ('z', 2), ('m', 1)]"}
    },
    {
      id:"python-order-review",at:["pyF"],phase:"review",minutes:10,title:"Chữa Python · đếm mà giữ thứ tự",
      goal:"Phân biệt thứ tự gặp đầu với thứ tự sau sắp xếp.",
      prerequisites:["Đã chốt lượt Python đếm/thứ tự"],
      steps:["3′ đánh dấu vị trí xuất hiện đầu của từng nhãn.","5′ thay thứ tự đầu vào rồi so kết quả theo đặc tả.","2′ lưu một ca có lặp xen kẽ."],
      check:"Không tự sort khi đề yêu cầu thứ tự gặp đầu; không mất số lần lặp khi chuyển sang set.",
      recall:"Nếu chỉ giữ set các nhãn, thông tin nào không còn được biểu diễn?",
      answer:"Số lần xuất hiện không nằm trong set; thứ tự gặp đầu cũng không phải hợp đồng thứ tự của set. Cần cấu trúc lưu đúng những thông tin đề yêu cầu.",
      source:source("Python · dictionaries and sets",py+"library/stdtypes.html#mapping-types-dict")
    },
    {
      id:"python-set-review",at:["pyG"],phase:"review",minutes:10,title:"Chữa Python · giao và hiệu tập hợp",
      goal:"Chọn phép toán theo ý nghĩa phần tử thuộc những tập nào.",
      prerequisites:["Đã chốt lượt Python set"],
      steps:["3′ vẽ hai tập nhỏ có phần giao.","5′ so A−B, B−A và giao; thử tập rỗng.","2′ ghi trường hợp đầu vào trùng nhưng tập chỉ giữ một giá trị."],
      check:"Không coi hiệu tập hợp là phép giao hoán; giữ định dạng đầu ra theo yêu cầu.",
      recall:"A−B có luôn bằng B−A không?",
      answer:"Không. A−B giữ phần tử thuộc A nhưng không thuộc B, nên đổi phía có thể đổi kết quả.",
      source:source("Python · set types",py+"library/stdtypes.html#set-types-set-frozenset")
    },
    {
      id:"python-subset-review",at:["pyH"],phase:"review",minutes:10,title:"Chữa Python · tập con và tập con thực sự",
      goal:"Tách quan hệ bao hàm khỏi yêu cầu hai tập phải khác nhau.",
      prerequisites:["Đã chốt lượt Python subset"],
      steps:["3′ lập ví dụ hai tập bằng nhau và hai tập khác nhau.","5′ thử tập rỗng, tập đơn và phần tử trùng trong đầu vào.","2′ ghi điều kiện cần kiểm cho tập con thực sự."],
      check:"Phân biệt <= và < khi áp dụng cho set; không suy ra quan hệ tập con chỉ bằng số phần tử.",
      recall:"Hai tập có số phần tử khác nhau đã đủ kết luận tập nhỏ là tập con của tập lớn chưa?",
      answer:"Chưa. Mọi phần tử của tập nhỏ phải có trong tập lớn; tập con thực sự còn yêu cầu hai tập không bằng nhau.",
      source:source("Python · set comparisons",py+"library/stdtypes.html#set-types-set-frozenset")
    }
  ];
  const blocked=new Set(["diag","drill","S","A","M","B","L","repair","limits","transfer","reviewA","reviewB"]);
  function forBlock(block){
    if(!block||block.planVersion===1||blocked.has(block.kind))return [];
    const run=block.run||block;
    if(typeof HrSprint!=="undefined"&&HrSprint.isCppDsa(run))return [];
    const ended=Number.isSafeInteger(run.end)&&Number.isSafeInteger(run.start)&&run.end>=run.start&&run.start>0;
    return cards.filter(c=>c.at.includes(block.kind)&&(c.phase!=="review"||ended));
  }
  // This catalog is public learning content; UI gating protects practice flow,
  // not secrecy against someone inspecting static JavaScript files.
  return {cards,forBlock};
})();
