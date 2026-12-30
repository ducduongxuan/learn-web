/* Scrum 16–21: Tạo tác và Done */
L('scrum-16', {
  t: 'Product Backlog và Product Goal',
  g: ['Định nghĩa được Product Backlog và Product Goal', 'Biết vì sao Product Backlog là nguồn việc duy nhất'],
  k: [
    ['p', 'Product Backlog là <b>danh sách có thứ tự, luôn phát triển</b> (emergent, ordered) về những gì cần để cải thiện sản phẩm. Đây là <b>nguồn công việc duy nhất</b> của Scrum Team.'],
    ['p', 'Product Goal mô tả một <b>trạng thái tương lai</b> của sản phẩm, làm đích để Scrum Team lập kế hoạch. Nó nằm <b>trong</b> Product Backlog. Phần còn lại của Product Backlog trả lời "làm gì" để đạt đích đó.'],
    ['fig', '<svg viewBox="0 0 400 176" role="img" aria-label="Product Goal ở xa, các Sprint Goal là bậc thang, mỗi Increment tiến gần thêm một bước"><g fill="none" stroke="var(--line)" stroke-width="2"><path d="M20 150h360"/></g><path d="M30 138h70v-28h80v-28h80v-28h70" fill="none" stroke="var(--scrum)" stroke-width="5" stroke-linejoin="round"/><g fill="var(--card)" stroke="var(--scrum)" stroke-width="4"><circle cx="65" cy="138" r="7"/><circle cx="140" cy="110" r="7"/><circle cx="220" cy="82" r="7"/></g><circle cx="330" cy="54" r="10" fill="var(--scrum)"/><g font-size="12.5" text-anchor="middle"><text x="65" y="168">Sprint 1</text><text x="140" y="168">Sprint 2</text><text x="220" y="168">Sprint 3</text><text x="330" y="32" font-weight="700" font-size="14">Product Goal</text></g></svg>', 'Mỗi Sprint tạo một Increment, một bậc thang tiến tới Product Goal.'],
    ['ul', ['Mỗi thời điểm chỉ theo đuổi <b>một</b> Product Goal. Phải đạt hoặc từ bỏ nó rồi mới nhận mục tiêu mới.', 'Sản phẩm là <b>phương tiện mang giá trị</b>: có ranh giới rõ, có bên liên quan, có người dùng xác định. Có thể là dịch vụ, vật thể hoặc thứ trừu tượng hơn.']],
    ['terms', [
      ['Product Backlog', 'danh sách việc của sản phẩm', 'Có thứ tự, thay đổi liên tục, do Product Owner chịu trách nhiệm.'],
      ['Product Goal', 'mục tiêu sản phẩm', 'Cam kết của Product Backlog, là mục tiêu dài hạn của nhóm.'],
      ['emergent', 'hình thành dần', 'Chi tiết xuất hiện khi học thêm, không có đủ ngay từ đầu.']]]
  ],
  q: [
    ['sar', 'Mô tả nào đúng nhất về Product Backlog?', ['Danh sách có thứ tự, luôn phát triển, để cải thiện sản phẩm', 'Bản yêu cầu chi tiết được chốt trước khi bắt đầu dự án', 'Danh sách việc hằng ngày của các Developer trong nhóm', 'Kho lưu mọi yêu cầu theo đúng thứ tự thời gian gửi đến'], 'Từ khóa là emergent và ordered. Nó không bao giờ "đóng băng" khi sản phẩm còn tồn tại.'],
    ['sar', 'Product Goal nằm ở đâu?', ['Trong Product Backlog', 'Trong Sprint Backlog', 'Trong Definition of Done', 'Trong hợp đồng với khách hàng'], 'Product Goal là cam kết của Product Backlog và nằm trong đó.'],
    ['sar', 'Scrum Team có thể theo đuổi hai Product Goal cùng lúc để tận dụng nhân lực.', 'S', 'Phải hoàn thành hoặc từ bỏ một mục tiêu trước khi nhận mục tiêu kế tiếp. Tập trung là một giá trị của Scrum.'],
    ['sar', 'Bộ phận vận hành giữ riêng một danh sách việc và gửi thẳng cho Developers. Vấn đề ở đây là gì?', ['Product Backlog phải là nguồn công việc duy nhất của nhóm', 'Danh sách đó phải do Scrum Master giữ', 'Bộ phận vận hành phải tự làm các việc đó', 'Không có vấn đề gì, nếu danh sách ngắn và làm xong trong ngày'], 'Có hai nguồn việc thì không còn một thứ tự chung, Product Owner mất khả năng tối đa hóa giá trị.'],
    ['sar', 'Khi nào Product Backlog được coi là hoàn chỉnh?', ['Không bao giờ, chừng nào sản phẩm còn tồn tại', 'Khi Sprint đầu tiên bắt đầu', 'Khi mọi hạng mục đã được ước lượng', 'Khi các bên liên quan đã ký duyệt toàn bộ danh sách'], 'Sản phẩm, người dùng và thị trường luôn thay đổi, nên Product Backlog cũng thay đổi theo.']
  ]
});

L('scrum-17', {
  t: 'Tinh chỉnh và ước lượng',
  g: ['Hiểu refinement là hoạt động liên tục', 'Biết ai ước lượng và khi nào hạng mục sẵn sàng'],
  k: [
    ['p', '<b>Product Backlog refinement</b> là việc chia nhỏ và làm rõ hạng mục: thêm mô tả, thứ tự, kích cỡ. Nó diễn ra <b>liên tục</b>, không phải một sự kiện chính thức và không có timebox.'],
    ['flow', ['Hạng mục lớn, mờ', 'Chia nhỏ<small>refinement</small>', 'Rõ hơn, có kích cỡ', 'Sẵn sàng<small>làm xong được trong một Sprint</small>']],
    ['ul', ['Hạng mục <b>sẵn sàng</b> để chọn khi Scrum Team có thể đưa nó tới Done <b>trong một Sprint</b>.', '<b>Developers</b> chịu trách nhiệm ước lượng. Product Owner giúp họ hiểu và cân nhắc đánh đổi.', 'Hạng mục ở trên cùng thường rõ và nhỏ hơn hạng mục ở dưới.']],
    ['terms', [
      ['refinement', 'tinh chỉnh', 'Hoạt động liên tục, không phải sự kiện.'],
      ['user story', 'câu chuyện người dùng', 'Một cách viết hạng mục. Phổ biến nhưng Scrum không bắt buộc.'],
      ['story point', 'điểm ước lượng tương đối', 'Một kỹ thuật ước lượng. Scrum không bắt buộc.'],
      ['acceptance criteria', 'tiêu chí chấp nhận', 'Điều kiện riêng của từng hạng mục, khác với Definition of Done.']]]
  ],
  q: [
    ['sar', 'Product Backlog refinement là gì?', ['Hoạt động liên tục để chia nhỏ và làm rõ hạng mục', 'Sự kiện bắt buộc dài 2 giờ vào giữa mỗi Sprint', 'Việc Product Owner tự viết lại yêu cầu một mình', 'Buổi họp chọn hạng mục cho Sprint kế tiếp'], 'Chọn hạng mục là việc của Sprint Planning. Refinement giúp buổi đó diễn ra nhanh và tự tin hơn.'],
    ['sar', 'Refinement là sự kiện thứ sáu của Scrum.', 'S', 'Scrum có 5 sự kiện. Refinement là hoạt động đang diễn ra, làm lúc nào và thế nào do nhóm tự quyết.'],
    ['sar', 'Khi nào một hạng mục được coi là sẵn sàng để chọn vào Sprint?', ['Khi nhóm có thể đưa nó tới Done trong một Sprint', 'Khi mọi chi tiết đã được viết thành tài liệu', 'Khi đã được ước lượng bằng story point', 'Khi các bên liên quan đã phê duyệt'], 'Đây là tiêu chuẩn duy nhất Scrum Guide nêu. "Definition of Ready" là thực hành bên ngoài.'],
    ['sar', 'Product Owner cho rằng ước lượng 8 điểm là quá cao, đòi sửa thành 3. Điều nào đúng?', ['Product Owner có thể làm rõ, đề xuất đánh đổi, nhưng Developers quyết định', 'Product Owner sửa được, vì là người chịu trách nhiệm Product Backlog', 'Scrum Master sẽ chọn con số trung bình giữa hai bên', 'Phải lấy con số thấp hơn để giữ áp lực cho nhóm'], 'Người làm là người ước lượng. Nếu hạng mục quá lớn, hai bên cùng tìm cách bớt phạm vi, chứ không hạ con số.'],
    ['sar', 'Scrum bắt buộc viết hạng mục dưới dạng user story và ước lượng bằng story point.', 'S', 'Scrum Guide không nhắc tới user story hay story point. Đó là kỹ thuật bổ sung do nhóm tự chọn.']
  ]
});

L('scrum-18', {
  t: 'Sprint Backlog và Sprint Goal',
  g: ['Thuộc 3 phần của Sprint Backlog', 'Viết được một Sprint Goal tốt'],
  k: [
    ['table', ['Phần', 'Trả lời', 'Ví dụ'], [
      ['Sprint Goal', 'Vì sao (why)', 'Khách mới tự mở được tài khoản'],
      ['Hạng mục được chọn', 'Cái gì (what)', 'Biểu mẫu đăng ký, xác minh email'],
      ['Kế hoạch', 'Thế nào (how)', 'Các việc nhỏ khoảng một ngày trở xuống']]],
    ['p', 'Sprint Backlog là kế hoạch <b>của Developers, cho Developers</b>. Nó là bức tranh thời gian thực, dễ thấy, và được <b>cập nhật suốt Sprint</b>.'],
    ['cmp', ['Sprint Goal tốt', ['Một mục tiêu duy nhất', 'Nói về kết quả cho người dùng', 'Để ngỏ cách làm, cho phép linh hoạt']], ['Sprint Goal kém', ['"Làm xong 12 hạng mục"', '"Sửa lỗi, thêm báo cáo, nâng máy chủ"', '"Đạt 40 điểm"']]],
    ['terms', [
      ['Sprint Backlog', 'việc của Sprint', 'Sprint Goal + hạng mục được chọn + kế hoạch.'],
      ['Sprint Goal', 'mục tiêu Sprint', 'Cam kết của Sprint Backlog, mục tiêu duy nhất của Sprint.'],
      ['coherence', 'sự gắn kết', 'Sprint Goal khiến cả nhóm làm cùng nhau thay vì mỗi người một hướng.']]]
  ],
  q: [
    ['sar', 'Sprint Backlog gồm những gì? (Chọn 3)', ['Sprint Goal', 'Các hạng mục Product Backlog được chọn', 'Kế hoạch để tạo ra Increment', 'Product Goal', 'Danh sách lỗi của Sprint trước'], 'Why, What và How. Product Goal nằm trong Product Backlog.', { m: 3 }],
    ['sar', 'Giữa Sprint, Developers phát hiện cần thêm một việc để đạt Sprint Goal. Họ nên làm gì?', ['Tự thêm việc đó vào Sprint Backlog', 'Xin Product Owner duyệt trước khi thêm', 'Để dành cho Sprint sau', 'Nhờ Scrum Master cập nhật giúp'], 'Sprint Backlog là kế hoạch của Developers và được cập nhật suốt Sprint khi họ học thêm.'],
    ['sar', 'Sprint Goal nào tốt nhất?', ['Khách mới tự mở được tài khoản mà không cần gọi tổng đài', 'Hoàn thành cả 12 hạng mục đã chọn trong Sprint Planning', 'Sửa lỗi in, thêm báo cáo doanh thu và nâng cấp máy chủ', 'Đạt ít nhất 40 điểm và không còn hạng mục nào dang dở'], 'Mục tiêu tốt nói về kết quả, chỉ có một hướng và để ngỏ cách làm. Danh sách việc hoặc số điểm không tạo sự gắn kết.'],
    ['sar', 'Sprint Goal cứng nhắc khóa chặt các hạng mục của Sprint.', 'S', 'Ngược lại: Sprint Goal cho <b>linh hoạt</b> về công việc cụ thể. Phạm vi có thể thương lượng, miễn không ảnh hưởng mục tiêu.'],
    ['sar', 'Công việc hóa ra khác dự kiến và không thể làm hết hạng mục. Developers nên làm gì?', ['Thương lượng phạm vi với Product Owner mà không ảnh hưởng Sprint Goal', 'Làm thêm giờ để giữ đúng số hạng mục đã chọn từ đầu', 'Bỏ bớt kiểm thử để kịp hoàn thành tất cả hạng mục', 'Đề nghị Scrum Master hủy Sprint và lập kế hoạch lại từ đầu cho cả nhóm'], 'Cam kết là Sprint Goal, không phải số hạng mục. Chất lượng không giảm, và chỉ Product Owner mới được hủy Sprint.']
  ]
});

L('scrum-19', {
  t: 'Increment: bậc thang dùng được',
  g: ['Biết khi nào một Increment ra đời', 'Phân biệt "dùng được" với "đã phát hành"'],
  k: [
    ['p', 'Increment là <b>bậc thang cụ thể</b> tiến tới Product Goal. Mỗi Increment <b>cộng thêm</b> vào mọi Increment trước, được kiểm tra kỹ để tất cả chạy cùng nhau, và phải <b>dùng được</b>.'],
    ['flow', ['Hạng mục được chọn', 'Đạt Definition of Done', 'Increment ra đời', 'Có thể giao bất cứ lúc nào']],
    ['ul', ['Một Sprint có thể tạo <b>nhiều</b> Increment.', 'Tổng các Increment được trình bày ở Sprint Review.', 'Có thể giao cho người dùng <b>trước khi Sprint kết thúc</b>.', 'Việc chưa đạt Definition of Done <b>không</b> thuộc Increment.']],
    ['cmp', ['Dùng được (usable)', ['Bắt buộc với mọi Increment', 'Đạt DoD, đem dùng được ngay']], ['Đã phát hành (released)', ['Không bắt buộc mỗi Sprint', 'Là quyết định kinh doanh']]],
    ['terms', [
      ['Increment', 'phần tăng trưởng', 'Bậc thang dùng được tiến tới Product Goal.'],
      ['additive', 'cộng dồn', 'Increment mới gắn với toàn bộ phần đã có.']]]
  ],
  q: [
    ['sar', 'Một Increment ra đời khi nào?', ['Khi một hạng mục đạt Definition of Done', 'Khi Sprint Review kết thúc', 'Khi Product Owner ký duyệt', 'Khi được phát hành và khách hàng dùng thử'], 'Scrum Guide: "The moment a Product Backlog item meets the Definition of Done, an Increment is born."'],
    ['sar', 'Trong một Sprint chỉ được tạo đúng một Increment.', 'S', 'Có thể tạo nhiều Increment. Tổng của chúng được xem ở Sprint Review.'],
    ['sar', 'Scrum Team phải phát hành Increment ra thị trường ở mỗi Sprint.', 'S', 'Increment phải dùng được, còn phát hành hay không là quyết định kinh doanh. Có thể phát hành nhiều lần trong Sprint hoặc chưa phát hành.'],
    ['sar', 'Điều nào đúng với mọi Increment? (Chọn 2)', ['Cộng thêm vào các Increment trước', 'Dùng được', 'Đã được khách hàng trả tiền', 'Chỉ xuất hiện vào ngày cuối Sprint', 'Chứa mọi hạng mục đã chọn của Sprint'], 'Increment cộng dồn, được kiểm tra kỹ và dùng được. Hạng mục chưa Done thì không nằm trong Increment.', { m: 2 }],
    ['sar', 'Nhóm làm xong một tính năng có giá trị vào ngày thứ 4 của Sprint, đã đạt Done. Khách hàng đang cần. Nên làm gì?', ['Có thể giao ngay cho khách hàng', 'Giữ lại đến Sprint Review', 'Chờ đủ mọi hạng mục của Sprint', 'Chờ Sprint sau để kiểm thử lại'], 'Không có quy định phải chờ. Giao sớm giúp có giá trị và phản hồi sớm.']
  ]
});

L('scrum-20', {
  t: 'Definition of Done',
  g: ['Giải thích được DoD tạo ra minh bạch thế nào', 'Phân biệt DoD, tiêu chí chấp nhận và Definition of Ready'],
  k: [
    ['p', 'Definition of Done (DoD) là <b>mô tả chính thức</b> về trạng thái của Increment khi đạt các thước đo chất lượng mà sản phẩm cần. Nhờ nó, mọi người hiểu giống nhau thế nào là "xong".'],
    ['table', ['', 'Definition of Done', 'Acceptance criteria', 'Definition of Ready'], [
      ['Áp dụng cho', 'Mọi hạng mục, cả Increment', 'Từng hạng mục', 'Trước khi chọn hạng mục'],
      ['Có trong Scrum Guide', 'Có', 'Không', 'Không'],
      ['Ví dụ', 'Đã kiểm thử, đã rà soát, có tài liệu', 'Báo lỗi khi sai mật khẩu 3 lần', 'Đã có thiết kế giao diện']]],
    ['ul', ['Nếu tổ chức đã có chuẩn DoD, mọi Scrum Team phải theo <b>như mức tối thiểu</b>; có thể khắt khe hơn.', 'Nếu chưa có, <b>Scrum Team</b> phải tự tạo DoD phù hợp với sản phẩm.', '<b>Developers</b> bắt buộc tuân thủ DoD.', 'Nhiều nhóm cùng một sản phẩm phải <b>cùng định nghĩa và cùng tuân thủ một DoD</b>.']],
    ['terms', [
      ['Definition of Done', 'định nghĩa hoàn thành', 'Cam kết của Increment.'],
      ['undone work', 'việc còn thiếu', 'Phần chưa đạt DoD, tích lại thành rủi ro.']]]
  ],
  q: [
    ['sdn', 'Definition of Done giúp gì nhiều nhất cho Scrum Team?', ['Mọi người hiểu giống nhau thế nào là công việc đã xong', 'Quản lý biết ai trong nhóm đang làm chậm tiến độ', 'Khách hàng có căn cứ để phạt khi giao hàng trễ', 'Product Owner có danh sách tính năng cần làm tiếp'], 'DoD tạo minh bạch: một cách hiểu chung về phần việc đã hoàn thành trong Increment.'],
    ['sdn', 'Tổ chức đã có Definition of Done chuẩn. Scrum Team nên làm gì?', ['Tuân theo như mức tối thiểu, có thể thêm điều kiện', 'Bỏ qua vì nhóm tự quản', 'Dùng nguyên văn, vì nhóm không được thêm điều kiện nào', 'Rút gọn cho hợp với độ dài Sprint'], 'Chuẩn của tổ chức là mức sàn. Nhóm có thể đặt cao hơn, không được thấp hơn.'],
    ['sdn', 'Hai Scrum Team cùng làm một sản phẩm. Definition of Done của họ thế nào?', ['Phải cùng định nghĩa và tuân thủ một DoD', 'Mỗi nhóm một DoD hoàn toàn riêng', 'Chỉ nhóm làm phần tích hợp mới cần DoD', 'Do Scrum Master của nhóm lớn hơn quyết định'], 'Increment của hai nhóm phải ghép được với nhau nên cần cùng một chuẩn "Done".'],
    ['sdn', 'Sắp hết Sprint, nhóm đề nghị tạm bỏ bước kiểm thử bảo mật trong DoD để kịp. Phản hồi nào đúng?', ['Không giảm chất lượng; phần chưa đạt DoD thì chưa Done', 'Được, nếu ghi lại để bù ở Sprint sau', 'Được, nếu Product Owner chấp nhận rủi ro và ghi lại bằng văn bản', 'Được, vì Developers sở hữu DoD'], 'Trong Sprint, chất lượng không được giảm. Bỏ bước kiểm thử là tạo việc ẩn và mất minh bạch.'],
    ['sdn', 'Dịp nào phù hợp nhất để cả nhóm xem lại và siết chặt Definition of Done?', ['Sprint Retrospective', 'Daily Scrum', 'Sprint Review', 'Ngay trước khi phát hành'], 'DoD là một trong những thứ Scrum Team soi ở Retrospective.']
  ]
});

L('scrum-21', {
  t: 'Kiểm tra 3: tạo tác và Done', mode: 'test', lim: 15, pick: 5,
  g: ['Đạt từ 85% trước khi sang phần vận dụng', 'Ghép đúng tạo tác, cam kết và người chịu trách nhiệm'],
  k: [['table', ['Tạo tác', 'Cam kết', 'Ai chịu trách nhiệm'], [
    ['Product Backlog', 'Product Goal', 'Product Owner'], ['Sprint Backlog', 'Sprint Goal', 'Developers'], ['Increment', 'Definition of Done', 'Cả Scrum Team tạo ra, Developers tuân thủ DoD']]]],
  q: [
    ['sar', 'Mỗi tạo tác có một cam kết để làm gì?', ['Tăng minh bạch và tập trung, để đo được tiến độ', 'Ràng buộc nhóm về mặt hợp đồng với khách hàng', 'Giúp quản lý phân công việc cho từng người', 'Thay thế cho các sự kiện khi nhóm quá bận'], 'Scrum Guide: cam kết cung cấp thông tin làm tăng minh bạch và tập trung, dựa vào đó đo tiến độ.'],
    ['sar', 'Ai chịu trách nhiệm để Product Backlog minh bạch và dễ hiểu?', ['Product Owner', 'Developers', 'Scrum Master', 'Người viết từng hạng mục'], 'Có thể nhờ người khác viết, nhưng trách nhiệm vẫn thuộc Product Owner.'],
    ['sdn', 'Một hạng mục chưa đạt Definition of Done vào cuối Sprint sẽ được xử lý thế nào?', ['Trở lại Product Backlog để xem xét sau', 'Được phát hành kèm cảnh báo', 'Chuyển thẳng vào Sprint Backlog kế tiếp', 'Bị xóa khỏi danh sách'], 'Nó quay lại Product Backlog. Có chọn tiếp hay không tùy thứ tự lúc đó.'],
    ['sar', 'Cặp nào ghép sai?', ['Sprint Backlog – Definition of Done', 'Product Backlog – Product Goal (dài hạn)', 'Increment – Definition of Done', 'Sprint Backlog – Sprint Goal'], 'Cam kết của Sprint Backlog là Sprint Goal. Đọc kỹ chữ "sai" trong câu hỏi.'],
    ['sdn', 'Tổ chức chưa có chuẩn Definition of Done. Ai phải tạo ra nó?', ['Scrum Team', 'Phòng chất lượng của công ty', 'Khách hàng', 'Scrum Master'], 'Bản 2020 ghi: nếu không có chuẩn của tổ chức, Scrum Team phải tạo DoD phù hợp với sản phẩm.'],
    ['sar', 'Sprint Backlog cần chi tiết tới mức nào?', ['Đủ để kiểm tra tiến độ trong Daily Scrum', 'Đủ để khách hàng đọc hiểu mọi dòng', 'Chia hết thành việc theo giờ ngay ngày đầu', 'Chỉ cần tên của các hạng mục'], 'Scrum Guide: "enough detail that they can inspect their progress in the Daily Scrum". Chi tiết tiếp tục được thêm khi làm.'],
    ['sar', 'Điều gì xảy ra với các hạng mục phía dưới Product Backlog?', ['Có thể còn lớn và mờ, sẽ rõ dần khi tới gần lượt', 'Phải chi tiết ngang với các hạng mục trên cùng', 'Phải bị xóa nếu ba tháng chưa làm', 'Phải được ước lượng chính xác theo giờ'], 'Làm rõ quá sớm những thứ chưa chắc làm là lãng phí. Hạng mục rõ dần nhờ refinement.'],
    ['sdn', 'Nhóm tích lũy nhiều "việc còn thiếu" qua các Sprint, dự định dọn trước khi phát hành. Rủi ro lớn nhất là gì?', ['Không ai biết thực trạng sản phẩm và còn bao nhiêu việc nữa mới dùng được', 'Product Owner phải viết lại toàn bộ Product Backlog từ đầu cho nhóm', 'Scrum Master không còn việc gì để làm trong các Sprint tiếp theo', 'Số điểm hoàn thành của nhóm sẽ bị ghi nhận thấp hơn thực tế'], 'Việc ẩn làm mất minh bạch, khiến kiểm tra và thích ứng dựa trên thông tin sai. Điểm số chỉ là chuyện phụ.']
  ]
});
