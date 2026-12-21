"use strict";
// [name, mission index, request, response]. The same save drives the journal,
// the dialogue at the marker, and the message back inside the lesson.
const VillageTales=[
 ["Chuyến phà lúc nửa đêm","Chiếc đèn trên phà chỉ sáng khi sáu trạm gửi đúng tín hiệu. Charcadet mang theo mẩu vé bị cháy mất một góc.",
  "Sáu trạm đã trả lời. Trên mẩu vé hiện dòng chữ “Chuyến về nhà”. Còi phà vang lên, cả bến cùng vẫy tay.",[
  ["Linh giữ đèn",0,"Con tàu vừa cập bến mà cảng tối om. Thử khởi động máy chủ PayAI để tìm tín hiệu đầu tiên nhé.","Nghe thấy không? Ba tiếng chuông từ Xưởng Java. Chuyến phà vẫn còn ở đây!"],
  ["Bác Sáu",15,"Trong sổ có hai vé cùng một chỗ ngồi. Nhờ cháu sang ngân hàng đối soát giúp.","Chú đã gạch vé thừa. Không ai phải đứng suốt chuyến nữa."],
  ["Mây",31,"Máy báo động cứ reo mỗi khi mẹ tớ mua vé về thăm nhà. Cậu xem giúp vì sao nhé.","Mẹ vừa gọi từ cầu tàu. Lần này bà đã lên được chuyến sớm."],
  ["Thợ máy Kha",39,"Hai kim đồng hồ chỉ hai mức rủi ro. Thử đo cùng một mẫu ở Java và Python xem sao.","Hai kim lại trùng nhau. Tôi sẽ mang chiếc đồng hồ lên buồng lái."],
  ["Thuyền trưởng Vy",71,"Bản đồ cũ chỉ tới Học viện rồi hết. Khi bảo vệ xong PayAI, kể cho tôi nghe con đường còn lại.","Cô đã ghi tên con vào sổ thủy thủ. Từ giờ con có thể dẫn đường cho cả đoàn."],
  ["Quân thợ lò",52,"Tàu đến đông thì máy soát vé nóng ran. Cậu tìm chỗ gây chậm để mình kịp mở bến nhé.","Cảm ơn cậu. Mình đã đánh dấu đúng nơi cần sửa và mở lại cửa cho hành khách."]
 ]],
 ["Bức điện không người gửi","Một lệnh chuyển tiền được nhét dưới cửa xưởng. Trên phong bì chỉ có dấu móng của Charcadet.",
  "Dưới dấu sáp là tên người gửi. Cả xưởng đem bức điện đã xác thực sang ngân hàng.",[
  ["Tú học việc",0,"Tớ nhận ca một mình, chưa biết xưởng đã chạy chưa. Giúp tớ bật máy lần đầu nhé.","Máy đã trả lời. Tớ dán lệnh khởi động lên nắp hộp đồ nghề rồi."],
  ["An giao thư",1,"Phiếu này ghi mỗi số tiền. Ví nào gửi, ví nào nhận? Giúp mình làm một mẫu lệnh rõ ràng.","Giờ đọc một dòng là mình biết phải mang thư đi đâu."],
  ["Chị Lụa",5,"Chợ vừa mất điện. Chị sợ những lệnh chưa xử lý sẽ biến mất. Em cất chúng vào kho giúp chị nhé.","Mở cửa kho thấy đủ từng phiếu, chị mới dám về nhà."],
  ["Bình gác cổng",9,"Có người tự xưng là chủ ví. Tôi cần biết máy chủ nhận ra người ấy bằng cách nào.","Tôi đã bỏ tờ giấy ghi tên tự khai. Ca gác tối nay yên hơn rồi."],
  ["Hạ kiểm thử",10,"Chìa khóa của tớ mở được cả ngăn bên cạnh. Cậu thử chặn lối đó xem.","Ổ khóa đã khớp. Tớ chỉ còn mở được đúng ngăn của mình."]
 ]],
 ["Tiếng chuông thứ hai","Một lần chuyển tiền làm chuông két reo hai lần. Armarouge giữ cửa để cả đội tìm nguyên nhân.",
  "Tiền chỉ rời ví một lần. Tiếng chuông thứ hai là bản tin bị gửi lại, giờ đã được lọc.",[
  ["Mai thủ quỹ",12,"Hai cột sổ phải cân đến đồng cuối. Em ghi thử cả hai vế cho chị xem nhé.","Chị cộng lại rồi, tổng hai vế bằng không."],
  ["Hiếu sửa két",14,"Nếu cầu dao sập giữa lúc trừ tiền và cộng tiền thì sao? Mình thử trước giờ mở cửa nhé.","Mình đã thấy cả giao dịch quay về trạng thái trước khi cúp điện."],
  ["Bác Tư",15,"Tờ biên nhận bị ướt mất một dòng. Cháu lần theo sổ và số dư giúp bác.","Dòng bị nhòe đã có chỗ đối chiếu. Bác cất hai bản ở hai ngăn rồi."],
  ["Diệp trực đêm",17,"Bên kia đã nhận tiền mà máy của tớ vẫn im. Gửi lại liệu có bị trừ thêm lần nữa?","Lần thử lại trả đúng kết quả cũ. Tớ có thể báo tin cho khách rồi."],
  ["Vũ kéo chuông",22,"Bản tin cũ lại trượt xuống máng. Cậu giúp tớ tách những bản trùng ra nhé.","Chuông chỉ reo một lần. Nghe rõ cả tiếng mưa trên mái."]
 ]],
 ["Dấu chân trên tuyết","Ceruledge lần theo dấu chân bị đánh dấu đáng ngờ. Có cả dấu giày của người giao thuốc.",
  "Người giao thuốc qua trạm an toàn. Nhóm giữ lại những ca khó để kiểm tra trong đợt sau.",[
  ["Phương ghi số",24,"Cuốn sổ tuyết dài hàng nghìn dòng. Mình học cách đọc nó bằng Python đi.","Tớ tìm được giờ người giao thuốc qua đây rồi."],
  ["Sơn dẫn đường",26,"Bản đồ sáng nay có dấu chân tận ngày mai. Tách các ngày ra trước khi luyện máy nhé.","Đường cũ và đường mới đã tách riêng, chẳng ai được xem trước đáp án."],
  ["Dì Dung",28,"Dì chỉ kịp kiểm tra vài túi hàng mỗi giờ. Giúp dì chọn giới hạn vừa sức.","Sổ trực đã vừa một ca, còn đủ giờ để dì uống trà."],
  ["Mây phân tích",31,"Có bao nhiêu người bị giữ nhầm, bao nhiêu dấu vết bị bỏ qua? Mình xem từng nhóm nhé.","Tớ thấy dấu giày ấy thường xuất hiện cùng chuyến hàng sớm. Để tớ hỏi lại."],
  ["Khôi giữ mẫu",35,"Hộp niêm phong này dành cho lần đánh giá cuối. Đừng dùng mẫu trong hộp để luyện nhé.","Tớ ghi kết quả vào nhật ký, kể cả những trường hợp máy đoán sai."]
 ]],
 ["Hai ngọn hải đăng","Hai tháp nhận cùng một chuyến tàu nhưng phát hai màu đèn khác nhau.",
  "Đèn trên hai tháp cùng chuyển màu. Đội trực đã có phương án dự phòng cho đêm sương mù.",[
  ["Nga vẽ sơ đồ",36,"Tháp tây đọc nhầm thứ tự các cột. Giúp mình đánh dấu tên, kiểu và vị trí nhé.","Các đầu dây đã vào đúng ổ. Tớ để sơ đồ cạnh máy."],
  ["Lâm trực tháp",39,"Tôi cần cùng một phép đo từ máy Java và Python trước khi cho tàu đi.","Hai kết quả nằm trong ngưỡng cho phép. Tôi đã kéo cờ."],
  ["Kỳ đưa tin",43,"Nếu máy chấm điểm tắt giữa biển thì ai nhận ca? Giúp tớ diễn tập một lần.","Tớ biết chuyển hồ sơ cần kiểm tra sang đâu khi đèn tắt rồi."],
  ["Cô San",47,"Gió đổi chiều ngay lúc thay máy. Cháu tập chuyển về bản cũ với cô nhé.","Máy cũ đã chạy lại. Cô giữ sẵn chìa khóa trong phòng trực."]
 ]],
 ["Lò rèn quá nhiệt","Mỗi khi phà cập bến, lò giáp đỏ rực mà hàng người chờ vẫn dài thêm.",
  "Giờ cao điểm đã qua. Tấm bảng ở lò ghi cả phép đo và những thử nghiệm không hiệu quả.",[
  ["Chú Đức",48,"Trước khi thay bễ, cháu ghi rõ lúc nào hàng dài và cần đo gì nhé.","Có sổ đo thế này thì ca sau đối chiếu được rồi."],
  ["Bảo coi bến",49,"Khách vẫn đến dù máy chậm. Mình thử cho khách tới đều xem hàng dài đến đâu.","Tớ đã nhìn thấy những phút đông nhất mà lần đo cũ bỏ lỡ."],
  ["Trúc thợ rèn",52,"Búa, lò hay xe chở than đang làm chúng ta chậm lại? Tìm chỗ phải chờ lâu nhất đi.","Tớ khoanh đúng đoạn phải chờ rồi. Chưa cần mua thêm búa."],
  ["Nhi ghi nhiệt",53,"Thay cả quạt lẫn bễ thì làm sao biết thứ gì có ích? Mình thử từng món thôi.","Hai cột trước và sau giờ chỉ khác nhau một thay đổi."]
 ]],
 ["Bản phát hành đầu tiên","Trong đại sảnh có một chiếc ghế trống dành cho người có thể đưa PayAI về bến an toàn.",
  "Hội đồng đóng dấu v1.0. Chiếc ghế trống đã có tên Hoàng. Ngoài sân, cả đội đang chờ chuyến phà về nhà.",[
  ["Thầy Hải",60,"Máy ở đây trống trơn. Con đóng gói dịch vụ để thầy chạy lại từ đầu nhé.","Thầy mở được gói trên máy sạch rồi. Buổi diễn có thể bắt đầu."],
  ["Thư thủ kho",62,"Tớ có bản sao lưu. Cậu thử phục hồi ở kho trống để biết nó dùng được nhé.","Tớ đã đối chiếu dữ liệu sau khi mở kho. Giờ mới yên tâm."],
  ["Đạt đạo diễn",65,"Khán giả chỉ ngồi lại vài phút. Cho họ thấy một giao dịch đi hết hành trình đi.","Đoạn phim đã tới phòng chiếu. Tớ thích nhất cảnh xử lý sự cố."],
  ["Uyên phản biện",69,"Nếu lượng giao dịch tăng gấp mười, cậu sẽ đo gì trước? Tập giải thích với mình nhé.","Tớ ghi lại được cả quyết định lẫn cái giá phải trả. Hẹn ở hội trường."],
  ["Giáo sư An",71,"Ta giữ chiếc vé cuối cùng. Con đã sẵn sàng bảo vệ phiên bản đầu tiên chưa?","Thầy trả lại vé cho con. Đến lượt con kể câu chuyện PayAI cho khóa sau."]
 ]]
];
