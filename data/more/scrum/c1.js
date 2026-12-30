/* Giảng thêm: Scrum 01–08. s = ý chính, x = giảng kỹ */
M('scrum-01', {
  s: [`Scrum là <b>khung làm việc</b>: chỉ quy định phần cốt lõi, còn cách làm cụ thể do nhóm tự chọn.`, `Scrum hợp với <b>vấn đề phức tạp</b>, nơi chưa ai biết trước lời giải.`, `Bộ khung gồm 3 trụ cột, 5 giá trị, 3 trách nhiệm, 5 sự kiện, 3 tạo tác kèm 3 cam kết.`, `Bỏ bớt một phần của khung thì kết quả không còn là Scrum.`],
  x: [
    [`Vì sao cần Scrum?`, `Hãy so hai việc: lắp tủ theo tờ hướng dẫn và làm một ứng dụng chưa ai từng làm. Việc đầu chỉ cần làm đúng từng bước. Việc sau thì lập kế hoạch kỹ đến đâu cũng có chỗ sai, vì bạn chưa biết người dùng thật sự cần gì.`, `Scrum giải bài toán thứ hai bằng cách chia việc thành những đoạn ngắn. Mỗi đoạn làm ra một thứ dùng được, đem cho người ta xem, rồi dựa vào phản ứng thật để quyết định đoạn tiếp theo.`],
    [`Khung làm việc khác phương pháp luận ở đâu?`, `Nhiều phương pháp luận hướng dẫn khá chi tiết cách làm. Khung làm việc giống luật bóng đá: có số người, thời gian, cách tính bàn thắng, nhưng không bảo bạn phải đá chiến thuật nào. Scrum nói phải có Daily Scrum 15 phút, nhưng không nói trong 15 phút đó phải hỏi câu gì.`, `Vì vậy, các câu có ý “Scrum bắt buộc dùng user story” hay “Scrum quy định cách kiểm thử” đều sai: đó là chiến thuật, không phải luật.`]
  ]
});
M('scrum-02', {
  s: [`<b>Empiricism</b>: quyết định dựa trên điều đã thấy, không dựa trên phỏng đoán.`, `Ba trụ cột nối thành chuỗi: thấy đúng (Transparency), soi kỹ (Inspection), sửa sớm (Adaptation).`, `Transparency là nền. Thông tin sai thì kiểm tra và điều chỉnh đều sai theo.`, `Kiểm tra mà không sẵn sàng điều chỉnh khi cần thì vô nghĩa.`],
  x: [
    [`Hình dung bằng việc lái xe`, `Kính chắn gió sạch là <b>minh bạch</b>. Mắt nhìn đường liên tục là <b>kiểm tra</b>. Tay chỉnh vô lăng là <b>thích ứng</b>. Kính bẩn thì nhìn kỹ mấy cũng lệch. Nhìn thấy ổ gà mà không đánh lái thì nhìn cũng bằng không.`],
    [`Ba trụ cột nằm ở đâu trong Scrum?`, `Ba tạo tác tạo ra minh bạch: ai cũng thấy việc còn lại, việc đang làm và phần đã xong. Năm sự kiện tạo ra dịp để kiểm tra và thích ứng. Vì thế khi bỏ một sự kiện, nhóm không chỉ bớt một cuộc họp mà mất một cơ hội phát hiện sai lệch.`],
    [`Áp vào câu hỏi thi`, `Một nhóm báo “đã xong” nhưng giấu việc chưa làm bước kiểm thử mà Definition of Done yêu cầu. Trụ cột bị hỏng đầu tiên là Transparency, vì người nghe tưởng đã dùng được. Product Owner dựa vào đó hứa với khách, và quyết định sai bắt đầu từ thông tin sai.`]
  ]
});
M('scrum-03', {
  s: [`Năm giá trị: Commitment, Focus, Openness, Respect, Courage.`, `Commitment là cam kết với <b>mục tiêu</b>, không phải hứa làm hết mọi hạng mục.`, `Giá trị là phần “con người” giúp ba trụ cột hoạt động và tạo lòng tin.`],
  x: [
    [`Vì sao một khung làm việc lại nói đến giá trị?`, `Ba trụ cột cần sự thật, mà sự thật đôi khi khó nói. Người đang chậm việc phải thấy an toàn mới dám nói ra (cởi mở, can đảm). Người nghe phải không chê bai (tôn trọng). Thiếu những điều đó, buổi họp vẫn diễn ra đủ nhưng ai cũng nói “mọi thứ ổn”.`],
    [`Phân biệt hai giá trị hay nhầm`, `<b>Openness</b> là sẵn lòng cho người khác thấy tình trạng thật. <b>Courage</b> là dám làm điều đúng khi nó khó chịu. Nói “tôi đang kẹt” nghiêng về cởi mở. Từ chối sếp khi bị ép bỏ kiểm thử nghiêng về can đảm.`, `<b>Focus</b> thường bị vi phạm khi có người nhận thêm việc ngoài Sprint, dù việc đó tốt.`]
  ]
});
M('scrum-04', {
  s: [`Scrum Team thường từ 10 người trở xuống, tính cả Product Owner và Scrum Master.`, `<b>Đa năng</b> là đặc điểm của cả nhóm, không phải của từng người.`, `<b>Tự quản</b>: nhóm tự quyết ai làm gì, khi nào và làm thế nào.`, `Quá đông thì tách nhóm, nhưng vẫn chung sản phẩm, mục tiêu, Product Backlog và Product Owner.`],
  x: [
    [`Vì sao nhóm phải nhỏ?`, `Mỗi người thêm vào là thêm nhiều đường trao đổi. Nhóm 5 người có 10 cặp cần hiểu nhau, nhóm 10 người có 45 cặp. Đông quá thì thời gian họp tăng nhanh hơn lượng việc làm được.`],
    [`Đa năng để làm gì?`, `Để nhóm tự làm xong một phần dùng được mà không phải chờ. Nếu nhóm thiếu người kiểm thử và phải gửi sang phòng khác, việc sẽ nằm chờ và cuối Sprint chưa có gì dùng được.`],
    [`Vì sao bỏ “Development Team”?`, `Khi có nhóm con, dễ sinh ra tâm lý “bên làm” và “bên yêu cầu”. Bản 2020 gộp lại thành một nhóm cùng chịu trách nhiệm về giá trị. Gặp đáp án dùng cụm Development Team như một nhóm riêng, hãy nghĩ ngay tới bản cũ.`]
  ]
});
M('scrum-05', {
  s: [`Developers là mọi người trực tiếp tạo ra Increment, không riêng lập trình viên.`, `Bốn việc: lập Sprint Backlog, giữ chất lượng theo DoD, chỉnh kế hoạch mỗi ngày, giữ trách nhiệm với nhau.`, `Developers quyết <b>làm bao nhiêu</b> và <b>làm thế nào</b>.`, `Người làm là người ước lượng.`],
  x: [
    [`Nguyên tắc phía sau: ai gần việc nhất thì quyết việc đó`, `Người trực tiếp làm hiểu rõ nhất việc khó tới đâu. Nếu người khác ấn định số lượng, con số đó là mong muốn chứ không phải dự báo. Áp lực đó dễ khiến nhóm cắt chất lượng cho kịp, và cái giá xuất hiện ở các Sprint sau.`],
    [`Product Owner có mất tiếng nói không?`, `Không. Product Owner nói điều gì đáng làm trước và trao đổi để làm rõ phạm vi. Hãy nhớ như khi đi ăn: khách chọn món và thứ tự món, còn bếp quyết nấu thế nào và một lúc nấu được mấy món.`],
    [`Bẫy trong đề`, `Đáp án nói Scrum Master phân việc, hoặc trưởng nhóm kỹ thuật quyết thay, là sai. Scrum không đặt chức danh riêng cho Developers, và trong Scrum Team không có nhóm con hay cấp bậc.`]
  ]
});
M('scrum-06', {
  s: [`Product Owner chịu trách nhiệm <b>tối đa hóa giá trị</b> của sản phẩm.`, `Là một người, không phải một ủy ban.`, `Có thể nhờ người khác viết hạng mục, nhưng vẫn là người chịu trách nhiệm.`, `Muốn đổi thứ tự Product Backlog thì phải thuyết phục Product Owner.`],
  x: [
    [`Vì sao chỉ một người?`, `Khi ba trưởng phòng cùng có quyền xếp thứ tự, việc nào cũng thành “gấp nhất”. Nhóm nhận tín hiệu trái ngược và làm dở nhiều thứ. Một người quyết giúp có một câu trả lời rõ, dù người đó vẫn phải lắng nghe tất cả.`],
    [`Làm và chịu trách nhiệm là hai chuyện khác nhau`, `Product Owner có thể để chuyên viên phân tích viết mô tả hạng mục. Nếu hạng mục viết sai và nhóm làm nhầm thứ, người trả lời cho hậu quả vẫn là Product Owner. Đề hay dùng chữ <b>accountable</b> để kiểm tra điểm này.`],
    [`Gặp tình huống sếp chen ngang`, `Giám đốc yêu cầu Developers làm ngay một tính năng. Cách đúng là đưa yêu cầu tới Product Owner để cân nhắc với các việc khác. Developers không tự nhận, Scrum Master không tự duyệt.`]
  ]
});
M('scrum-07', {
  s: [`Scrum Master chịu trách nhiệm về <b>hiệu quả của Scrum Team</b> và việc áp dụng Scrum đúng.`, `Phục vụ ba bên: Scrum Team, Product Owner, tổ chức.`, `Cách làm chính là dạy, hỏi, điều phối, gỡ trở ngại; không giao việc, không quyết thay.`],
  x: [
    [`Lãnh đạo mà không ra lệnh thì lãnh đạo thế nào?`, `Giống huấn luyện viên thể thao: không vào sân đá thay, nhưng đội chơi tốt hơn nhờ người đó. Nếu Scrum Master giải hộ mọi vấn đề, nhóm sẽ quen chờ. Hôm Scrum Master vắng, nhóm đứng lại. Mục tiêu là nhóm ngày càng ít cần tới sự can thiệp.`],
    [`Khi nào nên can thiệp mạnh hơn?`, `Khi nhóm chưa biết luật thì <b>dạy</b>. Khi trở ngại nằm ngoài tầm của nhóm, ví dụ quy trình duyệt của công ty mất hai tuần, thì Scrum Master làm việc với tổ chức để gỡ. Còn khi nhóm tranh luận về thiết kế, chỉ cần giúp cuộc trao đổi đi đúng hướng.`],
    [`Cách chọn đáp án`, `Đọc động từ đầu câu. <i>Coach, facilitate, help, teach</i> thường đúng. <i>Assign, decide, approve, report</i> thường sai, vì chúng lấy đi quyền tự quản của nhóm.`]
  ]
});
M('scrum-08', {
  s: [`Hỏi “ai quyết?”: thứ tự việc là Product Owner; số lượng và cách làm là Developers; hiệu quả nhóm là Scrum Master.`, `Hỏi “cái gì hỏng trước?”: thường là Transparency.`, `Scrum là khung làm việc, không phải phương pháp luận, và không chỉ dành cho phần mềm.`],
  x: [[`Đọc lại bài làm thế nào cho có ích?`, `Với mỗi câu sai, tự xếp nó vào một trong ba nhóm: <b>chưa nhớ</b> luật, <b>nhầm vai trò</b>, hay <b>đọc sót từ</b> như “only”, “must”. Chưa nhớ thì mở lại bài gốc. Nhầm vai trò thì viết ra giấy ba cột việc của ba trách nhiệm. Đọc sót thì chậm lại ở câu hỏi, không cần học thêm.`]]
});
