/* Giảng thêm: Scrum 09–15 */
M('scrum-09', {
  s: [`Sprint dài cố định, tối đa một tháng, nối tiếp nhau không có khoảng nghỉ.`, `Trong Sprint: không làm hại Sprint Goal, không giảm chất lượng.`, `Phạm vi vẫn được làm rõ và thương lượng lại với Product Owner.`, `Không có Sprint 0, hardening Sprint hay release Sprint.`],
  x: [
    [`Vì sao độ dài phải cố định?`, `Nhịp đều giúp nhóm biết sức mình. Nếu Sprint này hai tuần, Sprint sau ba tuần rưỡi vì “cố nốt cho xong”, số liệu không so được với nhau và vấn đề thật bị giấu đi. Hết giờ mà chưa xong là một thông tin quý: nhóm đã dự báo quá tay hoặc có trở ngại.`],
    [`Sprint ngắn giảm rủi ro ra sao?`, `Hãy nghĩ mỗi Sprint là một khoản đặt cược. Sprint một tháng thì mỗi tháng chỉ có một buổi Sprint Review. Sprint hai tuần thì có hai buổi, nên khả năng phát hiện sai sớm cao hơn và phần công sức chịu rủi ro nhỏ hơn.`],
    [`Đổi phạm vi khác với đổi mục tiêu`, `Sprint Goal là “khách tự mở được tài khoản”. Nhóm phát hiện xác minh qua điện thoại quá khó nên bàn với Product Owner chỉ làm qua email. Phạm vi giảm nhưng mục tiêu vẫn đạt, nên được phép. Còn nếu bỏ kiểm thử để kịp thì đó là giảm chất lượng, không được phép.`]
  ]
});
M('scrum-10', {
  s: [`Ba chủ đề theo thứ tự: <b>Why</b> (Sprint Goal), <b>What</b> (chọn hạng mục), <b>How</b> (kế hoạch).`, `Cả Scrum Team cùng xác định Sprint Goal; Developers chọn số lượng và cách làm.`, `Tối đa 8 giờ cho Sprint một tháng.`, `Lượng việc được chọn là dự báo, không phải lời hứa.`],
  x: [
    [`Vì sao phải hỏi “vì sao” trước?`, `Nếu bắt đầu bằng danh sách việc, nhóm sẽ có mười việc rời rạc. Khi có sự cố, không ai biết nên bỏ việc nào. Khi đã có mục tiêu, câu trả lời rõ ràng: giữ những việc cần cho mục tiêu, bàn lại phần còn lại.`],
    [`Dự báo dựa trên đâu?`, `Ba thứ: các Sprint trước làm được bao nhiêu, Sprint này có bao nhiêu người và ngày nghỉ, và tiêu chuẩn Done đòi hỏi những gì. Nhóm thường làm 30 điểm nhưng tuần này hai người nghỉ phép thì chọn 30 điểm là tự lừa mình.`],
    [`Không cần lên kế hoạch hết`, `Developers lên kế hoạch cho từng hạng mục được chọn để đạt Definition of Done, thường chia thành việc từ một ngày trở xuống. Kế hoạch chỉ cần đủ rõ để kiểm tra tiến độ ở Daily Scrum, rồi được bổ sung trong Sprint. Đáp án nói mọi công việc phải được phân công cho từng người trước khi kết thúc Sprint Planning là sai.`]
  ]
});
M('scrum-11', {
  s: [`Mục đích: soi tiến độ tới <b>Sprint Goal</b> và chỉnh Sprint Backlog.`, `15 phút, mỗi ngày làm việc, của Developers.`, `Developers tự chọn hình thức; ba câu hỏi không còn bắt buộc.`, `Không phải buổi báo cáo cho quản lý.`],
  x: [
    [`Khác nhau giữa báo cáo và lập kế hoạch`, `Trong buổi báo cáo, người nói nhìn về phía sếp và kể hôm qua làm gì. Trong Daily Scrum đúng nghĩa, mọi người nhìn vào mục tiêu và hỏi: “Theo tình hình này ta có tới đích không? Hôm nay đổi gì?”. Dấu hiệu tốt là sau buổi họp có người đổi việc để giúp người khác.`],
    [`Vấn đề kỹ thuật dài thì sao?`, `Nêu ra trong 15 phút, rồi những người liên quan ở lại bàn ngay sau đó. Người không liên quan không phải ngồi nghe.`],
    [`Scrum Master có phải có mặt không?`, `Không bắt buộc. Scrum Master chịu trách nhiệm để sự kiện diễn ra và nằm trong 15 phút, còn Developers tự điều hành. Nếu Scrum Master hoặc Product Owner đang trực tiếp làm hạng mục trong Sprint Backlog thì họ tham gia với tư cách Developer.`]
  ]
});
M('scrum-12', {
  s: [`Mục đích: xem kết quả Sprint và quyết định điều chỉnh tiếp theo.`, `Có Scrum Team và các bên liên quan chính; tối đa 4 giờ.`, `Đầu ra: Product Backlog có thể được cập nhật.`, `Không phải buổi xin duyệt, không phải cổng phát hành.`],
  x: [
    [`Vì sao gọi là buổi làm việc?`, `Nếu nhóm trình diễn xong rồi mọi người vỗ tay ra về, không ai học được gì. Giá trị nằm ở phần trao đổi: người dùng thử và nói chỗ nào vướng, bộ phận kinh doanh báo đối thủ vừa ra tính năng mới, rồi cả nhóm bàn nên làm gì tiếp.`],
    [`Hạng mục chưa Done`, `Không được phát hành, cũng không được đem trình bày ở Sprint Review, vì sẽ khiến người xem hiểu sai tiến độ. Nó quay về Product Backlog để Product Owner cân nhắc. Không có chuyện tính “xong 80%”, và nó cũng không tự động sang Sprint sau.`],
    [`Phát hành có phải đợi buổi này không?`, `Không. Increment đạt Done có thể được giao trước khi Sprint kết thúc. Sprint Review không phải cổng duyệt phát hành.`]
  ]
});
M('scrum-13', {
  s: [`Retrospective soi <b>cách làm việc</b>, Review soi <b>sản phẩm</b>.`, `Dành cho cả Scrum Team; tối đa 3 giờ; là sự kiện cuối của Sprint.`, `Cải tiến tác động lớn nhất được làm sớm nhất có thể.`, `Bản 2020: <b>có thể</b> đưa cải tiến vào Sprint Backlog, không bắt buộc.`],
  x: [
    [`Vì sao tách khỏi Sprint Review?`, `Hai buổi cần hai bầu không khí. Review cần các bên liên quan chính, có thể gồm khách và người dùng, để nghe ý kiến về sản phẩm. Retrospective cần sự riêng tư, để mọi người dám nói “tuần rồi chúng ta phối hợp kém”. Có người ngoài ngồi nghe, chuyện khó sẽ không được nói.`],
    [`Một buổi tốt kết thúc bằng gì?`, `Bằng một hai thay đổi cụ thể có thể thử ngay, không phải danh sách hai mươi điều than phiền. Ví dụ: “Từ mai, ai mở yêu cầu rà soát mã thì nhắn thẳng người rà soát”. Sprint sau nhìn lại xem có đỡ hơn không. Đó chính là vòng kiểm tra và thích ứng áp vào bản thân nhóm.`],
    [`Đừng quên Definition of Done`, `DoD cũng được đem ra soi ở đây. Nếu lỗi lọt ra ngoài nhiều, nhóm có thể siết thêm một điều kiện vào DoD.`]
  ]
});
M('scrum-14', {
  s: [`Với Sprint một tháng: Planning 8 giờ, Review 4 giờ, Retrospective 3 giờ.`, `Daily Scrum luôn 15 phút dù Sprint dài hay ngắn.`, `Timebox là mức tối đa; xong sớm thì kết thúc sớm, trừ Sprint.`, `Chỉ <b>Product Owner</b> được hủy Sprint, khi Sprint Goal không còn ý nghĩa.`],
  x: [
    [`Timebox giúp gì?`, `Khi biết chỉ có 15 phút, người ta nói điều quan trọng trước. Không giới hạn thì cuộc họp phình ra đúng bằng thời gian rảnh. Timebox không phải mức phải ngồi đủ: Planning đạt mục đích sau 5 giờ thì dừng.`],
    [`Hai trường hợp hủy hay nhầm`, `<b>Nên hủy:</b> Sprint Goal là tích hợp với một đối tác, mà đối tác vừa ngừng dịch vụ. Làm tiếp cũng vô ích.`, `<b>Không hủy:</b> nhóm nhận ra sẽ không làm hết việc. Mục tiêu vẫn đáng, nên bàn lại phạm vi với Product Owner và đi tiếp.`],
    [`Hủy rồi thì sao?`, `Bản 2020 chỉ quy định khi nào được hủy và ai được hủy. Thực hành thường gặp: phần đã Done được xem lại, có thể đem giao; phần chưa xong quay về Product Backlog. Nhóm bắt đầu Sprint mới. Hủy Sprint hiếm và tốn kém, vì mọi người phải lập kế hoạch lại.`]
  ]
});
M('scrum-15', {
  s: [`Planning trả lời “làm gì và vì sao”, Daily “có đang tới đích không”, Review “sản phẩm ổn chưa”, Retrospective “ta làm việc ổn chưa”.`, `Người ngoài nhóm chỉ thường có mặt ở Sprint Review.`, `Bỏ một sự kiện là mất một cơ hội kiểm tra và thích ứng.`],
  x: [[`Nếu còn lẫn các sự kiện`, `Đừng học rời từng cái. Hãy kể lại một Sprint hai tuần như một câu chuyện: sáng thứ Hai cả nhóm chốt mục tiêu; mỗi ngày Developers gặp nhau 15 phút; chiều thứ Sáu tuần hai mời khách xem sản phẩm; sau đó khép cửa, nhóm nói chuyện riêng về cách làm. Kể được trôi chảy thì gần như không thể chọn nhầm.`]]
});
