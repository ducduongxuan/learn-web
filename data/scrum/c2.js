/* Scrum 09–15: Sự kiện */
L('scrum-09', {
  t: 'Sprint: nhịp tim của Scrum',
  g: ['Thuộc 4 quy tắc trong suốt Sprint', 'Giải thích vì sao Sprint ngắn giảm rủi ro'],
  k: [
    ['p', 'Sprint là sự kiện có <b>độ dài cố định, tối đa một tháng</b>, chứa toàn bộ các sự kiện khác. Sprint mới bắt đầu <b>ngay khi</b> Sprint trước kết thúc, không có khoảng nghỉ ở giữa.'],
    ['cmp', ['Trong Sprint không được', ['Thay đổi làm hại Sprint Goal', 'Giảm chất lượng', 'Kéo dài hoặc rút ngắn Sprint tùy hứng']], ['Trong Sprint vẫn được', ['Tinh chỉnh Product Backlog khi cần', 'Làm rõ và thương lượng lại phạm vi với Product Owner', 'Giao Increment cho người dùng']]],
    ['table', ['Sprint quá dài', 'Sprint ngắn hơn'], [
      ['Sprint Goal dễ lỗi thời', 'Nhiều vòng học hỏi hơn'],
      ['Độ phức tạp và rủi ro tăng', 'Rủi ro chi phí gói gọn trong khung nhỏ']]],
    ['terms', [
      ['Sprint', 'chu kỳ làm việc cố định', 'Tối đa một tháng. Có thể xem như một dự án ngắn.'],
      ['predictability', 'khả năng dự đoán', 'Có được nhờ kiểm tra tiến độ tới Product Goal ít nhất mỗi tháng một lần.']]],
    ['trap', '"Sprint 0", "Hardening Sprint", "Release Sprint" không có trong Scrum. Sprint nào cũng phải tạo ra Increment dùng được.']
  ],
  q: [
    ['sev', 'Một Sprint dài tối đa bao lâu?', ['Một tháng', 'Hai tuần', 'Sáu tuần', 'Do khách hàng quyết định'], 'Scrum Guide: "fixed length events of one month or less". Hai tuần chỉ là lựa chọn phổ biến, không phải giới hạn.'],
    ['sev', 'Điều gì không được xảy ra trong Sprint? (Chọn 2)', ['Thay đổi gây hại cho Sprint Goal', 'Giảm chất lượng sản phẩm', 'Tinh chỉnh Product Backlog', 'Làm rõ phạm vi với Product Owner', 'Giao một Increment cho người dùng'], 'Ba việc sau đều được phép, và thường nên làm.', { m: 2 }],
    ['sev', 'Sprint mới bắt đầu khi nào?', ['Ngay sau khi Sprint trước kết thúc', 'Sau một tuần để nhóm chuẩn bị', 'Khi Product Owner duyệt đủ yêu cầu', 'Khi mọi hạng mục cũ đã làm xong'], 'Không có khoảng trống giữa hai Sprint. Việc chuẩn bị như tinh chỉnh backlog diễn ra ngay trong Sprint.'],
    ['sev', 'Lợi ích của Sprint ngắn hơn là gì? (Chọn 2)', ['Tạo nhiều vòng học hỏi hơn', 'Giới hạn rủi ro trong khung thời gian nhỏ', 'Không cần đặt Sprint Goal', 'Có thể bỏ Sprint Retrospective', 'Mỗi ngày làm được nhiều việc hơn'], 'Scrum Guide nêu đúng hai lợi ích đầu. Độ dài Sprint không cho phép bỏ sự kiện hay cam kết nào.', { m: 2 }],
    ['sev', 'Nhóm muốn có "Sprint 0" dài một tháng chỉ để dựng hạ tầng, không tạo ra gì dùng được. Nhận xét nào đúng?', ['Không đúng Scrum, vì mỗi Sprint phải tạo Increment có giá trị', 'Đúng, vì hạ tầng phải hoàn thiện trước khi làm tính năng', 'Đúng, nếu Scrum Master cho phép trong lần đầu', 'Không đúng, vì Sprint 0 chỉ được dài hai tuần'], 'Có thể vừa dựng hạ tầng tối thiểu vừa làm ra một phần nhỏ dùng được ngay từ Sprint đầu tiên.']
  ]
});

L('scrum-10', {
  t: 'Sprint Planning: vì sao, cái gì, thế nào',
  g: ['Thuộc 3 chủ đề theo thứ tự Scrum Guide nêu', 'Biết ai quyết định gì trong Sprint Planning'],
  k: [
    ['flow', ['Why<small>Vì sao Sprint này có giá trị? → Sprint Goal</small>', 'What<small>Làm được gì trong Sprint này? → hạng mục được chọn</small>', 'How<small>Làm thế nào? → kế hoạch</small>']],
    ['table', ['Việc', 'Ai'], [
      ['Đề xuất cách tăng giá trị sản phẩm trong Sprint', 'Product Owner'],
      ['Xác định Sprint Goal', 'Cả Scrum Team cùng làm'],
      ['Chọn hạng mục, chọn bao nhiêu', 'Developers, sau khi trao đổi với Product Owner'],
      ['Lên kế hoạch thực hiện', 'Chỉ Developers']]],
    ['ul', ['Timebox: tối đa <b>8 giờ</b> cho Sprint một tháng, Sprint ngắn hơn thường cần ít hơn.', 'Dự báo dựa trên <b>hiệu suất đã qua, năng lực sắp tới, Definition of Done</b>.', 'Có thể mời người ngoài nhóm đến tư vấn.', 'Sprint Goal phải <b>chốt trước khi</b> Sprint Planning kết thúc.']],
    ['terms', [
      ['Sprint Planning', 'lập kế hoạch Sprint', 'Mở đầu Sprint, tạo ra Sprint Backlog.'],
      ['forecast', 'dự báo', 'Lượng việc Developers chọn là dự báo, không phải lời hứa chắc chắn.'],
      ['capacity', 'năng lực sắp tới', 'Số người, ngày nghỉ, thời gian thực có trong Sprint.']]]
  ],
  q: [
    ['sev', 'Scrum Guide 2020 nêu ba chủ đề của Sprint Planning theo thứ tự nào?', ['Vì sao có giá trị – Làm được gì – Làm thế nào', 'Làm được gì – Làm thế nào – Ai làm', 'Làm thế nào – Làm được gì – Vì sao có giá trị', 'Ai làm – Khi nào xong – Chi phí bao nhiêu'], 'Bản 2020 thêm chủ đề "Why" lên đầu. "Ai làm" không nằm trong ba chủ đề; Developers tự thống nhất với nhau.'],
    ['sev', 'Ai xác định Sprint Goal?', ['Cả Scrum Team cùng cộng tác', 'Một mình Product Owner', 'Một mình Developers', 'Scrum Master sau khi hỏi các bên'], 'Product Owner đề xuất hướng tăng giá trị, rồi "the whole Scrum Team then collaborates to define a Sprint Goal".'],
    ['sev', 'Sprint hai tuần thì Sprint Planning dài bao lâu?', ['Thường ngắn hơn mức 8 giờ', 'Bắt buộc đúng 4 giờ mỗi lần', 'Luôn là 8 giờ', 'Tối đa 15 phút'], 'Scrum Guide chỉ đặt mức tối đa 8 giờ cho Sprint một tháng và nói Sprint ngắn hơn thì "usually shorter", không quy định tỷ lệ.'],
    ['sev', 'Khi Sprint Planning kết thúc, cần có gì? (Chọn 2)', ['Sprint Goal đã chốt', 'Hạng mục được chọn và kế hoạch thực hiện chúng', 'Bảng phân công từng người cho cả Sprint', 'Mọi tác vụ của Sprint đã được chia nhỏ hết', 'Chữ ký đồng ý của các bên liên quan'], 'Kế hoạch cho các hạng mục đã chọn cần đủ rõ để kiểm tra tiến độ hằng ngày; Developers bổ sung chi tiết trong suốt Sprint.', { m: 2 }],
    ['sev', 'Điều gì giúp Developers tự tin hơn với dự báo của mình? (Chọn 3)', ['Hiệu suất trong các Sprint trước', 'Năng lực sắp tới của nhóm', 'Definition of Done', 'Mức thưởng nếu làm vượt', 'Hạn chót do ban giám đốc đặt'], 'Đây là ba yếu tố Scrum Guide nêu. Áp lực hay tiền thưởng không làm dự báo chính xác hơn.', { m: 3 }]
  ]
});

L('scrum-11', {
  t: 'Daily Scrum: 15 phút của Developers',
  g: ['Nói đúng mục đích của Daily Scrum', 'Nhận ra các kiểu Daily Scrum bị biến dạng'],
  k: [
    ['p', 'Mục đích: <b>kiểm tra tiến độ tới Sprint Goal</b> và <b>điều chỉnh Sprint Backlog</b>. Kết quả là một kế hoạch hành động cho ngày làm việc tiếp theo.'],
    ['ul', ['15 phút, mọi ngày làm việc, <b>cùng giờ, cùng chỗ</b> cho đỡ phức tạp.', 'Dành cho Developers. Product Owner, Scrum Master chỉ tham gia với tư cách Developer nếu đang trực tiếp làm hạng mục.', 'Developers tự chọn hình thức. Ba câu hỏi quen thuộc chỉ là ví dụ ở bản 2017 và <b>không còn</b> trong bản 2020.', 'Không phải dịp duy nhất để đổi kế hoạch. Cần thì gặp nhau bất cứ lúc nào trong ngày.']],
    ['cmp', ['Đúng tinh thần', ['Nói với nhau về Sprint Goal', 'Đổi kế hoạch ngay khi thấy lệch', 'Nêu trở ngại']], ['Bị biến dạng', ['Lần lượt báo cáo cho Scrum Master', 'Giải kỹ thuật chi tiết suốt 45 phút', 'Quản lý đến chấm công']]],
    ['terms', [
      ['Daily Scrum', 'sự kiện 15 phút mỗi ngày', 'Của Developers, để soi tiến độ tới Sprint Goal.'],
      ['actionable plan', 'kế hoạch hành động được ngay', 'Đầu ra của Daily Scrum cho ngày tiếp theo.']]]
  ],
  q: [
    ['sev', 'Mục đích của Daily Scrum là gì?', ['Kiểm tra tiến độ tới Sprint Goal và điều chỉnh Sprint Backlog', 'Báo cáo việc đã làm và chưa làm cho Scrum Master theo dõi', 'Phân công việc trong ngày cho từng thành viên của nhóm', 'Giải quyết đến cùng mọi vấn đề kỹ thuật đang vướng'], 'Daily Scrum để inspect và adapt. Vấn đề cần bàn sâu thì những người liên quan gặp nhau ngay sau đó.'],
    ['sev', 'Mỗi người phải trả lời ba câu: hôm qua làm gì, hôm nay làm gì, có vướng gì không.', 'S', 'Bản 2020 bỏ ba câu hỏi này. Developers tự chọn hình thức, miễn tập trung vào tiến độ tới Sprint Goal.'],
    ['sev', 'Nhóm chạy Sprint một tuần. Daily Scrum nên dài bao lâu?', ['Vẫn là tối đa 15 phút', 'Rút còn khoảng 4 phút', 'Tối đa 30 phút', 'Tổ chức 2 ngày một lần'], 'Độ dài Daily Scrum không đổi theo độ dài Sprint, và diễn ra mọi ngày làm việc.'],
    ['sev', 'Giám đốc thường đến dự Daily Scrum và đặt câu hỏi khiến buổi họp kéo dài 40 phút. Scrum Master nên làm gì?', ['Giải thích mục đích sự kiện và hẹn giám đốc trao đổi vào lúc khác', 'Kéo dài Daily Scrum lên 40 phút để đủ chỗ cho giám đốc', 'Chuyển sang gửi báo cáo tiến độ bằng email thay cho Daily Scrum', 'Yêu cầu Developers chuẩn bị câu trả lời từ tối hôm trước'], 'Scrum Master giữ sự kiện tích cực, hiệu quả và đúng timebox, đồng thời giúp người ngoài hiểu cách tương tác có ích.'],
    ['sev', 'Ba giờ chiều, Developers nhận ra hướng đang làm không đạt được Sprint Goal. Họ nên làm gì?', ['Bàn và điều chỉnh kế hoạch ngay', 'Ghi lại để nêu ở Daily Scrum hôm sau', 'Chờ Sprint Review để xin ý kiến', 'Xin Scrum Master duyệt kế hoạch mới'], 'Daily Scrum không phải lúc duy nhất được đổi kế hoạch. Càng sửa sớm, độ lệch càng nhỏ.']
  ]
});

L('scrum-12', {
  t: 'Sprint Review: buổi làm việc, không phải buổi diễn',
  g: ['Nói đúng mục đích và người dự', 'Biết hạng mục chưa Done thì xử lý ra sao'],
  k: [
    ['p', 'Mục đích: <b>kiểm tra kết quả Sprint</b> và <b>quyết định điều chỉnh tiếp theo</b>. Scrum Team trình bày kết quả với các bên liên quan chính, cùng bàn tiến độ tới Product Goal và điều gì đã đổi trong môi trường.'],
    ['ul', ['Là <b>buổi làm việc</b>. Tránh chỉ chiếu slide hoặc chạy demo một chiều.', 'Timebox tối đa <b>4 giờ</b> cho Sprint một tháng.', 'Product Backlog có thể được điều chỉnh để đón cơ hội mới.', 'Không phải cổng phê duyệt. Increment có thể giao <b>trước</b> Sprint Review.']],
    ['flow', ['Xem Increment đạt Done', 'Trao đổi về thị trường, phản hồi', 'Bàn bước tiếp theo', 'Product Backlog cập nhật']],
    ['terms', [
      ['Sprint Review', 'buổi xem xét kết quả Sprint', 'Có các bên liên quan chính tham gia.'],
      ['key stakeholders', 'các bên liên quan chính', 'Khách hàng, người dùng, lãnh đạo có quan tâm trực tiếp.']]],
    ['trap', 'Đáp án "get sign-off / approval / acceptance from stakeholders" là sai. Sprint Review để lấy phản hồi, không để xin duyệt.']
  ],
  q: [
    ['sev', 'Mục đích chính của Sprint Review là gì?', ['Kiểm tra kết quả Sprint và quyết định điều chỉnh tiếp theo', 'Xin các bên liên quan ký nghiệm thu phần việc đã làm', 'Đánh giá năng suất làm việc của từng Developer', 'Tìm cách cải tiến quy trình và quan hệ làm việc trong Scrum Team'], 'Cải tiến cách làm việc là của Sprint Retrospective. Scrum không có bước ký nghiệm thu hay chấm điểm cá nhân.'],
    ['sev', 'Một hạng mục đã xong 95% nhưng chưa đạt Definition of Done. Xử lý thế nào ở Sprint Review?', ['Không trình bày, đưa hạng mục trở lại Product Backlog', 'Trình bày và ghi chú là gần hoàn thành', 'Tính 95% số điểm vào kết quả của Sprint', 'Kéo dài Sprint thêm một ngày để làm nốt rồi mới họp Review'], 'Chưa đạt DoD thì không được phát hành, cũng không được trình bày. Product Owner sẽ xem lại thứ tự của nó.'],
    ['sev', 'Increment chỉ được giao cho khách hàng sau khi Sprint Review thông qua.', 'S', 'Scrum Guide: "The Sprint Review should never be considered a gate to releasing value."'],
    ['sev', 'Ai tham gia Sprint Review?', ['Scrum Team và các bên liên quan chính', 'Chỉ Product Owner và khách hàng', 'Chỉ Scrum Team', 'Scrum Master cùng ban giám đốc công ty'], 'Cả Scrum Team cùng trình bày và cộng tác với các bên liên quan chính.'],
    ['sev', 'Kết quả hợp lý nhất sau một Sprint Review là gì?', ['Product Backlog được điều chỉnh theo điều vừa học', 'Biên bản nghiệm thu có chữ ký của khách hàng', 'Kế hoạch chi tiết cho toàn bộ Sprint tiếp theo', 'Danh sách lỗi cá nhân cần khắc phục'], 'Kế hoạch Sprint tiếp theo làm ở Sprint Planning. Sprint Review cung cấp đầu vào cho nó.']
  ]
});

L('scrum-13', {
  t: 'Sprint Retrospective: nhóm tự soi mình',
  g: ['Phân biệt Retrospective với Review', 'Biết cải tiến được xử lý ra sao sau buổi này'],
  k: [
    ['p', 'Mục đích: <b>lên kế hoạch tăng chất lượng và hiệu quả</b>. Đây là sự kiện <b>khép lại</b> Sprint, timebox tối đa <b>3 giờ</b> cho Sprint một tháng.'],
    ['cmp', ['Sprint Review', ['Soi <b>sản phẩm</b>', 'Có các bên liên quan', 'Đầu ra: hướng đi tiếp, Product Backlog có thể được điều chỉnh']], ['Sprint Retrospective', ['Soi <b>cách làm việc</b>', 'Dành cho cả Scrum Team', 'Đầu ra: cải tiến sẽ làm sớm nhất']]],
    ['ul', ['Soi: con người, tương tác, quy trình, công cụ và <b>Definition of Done</b>.', 'Bàn điều gì tốt, vấn đề nào gặp phải, đã giải quyết ra sao.', 'Cải tiến tác động lớn nhất làm <b>sớm nhất có thể</b>, có thể đưa vào Sprint Backlog kế tiếp.']],
    ['terms', [
      ['Sprint Retrospective', 'buổi nhìn lại cách làm việc', 'Sự kiện cuối cùng của Sprint.'],
      ['effectiveness', 'hiệu quả', 'Scrum Master chịu trách nhiệm về hiệu quả của nhóm.']]],
    ['trap', 'Bản 2017 bắt buộc đưa ít nhất một cải tiến vào Sprint Backlog. Bản 2020 đổi thành <b>có thể</b> đưa (may).']
  ],
  q: [
    ['sev', 'Mục đích của Sprint Retrospective là gì?', ['Lên kế hoạch tăng chất lượng và hiệu quả của nhóm', 'Trình bày Increment cho các bên liên quan xem', 'Sắp lại thứ tự các hạng mục trong Product Backlog', 'Xác định người gây ra lỗi trong Sprint vừa qua'], 'Retrospective soi cách làm việc, không soi sản phẩm và không truy lỗi cá nhân.'],
    ['sev', 'Scrum Team soi những gì trong Retrospective? (Chọn 3)', ['Con người và tương tác', 'Quy trình và công cụ', 'Definition of Done', 'Ngân sách của sản phẩm', 'Thứ tự Product Backlog'], 'Scrum Guide nêu: individuals, interactions, processes, tools, and their Definition of Done.', { m: 3 }],
    ['sev', 'Product Owner không tham gia Sprint Retrospective.', 'S', 'Retrospective dành cho cả Scrum Team, gồm Product Owner, Scrum Master và Developers.'],
    ['sev', 'Cải tiến quan trọng nhất tìm được trong Retrospective nên xử lý thế nào?', ['Làm sớm nhất có thể, có thể đưa vào Sprint Backlog kế tiếp', 'Gửi lên quản lý để chờ phê duyệt trước khi thực hiện', 'Gom lại, làm một lần vào cuối quý cho gọn', 'Ghi vào tài liệu để tham khảo khi cần'], 'Bản 2020 dùng "as soon as possible" và "may even be added to the Sprint Backlog for the next Sprint".'],
    ['sco', 'Nhóm đề nghị bỏ Retrospective vì "mọi thứ đang ổn". Scrum Master nên làm gì?', ['Giải thích vì sao cần buổi này và đổi cách làm cho thiết thực hơn', 'Đồng ý, vì nhóm tự quản thì được quyền bỏ sự kiện', 'Tự làm Retrospective một mình rồi gửi kết quả cho cả nhóm đọc sau', 'Báo với quản lý rằng nhóm không tuân thủ Scrum'], 'Bỏ sự kiện là mất một dịp chính thức để kiểm tra và thích ứng. Nhóm tự chọn cách làm, không tự bỏ phần cốt lõi của Scrum.']
  ]
});

L('scrum-14', {
  t: 'Timebox và hủy Sprint',
  g: ['Thuộc bảng timebox', 'Biết khi nào được hủy Sprint và ai quyết'],
  k: [
    ['table', ['Sự kiện', 'Tối đa (Sprint một tháng)', 'Mẹo nhớ'], [
      ['Sprint', '1 tháng', 'Không kết thúc sớm vì xong việc'],
      ['Sprint Planning', '8 giờ', 'Một ngày làm việc'],
      ['Sprint Review', '4 giờ', 'Một nửa Planning'],
      ['Sprint Retrospective', '3 giờ', 'Ngắn hơn Review một giờ'],
      ['Daily Scrum', '15 phút', 'Không đổi theo độ dài Sprint']]],
    ['p', 'Timebox là <b>mức tối đa</b>. Sự kiện đạt mục đích sớm thì có thể kết thúc sớm. Riêng Sprint có độ dài cố định.'],
    ['h', 'Hủy Sprint'],
    ['ul', ['Lý do: <b>Sprint Goal lỗi thời</b> (obsolete), ví dụ công ty đổi hướng, thị trường đổi, công nghệ không dùng được nữa.', 'Người có quyền: <b>chỉ Product Owner</b>. Người khác có thể góp ý.', 'Không làm hết hạng mục <b>không phải</b> lý do để hủy.']],
    ['terms', [
      ['timebox', 'khung thời gian tối đa', 'Giúp tập trung và tránh lãng phí.'],
      ['obsolete', 'lỗi thời, không còn ý nghĩa', 'Từ khóa trong câu hỏi về hủy Sprint.']]]
  ],
  q: [
    ['sev', 'Ai có quyền hủy một Sprint?', ['Chỉ Product Owner', 'Scrum Master', 'Developers', 'Giám đốc dự án'], 'Người khác có thể thuyết phục, nhưng quyết định thuộc về Product Owner.'],
    ['sev', 'Lý do nào chính đáng để hủy Sprint?', ['Sprint Goal đã trở nên lỗi thời', 'Nhóm sẽ không làm xong mọi hạng mục', 'Một Developer nghỉ ốm cả tuần', 'Velocity thấp hơn Sprint trước'], 'Chỉ khi Sprint Goal không còn ý nghĩa. Thiếu người hay chậm tiến độ thì thương lượng lại phạm vi.'],
    ['sev', 'Với Sprint một tháng, bộ timebox nào đúng?', ['Planning 8 giờ, Review 4 giờ, Retrospective 3 giờ', 'Planning 8 giờ, Review 3 giờ, Retrospective 4 giờ', 'Planning 4 giờ, Review 4 giờ, Retrospective 3 giờ', 'Planning 6 giờ, Review 4 giờ, Retrospective 2 giờ'], 'Thứ tự giảm dần 8 – 4 – 3. Bẫy hay gặp là đảo Review với Retrospective.'],
    ['sev', 'Sprint Planning đạt mục đích sau 3 giờ thì có thể kết thúc, không cần dùng hết timebox.', 'Đ', 'Timebox là giới hạn trên. Ngoại lệ là Sprint: độ dài cố định, không kết thúc sớm vì đã xong việc.'],
    ['sev', 'Hết ngày cuối của Sprint, một hạng mục còn thiếu nửa ngày làm việc. Điều gì xảy ra?', ['Sprint vẫn kết thúc, hạng mục trở lại Product Backlog', 'Sprint kéo dài thêm nửa ngày cho trọn vẹn', 'Hạng mục tự động chuyển sang Sprint Backlog của Sprint kế tiếp', 'Hạng mục được tính là Done và sửa sau'], 'Hạng mục chưa Done về lại Product Backlog. Nó có được chọn tiếp hay không là chuyện của Sprint Planning tới.']
  ]
});

L('scrum-15', {
  t: 'Kiểm tra 2: sự kiện', mode: 'test', lim: 15, pick: 5,
  g: ['Đạt từ 85% trước khi sang phần tạo tác', 'Phân biệt nhanh mục đích của từng sự kiện'],
  k: [['tip', 'Trước khi đọc lựa chọn, tự trả lời: câu này hỏi <b>mục đích</b>, <b>người tham gia</b>, <b>timebox</b> hay <b>đầu ra</b>? Biết loại câu hỏi thì loại đáp án sai rất nhanh.']],
  q: [
    ['sev', 'Sự kiện nào chứa tất cả các sự kiện còn lại?', ['Sprint', 'Sprint Planning', 'Sprint Review', 'Daily Scrum'], 'Sprint được gọi là "container for all other events".'],
    ['sev', 'Trong Scrum Guide, sự kiện nào chỉ nói tới Scrum Team, không nhắc người ngoài nhóm tham gia?', ['Sprint Retrospective', 'Sprint Review', 'Sprint Planning có mời chuyên gia tư vấn', 'Tất cả sự kiện đều mở cho họ'], 'Retrospective là của riêng Scrum Team. Sprint Planning có thể mời người tư vấn, Sprint Review có các bên liên quan chính.'],
    ['sev', 'Trong Sprint, Product Owner muốn đổi một hạng mục đang làm vì hiểu thêm về người dùng. Cách nào phù hợp?', ['Thương lượng lại với Developers, miễn không hại Sprint Goal', 'Từ chối, vì Sprint Backlog bị khóa sau Sprint Planning', 'Hủy Sprint rồi lập kế hoạch mới từ đầu', 'Product Owner tự sửa Sprint Backlog trong đêm'], 'Phạm vi có thể làm rõ và thương lượng lại khi học thêm. Điều phải giữ là Sprint Goal và chất lượng.'],
    ['sev', 'Developers có thể tổ chức Daily Scrum theo hình thức nào?', ['Bất kỳ hình thức nào giúp tập trung vào Sprint Goal', 'Đứng thành vòng tròn và từng người lần lượt báo cáo việc', 'Hình thức do Scrum Master quy định sẵn', 'Trả lời ba câu hỏi theo đúng thứ tự'], 'Nhóm tự chọn cấu trúc và kỹ thuật. Yêu cầu duy nhất là tập trung vào tiến độ và ra được kế hoạch cho ngày tiếp theo.'],
    ['sev', 'Tại sao các sự kiện nên diễn ra cùng giờ, cùng địa điểm?', ['Để giảm độ phức tạp', 'Để dễ điểm danh', 'Vì đó là quy định của khách hàng', 'Để Scrum Master chủ trì được hết'], 'Scrum Guide: "Optimally, all events are held at the same time and place to reduce complexity."'],
    ['sev', 'Phát biểu nào đúng về Sprint Goal và Sprint Planning?', ['Sprint Goal phải chốt trước khi Sprint Planning kết thúc', 'Sprint Goal có thể bổ sung sau Daily Scrum đầu tiên', 'Sprint Goal chỉ cần khi Sprint dài hơn hai tuần', 'Sprint Goal do Scrum Master viết trước buổi họp'], 'Scrum Guide yêu cầu Sprint Goal được chốt trước khi kết thúc Sprint Planning.'],
    ['sev', 'Việc nào diễn ra trong Sprint Review? (Chọn 2)', ['Bàn tiến độ tới Product Goal', 'Cộng tác xem nên làm gì tiếp theo', 'Chọn hạng mục cho Sprint tới và chia nhỏ', 'Bàn mâu thuẫn trong nhóm', 'Chấm điểm từng thành viên'], 'Chọn hạng mục thuộc Sprint Planning, chuyện nội bộ nhóm thuộc Retrospective.', { m: 2 }],
    ['sev', 'Nếu Sprint thường bị đổi hướng giữa chừng vì thị trường biến động nhanh, nên cân nhắc điều gì?', ['Rút ngắn độ dài Sprint', 'Bỏ Sprint Goal', 'Cho mọi người được hủy Sprint', 'Thêm một Sprint đệm'], 'Sprint ngắn hơn giảm nguy cơ Sprint Goal lỗi thời và cho nhiều vòng học hỏi hơn.']
  ]
});
