/* Scrum 22–30: Vận dụng */
L('scrum-22', {
  t: 'Nhiều nhóm, một sản phẩm',
  g: ['Biết thứ gì dùng chung, thứ gì của riêng từng nhóm', 'Chọn được cách chia nhóm ít phụ thuộc'],
  k: [
    ['table', ['Dùng chung cho cả sản phẩm', 'Riêng từng Scrum Team'], [
      ['Một Product Backlog', 'Sprint Backlog'], ['Một Product Goal', 'Sprint Goal của nhóm'], ['Một Product Owner', 'Developers'], ['Một Definition of Done chung', 'Daily Scrum, Retrospective của nhóm']]],
    ['cmp', ['Nhóm theo tính năng (feature team)', ['Có đủ kỹ năng để làm trọn một tính năng', 'Ít phải chờ nhóm khác', 'Tạo Increment dùng được mỗi Sprint']], ['Nhóm theo thành phần (component team)', ['Nhóm giao diện, nhóm cơ sở dữ liệu…', 'Nhiều phụ thuộc, dễ nghẽn', 'Khó có phần dùng được sau mỗi Sprint']]],
    ['ul', ['Các nhóm phải <b>tích hợp</b> công việc để có Increment dùng được trong Sprint.', 'Các nhóm <b>không bắt buộc</b> bắt đầu Sprint cùng ngày hay cùng độ dài, nhưng đồng bộ thường giảm phức tạp.', 'Một Scrum Master có thể phục vụ nhiều nhóm.']],
    ['terms', [
      ['integration', 'tích hợp', 'Ghép phần việc của các nhóm thành một Increment chạy được.'],
      ['dependency', 'sự phụ thuộc', 'Nhóm này phải chờ nhóm kia. Càng ít càng tốt.'],
      ['Nexus', 'khung mở rộng của Scrum.org', 'Dành cho khoảng 3–9 Scrum Team cùng một sản phẩm. PSM I chỉ cần biết tên.']]]
  ],
  q: [
    ['stm', 'Sáu Scrum Team cùng làm một sản phẩm. Cần bao nhiêu Product Owner?', ['Một', 'Sáu', 'Hai, mỗi người ba nhóm', 'Tùy độ dài Sprint'], 'Một sản phẩm có một Product Owner và một Product Backlog, bất kể số nhóm.'],
    ['sev', 'Các Scrum Team cùng một sản phẩm phải bắt đầu Sprint cùng một ngày.', 'S', 'Scrum không quy định điều này. Yêu cầu là các phần việc phải tích hợp được thành Increment dùng được.'],
    ['stm', 'Cách chia nhóm nào giúp giảm phụ thuộc nhất?', ['Mỗi nhóm đủ kỹ năng làm trọn một tính năng', 'Mỗi nhóm phụ trách một tầng kỹ thuật', 'Một nhóm lập trình, một nhóm kiểm thử', 'Mỗi nhóm gồm những người có cùng một chuyên môn'], 'Nhóm theo tầng hoặc theo chuyên môn buộc phải chờ nhau, khó có phần dùng được sau mỗi Sprint.'],
    ['sar', 'Bốn nhóm cùng sản phẩm. Khi nào công việc của họ cần được tích hợp?', ['Trong Sprint, để có Increment dùng được', 'Sau khi cả bốn nhóm làm xong mọi tính năng', 'Trong một Sprint tích hợp riêng cuối dự án', 'Khi khách hàng yêu cầu xem bản thử'], 'Phần chưa tích hợp thì chưa dùng được, tức là chưa Done. Để dồn về cuối là tích rủi ro.'],
    ['stm', 'Hai nhóm phát hiện công việc của mình phụ thuộc nhau. Ai nên phối hợp để xử lý?', ['Developers của hai nhóm trao đổi trực tiếp', 'Một quản lý dự án chuyên phụ trách phần phụ thuộc', 'Chỉ hai Scrum Master họp với nhau', 'Khách hàng chọn nhóm nào làm trước'], 'Những người làm việc tự phối hợp là nhanh nhất. Scrum Master có thể hỗ trợ, Product Owner có thể đổi thứ tự để giảm phụ thuộc.']
  ]
});

L('scrum-23', {
  t: 'Tự quản và điều phối',
  g: ['Chọn được mức can thiệp vừa đủ của Scrum Master', 'Nắm vài kỹ thuật điều phối cuộc trao đổi'],
  k: [
    ['p', 'Tự quản (self-management) không có nghĩa là không có giới hạn. Nhóm tự quyết <b>trong khuôn khổ</b> của Scrum, Product Goal và chuẩn chất lượng.'],
    ['flow', ['Dạy (teach)<small>khi nhóm chưa biết</small>', 'Kèm (mentor)<small>chia sẻ kinh nghiệm</small>', 'Khai vấn (coach)<small>hỏi để nhóm tự tìm</small>', 'Điều phối (facilitate)<small>giữ trao đổi đúng hướng</small>']],
    ['table', ['Tình huống', 'Kỹ thuật gợi ý'], [
      ['Vài người nói át cả nhóm', 'Mỗi người viết ra giấy trước rồi mới bàn'],
      ['Bàn mãi không quyết', 'Đặt timebox, bỏ phiếu theo mức đồng thuận'],
      ['Nhóm im lặng', 'Chia nhóm nhỏ, hỏi câu mở'],
      ['Lạc đề', 'Ghi vào danh sách chờ, quay lại mục đích']]],
    ['terms', [
      ['facilitation', 'điều phối', 'Giúp nhóm đạt mục đích cuộc họp, giữ trung lập về nội dung.'],
      ['coaching', 'khai vấn', 'Đặt câu hỏi để người khác tự tìm lời giải.'],
      ['self-management', 'tự quản', 'Scrum Team tự quyết ai làm gì, khi nào và làm thế nào.']]]
  ],
  q: [
    ['sco', 'Trong Sprint Planning, hai người giàu kinh nghiệm nói hết phần người khác. Scrum Master nên làm gì?', ['Đổi hình thức để ai cũng viết ý kiến trước khi bàn', 'Yêu cầu hai người đó rời phòng trong một lúc', 'Tự tổng hợp ý kiến của mọi người rồi quyết định cho nhanh', 'Để yên, vì nhóm tự quản thì tự xử lý được'], 'Điều phối là tạo điều kiện để mọi người đóng góp. Đuổi người hay quyết thay đều phá tự quản.'],
    ['sco', 'Nhóm vừa thành lập, chưa ai biết Scrum. Cách tiếp cận phù hợp nhất lúc đầu là gì?', ['Dạy các khái niệm cốt lõi rồi cùng thực hành', 'Chỉ đặt câu hỏi mở và chờ nhóm tự tìm ra', 'Áp dụng dần từng sự kiện trong vòng sáu tháng', 'Cử một trưởng nhóm để giao việc'], 'Người chưa biết thì cần được dạy trước. Khai vấn hiệu quả khi nhóm đã có nền. Áp dụng một phần thì không phải Scrum.'],
    ['sco', 'Tự quản nghĩa là nhóm được bỏ qua Definition of Done của tổ chức nếu thấy bất tiện.', 'S', 'Tự quản diễn ra trong khuôn khổ. Chuẩn DoD của tổ chức là mức tối thiểu mọi nhóm phải theo.'],
    ['sco', 'Quản lý bộ phận muốn phân công việc hằng ngày cho Developers. Scrum Master nên làm gì trước?', ['Giúp quản lý hiểu lợi ích của tự quản và cách hỗ trợ nhóm', 'Đồng ý nếu quản lý chỉ phân công vào buổi sáng', 'Bảo Developers lờ đi mọi yêu cầu của quản lý cho tới hết Sprint này', 'Tự phân công thay để quản lý khỏi can thiệp'], 'Scrum Master phục vụ cả tổ chức: giúp mọi người hiểu tương tác nào có ích cho Scrum Team.'],
    ['sco', 'Dấu hiệu nào cho thấy một nhóm đang tự quản tốt? (Chọn 2)', ['Developers tự điều chỉnh kế hoạch mỗi ngày', 'Nhóm tự chọn cách giải quyết vấn đề kỹ thuật', 'Mọi quyết định đều chờ Scrum Master', 'Mỗi người chỉ làm phần việc được ghi tên', 'Không bao giờ có bất đồng ý kiến'], 'Bất đồng vẫn có ở nhóm tốt; điểm khác là họ tự xử lý được.', { m: 2 }]
  ]
});

L('scrum-24', {
  t: 'Xung đột và trở ngại',
  g: ['Xử lý xung đột theo hướng để nhóm tự giải quyết', 'Phân biệt trở ngại nhóm tự gỡ và trở ngại cần Scrum Master'],
  k: [
    ['p', 'Xung đột về ý tưởng là bình thường và có ích. Vấn đề là xung đột kéo dài làm hỏng <b>tôn trọng</b> và <b>cởi mở</b>.'],
    ['flow', ['Khuyến khích hai bên nói chuyện trực tiếp', 'Nếu chưa được: Scrum Master điều phối', 'Đưa ra Retrospective nếu ảnh hưởng cả nhóm', 'Nhờ hỗ trợ bên ngoài khi đã hết cách']],
    ['cmp', ['Nhóm tự gỡ được', ['Bất đồng về thiết kế', 'Môi trường thử bị lỗi nhỏ', 'Thiếu thông tin về hạng mục']], ['Cần Scrum Master giúp', ['Quy trình duyệt của công ty quá chậm', 'Nhân sự bị kéo sang dự án khác', 'Phòng ban khác không hợp tác']]],
    ['trap', 'Scrum Master <b>làm cho trở ngại được gỡ bỏ</b> (causing the removal), không nhất thiết tự tay gỡ. Đáp án "Scrum Master giải quyết mọi vấn đề của nhóm" thường sai.'],
    ['terms', [
      ['conflict', 'xung đột', 'Có thể có ích nếu xoay quanh ý tưởng, không nhắm vào con người.'],
      ['escalate', 'đưa lên cấp trên', 'Bước cuối cùng, sau khi đã thử ở cấp thấp hơn.']]]
  ],
  q: [
    ['sco', 'Hai Developer không chịu nói chuyện với nhau sau một lần cãi vã. Bước đầu tiên phù hợp là gì?', ['Khuyến khích và giúp họ nói chuyện trực tiếp với nhau', 'Báo phòng nhân sự để xử lý theo quy định', 'Chuyển một người sang nhóm khác ngay', 'Lờ đi, vì chuyện cá nhân không thuộc phạm vi của Scrum Team'], 'Bắt đầu ở cấp thấp nhất. Chỉ đưa lên cao khi các bước trước không hiệu quả.'],
    ['sco', 'Trở ngại nào cần Scrum Master giúp nhất?', ['Quy trình duyệt của công ty làm nhóm chờ 5 ngày mỗi lần', 'Hai Developer chưa thống nhất cách đặt tên biến trong mã nguồn', 'Một hạng mục cần hỏi thêm Product Owner', 'Một Developer muốn học thêm công cụ mới'], 'Rào cản ở cấp tổ chức vượt quá tầm tự xử lý của nhóm. Các việc kia nhóm tự làm được.'],
    ['sco', 'Scrum Master có trách nhiệm tự tay giải quyết mọi trở ngại của nhóm.', 'S', 'Scrum Guide dùng "causing the removal of impediments". Trở ngại nhóm tự gỡ được thì để nhóm tự gỡ.'],
    ['sco', 'Trong Daily Scrum hôm nay, một Developer lần đầu cho biết mình đã bị chặn từ ba ngày trước. Điều gì đáng lo nhất?', ['Nhóm chưa minh bạch và chưa thích ứng kịp thời', 'Người đó chưa đủ năng lực kỹ thuật cho công việc này', 'Daily Scrum đã quá 15 phút', 'Product Owner không có mặt'], 'Trở ngại nên được nêu ngay khi phát hiện, không cần chờ và không nên giấu.'],
    ['sco', 'Product Owner và Developers bất đồng về lượng việc của Sprint. Scrum Master nên làm gì?', ['Điều phối để hai bên hiểu mục tiêu, năng lực và đánh đổi', 'Đứng về phía Product Owner vì đó là người quyết định', 'Chia đôi khoảng cách giữa hai con số đề xuất', 'Hoãn Sprint Planning tới khi hai bên thống nhất'], 'Developers quyết định lượng việc, nhưng nên sau khi trao đổi. Scrum Master giúp cuộc trao đổi có ích.']
  ]
});

L('scrum-25', {
  t: 'Dự báo, burndown và velocity',
  g: ['Đọc được biểu đồ burndown', 'Biết giới hạn của velocity và mọi công cụ dự báo'],
  k: [
    ['fig', '<svg viewBox="0 0 400 220" role="img" aria-label="Biểu đồ burndown: đường kế hoạch giảm đều, đường thực tế nằm trên ở giữa Sprint rồi chạm 0 vào ngày cuối"><g stroke="var(--line)" stroke-width="1.5"><path d="M46 20v160h336" fill="none"/><path d="M46 60h336M46 100h336M46 140h336" stroke-dasharray="3 5"/></g><path d="M46 20L370 180" stroke="var(--mut)" stroke-width="2" stroke-dasharray="6 5" fill="none"/><path d="M46 20L82 28 118 32 154 74 190 82 226 84 262 122 298 140 334 164 370 180" stroke="var(--scrum)" stroke-width="3" fill="none" stroke-linejoin="round"/><g font-size="12"><text x="8" y="24">40</text><text x="8" y="104">20</text><text x="14" y="184">0</text><text x="46" y="202">Ngày 1</text><text x="336" y="202">Ngày 10</text><text x="232" y="74" font-weight="700">Thực tế</text><text x="82" y="116">Kế hoạch đều</text></g></svg>', 'Đường thực tế nằm trên đường kế hoạch nghĩa là còn nhiều việc hơn dự kiến ở thời điểm đó.'],
    ['ul', ['<b>Burndown</b>: việc còn lại theo thời gian. <b>Burnup</b>: việc đã xong so với tổng phạm vi, nên thấy được cả phạm vi tăng.', '<b>Velocity</b>: lượng việc nhóm đưa tới Done trong một Sprint. Dùng để nhóm tự dự báo.', 'Các công cụ này hữu ích nhưng <b>không thay thế</b> chủ nghĩa thực nghiệm. Trong môi trường phức tạp, chỉ những gì <b>đã xảy ra</b> mới được dùng để quyết định cho tương lai.']],
    ['trap', 'So sánh velocity giữa hai nhóm, hoặc đặt chỉ tiêu tăng velocity, là dùng sai: mỗi nhóm có thang điểm riêng, và ép điểm chỉ làm điểm bị thổi phồng.'],
    ['terms', [
      ['burndown chart', 'biểu đồ việc còn lại', 'Thường đi xuống theo thời gian; đi lên khi có thêm việc.'],
      ['burnup chart', 'biểu đồ việc đã xong', 'Đi lên, kèm đường tổng phạm vi.'],
      ['velocity', 'tốc độ của nhóm', 'Không có trong Scrum Guide, là thực hành bổ sung.']]]
  ],
  q: [
    ['spr', 'Ba Sprint gần nhất nhóm đưa tới Done 18, 22 và 20 điểm. Còn khoảng 100 điểm. Dự báo nào hợp lý?', ['Khoảng 5 Sprint, và sẽ cập nhật sau mỗi Sprint', 'Chính xác 4 Sprint, vì nhóm đã đạt 22 điểm', 'Khoảng 10 Sprint, vì phải nhân đôi cho an toàn', 'Không thể nói gì cho đến khi làm xong'], 'Trung bình (18 + 22 + 20) ÷ 3 = 20; 100 ÷ 20 = 5. Đây là dự báo dựa trên điều đã xảy ra, không phải cam kết.'],
    ['spr', 'Trên burndown, đường thực tế nằm trên đường kế hoạch vào giữa Sprint. Điều đó cho biết gì?', ['Việc còn lại nhiều hơn dự kiến ở thời điểm đó', 'Nhóm đang nhanh hơn kế hoạch', 'Sprint chắc chắn thất bại', 'Phạm vi của Sprint đã giảm khá nhiều so với ban đầu'], 'Burndown đo việc còn lại, nên nằm cao hơn là còn nhiều việc hơn. Đó là tín hiệu để điều chỉnh, chưa phải thất bại.'],
    ['spr', 'Scrum Guide yêu cầu mọi nhóm dùng burndown chart.', 'S', 'Scrum Guide chỉ nhắc burn-down, burn-up, cumulative flow như các thực hành có ích, không bắt buộc và không thay cho empiricism.'],
    ['spr', 'Giám đốc muốn so velocity của ba nhóm để chọn nhóm giỏi nhất. Nên giải thích thế nào?', ['Mỗi nhóm có thang điểm riêng nên con số không so sánh được', 'Nên quy đổi điểm của cả ba nhóm ra giờ rồi mới đem so sánh', 'Chỉ so được khi ba nhóm có cùng số người', 'Được, miễn là so trong cùng một quý'], 'Velocity dùng để nhóm tự dự báo. Muốn biết nhóm tạo ra bao nhiêu giá trị thì xem kết quả với người dùng.'],
    ['spr', 'Biểu đồ nào cho thấy rõ phạm vi tổng thể đã tăng thêm?', ['Burnup chart, vì có đường tổng phạm vi', 'Burndown chart, vì có đường công việc còn lại', 'Danh sách thành viên nhóm', 'Lịch họp của Sprint'], 'Trên burnup, đường tổng phạm vi đi lên khi thêm việc. Burndown chỉ có việc còn lại nên hai nguyên nhân bị trộn lẫn.']
  ]
});

L('scrum-26', {
  t: 'Giá trị và các bên liên quan',
  g: ['Phân biệt sản lượng (output) với kết quả (outcome)', 'Biết khi nào giá trị thật sự được kiểm chứng'],
  k: [
    ['cmp', ['Output: làm được bao nhiêu', ['Số tính năng', 'Số điểm mỗi Sprint', 'Số dòng mã']], ['Outcome: thay đổi được gì', ['Người dùng làm xong việc nhanh hơn', 'Tỷ lệ quay lại tăng', 'Chi phí hỗ trợ giảm']]],
    ['p', 'Trước khi tới tay người dùng, giá trị mới chỉ là <b>giả định</b>. Phát hành sớm và đo phản ứng là cách kiểm chứng.'],
    ['table', ['Vùng giá trị (Evidence-Based Management)', 'Câu hỏi'], [
      ['Current Value', 'Hiện sản phẩm đang mang lại gì?'],
      ['Unrealized Value', 'Còn có thể mang lại thêm gì?'],
      ['Ability to Innovate', 'Khả năng làm ra thứ mới tới đâu?'],
      ['Time to Market', 'Bao lâu thì đưa được giá trị ra ngoài?']]],
    ['terms', [
      ['outcome', 'kết quả với người dùng', 'Điều thay đổi sau khi họ dùng sản phẩm.'],
      ['output', 'sản lượng', 'Những gì nhóm làm ra. Nhiều chưa chắc có giá trị.'],
      ['stakeholder', 'bên liên quan', 'Người có lợi ích hoặc ảnh hưởng tới sản phẩm.']]]
  ],
  q: [
    ['spr', 'Chỉ số nào cho thấy giá trị rõ nhất?', ['Thời gian người dùng cần để hoàn tất đơn hàng giảm một nửa', 'Nhóm hoàn thành 45 điểm, cao nhất từ trước đến nay của công ty', 'Product Backlog có thêm 30 hạng mục trong tháng', 'Mọi Developer đều làm đủ 8 giờ mỗi ngày'], 'Chỉ lựa chọn đầu là kết quả với người dùng. Ba cái kia đo sản lượng hoặc mức bận rộn.'],
    ['spr', 'Khi nào Product Owner biết chắc nhất một tính năng có giá trị?', ['Khi người dùng thật đã sử dụng và có số liệu', 'Khi các bên liên quan khen ở Sprint Review', 'Khi Developers ước lượng xong', 'Khi tính năng đạt Definition of Done'], 'Đạt DoD nghĩa là đủ chất lượng để dùng. Có giá trị hay không thì phải chờ người dùng thật.'],
    ['spr', 'Product Goal là tăng số người dùng. Sáu tháng qua nhóm giao rất nhiều tính năng nhưng con số này không tăng. Product Owner nên làm gì?', ['Xem lại Product Goal và giả định về nhu cầu người dùng', 'Yêu cầu nhóm giao nhiều tính năng hơn nữa trong mỗi Sprint tới', 'Thuê thêm Developer để tăng velocity', 'Kéo dài Sprint để làm kỹ hơn'], 'Vấn đề ở outcome, không ở output. Làm nhiều hơn theo hướng sai chỉ tốn thêm.'],
    ['spr', 'Nhiều bên liên quan gửi yêu cầu trái ngược nhau. Product Owner nên làm gì?', ['Cân nhắc theo giá trị và Product Goal rồi tự quyết thứ tự', 'Làm theo đúng thứ tự thời gian các yêu cầu được gửi đến', 'Chia đều số hạng mục cho mỗi bên để không ai phàn nàn', 'Để Developers chọn yêu cầu nào dễ làm nhất thì làm trước'], 'Product Owner đại diện nhu cầu của nhiều bên, nhưng là một người quyết định và phải minh bạch lý do.'],
    ['spr', 'Yếu tố nào Product Owner nên cân nhắc khi sắp thứ tự? (Chọn 3)', ['Giá trị với người dùng', 'Rủi ro và điều cần học sớm', 'Sự phụ thuộc giữa các hạng mục', 'Sở thích riêng của từng Developer', 'Thứ tự bảng chữ cái'], 'Không có công thức bắt buộc. Giá trị, rủi ro, chi phí, phụ thuộc là các yếu tố thường dùng.', { m: 3 }]
  ]
});

L('scrum-27', {
  t: 'Nợ kỹ thuật và chất lượng',
  g: ['Hiểu nợ kỹ thuật ảnh hưởng thế nào tới minh bạch', 'Chọn cách trả nợ mà vẫn giữ giá trị mỗi Sprint'],
  k: [
    ['p', '<b>Nợ kỹ thuật</b> (technical debt) là chi phí phải trả sau này vì những hạn chế trong cách làm hiện tại, do cố ý chọn cách nhanh hoặc do lúc đầu chưa biết cách tốt hơn. Giống nợ tiền, nó có "lãi": mỗi thay đổi về sau đều chậm hơn.'],
    ['flow', ['Đi tắt để kịp', 'Mã khó sửa hơn', 'Sprint sau chậm hơn', 'Áp lực tăng, lại đi tắt']],
    ['ul', ['Nợ bị giấu làm <b>mất minh bạch</b>: Product Owner tưởng sản phẩm tốt hơn thực tế.', 'Cách trả tốt nhất: <b>trả dần mỗi Sprint</b>, song song với làm tính năng, và siết DoD để không vay thêm.', 'Nợ lớn thì đưa thành hạng mục trong Product Backlog để cân nhắc như mọi việc khác.']],
    ['terms', [
      ['technical debt', 'nợ kỹ thuật', 'Chi phí phải trả sau vì hạn chế của cách làm hiện tại.'],
      ['refactoring', 'cải tổ mã', 'Sửa cấu trúc bên trong mà không đổi hành vi bên ngoài.'],
      ['sustainable pace', 'nhịp làm bền vững', 'Tốc độ nhóm giữ được lâu dài.']]]
  ],
  q: [
    ['sdn', 'Hậu quả nào của nợ kỹ thuật đáng lo nhất với Product Owner?', ['Việc giao giá trị ngày càng chậm và khó đoán hơn', 'Developers phải học thêm nhiều công cụ mới trong giờ làm', 'Daily Scrum kéo dài hơn 15 phút', 'Số hạng mục trong Product Backlog giảm'], 'Nợ tích lại khiến mỗi thay đổi tốn hơn, dự báo kém tin cậy hơn.'],
    ['sdn', 'Cách xử lý nợ kỹ thuật nào phù hợp nhất với Scrum?', ['Trả dần trong mỗi Sprint, vẫn tạo Increment dùng được', 'Dọn dẹp trọn ba Sprint liền, không giao Increment nào cả', 'Để tới trước khi phát hành rồi xử lý một lần', 'Giấu đi để khỏi làm Product Owner lo'], 'Sprint nào cũng phải có Increment có giá trị. Dồn lại hoặc giấu đi đều làm tăng rủi ro.'],
    ['sdn', 'Ai chịu trách nhiệm giữ chất lượng bằng cách tuân thủ Definition of Done?', ['Developers', 'Phòng kiểm thử độc lập', 'Scrum Master', 'Khách hàng'], 'Đây là một trong bốn trách nhiệm của Developers ("instilling quality by adhering to a Definition of Done").'],
    ['sdn', 'Phát hành bản chưa đủ kiểm thử giúp Scrum Team nhanh hơn về lâu dài.', 'S', 'Nhanh lúc đầu nhưng lỗi và nợ quay lại làm chậm các Sprint sau. Chất lượng không được giảm trong Sprint.'],
    ['sdn', 'Sau nhiều Sprint, lỗi cũ liên tục quay lại. Hành động nào giải quyết gốc rễ? (Chọn 2)', ['Bổ sung kiểm thử tự động vào Definition of Done', 'Bàn nguyên nhân trong Sprint Retrospective', 'Thêm một Sprint chỉ để sửa lỗi mỗi quý', 'Yêu cầu Developers làm thêm giờ', 'Không báo lỗi ở Sprint Review'], 'Siết DoD và soi nguyên nhân ngăn lỗi sinh ra. Ba cách kia chỉ xử lý phần ngọn hoặc che giấu.', { m: 2 }]
  ]
});

L('scrum-28', {
  t: 'Những thứ không có trong Scrum Guide',
  g: ['Phân loại nhanh: thuộc Scrum, thực hành bổ sung, hay trái Scrum', 'Tránh bẫy thuật ngữ cũ'],
  k: [
    ['table', ['Thuật ngữ', 'Xếp loại', 'Ghi chú'], [
      ['User story, story point, planning poker', 'Bổ sung', 'Được dùng, không bắt buộc'],
      ['Velocity, burn-down, Definition of Ready', 'Bổ sung', 'Công cụ hỗ trợ, không thay empiricism. Riêng burn-down, burn-up, cumulative flow được Scrum Guide nhắc tên làm ví dụ, vẫn không bắt buộc'],
      ['Sprint 0, hardening Sprint không tạo ra gì dùng được', 'Trái Scrum', 'Sprint nào cũng phải có Increment dùng được'],
      ['Thêm Project Manager làm trách nhiệm thứ tư', 'Trái Scrum', 'Chỉ có 3 trách nhiệm'],
      ['Development Team, role, 3 câu hỏi hằng ngày', 'Bản cũ', 'Bản 2020 bỏ hoặc đổi cách gọi'],
      ['Backlog grooming', 'Tên cũ', 'Nay gọi là refinement']]],
    ['cmp', ['Bản 2020 thêm', ['Product Goal', 'Ba cam kết gắn với tạo tác', 'Chủ đề "Why" trong Sprint Planning', 'Self-managing']], ['Bản 2020 bớt', ['Development Team riêng', 'Ba câu hỏi Daily Scrum', 'Bắt buộc đưa cải tiến vào Sprint Backlog']]],
    ['tip', 'Đề PSM I bám bản 2020. Đọc lại Scrum Guide (13 trang) trọn vẹn ít nhất hai lần trước ngày thi, có cả bản tiếng Việt trên scrumguides.org.']
  ],
  q: [
    ['sar', 'Thuật ngữ nào có trong Scrum Guide 2020?', ['Product Goal', 'Story point', 'Velocity', 'Definition of Ready'], 'Product Goal được thêm từ bản 2020. Ba thuật ngữ kia là thực hành bổ sung.'],
    ['sth', 'Dùng user story và planning poker là vi phạm Scrum.', 'S', 'Scrum cho phép dùng kỹ thuật khác bên trong khung. Chỉ sai khi nói chúng bắt buộc.'],
    ['stm', 'Bản Scrum Guide 2020 thay đổi gì về nhóm?', ['Bỏ Development Team, chỉ còn một Scrum Team', 'Thêm trách nhiệm Project Manager', 'Tăng cỡ nhóm lên 15 người', 'Tách nhóm kiểm thử thành một nhóm riêng độc lập'], 'Mục đích là bỏ cảm giác "nhóm trong nhóm" gây chia rẽ giữa Product Owner và Developers.'],
    ['sev', 'Khái niệm nào trái với Scrum? (Chọn 2)', ['Sprint riêng để kiểm thử nốt việc đã gọi là Done', 'Sprint 0 không tạo ra gì dùng được', 'Refinement giữa Sprint', 'Mời chuyên gia tới Sprint Planning', 'Giao Increment trước Sprint Review'], 'Mỗi Sprint phải tạo Increment dùng được, nên không có Sprint chỉ để dọn dẹp hay chuẩn bị. Ba việc kia đều hợp lệ.', { m: 2 }],
    ['sth', 'Một công ty chỉ dùng Daily Scrum và bảng công việc, rồi nói "chúng tôi làm Scrum". Nhận xét nào đúng?', ['Họ dùng vài phần của Scrum, nhưng kết quả không phải là Scrum', 'Đúng, vì Scrum cho phép mỗi công ty chọn phần nào hợp với mình', 'Đúng, nếu họ có người mang danh Scrum Master', 'Sai, vì bảng công việc bị cấm trong Scrum'], 'Scrum Guide: có thể áp dụng một phần, nhưng "the result is not Scrum".']
  ]
});

L('scrum-29', {
  t: 'Kiểm tra 4: vận dụng', mode: 'test', lim: 15, pick: 6,
  g: ['Đạt từ 85% để bắt đầu luyện đề tiếng Anh', 'Chọn được đáp án "đúng nhất" khi nhiều đáp án có vẻ đúng'],
  k: [['tip', 'Câu tình huống: loại trước các đáp án <b>ra lệnh, quyết thay, giấu thông tin, giảm chất lượng, chờ đợi</b>. Đáp án còn lại thường là làm cho vấn đề minh bạch và để đúng người quyết.']],
  q: [
    ['sco', 'Khách hàng phàn nàn không biết nhóm đang làm gì. Cách nào phù hợp nhất?', ['Mời họ dự Sprint Review và giữ Product Backlog dễ xem', 'Gửi báo cáo 20 trang mỗi tuần', 'Mời họ điều hành Daily Scrum', 'Cho họ giao việc trực tiếp cho Developers để đỡ phải chờ'], 'Sprint Review và Product Backlog minh bạch là chỗ dành cho các bên liên quan. Daily Scrum là của Developers.'],
    ['stm', 'Scrum Master nghỉ một tuần. Điều gì sẽ xảy ra với các sự kiện?', ['Vẫn diễn ra, nhóm tự tổ chức', 'Hoãn đến khi Scrum Master quay lại', 'Product Owner chủ trì tất cả', 'Bỏ Daily Scrum, giữ các sự kiện khác'], 'Nhóm tự quản thì tự tổ chức được. Scrum Master giúp nhóm làm tốt chứ không phải người mở cửa phòng họp.'],
    ['spr', 'Ban giám đốc muốn biết ngày phát hành chính xác sau 8 tháng. Product Owner nên trả lời thế nào?', ['Đưa dự báo dựa trên số liệu thật và cập nhật sau mỗi Sprint', 'Chọn một ngày thật an toàn rồi bắt cả nhóm cam kết làm theo', 'Từ chối trả lời, vì Scrum không cho phép dự báo', 'Nhân đôi ước lượng ban đầu của nhóm cho chắc chắn'], 'Scrum vẫn dự báo, nhưng dựa trên điều đã xảy ra và luôn điều chỉnh. Khăng khăng một ngày sẽ che mất rủi ro.'],
    ['sdn', 'Hai nhóm cùng sản phẩm có Definition of Done khác nhau, ghép lại thì lỗi. Nên làm gì?', ['Thống nhất một Definition of Done và tích hợp thường xuyên', 'Lập thêm một nhóm thứ ba chuyên ghép sản phẩm', 'Chờ tới cuối dự án rồi ghép toàn bộ một lần', 'Dùng Definition of Done lỏng hơn cho cả hai nhóm để khỏi lệch nhau'], 'Nhiều nhóm một sản phẩm phải chung một DoD. Tích hợp thường xuyên để lỗi lộ ra sớm.'],
    ['stm', 'Product Owner quá bận, ba tuần không trả lời câu hỏi nào. Scrum Master nên làm gì trước?', ['Trao đổi với Product Owner về ảnh hưởng và cùng tìm cách', 'Tự trả lời thay Product Owner', 'Để Developers tự đoán yêu cầu', 'Yêu cầu giám đốc thay Product Owner ngay trong Sprint hiện tại'], 'Làm rõ ảnh hưởng và giúp Product Owner trước: ví dụ giao bớt việc viết hạng mục. Trả lời thay là lấn trách nhiệm.'],
    ['sar', 'Developers hoàn thành mọi hạng mục khi Sprint còn 3 ngày. Họ nên làm gì?', ['Trao đổi với Product Owner để chọn thêm việc có ích', 'Kết thúc Sprint sớm ba ngày để cả nhóm nghỉ ngơi lấy sức', 'Chờ đến Sprint Planning tiếp theo', 'Tự lấy hạng mục mình thích nhất để làm'], 'Sprint có độ dài cố định. Nhóm có thể lấy thêm hạng mục phù hợp hoặc trả nợ kỹ thuật, sau khi trao đổi với Product Owner.'],
    ['sth', 'Giá trị Scrum nào giúp một Developer nói ra tin xấu trong Daily Scrum? (Chọn 2)', ['Courage', 'Openness', 'Velocity', 'Efficiency', 'Hierarchy'], 'Courage (dũng cảm) và Openness (cởi mở). Ba từ còn lại không thuộc 5 giá trị.', { m: 2 }],
    ['stm', 'Quản lý muốn thưởng cho Developer làm nhiều điểm nhất. Tác động dễ xảy ra nhất là gì?', ['Mọi người lo điểm riêng, bớt giúp đỡ nhau', 'Nhóm sẽ tự quản tốt hơn vì có động lực', 'Chất lượng tăng vì ai cũng cố gắng', 'Không ảnh hưởng gì tới cách làm việc'], 'Thưởng cá nhân theo điểm phá vỡ sự tập trung vào mục tiêu chung, và điểm dễ bị thổi phồng.']
  ]
});

L('scrum-30', {
  t: 'Ôn tập trước khi luyện đề', mode: 'review', pick: 15,
  g: ['Xóa các câu sai còn trong sổ', 'Nhìn lại toàn cảnh 3-5-3-3 trước khi chuyển sang tiếng Anh'],
  k: [
    ['table', ['Tiếng Anh trong đề', 'Hiểu là'], [
      ['Which statement best describes…?', 'Phát biểu nào mô tả đúng nhất'],
      ['Who is accountable for…?', 'Ai chịu trách nhiệm cuối cùng'],
      ['What should the Scrum Master do first?', 'Việc đầu tiên nên làm'],
      ['Choose all that apply', 'Chọn mọi đáp án đúng, không cho biết số lượng'],
      ['at a minimum / at most', 'ít nhất / nhiều nhất'],
      ['is allowed to / must', 'được phép / bắt buộc']]],
    ['p', 'Từ bài sau, câu hỏi bằng tiếng Anh giống đề thật, giải thích vẫn bằng tiếng Việt. Hôm nay hãy dọn hết câu sai cũ.']
  ]
});
