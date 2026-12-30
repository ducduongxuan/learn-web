/* Giảng thêm: Scrum 16–21 */
M('scrum-16', {
  s: [`Product Backlog: danh sách có thứ tự, luôn thay đổi, là nguồn việc duy nhất.`, `<b>Product Goal</b> là cam kết của Product Backlog, là đích dài hạn.`, `Mỗi thời điểm chỉ theo một Product Goal; đạt hoặc bỏ rồi mới nhận cái mới.`],
  x: [
    [`Vì sao chỉ một nguồn việc?`, `Nếu có thêm “danh sách riêng của sếp” hay “sổ lỗi” ngoài Product Backlog, không ai còn thấy bức tranh thật. Nhóm sẽ làm việc ngầm và Product Owner không cân nhắc được. Gom về một chỗ thì việc nào cũng phải cạnh tranh công bằng về giá trị.`],
    [`“Emergent” nghĩa là gì trong thực tế?`, `Lúc đầu bạn chỉ viết vài ý lớn. Sau mỗi Sprint, bạn học được thêm và danh sách rõ dần: thêm việc mới, bỏ việc không còn đáng làm. Product Backlog không bao giờ “hoàn chỉnh” chừng nào sản phẩm còn sống.`],
    [`Ba tầng mục tiêu`, `Product Goal: “Khách nhỏ lẻ tự quản lý toàn bộ đơn hàng”. Sprint Goal: “Khách tự hủy được đơn”. Hạng mục: “Nút hủy trên trang chi tiết đơn”. Mỗi tầng trả lời “vì sao” cho tầng dưới.`]
  ]
});
M('scrum-17', {
  s: [`Refinement là hoạt động <b>liên tục</b>, không phải sự kiện chính thức, không có timebox.`, `Hạng mục sẵn sàng khi nhóm có thể đưa nó tới Done trong một Sprint.`, `Developers ước lượng; Product Owner giúp họ hiểu hạng mục và chọn phương án đánh đổi.`, `User story và story point là tùy chọn.`],
  x: [
    [`Vì sao không làm rõ hết ngay từ đầu?`, `Việc ở cuối danh sách có thể sáu tháng nữa mới làm, hoặc không bao giờ làm. Bỏ công mô tả chi tiết cho nó là lãng phí. Vì vậy việc ở trên cùng thì nhỏ và rõ, việc ở dưới thì to và mờ. Giống chuyến đi xa: ngày mai cần biết giờ tàu, tuần sau chỉ cần biết đi tỉnh nào.`],
    [`Cách chia nhỏ tốt`, `Chia theo lát mỏng mà mỗi lát người dùng vẫn dùng được: “trả bằng thẻ”, rồi “trả bằng ví điện tử”. Tránh chia theo tầng kỹ thuật như “làm cơ sở dữ liệu”, rồi “làm giao diện”, vì từng phần riêng lẻ không dùng được.`],
    [`Bẫy đề`, `Câu hỏi về thời lượng refinement: Scrum Guide 2020 không đưa con số nào. Con số 10% năng lực của nhóm thuộc bản cũ.`]
  ]
});
M('scrum-18', {
  s: [`Sprint Backlog = Sprint Goal (why) + hạng mục được chọn (what) + kế hoạch (how).`, `Do Developers lập và cập nhật suốt Sprint.`, `Sprint Goal tốt nói về <b>kết quả</b>, để ngỏ cách làm.`],
  x: [
    [`Mục tiêu tốt cứu nhóm khi có biến cố`, `Giữa Sprint, một phần việc khó hơn dự kiến gấp đôi. Nếu mục tiêu là “làm xong 12 hạng mục”, nhóm coi như thất bại. Nếu mục tiêu là “khách mới tự mở được tài khoản”, nhóm có thể đổi cách làm mà vẫn đạt. Mục tiêu cố định, con đường linh hoạt.`],
    [`Ai được thêm việc vào Sprint Backlog?`, `Chỉ Developers, vì đó là kế hoạch của họ. Khi phát hiện việc cần làm thêm để đạt mục tiêu, họ tự thêm vào. Khi thấy một việc trong kế hoạch là thừa, họ bỏ đi; còn muốn bớt cả hạng mục đã chọn thì thương lượng với Product Owner. Người khác muốn thêm thì phải trao đổi, không tự ghi vào.`],
    [`Cách thử một Sprint Goal`, `Hỏi: “Nếu chỉ đạt đúng điều này, Sprint có đáng không?”. Nếu câu trả lời là có thì mục tiêu tốt. Nếu phải ghép ba câu bằng chữ “và”, có lẽ đó là danh sách việc.`]
  ]
});
M('scrum-19', {
  s: [`Increment ra đời ngay khi một hạng mục đạt Definition of Done.`, `Phải <b>dùng được</b>, nhưng không bắt buộc phát hành mỗi Sprint.`, `Một Sprint có thể có nhiều Increment, và có thể giao trước Sprint Review.`, `Việc chưa đạt DoD không thuộc Increment.`],
  x: [
    [`Dùng được khác đã phát hành`, `Hãy nghĩ tới tiệm bánh. Bánh nướng chín, đóng gói, có thể bán ngay: đó là dùng được. Chủ tiệm quyết để mai mới bày ra vì mai là lễ: đó là quyết định kinh doanh. Điều quan trọng là khi muốn bán, không phải nướng thêm phút nào.`],
    [`Vì sao phải cộng dồn?`, `Tính năng mới chạy tốt một mình nhưng làm hỏng tính năng cũ thì sản phẩm tệ hơn trước. Vì vậy mỗi Increment phải được kiểm tra cùng tất cả phần đã có. Đây là lý do việc tích hợp và kiểm thử nằm trong Sprint, không để dồn về sau.`],
    [`Lỗi suy nghĩ thường gặp`, `“Sprint này ta chỉ làm thiết kế, Sprint sau mới lập trình.” Cuối Sprint đầu không có gì dùng được, nên không học được gì từ người dùng. Hãy cắt nhỏ để ngay Sprint đầu đã có một lát mỏng chạy được.`]
  ]
});
M('scrum-20', {
  s: [`DoD là mô tả chung về “thế nào là xong”, áp dụng cho mọi hạng mục.`, `Tiêu chí chấp nhận thì riêng cho từng hạng mục.`, `Chuẩn của tổ chức là mức tối thiểu; nhóm có thể khắt khe hơn.`, `Nhiều nhóm chung sản phẩm thì chung một DoD.`],
  x: [
    [`Chuyện gì xảy ra khi không có DoD?`, `Lập trình viên nói “xong” nghĩa là đã viết mã. Người kiểm thử hiểu “xong” là đã thử hết. Product Owner hiểu “xong” là khách dùng được ngày mai. Ba người dùng cùng một từ cho ba thực trạng khác nhau, và kế hoạch vỡ. DoD buộc cả ba hiểu giống nhau, nên nó là công cụ <b>minh bạch</b>.`],
    [`Phân biệt nhanh`, `Hỏi: “Điều này có đúng cho mọi hạng mục không?”. “Mọi thay đổi mã đã được rà soát” áp dụng chung nên nhóm phần mềm thường đưa vào DoD. “Khóa tài khoản sau ba lần sai mật khẩu” chỉ đúng cho màn hình đăng nhập nên là tiêu chí chấp nhận.`],
    [`Áp lực kịp hạn`, `Khi trễ, có người đề nghị “tạm bỏ kiểm thử, Sprint sau làm bù”. Đừng chọn đáp án đó. Hạng mục chưa đạt DoD thì chưa xong, hãy đưa lại vào Product Backlog và nói rõ tình trạng.`]
  ]
});
M('scrum-21', {
  s: [`Product Backlog → Product Goal; Sprint Backlog → Sprint Goal; Increment → Definition of Done.`, `Cam kết giúp đo tiến độ và giữ tập trung.`, `“Dùng được” là bắt buộc, “đã phát hành” thì không.`],
  x: [[`Một mẹo ghép cặp`, `Mỗi tạo tác là một câu trả lời, mỗi cam kết là thước đo của câu trả lời đó. Product Backlog: “Ta sẽ làm gì?”, đo bằng “có tiến gần Product Goal không?”. Sprint Backlog: “Hai tuần này làm gì?”, đo bằng Sprint Goal. Increment: “Đã có gì?”, đo bằng DoD. Nếu sai câu ghép cặp, hãy đọc to ba cặp này một lần mỗi ngày trong ba ngày.`]]
});
