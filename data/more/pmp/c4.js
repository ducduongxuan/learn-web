/* Giảng thêm: PMP 28–36 */
M('pmp-28', {
  s: [`Project management plan gom các kế hoạch thành phần và baseline.`, `Sửa kế hoạch hoặc baseline thì qua kiểm soát thay đổi; tài liệu như risk register thì cập nhật thường xuyên.`, `Rolling wave: phần gần chi tiết, phần xa để thô.`],
  x: [
    [`Vì sao cần tích hợp?`, `Từng kế hoạch riêng có thể đúng mà ghép lại vẫn sai. Kế hoạch tiến độ cho đội lắp đặt làm từ tháng 5, kế hoạch mua sắm lại ghi thiết bị về tháng 6. Tích hợp là đặt các kế hoạch cạnh nhau để tìm những chỗ vênh như vậy trước khi nó thành sự cố.`],
    [`Baseline để làm gì?`, `Giống cân nặng ngày đầu tập thể dục. Không có số ban đầu thì tháng sau không biết mình giảm hay tăng. Vì là mốc so sánh nên không được sửa tùy tiện cho khớp thực tế; muốn sửa phải có quyết định chính thức.`],
    [`Cách trả lời nhanh “có cần kiểm soát thay đổi không?”`, `Thay đổi có làm khác điều đã được phê duyệt không? Thêm một dòng vào sổ rủi ro: không. Dời ngày bàn giao trong baseline: có.`]
  ]
});
M('pmp-29', {
  s: [`Thu thập yêu cầu → scope statement → WBS → các bên đồng ý.`, `WBS chia theo <b>sản phẩm bàn giao</b>, không theo hành động.`, `Quy tắc 100%: các nhánh con cộng lại đúng bằng nhánh cha.`, `Scope baseline = scope statement + WBS + WBS dictionary.`],
  x: [
    [`WBS khác danh sách việc`, `WBS của một đám cưới gồm: tiệc, trang phục, thiệp, ảnh. Đó là những thứ phải có. “Gọi nhà hàng, thử món, đặt cọc” là hoạt động, được tách ra từ gói công việc khi lập tiến độ. Chia theo thứ phải có giúp thấy ngay mình quên gì.`],
    [`Ghi rõ cả điều không làm`, `Nhiều tranh cãi bắt đầu bằng “tôi tưởng có cả phần đó”. Câu “dự án không gồm đào tạo người dùng ở chi nhánh” trong scope statement tránh được một cuộc họp căng thẳng ở cuối dự án.`],
    [`Chọn cách thu thập yêu cầu`, `Người dùng không diễn tả được mình làm gì: quan sát. Nhiều phòng ban mâu thuẫn: hội thảo chung. Hàng nghìn người: khảo sát. Khách chưa hình dung ra sản phẩm: làm nguyên mẫu cho họ thử.`]
  ]
});
M('pmp-30', {
  s: [`Control quality: nhóm hỏi “làm đúng không?”. Validate scope: khách hỏi “có nhận không?”.`, `Thường kiểm tra chất lượng <b>trước</b>, nghiệm thu <b>sau</b>.`, `Agile: phạm vi nằm trong backlog; review để nhận phản hồi, không phải cổng duyệt bắt buộc.`, `INVEST để kiểm tra một user story tốt.`],
  x: [
    [`Quán ăn và ba câu hỏi`, `Bếp trưởng nếm món trước khi bưng ra: <b>control quality</b>. Khách ăn và gật đầu: <b>validate scope</b>. Khách gọi thêm món mà không ai ghi vào hóa đơn, quản lý phát hiện: <b>control scope</b>. Đưa món chưa nếm cho khách rồi chờ khách chê là đảo ngược thứ tự.`],
    [`Khách không ký nghiệm thu`, `Trước hết hỏi rõ lý do và đối chiếu với tiêu chí chấp nhận. Nếu sản phẩm chưa đạt tiêu chí thì sửa. Nếu đã đạt nhưng khách muốn khác, đó là yêu cầu thay đổi. Phân biệt hai trường hợp này là trọng tâm của nhiều câu hỏi.`],
    [`Story quá to`, `“Là khách hàng, tôi muốn quản lý tài khoản” không ước lượng được. Chia thành đổi mật khẩu, đổi địa chỉ, xem lịch sử. Mỗi phần nhỏ, kiểm thử được và tự nó có ích.`]
  ]
});
M('pmp-31', {
  s: [`NPV, IRR, BCR lớn thì tốt; thời gian hoàn vốn ngắn thì tốt. NPV và IRR trái nhau thì thường theo NPV.`, `So theo NPV thì không xét thêm số năm, vì tiền đã quy về hiện tại.`, `Sunk cost không được đưa vào quyết định đi tiếp hay dừng.`, `Lợi ích thường tới sau khi đóng dự án nên phải có người theo dõi.`],
  x: [
    [`Vì sao tiền tương lai phải quy về hiện tại?`, `100 triệu hôm nay gửi ngân hàng sẽ hơn 100 triệu sau ba năm. Vì vậy 100 triệu nhận sau ba năm có giá trị hôm nay thấp hơn. NPV quy cả tiền thu lẫn tiền chi về hôm nay rồi lấy thu trừ chi. NPV dương nghĩa là dự án tạo thêm giá trị.`],
    [`Sunk cost và vé xem phim`, `Bạn mua vé 100 nghìn, xem nửa tiếng thấy quá dở. Ở lại hay về, 100 nghìn cũng đã mất. Câu hỏi đúng là một tiếng rưỡi tới dùng vào đâu có ích hơn. Dự án đã tiêu 3 tỷ cũng vậy: chỉ so chi phí <b>còn phải bỏ ra</b> với lợi ích sẽ nhận.`],
    [`Opportunity cost`, `Chọn dự án A có NPV 500 thay vì B có NPV 300 thì chi phí cơ hội là 300, tức giá trị của thứ bị bỏ. Đáp án gài thường là hiệu số 200.`]
  ]
});
M('pmp-32', {
  s: [`MoSCoW: Must, Should, Could, Won't (lần này).`, `WSJF = chi phí trì hoãn ÷ quy mô; số lớn làm trước.`, `MVP để <b>học</b>; MBI để mang lại giá trị khi đã hiểu nhu cầu.`],
  x: [
    [`WSJF bằng ví dụ siêu thị`, `Hai người xếp hàng: một người mua một chai nước, một người đẩy xe đầy. Cho người mua ít đi trước thì tổng thời gian chờ giảm nhiều. WSJF cũng thế: việc nhỏ mà trì hoãn gây thiệt hại lớn thì làm trước. Việc A trì hoãn mất 20, quy mô 5, ra 4. Việc B mất 30, quy mô 10, ra 3. A đi trước dù B “quan trọng” hơn.`],
    [`MVP không phải bản làm dở`, `Muốn kiểm chứng người ta có cần đi lại nhanh không, hãy đưa họ chiếc ván trượt, đừng đưa một cái bánh xe hơi. Ván trượt đơn sơ nhưng đi được, nên cho bạn phản hồi thật.`],
    [`Ai xếp ưu tiên?`, `Product owner quyết, dựa trên giá trị và ý kiến các bên. Khi mọi việc đều bị gọi là Must, hãy hỏi: “Nếu thiếu việc này, ta có hoãn ngày ra mắt không?”. Không hoãn thì nó không phải Must.`]
  ]
});
M('pmp-33', {
  s: [`Analogous nhanh, thô; parametric dùng định mức từ số liệu cũ; bottom-up chính xác, tốn công.`, `PERT = (O + 4M + P) ÷ 6.`, `Mandatory không đổi được; discretionary đổi được.`, `Lag là phải chờ, lead là được làm chồng.`],
  x: [
    [`Vì sao PERT nhân M với 4?`, `Vì trường hợp thường gặp đáng tin hơn hai đầu cực đoan. Với O = 4, M = 6, P = 14: PERT cho (4 + 24 + 14) ÷ 6 = 7 ngày, lệch khỏi 6 vì rủi ro kéo dài lớn hơn cơ hội xong sớm. Trung bình thường là 8 ngày, bị số 14 kéo mạnh hơn.`],
    [`Chọn kỹ thuật theo thông tin đang có`, `Sếp hỏi trong thang máy “khoảng bao lâu?”: so với dự án tương tự. Biết sơn 1 mét vuông mất 10 phút và có 300 mét vuông: tham số. Đã có WBS chi tiết và cần con số để ký hợp đồng: cộng từ dưới lên.`],
    [`Phụ thuộc nào nới được?`, `Mái đặt trực tiếp lên tường chịu lực thì phải làm sau tường: bắt buộc. Sơn xong mới lắp tủ vì nhóm quen thế: tùy chọn. Khi cần rút ngắn tiến độ, xem các phụ thuộc tùy chọn trước, vì đổi chúng không vi phạm quy luật nào.`]
  ]
});
M('pmp-34', {
  s: [`Đường găng là đường <b>dài nhất</b>, quyết định ngày xong sớm nhất.`, `Việc trên đường găng thường có float bằng 0.`, `Float: được trễ bao nhiêu mà chưa ảnh hưởng ngày kết thúc.`, `Đường găng có thể đổi khi có việc bị trễ.`],
  x: [
    [`Vì sao dài nhất lại là sớm nhất?`, `Nấu bữa tối: cơm mất 40 phút, canh 20 phút, làm song song. Bữa ăn không thể xong trước 40 phút, dù canh xong sớm. Nhánh dài nhất quyết định. Canh có 20 phút dư, đó là float.`],
    [`Tính trên sơ đồ trong bài`, `Đường A–B–D–E dài 14 ngày, A–C–E dài 11 ngày. C được trễ 14 − 11 = 3 ngày. Nếu C trễ 2 ngày, dự án không trễ. Nếu C trễ 5 ngày, đường A–C–E thành 16 ngày và trở thành đường găng mới, dự án trễ 2 ngày, không phải 5.`],
    [`Khi có việc bị trễ, làm gì trước?`, `Xem việc đó có nằm trên đường găng không và còn bao nhiêu float. Còn float thì theo dõi. Hết float thì mới tính tới cách rút ngắn.`]
  ]
});
M('pmp-35', {
  s: [`Crashing: thêm nguồn lực, tăng chi phí. Fast tracking: làm song song, tăng rủi ro.`, `Chỉ rút việc trên <b>đường găng</b>.`, `Leveling có thể lùi ngày kết thúc; smoothing thì không.`, `Số vòng lặp = điểm còn lại ÷ velocity, làm tròn lên.`],
  x: [
    [`Chọn cách nào?`, `Đọc xem đề cho phép hy sinh cái gì. “Còn ngân sách” thì nghĩ tới crashing, nếu thêm người thật sự làm nhanh hơn. “Không có thêm tiền” thì nghĩ tới fast tracking, nếu các việc làm chồng được. “Không chấp nhận thêm rủi ro” thì loại fast tracking. Nếu đề không nói, hãy bàn phương án với nhà tài trợ.`],
    [`Crashing: rút việc rẻ nhất trên đường găng`, `Việc B rút một ngày tốn 5 triệu, D tốn 3 triệu, C tốn 1 triệu nhưng C không nằm trên đường găng. Chọn D. Rút C chỉ làm C chờ lâu hơn. Rút xong phải kiểm tra lại, vì đường khác có thể đã thành đường găng.`],
    [`Thêm người không phải lúc nào cũng nhanh`, `Người mới cần được hướng dẫn, và người hướng dẫn chính là người đang bận nhất. Dự án đang trễ, thêm người muộn có thể trễ hơn.`],
    [`Dự báo agile`, `Còn 130 điểm, velocity trung bình 30: 130 ÷ 30 = 4,3, cần 5 vòng lặp. Nên trình bày thành khoảng, ví dụ 4–6 vòng, vì velocity dao động.`]
  ]
});
M('pmp-36', {
  s: [`Thuộc bốn công thức: PERT, float, BCR, số vòng lặp.`, `Kiểm tra chất lượng trước, nghiệm thu sau.`, `Rút ngắn tiến độ: nhìn đường găng đầu tiên.`],
  x: [[`Sai câu tính: tìm đúng loại lỗi`, `Có ba loại. <b>Sai công thức</b>: chép lại công thức kèm một ví dụ tự đặt. <b>Sai phép tính</b>: tập viết ra nháp, đừng nhẩm. <b>Tính đúng mà chọn sai</b>: bạn chưa trả lời điều được hỏi, ví dụ đề hỏi số kênh tăng thêm mà bạn chọn tổng số kênh. Loại thứ ba chỉ chữa được bằng cách đọc lại câu hỏi sau khi tính xong.`]]
});
