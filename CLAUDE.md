# CLAUDE.md – Hôm nay làm gì (planner lộ trình backend)

Quy tắc cho mọi agent làm việc trong repo này. Đọc hết trước khi sửa.

## Bất biến của dự án

- App tĩnh: `index.html` (HTML + CSS + JS một file), `learning-resources.js`, `skill-data.js`. Không build, không thêm dependency, không đặt API key hay service-role key trong trình duyệt.
- Tiến độ lưu theo **id task cố định** trong `localStorage` khoá `hoang-backend-tracker-v2`. Không đổi, xoá hay tái dùng id; sửa nội dung task thì giữ nguyên id.
- Lịch cuộn: việc chưa làm tự sang ngày sau, mỗi ngày chỉ nhận đủ số ô. Không đưa lại lịch cố định theo ô hay danh sách "nợ" cho ngày v2.
- Ngày trước 6/10/2026 phải hiển thị đúng lịch sử v1 (28 task SEQ đầu giống v1).
- Test: `node --test` ở thư mục gốc (Node 24 không nhận `node --test tests/`). Phải xanh trước khi commit.
- Line ending lẫn lộn trong working tree (`core.autocrlf=true`, git tự chuẩn hoá): `index.html`, `README.md`, `CLAUDE.md` là LF; `learning-resources.js`, `tests/app.test.mjs`, `skill-data.js` là CRLF. Giữ kiểu sẵn có của từng file. Rebase/checkout ghi lại file bằng CRLF: xong thì đếm `b"\r\n"` và đưa ba file LF về LF.
- Người học viết tiếng Việt; nội dung hiển thị viết tiếng Việt có dấu.
- Chế độ: `data.mode` (`nab`|`nvidia`) quyết định hàng đợi và `data.intensity` (`chuan`|`hardcore`) quyết định sức chứa từ `HC_START` (10/12/2026) hoặc ngày bật. Task `nv-` và drill `oa-` nối vào cuối `SEQ`/`TASKS` (không đổi chỉ số task NAB); không xoá hay đổi tiến độ của chế độ đang tắt. Định nghĩa bằng `NV()`/`OA()`, không viết `K("nv-…`: bài kiểm `K(` của NAB đòi mọi id đó có video và hành tinh `w/b/p2`.
- Khoá kế hoạch: hướng NVIDIA khoá tới 31/3/2027; nội dung chỉ đổi ở buổi rà soát Chủ Nhật đầu tháng (3/1, 14/2, 7/3, 4/4). Người dùng đòi đổi giữa tháng thì nhắc 1 lần, hỏi 1 lần, vẫn muốn thì làm và ghi lý do vào README mục "Khoá kế hoạch".

## Lỗi agent đã gặp (mỗi lỗi 1 dòng, để không lặp lại)

- Agent test so `assert.deepEqual` mảng lấy từ vm với mảng thường nên đỏ vì khác realm (prototype): bọc `J(...)` (JSON.parse(JSON.stringify)) trước khi so.
- Agent UI thêm nút vào thanh trên cùng (sticky) làm header cao thêm 27px ở 375×812: đo chiều cao header và vị trí checkbox task đầu trước/sau khi thêm bất cứ thứ gì vào `.topbar`.
- Bản dashboard 5/12 (commit 0551b70) gỡ chỗ gọi `reviewHTML`/`retroHTML` và ẩn `.legacy-workspace`, làm mất ôn ngắt quãng, retro, Ngày tối thiểu, hẹn giờ và thẻ Cách học mà README vẫn mô tả: khi đổi giao diện, grep mọi hàm `render*`/`*HTML` và kiểm tra tính năng còn đường vào.
- CTO đặt thẻ Ôn nhanh (647px) + hẹn giờ (164px) trên đầu lịch, đẩy task hôm nay ra khỏi màn hình, giới hạn 3 thẻ theo lần render chứ không theo ngày: trước khi thêm khối vào đầu lịch, đo vị trí checkbox task đầu tiên ở 1025×769 và 375×812 (phải còn trong màn hình đầu), và giới hạn theo ngày thì đếm việc đã làm trong ngày.
- CTO ghi "working tree dùng CRLF" theo memory cũ mà không kiểm tra, thực tế `index.html` là LF: kiểm tra bằng cách đếm `b"\r\n"` trong file trước khi ghi quy tắc line ending.
- Agent UI/UX tích rồi bỏ tích task trong tab preview (localStorage dùng chung với các agent khác) mà không khôi phục nhật ký hoạt động: trước khi thao tác thử, sao lưu khoá `hoang-backend-tracker-v2` và ghi lại nguyên bản khi thử xong.
- Agent backend dựng danh sách task từ bản audit 6/12 đã cũ: lấy id và nội dung task từ `index.html` hiện tại (đối chiếu `git log`), không từ báo cáo cũ.
- Agent backend thử lại WebFetch nhiều lần sau 403/hết quota: gặp 403 hoặc quota thì đổi công cụ ngay (firecrawl_scrape/search), không gọi lại cùng URL.
- Agent tài liệu ghi `learning-resources.js` bằng LF trong khi file là CRLF: ghi xong đếm lại `b"\r\n"`, sai thì đổi lại trước khi báo xong.
- Agent tài liệu coi oEmbed 200 là video xem được, nhưng video chỉ dành cho hội viên vẫn trả 200: phải mở trang watch và kiểm trạng thái playable.
- Agent tài liệu lọc slot tiếng Anh chỉ bằng kind `en`, sót kind `enmock` (thứ Năm, mock): lọc theo kind thì liệt kê đủ mọi kind của loại đó.
- CTO cho dòng “Bây giờ” lấy task của khối giờ hiện tại trong khi HUD “Task kế tiếp” lấy việc cũ nhất của lịch cuộn, hai chỗ chỉ hai việc khác nhau: mọi chỗ gợi ý “làm gì tiếp” dùng cùng thứ tự `ROLL`/`rolledNext`.
- CTO chạy 6 agent song song nên hết hạn mức giữa chừng, agent tài liệu bị dừng khi `learning-resources.js` mới viết dở làm 2 test đỏ: chạy theo đợt 2–3 agent, agent sửa file repo phải giữ `node --test` xanh sau mỗi bước sửa.
- Agent động lực gửi `tabs_create` và `navigate` trong cùng một lượt song song, navigate chạy vào tab chưa có: tạo tab, đợi tabId trả về rồi mới navigate.
- Agent động lực (rồi cả CTO) in tiếng Việt từ Python ra console Windows bị UnicodeEncodeError: đầu script gọi `sys.stdout.reconfigure(encoding="utf-8")`; `python -I` bỏ qua `PYTHONIOENCODING`.
- Agent động lực và agent học tập trích số dòng `index.html` trong lúc agent khác đang sửa file nên số dòng lệch ngay: trích tên hàm hoặc đoạn mã, không trích số dòng.
- Agent động lực báo tab preview ghi tiến độ thật lên Supabase mà không kiểm tra: preview chỉ đồng bộ khi origin có khoá `hoang-skill-supabase-config-v1`, xem khoá đó trước khi kết luận.
- CTO ghi CLAUDE.md bằng heredoc Python, chuỗi `\r\n` trong literal thành CR LF thật làm hỏng file LF; agent học tập dùng heredoc không có nháy nên bash nuốt dấu gạch ngược của regex: dùng `<<'EOF'` và raw string `r"..."`, ghi xong đếm `b"\r"` và grep lại regex.
- Agent học tập đọc “0/19 câu ôn tự viết” như thói quen người học, thực ra dữ liệu chuyển từ v1 không có trường đó: trước khi kết luận về hành vi, kiểm tra trường đó có từ trước ngày đổi sang v2 không.
- Agent học tập nạp snapshot bằng `SNAP` thay vì `normalize(SNAP.data)` nên proof rỗng mà không báo lỗi: nạp fixture đúng cách tests làm.
- Agent học tập xuất `TASKS` theo giá trị khỏi vm nên quét ra rỗng: biến bị gán lại sau khi tải (`TASKS`, `data`) phải xuất bằng getter như chuỗi `API` trong tests.
- Agent học tập sửa bằng sed với regex có escape, sed không khớp mà không báo lỗi: sửa bằng script có assert số lần khớp rồi grep lại.
- Agent học tập chạy `node --test` trong thư mục nháp có nhiều bản sao cũ nên kết quả lẫn bản cũ: trước khi báo xanh, chạy `node --test` ở gốc repo hiện tại.
- Agent học tập viết test chấm lại thẻ đã chấm; `scoreCard` bỏ qua thẻ có `doneAt` nên test không kiểm gì: test chấm điểm phải dùng thẻ chưa chấm.
- Agent học tập đo độ trễ ôn gộp thẻ mới với thẻ ôn lại, làm cách xếp “ôn lại trước” trông tốt hơn thực tế: đo riêng từng loại thẻ.
- CTO lọc kết quả `node --test` bằng `^# pass` (định dạng TAP) nên không thấy gì: Node 24 in `ℹ pass N`, lọc theo dòng đó.
- CTO chạy `node -e '…'` có regex `[^"\\]`, node nhận `[^"\]` và báo “Unterminated regexp literal”: công cụ Bash ở máy này rút `\\` thành `\` trước khi tới bash, kể cả trong nháy đơn và `<<'EOF'`; script có `\\` thì ghi bằng công cụ Write rồi chạy file, ghi xong grep lại.
- CTO đếm cue “chỉ có nhãn” bằng regex `M\d\S*( \S+){0,3}` nên tính nhầm “M0: PostgreSQL 18” là nhãn trơn: trước khi báo một con số đo, in ra các mục khớp và đọc qua.
- CTO ghi vào CLAUDE.md nguyên nhân lỗi dấu gạch ngược theo phỏng đoán (node.exe) rồi phải sửa: tái hiện bằng một lệnh tối thiểu (`printf` rồi `od -c`) trước khi ghi nguyên nhân.
- CTO thử trên preview (bằng chứng `github.com/example/...` cho `w12-aws-student` ngày 7/12, chấm thử 3 thẻ) rồi mới sao lưu khoá, nên “khôi phục” vẫn giữ dữ liệu thử, còn bỏ tích không xoá `data.proof`: sao lưu trước thao tác thử đầu tiên; preview đã bẩn thì dọn về `normalize(PROGRESS_SNAPSHOT.data)` sau khi sao lưu bản cũ.
- CTO reload preview sau khi sửa `skill-data.js` nhưng trình duyệt vẫn dùng file cũ trong cache (chỉ `index.html` được tải lại), suýt kết luận sai về tiến độ hành tinh: sửa file script nào thì `fetch(file,{cache:"reload"})` rồi mới reload và kiểm.
- CTO chạy script vá 4 file ghi từng file một: lỗi ở file thứ 3 để `index.html` sửa dở, rồi `git checkout -- index.html` làm nó thành CRLF và script từ chối chạy lại: script vá nhiều file phải tính xong mọi nội dung trong bộ nhớ, kiểm hết, rồi mới ghi một lượt ở cuối.
- CTO đếm CRLF bằng `grep -c $'\r' file` trong Bash, ra đúng số dòng cả với file chỉ có LF (thử file 3 dòng LF ra 3): đếm bằng node `(s.match(/\r\n/g)||[]).length` (ghi script bằng Write nếu có dấu gạch ngược).
- CTO thêm 8 đề mock 60' vào hàng đợi drill trong khi ô drill ngày không lên lớp chỉ 45' (11:00–11:45), phát hiện muộn khi xem lịch: thêm mục có thời lượng thì đối chiếu với độ dài khối giờ nhận nó, và test bằng bất biến (mọi mock nằm trong khối ≥ 60') chứ không gắn mock với một ngày cụ thể, vì thêm ô drill là hàng đợi dịch và test gắn ngày đỏ.
- CTO thêm lối tắt bỏ qua lượt ghi khi nội dung trùng bản đã đồng bộ, nên lúc bảng trên Supabase trống, nút “Bắt đầu đồng bộ từ máy này” báo xong mà không gửi gì: thêm lối tắt bỏ qua ghi thì thử cả ca máy chủ trống (`row=null` trong `tools/cloud-ui.mjs`).
- CTO lọc danh sách “Phiên bản cũ” theo trường `learning` mới có, nên bản lưu trước khi nâng cấp biến mất khỏi danh sách: mã đọc lại dữ liệu đã lưu phải thử với bản lưu do phiên bản đang chạy trên web tạo ra.
- Các agent trước chỉ thử iPhone ở 390×844, trong khi thanh công cụ Safari chỉ chừa lại khoảng 390×664 nên 9 NPC bị nút che: thử di động bằng `devices["iPhone 14"]` của Playwright, cả dọc lẫn ngang.
- CTO bấm nút ngay sau phím Escape nên WebKit báo TimeoutError vì hộp thoại chưa đóng xong: chờ `!modal.open` rồi mới thao tác tiếp.
- WebKit của Playwright trên Windows mất mọi mục Cache API sau khi tải lại trang, kể cả mục 10 byte: không dùng bản này để kết luận Safari có giữ bản đồ hay không, phải thử trên iPhone thật.
- CTO làm demo nhánh bài học trên bản vẽ mới, người dùng hỏi ngay “map thật đâu rồi”: đổi giao diện PayAI thì dựng thẳng lên sáu map gốc, bản vẽ chỉ để dự phòng khi chưa có bộ ảnh.
- CTO kiểm kỹ chế độ có bộ ảnh mà quên chế độ không ảnh, nên `.stem i` (số thứ tự) vẽ vòng tròn lên cả chấm độ khó `.lv i`: chọn phần tử con bằng `>`, sửa `branch.css` xong thì chụp cả hai chế độ `withArt`.
- CTO để khung nhánh `overflow:hidden`, `scrollIntoView` vẫn cuộn khung đó làm lệch nhánh với bản đồ: dùng `overflow:clip`.
- CTO dựa vào `document.activeElement` sau cú bấm, Safari không đặt focus vào nút khi bấm: đặt focus lại bằng `data-id`.
- CTO tin `open`/`block` trong `extension/regions.js` vì test đường đi xanh, trong khi nhân vật đi xuyên cây, hàng rào và biển: test chỉ biết các ô có nối nhau, nên sửa xong phải vẽ vùng đi được đè lên ảnh map rồi nhìn từng map.
- CTO đặt lề cố định cho biển tên tránh nút, biển lại đè chỗ khác: đo `#apps` và `#utilities` lúc chạy, rồi đếm chồng lấn trên cả sáu map ở từng cỡ màn hình.
- CTO thay `Math.random` bằng một hằng số khi thử, vòng rút Pokémon không trùng chạy mãi không dừng: test rút ngẫu nhiên phải dùng dãy số thay đổi.
- CTO suýt ghi “2 VU chạy được 400 vòng” theo tính tay, k6 thật chỉ chạy 301: con số trong bài học lấy từ lượt chạy thật.
- CTO giữ `patience` 3 epoch nên bài C9 lưu nhầm mô hình gần như chưa học: chạy vài seed và in AP từng epoch trước khi chốt số lượt chờ.
- CTO vẽ đồng xu bài học bằng vector mịn đặt lên map pixel, người dùng phải nhắc “format các node theo pixel như asset”: thứ gì đứng trên map thì vẽ bằng pixel như map, cạnh một điểm ảnh (`--px`) là số nguyên điểm màn hình.
- CTO gộp `::before` vào trong `:is()`, trình duyệt bỏ cả luật nên tia sáng lúc bung không hiện mà không báo lỗi: phần tử giả viết thành từng selector riêng, kiểm bằng `getComputedStyle(e,"::before").content`.
- CTO grep cả thư mục `payai/` và bị `audio.js` (một dòng base64 dài) làm tràn kết quả: loại tệp đó khi tìm.
