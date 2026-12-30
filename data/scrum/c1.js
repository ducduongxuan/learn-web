/* Scrum 01–08: Nền tảng và Scrum Team */
L('scrum-01', {
  t: 'Scrum là gì và PSM I hỏi gì',
  g: ['Nói được Scrum là gì trong một câu', 'Nhìn được toàn cảnh 3-5-3-3 của khung Scrum'],
  k: [
    ['p', 'Scrum là một <b>khung làm việc gọn nhẹ</b> (lightweight framework) giúp con người, nhóm và tổ chức tạo ra giá trị bằng những giải pháp thích ứng cho vấn đề phức tạp. Scrum không phải phương pháp luận, không phải quy trình chi tiết, cũng không chỉ dành cho phần mềm.'],
    ['fig', '<svg viewBox="0 0 400 236" role="img" aria-label="Product Backlog qua Sprint Planning vào Sprint, qua Sprint Review ra Increment, Retrospective khép lại rồi lặp lại"><g fill="none" stroke="var(--scrum)" stroke-width="5"><circle cx="200" cy="118" r="70"/><path d="M58 118h66M276 118h66"/></g><g fill="var(--card)" stroke="var(--scrum)" stroke-width="5"><circle cx="130" cy="118" r="8"/><circle cx="270" cy="118" r="8"/><circle cx="200" cy="188" r="8"/></g><g font-size="14" font-weight="700" text-anchor="middle"><text x="58" y="88">Product</text><text x="58" y="105">Backlog</text><text x="362" y="104">Increment</text><text x="200" y="92">Sprint</text></g><g font-size="12.5" text-anchor="middle"><text x="200" y="112">tối đa 1 tháng</text><text x="200" y="136">Daily Scrum</text><text x="200" y="152">mỗi ngày</text><text x="92" y="142">Sprint</text><text x="92" y="157">Planning</text><text x="306" y="142">Sprint</text><text x="306" y="157">Review</text><text x="200" y="216">Sprint Retrospective</text></g></svg>', 'Một Sprint biến các hạng mục trong Product Backlog thành Increment dùng được.'],
    ['table', ['Nhóm', 'Thành phần'], [
      ['3 trụ cột', 'Transparency, Inspection, Adaptation'],
      ['5 giá trị', 'Commitment, Focus, Openness, Respect, Courage'],
      ['3 trách nhiệm', 'Product Owner, Scrum Master, Developers'],
      ['5 sự kiện', 'Sprint, Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective'],
      ['3 tạo tác và cam kết', 'Product Backlog → Product Goal · Sprint Backlog → Sprint Goal · Increment → Definition of Done']]],
    ['terms', [
      ['framework', 'khung làm việc', 'Chỉ quy định phần cốt lõi, cách làm cụ thể do nhóm tự chọn.'],
      ['complex problem', 'vấn đề phức tạp', 'Chưa biết trước lời giải, phải thử rồi điều chỉnh.'],
      ['accountability', 'trách nhiệm giải trình', 'Từ dùng trong Scrum Guide 2020, thay cho "role".']]],
    ['trap', 'Đề hay gài "Scrum is a methodology" hoặc "Scrum is only for software". Cả hai đều sai.']
  ],
  q: [
    ['sth', 'Scrum được mô tả đúng nhất là gì?', ['Một khung làm việc gọn nhẹ', 'Một phương pháp luận đầy đủ', 'Một quy trình phát triển phần mềm', 'Một bộ công cụ quản lý công việc'], 'Scrum Guide gọi Scrum là lightweight framework. Khung chỉ nêu phần thiết yếu; quy trình và kỹ thuật cụ thể do nhóm bổ sung.'],
    ['sth', 'Có thể bỏ bớt vài phần của Scrum mà vẫn gọi là Scrum.', 'S', 'Scrum Guide nói khung Scrum là bất biến (immutable). Dùng một phần vẫn được, nhưng kết quả không phải là Scrum.'],
    ['sar', 'Ghép nào đúng giữa tạo tác và cam kết?', ['Increment – Definition of Done', 'Product Backlog – Sprint Goal', 'Sprint Backlog – Product Goal', 'Increment – Sprint Goal'], 'Product Backlog đi với Product Goal, Sprint Backlog với Sprint Goal, Increment với Definition of Done.'],
    ['stm', 'Một Scrum Team gồm những ai? (Chọn 3)', ['Product Owner', 'Scrum Master', 'Developers', 'Project Manager', 'Business Analyst'], 'Chỉ có ba trách nhiệm. Người làm phân tích hay kiểm thử trong nhóm đều là Developers. Scrum không có Project Manager.', { m: 3 }],
    ['sev', 'Scrum có bao nhiêu sự kiện chính thức?', ['5', '4', '3', '6'], 'Gồm Sprint (chứa các sự kiện khác), Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective. Refinement là hoạt động liên tục, không phải sự kiện.']
  ]
});

L('scrum-02', {
  t: 'Chủ nghĩa thực nghiệm: ba trụ cột',
  g: ['Giải thích được Transparency, Inspection, Adaptation', 'Biết vì sao thiếu một trụ cột thì hai trụ còn lại mất tác dụng'],
  k: [
    ['p', 'Scrum dựa trên <b>empiricism</b> (kiến thức đến từ kinh nghiệm, quyết định dựa trên điều quan sát được) và <b>lean thinking</b> (giảm lãng phí, tập trung vào điều thiết yếu).'],
    ['flow', ['Transparency<small>Mọi người cùng thấy đúng thực trạng</small>', 'Inspection<small>Soi tạo tác và tiến độ thường xuyên</small>', 'Adaptation<small>Chỉnh sớm nhất có thể khi lệch</small>']],
    ['table', ['Thiếu trụ cột', 'Hậu quả'], [
      ['Không minh bạch', 'Soi vào thông tin sai, quyết định sai, lãng phí'],
      ['Không kiểm tra', 'Lệch hướng mà không ai biết'],
      ['Không thích ứng', 'Kiểm tra trở nên vô nghĩa, vì biết lệch mà không sửa']]],
    ['terms', [
      ['empiricism', 'chủ nghĩa thực nghiệm', 'Quyết định dựa trên những gì đã quan sát.'],
      ['lean thinking', 'tư duy tinh gọn', 'Giảm lãng phí, tập trung vào điều thiết yếu.'],
      ['cadence', 'nhịp đều', 'Các sự kiện diễn ra theo nhịp để kiểm tra có tần suất.']]],
    ['tip', 'Khi đề hỏi "điều gì bị ảnh hưởng nhất", hãy tìm xem thông tin có bị che đi không. Che thông tin là mất Transparency, và nó kéo theo hai trụ còn lại.']
  ],
  q: [
    ['sth', 'Ba trụ cột của Scrum là gì? (Chọn 3)', ['Transparency', 'Inspection', 'Adaptation', 'Commitment', 'Planning', 'Velocity'], 'Commitment là một trong 5 giá trị, không phải trụ cột. Planning và Velocity không thuộc nhóm nào.', { m: 3 }],
    ['sth', 'Nhóm giấu việc một tính năng chưa đạt Definition of Done và vẫn trình bày ở Sprint Review. Trụ cột nào bị phá vỡ trước tiên?', ['Transparency', 'Inspection', 'Adaptation', 'Focus'], 'Người dự nhìn vào thông tin sai lệch, tức là mất minh bạch. Từ đó việc kiểm tra và thích ứng cũng sai theo. Focus là giá trị, không phải trụ cột.'],
    ['sth', 'Scrum được xây dựng trên hai nền tảng nào? (Chọn 2)', ['Empiricism', 'Lean thinking', 'Waterfall', 'Six Sigma', 'Critical path method'], 'Scrum Guide 2020: "Scrum is founded on empiricism and lean thinking."', { m: 2 }],
    ['sth', 'Khi nào nên thích ứng nếu phát hiện sản phẩm lệch khỏi giới hạn chấp nhận được?', ['Càng sớm càng tốt', 'Đợi đến Sprint Review', 'Đợi Product Owner duyệt kế hoạch', 'Đầu Sprint kế tiếp'], 'Điều chỉnh phải làm sớm nhất có thể để giảm lệch thêm. Không cần chờ một sự kiện cụ thể.'],
    ['sth', 'Các sự kiện Scrum được thiết kế chủ yếu để làm gì?', ['Tạo cơ hội để kiểm tra và thích ứng', 'Báo cáo tiến độ công việc cho cấp trên', 'Phân công công việc cho từng người', 'Ghi lại biên bản và quyết định dự án'], 'Mỗi sự kiện là một dịp chính thức để inspect và adapt. Scrum không có sự kiện dành cho báo cáo hay giao việc.']
  ]
});

L('scrum-03', {
  t: 'Năm giá trị Scrum',
  g: ['Thuộc 5 giá trị và một hành vi minh họa cho mỗi giá trị', 'Nhận ra giá trị bị vi phạm trong tình huống'],
  k: [
    ['table', ['Giá trị', 'Ý trong Scrum', 'Ví dụ'], [
      ['Commitment', 'Cam kết đạt mục tiêu và hỗ trợ nhau', 'Cả nhóm giúp một người đang kẹt để giữ Sprint Goal'],
      ['Focus', 'Dồn sức cho công việc của Sprint', 'Từ chối việc chen ngang không liên quan Sprint Goal'],
      ['Openness', 'Cởi mở về công việc và khó khăn', 'Nói sớm rằng mình đang chậm'],
      ['Respect', 'Tôn trọng nhau là người có năng lực, độc lập', 'Lắng nghe ý kiến trái chiều'],
      ['Courage', 'Dám làm điều đúng, dám xử lý vấn đề khó', 'Nói với Product Owner rằng hạng mục chưa đạt DoD']]],
    ['p', 'Khi cả nhóm và những người làm việc cùng sống theo 5 giá trị này, ba trụ cột trở nên sống động và <b>tạo dựng lòng tin</b>.'],
    ['terms', [
      ['Commitment', 'cam kết', 'Cam kết đạt mục tiêu của nhóm, không phải cam kết làm hết mọi hạng mục.'],
      ['Openness', 'cởi mở', 'Áp dụng cho cả nhóm lẫn các bên liên quan.'],
      ['Courage', 'can đảm', 'Can đảm làm điều đúng và đối mặt vấn đề khó.']]],
    ['tip', 'Cách nhớ: <b>C</b>an đảm, <b>C</b>am kết, <b>T</b>ập trung, <b>C</b>ởi mở, <b>T</b>ôn trọng.']
  ],
  q: [
    ['sth', 'Đâu là một trong 5 giá trị Scrum?', ['Courage', 'Transparency', 'Velocity', 'Efficiency'], 'Transparency là trụ cột, Velocity là chỉ số bổ trợ, Efficiency không có trong danh sách.'],
    ['sth', 'Một Developer gặp khó suốt ba ngày nhưng không nói với ai. Giá trị nào thiếu rõ nhất?', ['Openness', 'Focus', 'Commitment', 'Respect'], 'Không chia sẻ khó khăn là thiếu cởi mở. Đề chưa cho biết gì về các giá trị còn lại.'],
    ['sth', 'Commitment trong Scrum nghĩa là nhóm cam kết hoàn thành mọi hạng mục đã chọn trong Sprint.', 'S', 'Nhóm cam kết đạt mục tiêu và hỗ trợ lẫn nhau. Phạm vi trong Sprint có thể được làm rõ và thương lượng lại với Product Owner.'],
    ['sth', 'Khi các giá trị Scrum được cả nhóm thể hiện, điều gì được tạo nên?', ['Lòng tin, và ba trụ cột trở nên sống động', 'Tốc độ tăng gấp đôi', 'Không còn cần Scrum Master, vì nhóm đã trưởng thành', 'Ước lượng luôn chính xác'], 'Scrum Guide: các trụ cột "come to life building trust". Scrum không hứa về tốc độ hay độ chính xác của ước lượng.'],
    ['sth', 'Giám đốc yêu cầu Developers làm thêm một báo cáo không liên quan Sprint Goal ngay trong Sprint. Từ chối khéo và mời giám đốc trao đổi với Product Owner thể hiện rõ nhất giá trị nào?', ['Focus và Courage', 'Respect và Velocity', 'Openness và Inspection', 'Commitment và Adaptation'], 'Giữ việc của Sprint là Focus; dám nói điều khó với cấp trên là Courage. Velocity, Inspection và Adaptation không phải giá trị.']
  ]
});

L('scrum-04', {
  t: 'Scrum Team: nhỏ, tự quản, đa năng',
  g: ['Nắm đặc điểm của một Scrum Team', 'Biết khi nào nên tách nhóm và tách thế nào'],
  k: [
    ['ul', ['Thường <b>10 người trở xuống</b>, đủ nhỏ để linh hoạt, đủ lớn để làm được việc có ý nghĩa trong một Sprint.', '<b>Cross-functional</b>: cả nhóm có đủ kỹ năng để tạo giá trị mỗi Sprint. Không yêu cầu từng người phải biết hết.', '<b>Self-managing</b>: tự quyết ai làm gì, khi nào, làm thế nào.', 'Không có nhóm con, không có cấp bậc bên trong.']],
    ['cmp', ['Scrum Guide 2017', ['Development Team là nhóm trong nhóm', 'Self-organizing: chọn ai làm và làm thế nào']], ['Scrum Guide 2020', ['Một Scrum Team duy nhất, cùng một mục tiêu', 'Self-managing: chọn ai, làm thế nào và làm gì']]],
    ['p', 'Nếu nhóm quá đông, hãy tách thành nhiều Scrum Team gắn kết, <b>cùng một sản phẩm</b>. Các nhóm đó dùng chung Product Goal, Product Backlog và Product Owner.'],
    ['terms', [
      ['cross-functional', 'đa năng (theo nhóm)', 'Cả nhóm có đủ mọi kỹ năng cần thiết.'],
      ['self-managing', 'tự quản', 'Tự quyết ai làm gì, khi nào và làm thế nào.'],
      ['cohesive unit', 'một khối gắn kết', 'Tập trung vào một mục tiêu tại một thời điểm: Product Goal.']]]
  ],
  q: [
    ['stm', 'Một Scrum Team thường có bao nhiêu người?', ['10 người trở xuống', 'Đúng 7 người', 'Từ 3 đến 9 Developers', 'Từ 11 đến 15 người'], 'Bản 2020 ghi "typically 10 or fewer people". Con số 3–9 Developers thuộc bản 2017 và là bẫy quen thuộc.'],
    ['stm', 'Cross-functional nghĩa là mỗi thành viên phải thành thạo mọi kỹ năng.', 'S', 'Yêu cầu đặt lên cả nhóm: gộp lại phải đủ kỹ năng. Từng người vẫn có thể có chuyên môn riêng.'],
    ['stm', 'Ai quyết định ai làm gì, khi nào và làm thế nào trong Scrum Team?', ['Chính Scrum Team', 'Scrum Master', 'Product Owner', 'Quản lý bộ phận'], 'Đây là định nghĩa của self-managing. Không ai bên ngoài giao việc cho từng người.'],
    ['stm', 'Ba Scrum Team cùng phát triển một sản phẩm. Họ nên có gì chung? (Chọn 3)', ['Product Goal', 'Product Backlog', 'Product Owner', 'Sprint Backlog', 'Scrum Master'], 'Một sản phẩm có một Product Goal, một Product Backlog, một Product Owner. Sprint Backlog là của từng nhóm; Scrum Master có thể chung hoặc riêng.', { m: 3 }],
    ['stm', 'Nhóm có hai người chuyên kiểm thử và muốn lập "nhóm QA" riêng bên trong Scrum Team. Điều này đúng hay sai theo Scrum?', ['Sai, vì trong Scrum Team không có nhóm con', 'Đúng, nếu Scrum Master đồng ý', 'Đúng, vì mỗi kỹ năng cần một nhóm riêng', 'Sai, vì Scrum không cho phép kiểm thử'], 'Scrum Guide: "Within a Scrum Team, there are no sub-teams or hierarchies." Kiểm thử là việc chung của Developers.']
  ]
});

L('scrum-05', {
  t: 'Developers làm gì',
  g: ['Thuộc 4 trách nhiệm của Developers', 'Biết việc gì chỉ Developers được quyết'],
  k: [
    ['p', 'Developers là những người trong Scrum Team cam kết tạo ra mọi phần của một <b>Increment dùng được</b> trong mỗi Sprint. Tên gọi này không chỉ người lập trình.'],
    ['ol', ['Lập kế hoạch cho Sprint, tức là <b>Sprint Backlog</b>.', 'Giữ chất lượng bằng cách tuân theo <b>Definition of Done</b>.', 'Điều chỉnh kế hoạch <b>mỗi ngày</b> theo hướng Sprint Goal.', 'Giữ cho nhau trách nhiệm như những người <b>chuyên nghiệp</b>.']],
    ['table', ['Quyết định', 'Ai quyết'], [
      ['Chọn bao nhiêu hạng mục vào Sprint', 'Developers, sau khi trao đổi với Product Owner'],
      ['Chuyển hạng mục thành Increment thế nào', 'Chỉ Developers'],
      ['Ước lượng kích cỡ hạng mục', 'Developers, những người sẽ làm'],
      ['Thứ tự Product Backlog', 'Product Owner']]],
    ['terms', [
      ['usable Increment', 'phần tăng trưởng dùng được', 'Đạt Definition of Done và có thể đem dùng ngay.'],
      ['sizing', 'ước lượng kích cỡ', 'Do Developers chịu trách nhiệm.']]]
  ],
  q: [
    ['stm', 'Ai chịu trách nhiệm ước lượng kích cỡ các hạng mục trong Product Backlog?', ['Developers', 'Product Owner', 'Scrum Master', 'Các bên liên quan'], 'Những người sẽ làm công việc là người ước lượng. Product Owner có thể giúp họ hiểu và cân nhắc đánh đổi, nhưng không ước lượng thay.'],
    ['stm', 'Ai quyết định cách biến một hạng mục Product Backlog thành Increment?', ['Chỉ Developers', 'Scrum Master và Developers', 'Product Owner', 'Kiến trúc sư trưởng của công ty'], 'Scrum Guide: "No one else tells them how to turn Product Backlog items into Increments of value."'],
    ['stm', 'Trách nhiệm nào thuộc về Developers? (Chọn 2)', ['Lập Sprint Backlog', 'Tuân thủ Definition of Done để giữ chất lượng', 'Sắp thứ tự Product Backlog', 'Hủy Sprint khi cần'], 'Sắp thứ tự Product Backlog và hủy Sprint thuộc về Product Owner.', { m: 2 }],
    ['stm', 'Người thiết kế giao diện làm việc trong Scrum Team được gọi là gì theo Scrum Guide?', ['Developer', 'Designer', 'UX Lead', 'Thành viên hỗ trợ'], 'Ai góp phần tạo ra Increment đều là Developer, bất kể chuyên môn.'],
    ['stm', 'Giữa Sprint, Developers thấy khối lượng nhiều hơn dự tính. Việc nên làm trước tiên là gì?', ['Trao đổi lại phạm vi với Product Owner', 'Kéo dài Sprint thêm vài ngày cho kịp', 'Nới lỏng Definition of Done một chút', 'Chờ đến Sprint Review rồi thông báo'], 'Phạm vi có thể làm rõ và thương lượng lại với Product Owner, miễn không gây hại Sprint Goal. Không đổi độ dài Sprint đang chạy và không hạ chất lượng.']
  ]
});

L('scrum-06', {
  t: 'Product Owner: tối đa hóa giá trị',
  g: ['Phân biệt việc Product Owner chịu trách nhiệm và việc có thể nhờ người khác', 'Xử lý tình huống nhiều người đòi thay đổi thứ tự'],
  k: [
    ['p', 'Product Owner chịu trách nhiệm <b>tối đa hóa giá trị</b> của sản phẩm do Scrum Team tạo ra, và quản lý Product Backlog hiệu quả:'],
    ['ul', ['Xây dựng và truyền đạt rõ Product Goal', 'Tạo và truyền đạt rõ các hạng mục Product Backlog', 'Sắp thứ tự các hạng mục', 'Giữ Product Backlog minh bạch, dễ thấy, dễ hiểu']],
    ['cmp', ['Được phép', ['Giao người khác viết hạng mục', 'Đại diện mong muốn của nhiều bên liên quan', 'Hủy Sprint khi Sprint Goal lỗi thời']], ['Không được', ['Là một ủy ban', 'Mất quyền quyết định cuối về thứ tự', 'Giao việc cho từng Developer']]],
    ['tip', 'Product Owner là <b>một người</b>. Có thể giao việc cho người khác làm, nhưng vẫn là người chịu trách nhiệm (accountable). Ai muốn đổi thứ tự thì phải thuyết phục Product Owner.'],
    ['terms', [
      ['Product Owner', 'người sở hữu sản phẩm', 'Một người, không phải một ủy ban.'],
      ['ordering', 'sắp thứ tự', 'Bản 2020 dùng "ordered", không dùng "prioritized".']]]
  ],
  q: [
    ['stm', 'Ai có quyền quyết định cuối cùng về thứ tự Product Backlog?', ['Product Owner', 'Khách hàng lớn nhất', 'Developers', 'Scrum Master'], 'Muốn thay đổi thứ tự thì phải thuyết phục Product Owner. Cả tổ chức cần tôn trọng quyết định này.'],
    ['stm', 'Product Owner có thể nhờ Developers viết hạng mục Product Backlog.', 'Đ', 'Có thể giao việc, nhưng Product Owner vẫn là người chịu trách nhiệm.'],
    ['stm', 'Giám đốc kinh doanh yêu cầu thẳng một Developer thêm tính năng. Developer nên làm gì?', ['Mời giám đốc trao đổi với Product Owner', 'Làm ngay vì đó là yêu cầu của lãnh đạo', 'Từ chối và không nói với ai', 'Đưa thẳng vào Sprint Backlog'], 'Không ai được bắt Developers làm theo một bộ yêu cầu khác. Người ngoài vẫn được trao đổi với Developers, nhưng muốn đổi Product Backlog thì phải thuyết phục Product Owner.'],
    ['stm', 'Vì sản phẩm lớn, công ty lập hội đồng 5 người cùng làm Product Owner. Nhận xét nào đúng?', ['Không đúng Scrum, vì Product Owner là một người', 'Đúng, nếu họ bỏ phiếu', 'Đúng, nếu có Scrum Master chủ trì các buổi họp hội đồng', 'Không đúng, vì cần ít nhất 7 người'], 'Product Owner là một người, có thể đại diện ý muốn của hội đồng. Hội đồng đưa ý kiến, một người quyết định.'],
    ['spr', 'Thước đo nào phản ánh tốt nhất Product Owner đang làm tốt?', ['Giá trị sản phẩm mang lại cho người dùng', 'Số hạng mục nhóm hoàn thành mỗi Sprint', 'Số giờ làm việc thực tế của Developers', 'Số cuộc họp với các bên liên quan'], 'Trách nhiệm là tối đa hóa giá trị, không phải sản lượng. Làm nhiều tính năng ít người dùng không phải là tốt.']
  ]
});

L('scrum-07', {
  t: 'Scrum Master: người lãnh đạo phục vụ',
  g: ['Biết Scrum Master phục vụ ba đối tượng nào', 'Chọn được cách ứng xử đúng thay vì làm thay nhóm'],
  k: [
    ['p', 'Scrum Master chịu trách nhiệm <b>thiết lập Scrum</b> như Scrum Guide mô tả và chịu trách nhiệm về <b>hiệu quả của Scrum Team</b>. Bản 2020 gọi họ là "true leaders who serve".'],
    ['table', ['Phục vụ', 'Bằng cách'], [
      ['Scrum Team', 'Huấn luyện tự quản, giúp tập trung vào Increment đạt DoD, làm cho trở ngại được loại bỏ, giữ các sự kiện diễn ra tích cực và đúng timebox'],
      ['Product Owner', 'Tìm kỹ thuật quản lý Product Backlog, giúp nhóm hiểu hạng mục, hỗ trợ cộng tác với các bên liên quan'],
      ['Tổ chức', 'Dẫn dắt, đào tạo áp dụng Scrum, gỡ rào cản giữa các bên liên quan và Scrum Team']]],
    ['cmp', ['Scrum Master nên', ['Đặt câu hỏi để nhóm tự tìm lời giải', 'Dạy vì sao, không chỉ dạy luật', 'Gỡ trở ngại nhóm không tự gỡ được']], ['Scrum Master không', ['Giao việc, theo dõi giờ công', 'Báo cáo tiến độ thay nhóm', 'Quyết định thay Product Owner hay Developers']]],
    ['trap', 'Đáp án có "Scrum Master assigns…", "tells…" hoặc "decides for the team" gần như luôn sai. Tìm đáp án có "coach", "facilitate", "help the team…".'],
    ['terms', [
      ['true leader who serves', 'nhà lãnh đạo thực thụ biết phục vụ', 'Cách gọi trong bản 2020.'],
      ['impediment', 'trở ngại', 'Thứ cản trở tiến độ của nhóm.'],
      ['facilitate', 'điều phối, hỗ trợ', 'Giúp cuộc trao đổi đạt mục đích, không áp đặt nội dung.']]]
  ],
  q: [
    ['stm', 'Scrum Master chịu trách nhiệm về điều gì? (Chọn 2)', ['Thiết lập Scrum như Scrum Guide mô tả', 'Hiệu quả của Scrum Team', 'Tối đa hóa giá trị sản phẩm', 'Ước lượng Product Backlog'], 'Tối đa hóa giá trị là của Product Owner, ước lượng là của Developers.', { m: 2 }],
    ['sco', 'Hai Developer tranh cãi về cách thiết kế. Scrum Master nên làm gì trước tiên?', ['Giúp cả hai trao đổi để nhóm tự đi đến quyết định', 'Chọn thiết kế tốt hơn', 'Nhờ quản lý bộ phận quyết, vì người đó có quyền cao hơn', 'Tách hai người sang hai nhóm'], 'Nhóm tự quản. Scrum Master điều phối cuộc trao đổi chứ không quyết định thay.'],
    ['stm', 'Scrum Master phải có mặt để Daily Scrum được diễn ra.', 'S', 'Scrum Master chỉ cần bảo đảm sự kiện diễn ra, tích cực và đúng timebox. Developers tự tổ chức Daily Scrum.'],
    ['sco', 'Nhóm mới thường xuyên chờ Scrum Master giao việc. Cách ứng xử nào phù hợp nhất?', ['Huấn luyện nhóm tự chọn việc theo Sprint Goal', 'Giao việc tạm thời cho đến khi nhóm quen dần', 'Nhờ Product Owner giao việc cho từng người', 'Lập bảng phân công cố định cho cả Sprint'], 'Mục tiêu là self-management. Giao việc thay, dù tạm thời, càng làm nhóm phụ thuộc.'],
    ['stm', 'Việc nào Scrum Master làm để phục vụ tổ chức?', ['Gỡ rào cản giữa các bên liên quan và Scrum Team', 'Duyệt ngân sách dự án', 'Đánh giá năng lực từng Developer vào cuối mỗi quý', 'Ký hợp đồng với nhà cung cấp'], 'Scrum Guide liệt kê "removing barriers between stakeholders and Scrum Teams" trong phần phục vụ tổ chức.']
  ]
});

L('scrum-08', {
  t: 'Kiểm tra 1: nền tảng và Scrum Team', mode: 'test', lim: 12, pick: 6,
  g: ['Đạt từ 85% trước khi sang phần sự kiện', 'Quen nhịp 45–60 giây một câu'],
  k: [['tip', 'Câu nhiều đáp án thường ghi rõ số đáp án phải chọn, nhưng cũng có câu chỉ ghi “choose all that apply”. Hãy coi như chọn thiếu hoặc thừa là mất điểm cả câu.']],
  q: [
    ['sth', 'Phát biểu nào đúng về Scrum?', ['Scrum cố ý chưa đầy đủ, chỉ nêu phần cần để áp dụng lý thuyết Scrum', 'Scrum hướng dẫn chi tiết từng kỹ thuật ước lượng và cách viết yêu cầu', 'Scrum thay thế mọi quy trình khác trong tổ chức', 'Scrum chỉ dùng được khi yêu cầu đã rõ'], 'Scrum Guide: khung "purposefully incomplete". Nhiều quy trình, kỹ thuật khác có thể dùng bên trong khung.'],
    ['stm', 'Ai trong Scrum Team chịu trách nhiệm tạo ra Increment có giá trị mỗi Sprint?', ['Toàn bộ Scrum Team', 'Chỉ Developers', 'Chỉ Product Owner', 'Scrum Master'], 'Bản 2020: "The entire Scrum Team is accountable for creating a valuable, useful Increment every Sprint."'],
    ['stm', 'Sau vài Sprint, nhóm 14 người nói chuyện rất khó và chậm. Lựa chọn nào phù hợp Scrum?', ['Tách thành các Scrum Team gắn kết, dùng chung Product Backlog', 'Chọn hai trưởng nhóm phụ', 'Bỏ Daily Scrum và chuyển sang nhắn tin để cả nhóm tiết kiệm thời gian', 'Kéo dài Sprint thành 6 tuần'], 'Nhóm quá đông thì tách thành nhiều Scrum Team cho cùng sản phẩm. Không lập cấp bậc bên trong, không bỏ sự kiện, Sprint không quá một tháng.'],
    ['sth', 'Adaptation trở nên khó hơn khi những người liên quan không được trao quyền hoặc không tự quản.', 'Đ', 'Scrum Guide nói rõ điều này: thích ứng khó hơn khi người trong cuộc không được trao quyền.'],
    ['sco', 'Developers thường phải chờ phê duyệt từ phòng hạ tầng, làm chậm mọi Sprint. Ai nên giúp gỡ?', ['Scrum Master, bằng cách làm việc với tổ chức để gỡ rào cản', 'Product Owner, bằng cách bỏ các hạng mục cần hạ tầng', 'Từng Developer tự gửi khiếu nại', 'Không ai, vì chuyện của phòng hạ tầng nằm ngoài trách nhiệm của Scrum Team'], 'Scrum Master làm cho trở ngại được loại bỏ, nhất là trở ngại ở cấp tổ chức mà nhóm không tự gỡ được.'],
    ['stm', 'Một người có thể vừa là Product Owner vừa là Developer trong cùng nhóm.', 'Đ', 'Scrum Guide không cấm. Nếu Product Owner hoặc Scrum Master trực tiếp làm hạng mục trong Sprint Backlog, họ tham gia Daily Scrum với tư cách Developer.']
  ]
});
