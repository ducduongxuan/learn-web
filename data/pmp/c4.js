/* PMP 28–36: Process: kế hoạch, phạm vi, giá trị, tiến độ */
L('pmp-28', {
  t: 'Kế hoạch tích hợp',
  g: ['Phân biệt kế hoạch, baseline và tài liệu dự án', 'Tìm được chỗ mâu thuẫn giữa các kế hoạch thành phần'],
  k: [
    ['p', '<b>Project management plan</b> gom các kế hoạch thành phần và các baseline, cho biết dự án sẽ được thực hiện, theo dõi và khép lại thế nào.'],
    ['table', ['Nhóm', 'Gồm', 'Muốn sửa thì'], [
      ['Kế hoạch thành phần', 'Phạm vi, tiến độ, chi phí, chất lượng, rủi ro, giao tiếp…', 'Qua kiểm soát thay đổi'],
      ['Baseline', 'Scope, schedule, cost baseline', 'Qua kiểm soát thay đổi'],
      ['Tài liệu dự án', 'Risk register, issue log, assumption log…', 'Cập nhật thường xuyên, không cần CCB']]],
    ['ul', ['<b>Rolling wave planning</b>: phần gần thì chi tiết, phần xa thì để thô rồi làm rõ dần.', 'Rà kế hoạch tổng hợp để tìm <b>phụ thuộc, khoảng trống</b>, và kiểm tra còn <b>giá trị kinh doanh</b> không.', 'Với agile, kế hoạch tích hợp gọn hơn: tầm nhìn, lộ trình, kế hoạch phát hành, thỏa thuận nhóm.']],
    ['terms', [
      ['scope baseline', 'đường cơ sở phạm vi', 'Scope statement + WBS + WBS dictionary.'],
      ['rolling wave planning', 'lập kế hoạch cuốn chiếu', 'Chi tiết hóa dần khi có thêm thông tin.'],
      ['assumption log', 'sổ giả định', 'Ghi giả định và ràng buộc, xem lại thường xuyên.']]]
  ],
  q: [
    ['pr1', 'Scope baseline gồm những gì? (Chọn 3)', ['Project scope statement', 'WBS', 'WBS dictionary', 'Risk register', 'Biểu đồ Gantt'], 'Risk register là tài liệu dự án, Gantt thể hiện tiến độ.', { m: 3 }],
    ['pr1', 'Kế hoạch mua sắm cho biết thiết bị về tháng 8, còn tiến độ ghi lắp đặt tháng 7. Lỗi này cho thấy bước nào chưa làm tốt?', ['Rà soát sự khớp nhau giữa các kế hoạch thành phần', 'Phân tích định lượng rủi ro của các gói thiết bị', 'Lấy chữ ký nghiệm thu của khách hàng', 'Lập ma trận trách nhiệm cho nhóm lắp đặt'], 'Kế hoạch tích hợp phải được đánh giá về phụ thuộc và khoảng trống trước khi chốt.'],
    ['pr1', 'Dự án 18 tháng, chỉ ba tháng đầu là rõ. Cách lập kế hoạch nào hợp lý?', ['Chi tiết ba tháng đầu, phần sau để thô và làm rõ dần', 'Chi tiết toàn bộ 18 tháng ngay để có baseline chắc', 'Chỉ lập kế hoạch từng tuần, không nhìn xa hơn', 'Chờ đến khi cả 18 tháng đều rõ rồi mới bắt đầu'], 'Đây là rolling wave planning.'],
    ['pr1', 'Giữa dự án, bạn thấy một giả định quan trọng không còn đúng. Nên làm gì đầu tiên?', ['Cập nhật assumption log và đánh giá tác động', 'Giữ nguyên kế hoạch vì đã được phê duyệt', 'Sửa baseline ngay cho khớp với thực tế', 'Xóa giả định đó khỏi tài liệu của dự án'], 'Biết tác động rồi mới quyết có cần yêu cầu thay đổi hay không. Baseline không được tự ý sửa.'],
    ['pr1', 'Cập nhật nào thường KHÔNG cần qua kiểm soát thay đổi chính thức?', ['Thêm một rủi ro mới vào risk register', 'Dời ngày kết thúc trong schedule baseline', 'Thêm một sản phẩm bàn giao vào WBS', 'Tăng cost baseline thêm 5%'], 'Tài liệu dự án được cập nhật liên tục. Baseline thì phải qua kiểm soát thay đổi.']
  ]
});

L('pmp-29', {
  t: 'Phạm vi 1: yêu cầu và WBS',
  g: ['Chia phạm vi thành WBS theo quy tắc 100%', 'Chọn cách thu thập yêu cầu phù hợp'],
  k: [
    ['flow', ['Thu thập yêu cầu', 'Scope statement<small>làm gì, không làm gì</small>', 'WBS<small>chia nhỏ sản phẩm</small>', 'Các bên đồng ý']],
    ['fig', '<svg viewBox="0 0 400 184" role="img" aria-label="WBS khai trương quán cà phê chia thành mặt bằng, thực đơn, nhân sự; mỗi nhánh có hai gói công việc"><g fill="none" stroke="var(--pmp)" stroke-width="3"><path d="M200 40v18M66 80V58h268v22M200 58v22M66 110v14M200 110v14M334 110v14"/></g><g fill="var(--card)" stroke="var(--pmp)" stroke-width="2.5"><rect x="112" y="8" width="176" height="32" rx="6"/><rect x="8" y="80" width="116" height="30" rx="6"/><rect x="142" y="80" width="116" height="30" rx="6"/><rect x="276" y="80" width="116" height="30" rx="6"/></g><g text-anchor="middle" font-size="13"><text x="200" y="29" font-weight="700">Khai trương quán cà phê</text><text x="66" y="100" font-weight="700">1. Mặt bằng</text><text x="200" y="100" font-weight="700">2. Thực đơn</text><text x="334" y="100" font-weight="700">3. Nhân sự</text><text x="66" y="142">1.1 Bản vẽ</text><text x="66" y="164">1.2 Quầy bar</text><text x="200" y="142">2.1 Công thức</text><text x="200" y="164">2.2 Bảng giá</text><text x="334" y="142">3.1 Hợp đồng</text><text x="334" y="164">3.2 Bài đào tạo</text></g></svg>', 'WBS chia theo sản phẩm bàn giao (danh từ), không theo hành động. Mức thấp nhất là gói công việc (work package).'],
    ['ul', ['<b>Quy tắc 100%</b>: các nhánh con cộng lại đúng bằng nhánh cha, không thiếu, không thừa.', '<b>Work package</b>: đủ nhỏ để ước lượng và giao trách nhiệm.', 'Kỹ thuật thu thập: phỏng vấn, hội thảo, quan sát, khảo sát, nguyên mẫu (prototype).']],
    ['terms', [
      ['WBS', 'cấu trúc phân chia công việc', 'Chia toàn bộ phạm vi theo sản phẩm bàn giao.'],
      ['work package', 'gói công việc', 'Mức thấp nhất của WBS.'],
      ['requirements traceability matrix', 'ma trận truy vết yêu cầu', 'Nối yêu cầu với mục tiêu, thiết kế và kiểm thử.']]]
  ],
  q: [
    ['pr2', 'Sau khi lập WBS, nhóm nhận ra phần "đào tạo người dùng" có trong hợp đồng nhưng không có nhánh nào. Quy tắc nào bị vi phạm?', ['Quy tắc 100%', 'Quy tắc 80/20', 'Nguyên tắc một người A trong RACI', 'Quy tắc số 7'], 'WBS phải chứa toàn bộ phạm vi, kể cả phần quản lý dự án và đào tạo.'],
    ['pr2', 'Mục nào viết đúng kiểu của WBS?', ['Bản vẽ điện', 'Vẽ sơ đồ điện', 'Họp với kỹ sư điện', 'Gọi cho nhà thầu điện'], 'WBS theo sản phẩm bàn giao nên dùng danh từ. Ba mục kia là hoạt động, thuộc phần tiến độ.'],
    ['pr2', 'Người dùng không diễn tả được mình cần gì, chỉ nói "nhìn thấy sẽ biết". Kỹ thuật nào hợp nhất?', ['Làm nguyên mẫu (prototype)', 'Gửi bảng khảo sát 50 câu', 'Đọc tài liệu hệ thống cũ', 'So sánh với tiêu chuẩn ngành'], 'Nguyên mẫu cho họ thứ cụ thể để phản hồi.'],
    ['pr2', 'Cách nào giúp kiểm tra rằng mỗi yêu cầu đều gắn với mục tiêu và đã được kiểm thử?', ['Requirements traceability matrix', 'Stakeholder register', 'Biểu đồ xương cá (cause-and-effect)', 'Resource calendar'], 'Ma trận truy vết theo dõi yêu cầu từ nguồn gốc tới lúc bàn giao.'],
    ['pr2', 'Hai bên liên quan hiểu "bàn giao hệ thống" khác nhau: một bên nghĩ gồm cả bảo trì. Tài liệu nào đáng lẽ phải làm rõ điều này?', ['Project scope statement, gồm cả phần không làm', 'Risk register, phần rủi ro hợp đồng', 'Communications management plan', 'Biểu đồ mạng các hoạt động của giai đoạn bàn giao'], 'Scope statement nên ghi rõ cả exclusions, tức là những gì không thuộc phạm vi.']
  ]
});

L('pmp-30', {
  t: 'Phạm vi 2: agile, nghiệm thu, kiểm soát',
  g: ['Phân biệt validate scope và control scope', 'Quản lý phạm vi trong agile bằng backlog'],
  k: [
    ['table', ['', 'Control quality', 'Validate scope', 'Control scope'], [
      ['Ai làm', 'Nhóm', 'Khách hàng, nhà tài trợ', 'Quản lý dự án, nhóm'], ['Hỏi gì', 'Làm có đúng không?', 'Có nhận không?', 'Có lệch phạm vi không?'], ['Kết quả', 'Sản phẩm đã kiểm tra', 'Sản phẩm được nghiệm thu', 'Yêu cầu thay đổi nếu lệch']]],
    ['p', 'Trình tự: <b>kiểm tra chất lượng trước, nghiệm thu sau</b>.'],
    ['cmp', ['Predictive', ['Phạm vi trong WBS', 'Thay đổi qua CCB', 'Nghiệm thu ở mốc']], ['Agile', ['Phạm vi trong product backlog', 'Epic → feature → user story', 'Xem kết quả, nhận phản hồi mỗi vòng lặp']]],
    ['ul', ['User story: "Là <b>[ai]</b>, tôi muốn <b>[gì]</b> để <b>[lợi ích]</b>".', 'INVEST: độc lập, thương lượng được, có giá trị, ước lượng được, nhỏ, kiểm thử được.']],
    ['terms', [
      ['validate scope', 'nghiệm thu phạm vi', 'Khách hàng chính thức chấp nhận sản phẩm.'],
      ['INVEST', 'tiêu chí của user story tốt', 'Independent, Negotiable, Valuable, Estimable, Small, Testable.'],
      ['epic', 'hạng mục lớn', 'Cần chia nhỏ trước khi đưa vào vòng lặp.']]]
  ],
  q: [
    ['pr2', 'Nhóm đã kiểm tra và xác nhận sản phẩm đạt chuẩn. Bước tiếp theo là gì?', ['Mời khách hàng nghiệm thu', 'Đóng dự án', 'Chuyển thẳng cho đội vận hành', 'Cập nhật WBS'], 'Control quality xong thì đến validate scope.'],
    ['pr2', 'Khách hàng từ chối nghiệm thu vì thiếu một chức năng có ghi trong scope statement. Nên làm gì?', ['Ghi nhận lý do và lập yêu cầu sửa lỗi', 'Giải thích rằng chức năng đó không quan trọng', 'Đề nghị khách ký trước, bổ sung sau', 'Đưa tranh chấp ra tòa'], 'Sản phẩm chưa đạt thì ghi nhận lý do và xử lý bằng yêu cầu thay đổi loại sửa lỗi.'],
    ['pr2', 'User story nào tốt nhất theo INVEST?', ['Là khách hàng, tôi muốn lưu địa chỉ để lần sau đặt hàng nhanh hơn', 'Là hệ thống, tôi muốn có cơ sở dữ liệu mạnh, ổn định và dễ mở rộng', 'Xây dựng toàn bộ phần thanh toán, giao hàng và hậu mãi cho khách', 'Là khách hàng, tôi muốn mọi thứ trong ứng dụng đều chạy thật nhanh'], 'Có người dùng, có lợi ích, đủ nhỏ và kiểm thử được. Gộp cả thanh toán, giao hàng, hậu mãi là quá lớn; “chạy thật nhanh” không kiểm thử được.'],
    ['pr2', 'Phạm vi dự án phình dần vì nhiều yêu cầu nhỏ được nhận miệng. Hiện tượng này gọi là gì và nên làm gì?', ['Scope creep; đưa mọi yêu cầu qua quy trình thay đổi', 'Gold plating; yêu cầu nhóm làm nhanh hơn', 'Rolling wave; tiếp tục vì đó là điều bình thường', 'Fast tracking; làm song song các yêu cầu'], 'Gold plating là nhóm tự thêm. Ở đây khách yêu cầu mà không qua kiểm soát.'],
    ['pr2', 'Một epic quá lớn để làm trong một vòng lặp. Nên làm gì?', ['Chia thành các user story nhỏ mà vẫn có giá trị', 'Kéo dài vòng lặp cho đủ thời gian', 'Giao cho hai nhóm làm cùng một lúc', 'Chia theo giao diện, xử lý và cơ sở dữ liệu cho ba nhóm'], 'Chia theo lát mỏng có giá trị với người dùng. Chia theo tầng kỹ thuật thì chưa phần nào dùng được.']
  ]
});

L('pmp-31', {
  t: 'Giá trị 1: chọn dự án và theo dõi lợi ích',
  g: ['So sánh dự án bằng NPV, IRR, BCR, thời gian hoàn vốn', 'Biết ai theo dõi lợi ích sau khi đóng dự án'],
  k: [
    ['table', ['Chỉ số', 'Nghĩa', 'Chọn cái nào'], [
      ['NPV', 'Giá trị hiện tại ròng', 'Lớn hơn, và phải trên 0'], ['IRR', 'Tỷ suất hoàn vốn nội bộ', 'Cao hơn, và phải trên mức yêu cầu'], ['BCR', 'Lợi ích ÷ chi phí', 'Lớn hơn, và phải trên 1'], ['Payback period', 'Thời gian hoàn vốn', 'Ngắn hơn']]],
    ['ul', ['<b>NPV đã quy tiền về hiện tại</b>, nên đề bảo “chỉ dựa vào NPV” thì chọn số lớn hơn, không xét thêm số năm.', '<b>Opportunity cost</b>: giá trị của phương án tốt nhất bị bỏ qua.', '<b>Sunk cost</b>: tiền đã chi, không đưa vào quyết định tiếp tục hay dừng.']],
    ['p', '<b>Benefits management plan</b> ghi lợi ích nào, đo ra sao, khi nào có, ai chịu trách nhiệm. Nhiều lợi ích chỉ xuất hiện <b>sau khi</b> dự án đóng, nên cần có người theo dõi tiếp.'],
    ['terms', [
      ['NPV', 'giá trị hiện tại ròng', 'Tổng giá trị hiện tại của tiền thu về trừ giá trị hiện tại của chi phí.'],
      ['opportunity cost', 'chi phí cơ hội', 'Lợi ích của phương án bị bỏ.'],
      ['sunk cost', 'chi phí chìm', 'Đã chi, không lấy lại được.'],
      ['benefit owner', 'người sở hữu lợi ích', 'Theo dõi lợi ích, cả sau khi dự án đóng.']]]
  ],
  q: [
    ['pr3', 'Dự án A: NPV 120 triệu trong 3 năm. Dự án B: NPV 150 triệu trong 5 năm. Chỉ dựa vào NPV thì chọn dự án nào?', ['B, vì NPV lớn hơn', 'A, vì thời gian ngắn hơn', 'A, vì lợi nhuận mỗi năm cao hơn', 'Chưa chọn được vì thời gian khác nhau'], 'NPV đã quy về hiện tại nên thời gian đã được tính trong đó.'],
    ['pr3', 'Công ty chọn dự án X (NPV 200) thay vì Y (NPV 170) và Z (NPV 90). Chi phí cơ hội là bao nhiêu?', ['170', '30', '260', '200'], 'Là giá trị của phương án tốt nhất bị bỏ qua, không phải hiệu số hay tổng.'],
    ['pr3', 'Đã chi 800 triệu cho một dự án có business case không còn đúng. Lập luận nào hợp lý khi quyết định?', ['Chỉ so chi phí còn lại với lợi ích còn lại', 'Phải làm tiếp để không lãng phí 800 triệu', 'Tăng ngân sách để thu hồi khoản đã chi', 'Dừng ngay vì đã chi quá nhiều'], '800 triệu là chi phí chìm. Quyết định dựa trên phần phía trước.'],
    ['pr3', 'Lợi ích của dự án chỉ xuất hiện một năm sau khi đóng. Ai nên theo dõi?', ['Người sở hữu lợi ích được nêu trong benefits management plan', 'Quản lý dự án, vì chưa thể đóng dự án khi chưa có lợi ích', 'Không ai, vì dự án đã kết thúc và nhóm đã giải tán', 'Nhà thầu đã cung cấp thiết bị cho dự án'], 'Kế hoạch quản lý lợi ích xác định trước người chịu trách nhiệm sau bàn giao.'],
    ['pr3', 'Dự án nào nên bị loại đầu tiên nếu chỉ xét tài chính?', ['BCR bằng 0,9', 'BCR bằng 1,3', 'NPV bằng 40 triệu', 'IRR cao hơn chi phí vốn 5%'], 'BCR dưới 1 nghĩa là lợi ích nhỏ hơn chi phí.']
  ]
});

L('pmp-32', {
  t: 'Giá trị 2: ưu tiên và giao tăng dần',
  g: ['Xếp ưu tiên bằng MoSCoW, WSJF', 'Chọn được MVP đúng nghĩa'],
  k: [
    ['table', ['Kỹ thuật', 'Cách dùng'], [
      ['MoSCoW', 'Must, Should, Could, Won\'t (lần này)'], ['WSJF', 'Chi phí trì hoãn ÷ quy mô công việc, số lớn làm trước'], ['Kano', 'Cơ bản, hiệu năng, thích thú: thiếu phần cơ bản thì khách bất mãn'], ['Ma trận giá trị – công sức', 'Giá trị cao, công sức thấp làm trước']]],
    ['cmp', ['MVP', ['Bản nhỏ nhất đủ để <b>học</b> từ người dùng thật', 'Dùng được, không phải bản nháp lỗi']], ['MBI (minimum business increment)', ['Phần nhỏ nhất mang lại <b>giá trị kinh doanh</b>', 'Dùng khi đã hiểu nhu cầu']]],
    ['p', 'Trước khi chọn kiểu giao, hỏi: có thể giao <b>từng phần</b> để thu lợi ích sớm không? Có <b>hệ thống đo</b> lợi ích chưa?'],
    ['terms', [
      ['MVP', 'sản phẩm khả dụng tối thiểu', 'Bản nhỏ nhất để kiểm chứng giả định.'],
      ['WSJF', 'ưu tiên theo việc ngắn có trọng số', 'Cost of delay chia job size.'],
      ['cost of delay', 'chi phí trì hoãn', 'Thiệt hại mỗi khi giao muộn.']]]
  ],
  q: [
    ['pr3', 'Theo WSJF, hạng mục nào làm trước? A: chi phí trì hoãn 20, quy mô 5. B: 15, quy mô 3. C: 24, quy mô 8.', ['B', 'A', 'C', 'A và C ngang nhau'], 'A = 4, B = 5, C = 3. Số lớn nhất làm trước.'],
    ['pr3', 'Mục đích chính của MVP là gì?', ['Kiểm chứng giả định với người dùng thật càng sớm càng tốt','Giao toàn bộ tính năng đã hứa với chi phí thấp nhất có thể', 'Có bản nháp để trình bày với nhà tài trợ', 'Giảm bớt bước kiểm thử để ra mắt nhanh'], 'MVP nhỏ nhưng dùng được, nhằm học hỏi. Không phải bản cắt bớt chất lượng.'],
    ['pr3', 'Dự án một năm có thể giao từng phần. Lợi ích của việc giao phần đầu sau ba tháng là gì? (Chọn 2)', ['Thu được giá trị sớm hơn', 'Có phản hồi thật để chỉnh phần sau', 'Không cần kiểm thử các phần sau', 'Không còn rủi ro nào', 'Tổng chi phí chắc chắn giảm một nửa'], 'Giao tăng dần giúp có giá trị và phản hồi sớm, nhưng không xóa hết rủi ro.', { m: 2 }],
    ['pr3', 'Khách coi nước nóng là chuyện đương nhiên phải có. Theo Kano, khách sạn không có nước nóng thuộc loại nào?', ['Thiếu yếu tố cơ bản, gây bất mãn mạnh', 'Thiếu yếu tố gây thích thú, khách ít để ý', 'Yếu tố hiệu năng, càng nhiều càng tốt', 'Yếu tố trung tính, có hay không đều được'], 'Yếu tố cơ bản có thì khách coi là đương nhiên, thiếu thì rất khó chịu.'],
    ['pr3', 'Product owner và nhóm bất đồng về thứ tự các tính năng. Căn cứ nào tốt nhất để quyết?', ['Giá trị mang lại và phản hồi của các bên liên quan', 'Tính năng nào nhóm phát triển thấy thú vị hơn', 'Tính năng nào được đề xuất sớm hơn các mục khác', 'Ý kiến của người có thâm niên nhất trong nhóm'], 'ECO: ưu tiên công việc theo giá trị và phản hồi của bên liên quan.']
  ]
});

L('pmp-33', {
  t: 'Tiến độ 1: ước lượng và phụ thuộc',
  g: ['Tính được ước lượng ba điểm', 'Phân biệt các loại phụ thuộc, lead và lag'],
  k: [
    ['table', ['Kỹ thuật', 'Cách làm', 'Khi nào'], [
      ['Analogous', 'So với dự án tương tự', 'Đầu dự án, ít thông tin, nhanh'], ['Parametric', 'Định mức cho một đơn vị × khối lượng', 'Có số liệu tin cậy'], ['Bottom-up', 'Cộng từ chi tiết nhỏ', 'Cần chính xác, có thời gian'], ['Three-point (PERT)', '(O + 4M + P) ÷ 6', 'Có nhiều điều chưa chắc']]],
    ['p', 'O là lạc quan, M là khả năng nhất, P là bi quan. Công thức tam giác: (O + M + P) ÷ 3. Agile dùng <b>story point</b> và planning poker để ước lượng tương đối.'],
    ['cmp', ['Loại phụ thuộc', ['Mandatory: bắt buộc về vật lý, hợp đồng', 'Discretionary: do nhóm chọn, đổi được', 'External hay internal: do bên ngoài hay trong dự án; ghép được với hai loại trên']], ['Quan hệ', ['FS: xong A mới bắt đầu B (hay gặp nhất)', 'SS, FF, SF', 'Lag: phải chờ thêm; lead: được làm chồng']]],
    ['terms', [
      ['PERT', 'ước lượng ba điểm có trọng số', '(O + 4M + P) ÷ 6.'],
      ['lag / lead', 'khoảng chờ / khoảng làm sớm', 'Chờ bê tông khô 7 ngày là lag.'],
      ['discretionary dependency', 'phụ thuộc tùy chọn', 'Nơi đầu tiên xem xét khi muốn làm song song.']]]
  ],
  q: [
    ['pr8', 'Lạc quan 4 ngày, khả năng nhất 6 ngày, bi quan 14 ngày. Ước lượng theo PERT là bao nhiêu?', ['7 ngày', '8 ngày', '6 ngày', '9 ngày'], '(4 + 4×6 + 14) ÷ 6 = 42 ÷ 6 = 7. Công thức tam giác mới cho 8.'],
    ['pr8', 'Sơn 200 m² tường, dữ liệu cũ cho thấy 0,5 giờ mỗi m². Bạn tính ra 100 giờ. Đây là kỹ thuật nào?', ['Parametric', 'Analogous', 'Bottom-up', 'Planning poker'], 'Lấy định mức 0,5 giờ mỗi m² nhân 200 m² là ước lượng theo tham số.'],
    ['pr8', 'Đổ bê tông xong phải chờ 7 ngày mới được xây tường. 7 ngày đó gọi là gì?', ['Lag', 'Lead', 'Float', 'Milestone'], 'Khoảng chờ bắt buộc giữa hai hoạt động là lag. Float là độ trễ được phép.'],
    ['pr8', 'Trong planning poker, hai người đưa ra 3 và 13 điểm. Bước tiếp theo?', ['Hai người giải thích, sau đó cả nhóm ước lượng lại', 'Lấy trung bình là 8 rồi chuyển sang mục khác', 'Chọn 13 để an toàn cho tiến độ của nhóm', 'Product owner quyết định con số cuối cùng cho cả hai người'], 'Chênh lệch lớn cho thấy hai bên hiểu khác nhau. Trao đổi mới là giá trị của kỹ thuật này.'],
    ['pr8', 'Muốn rút ngắn tiến độ bằng cách làm song song, nên xem loại phụ thuộc nào trước?', ['Discretionary', 'Mandatory', 'External', 'Quan hệ có lag bắt buộc'], 'Phụ thuộc do nhóm tự đặt thì nhóm tự thay đổi được. Phụ thuộc vật lý thì không.']
  ]
});

L('pmp-34', {
  t: 'Tiến độ 2: đường găng',
  g: ['Tìm được đường găng và tính float trên sơ đồ nhỏ', 'Dự đoán tác động khi một hoạt động trễ'],
  k: [
    ['fig', '<svg viewBox="0 0 400 176" role="img" aria-label="Sơ đồ mạng: A 3 ngày đến B 5 ngày đến D 4 ngày đến E 2 ngày; nhánh dưới A đến C 6 ngày đến E"><defs><marker id="cpA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--pmp)"/></marker><marker id="cpB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--mut)"/></marker></defs><g fill="none" stroke="var(--pmp)" stroke-width="4" marker-end="url(#cpA)"><path d="M72 82L112 48"/><path d="M178 42h38"/><path d="M284 48L326 82"/></g><g fill="none" stroke="var(--mut)" stroke-width="2" marker-end="url(#cpB)"><path d="M72 96L160 134"/><path d="M230 134L326 98"/></g><g fill="var(--card)" stroke="var(--pmp)" stroke-width="3"><rect x="6" y="68" width="66" height="42" rx="7"/><rect x="112" y="21" width="66" height="42" rx="7"/><rect x="218" y="21" width="66" height="42" rx="7"/><rect x="328" y="68" width="66" height="42" rx="7"/></g><rect x="162" y="118" width="66" height="42" rx="7" fill="var(--card)" stroke="var(--mut)" stroke-width="2"/><g text-anchor="middle" font-size="14" font-weight="700"><text x="39" y="94">A · 3</text><text x="145" y="47">B · 5</text><text x="251" y="47">D · 4</text><text x="361" y="94">E · 2</text><text x="195" y="144">C · 6</text></g></svg>', 'Số trong ô là số ngày. Đường đậm là đường găng.'],
    ['table', ['Đường đi', 'Tổng', ''], [['A – B – D – E', '3 + 5 + 4 + 2 = 14', 'Dài nhất: đường găng'], ['A – C – E', '3 + 6 + 2 = 11', 'Ngắn hơn 3 ngày: C có float 3']]],
    ['ul', ['<b>Đường găng</b> là đường <b>dài nhất</b>, quyết định thời gian <b>ngắn nhất</b> để xong dự án.', 'Hoạt động trên đường găng thường có float bằng 0: trễ một ngày là dự án trễ một ngày.', '<b>Float</b> (slack): số ngày được phép trễ mà không ảnh hưởng ngày kết thúc.']],
    ['terms', [
      ['critical path', 'đường găng', 'Chuỗi hoạt động dài nhất trong sơ đồ mạng.'],
      ['total float', 'độ trễ cho phép', 'Trễ bao nhiêu mà chưa ảnh hưởng ngày kết thúc dự án.'],
      ['network diagram', 'sơ đồ mạng', 'Thể hiện thứ tự và phụ thuộc giữa các hoạt động.']]]
  ],
  q: [
    ['pr8', 'Theo sơ đồ trong bài (A3, B5, D4, E2; nhánh C6), dự án cần ít nhất bao nhiêu ngày?', ['14', '20', '11', '12'], 'Đường dài nhất A–B–D–E: 3 + 5 + 4 + 2 = 14. Số 20 là cộng tất cả, sai vì B, D làm song song với C.'],
    ['pr8', 'Hai đường trong sơ đồ: A(3)–B(5)–D(4)–E(2) và A(3)–C(6)–E(2). Hoạt động C bị trễ 4 ngày. Dự án trễ bao nhiêu ngày?', ['1 ngày', '4 ngày', '3 ngày', 'Không trễ'], 'C có float 3 ngày. Trễ 4 thì vượt 1 ngày: đường A–C–E thành 15.'],
    ['pr8', 'Hai đường trong sơ đồ: A(3)–B(5)–D(4)–E(2) và A(3)–C(6)–E(2). Hoạt động B rút từ 5 xuống còn 2 ngày. Điều gì xảy ra?', ['Dự án còn 11 ngày và có hai đường găng', 'Dự án còn 11 ngày, chỉ có một đường găng', 'Dự án vẫn dài 14 ngày', 'Dự án còn 8 ngày'], 'A–B–D–E = 11 và A–C–E = 11. Có hai đường găng nên rủi ro trễ cao hơn.'],
    ['pr8', 'Hai hoạt động cùng trễ hai ngày: một nằm trên đường găng, một có float 5 ngày. Ưu tiên xử lý cái nào?', ['Hoạt động trên đường găng', 'Hoạt động có float 5 ngày', 'Cả hai như nhau', 'Không cần xử lý cái nào'], 'Trễ trên đường găng đẩy lùi ngày kết thúc. Hai ngày trễ của hoạt động kia vẫn nằm trong 5 ngày float ban đầu.'],
    ['pr8', 'Một dự án có thể có nhiều hơn một đường găng.', 'Đ', 'Khi hai đường cùng dài nhất. Càng nhiều đường găng, càng khó giữ tiến độ.']
  ]
});

L('pmp-35', {
  t: 'Tiến độ 3: rút ngắn và tiến độ agile',
  g: ['Chọn giữa crashing và fast tracking', 'Dự báo ngày phát hành bằng velocity'],
  k: [
    ['cmp', ['Crashing', ['Thêm người, thêm ca, thêm tiền', '<b>Tăng chi phí</b>', 'Chọn việc găng rẻ nhất để rút']], ['Fast tracking', ['Làm song song việc vốn nối tiếp', '<b>Tăng rủi ro</b> phải làm lại', 'Ít tốn thêm tiền']]],
    ['table', ['Tối ưu nguồn lực', 'Đường găng', 'Cách làm'], [['Resource leveling', 'Có thể kéo dài', 'Dời việc cho khớp nguồn lực có hạn'], ['Resource smoothing', 'Không đổi', 'Chỉ dời trong phạm vi float']]],
    ['p', '<b>Tiến độ agile</b>: roadmap → kế hoạch phát hành → vòng lặp. Số vòng lặp cần = tổng điểm còn lại ÷ velocity trung bình.'],
    ['trap', 'Chỉ rút hoạt động <b>trên đường găng</b>. Rút hoạt động có float không làm dự án ngắn đi.'],
    ['terms', [
      ['crashing', 'rút ngắn bằng thêm nguồn lực', 'Đổi chi phí lấy thời gian.'],
      ['fast tracking', 'làm song song', 'Đổi rủi ro lấy thời gian.'],
      ['resource leveling', 'san bằng nguồn lực', 'Có thể làm lùi ngày kết thúc.'],
      ['release plan', 'kế hoạch phát hành', 'Dự kiến tính năng nào ra ở vòng lặp nào.']]]
  ],
  q: [
    ['pr8', 'Cần rút 2 ngày với chi phí thấp nhất. Chỉ có một đường găng, chứa B và D; các đường khác ngắn hơn nhiều. Mỗi việc đều rút được 2 ngày: B 3 triệu/ngày, D 2 triệu/ngày, C (có float) 1 triệu/ngày. Chọn gì?', ['Rút D', 'Rút C vì rẻ nhất', 'Rút B vì dài nhất', 'Rút cả ba, mỗi việc một ít'], 'Chỉ rút việc găng, chọn việc rẻ nhất trong số đó. Rút C không làm dự án ngắn hơn.'],
    ['pr8', 'Dự án trễ, ngân sách đã hết, nhưng nhà tài trợ chấp nhận thêm rủi ro. Nên dùng cách nào?', ['Fast tracking', 'Crashing', 'Resource leveling', 'Thêm dự phòng tiến độ'], 'Fast tracking ít tốn tiền, đổi lại rủi ro làm lại tăng. Crashing cần thêm tiền.'],
    ['pr8', 'Backlog còn 120 điểm, velocity trung bình 24, mỗi vòng lặp hai tuần. Dự kiến còn bao lâu?', ['10 tuần', '5 tuần', '12 tuần', '24 tuần'], '120 ÷ 24 = 5 vòng lặp, mỗi vòng 2 tuần là 10 tuần.'],
    ['pr8', 'Hai hoạt động cùng cần một kỹ sư duy nhất trong cùng tuần, và cả hai đều nằm trên đường găng. Kết quả của resource leveling là gì?', ['Ngày kết thúc dự án có thể bị lùi', 'Ngày kết thúc chắc chắn không đổi', 'Chi phí tự động giảm một nửa', 'Kỹ sư phải làm gấp đôi thời gian'], 'Dời một việc găng thì đường găng dài ra. Smoothing mới giữ nguyên ngày kết thúc.'],
    ['pr8', 'Dự án của bạn cần dừng hệ thống của đội vận hành trong hai ngày. Nên làm gì khi lập tiến độ?', ['Phối hợp lịch với đội vận hành trước khi chốt baseline', 'Chọn ngày thuận tiện cho nhóm rồi thông báo sau', 'Ghi "sẽ xác định sau" cho hoạt động đó trong lịch', 'Yêu cầu nhà tài trợ ra lệnh cho đội vận hành'], 'ECO nêu rõ "coordinate with other projects and operations".']
  ]
});

L('pmp-36', {
  t: 'Kiểm tra 4: phạm vi, giá trị, tiến độ', mode: 'test', lim: 18, pick: 5,
  g: ['Đạt từ 75%', 'Làm nhanh các câu tính: mỗi câu không quá 90 giây'],
  k: [['table', ['Công thức cần thuộc', ''], [['PERT', '(O + 4M + P) ÷ 6'], ['Float', 'LS − ES. Sơ đồ đơn giản, không có ràng buộc ngày: đường găng − đường dài nhất đi qua hoạt động đó'], ['BCR', 'Lợi ích ÷ chi phí'], ['Số vòng lặp', 'Điểm còn lại ÷ velocity']]]],
  q: [
    ['pr8', 'O = 5, M = 8, P = 17. Ước lượng PERT là bao nhiêu?', ['9', '10', '8', '11'], '(5 + 32 + 17) ÷ 6 = 54 ÷ 6 = 9. Tam giác: 30 ÷ 3 = 10.'],
    ['pr8', 'Đường đi: Bắt đầu – A(4) – B(6) – Kết thúc và Bắt đầu – C(7) – D(5) – Kết thúc. Float của A là bao nhiêu?', ['2', '0', '4', '12'], 'C–D dài 12, là đường găng. A–B dài 10, nên A có float 2.'],
    ['pr2', 'Một tổ thi công nội bộ hỏi việc dọn vệ sinh công trình có thuộc gói công việc của họ không. Nên xem tài liệu nào?', ['WBS dictionary', 'Risk register', 'Project charter', 'Lessons learned register'], 'WBS dictionary mô tả chi tiết từng gói: nội dung, tiêu chí nghiệm thu, người phụ trách.'],
    ['pr3', 'Nhà tài trợ hỏi vì sao nên tiếp tục dự án khi thị trường đã thay đổi. Nên dựa vào đâu để trả lời?', ['Business case và lợi ích dự kiến đã cập nhật', 'Số tiền đã chi cho tới thời điểm này', 'Công sức mà nhóm đã bỏ ra trong sáu tháng vừa qua', 'Phần trăm công việc đã hoàn thành'], 'Quyết định tiếp tục dựa trên giá trị phía trước. Tiền và công sức đã bỏ ra là chi phí chìm.'],
    ['pr1', 'Trong dự án hybrid, ai cũng có công cụ riêng nên không ai thấy toàn cảnh. Cách giải quyết tốt nhất?', ['Thống nhất một kế hoạch tổng hợp nối các phần', 'Bắt tất cả các nhóm dùng biểu đồ Gantt thật chi tiết', 'Tách thành hai dự án hoàn toàn độc lập', 'Để mỗi nhóm tự báo cáo với nhà tài trợ'], 'Kế hoạch tích hợp cho thấy phụ thuộc giữa phần predictive và phần agile.'],
    ['pr2', 'Cuối vòng lặp, một user story chưa đạt tiêu chí chấp nhận đã thống nhất. Điều gì xảy ra với nó?', ['Trở lại backlog, làm rõ và sắp lại thứ tự', 'Vẫn tính là xong vì nhóm đã làm đủ số giờ', 'Bị xóa vĩnh viễn khỏi sản phẩm', 'Chuyển cho nhóm khác làm lại'], 'Chưa đạt thì chưa xong. Story về backlog và product owner xem lại thứ tự.'],
    ['pr3', 'Theo MoSCoW, tính năng "thiếu thì sản phẩm không dùng được" xếp vào nhóm nào?', ['Must', 'Should', 'Could', 'Won\'t'], 'Must là bắt buộc. Should quan trọng nhưng vẫn có cách tạm thay thế.'],
    ['pr8', 'Thêm 3 người vào một hoạt động găng giúp xong sớm 4 ngày nhưng tốn thêm 30 triệu. Đây là gì?', ['Crashing', 'Fast tracking', 'Resource smoothing', 'Lead'], 'Đổi chi phí lấy thời gian là crashing.'],
    ['pr1', 'Việc nào nên làm trước khi chốt baseline của kế hoạch? (Chọn 2)', ['Kiểm tra phụ thuộc và khoảng trống giữa các phần', 'Lấy sự đồng ý của các bên liên quan chính', 'Nghiệm thu sản phẩm cuối cùng', 'Giải phóng nhóm dự án', 'Viết báo cáo đóng dự án'], 'Baseline là bản đã rà soát và được duyệt. Ba việc kia thuộc giai đoạn kết thúc.', { m: 2 }],
    ['pr8', 'Dữ liệu từ năm dự án tương tự cho thấy khâu xin phép luôn kéo dài hơn 50% so với ước lượng của nhóm. Nên làm gì?', ['Dùng dữ liệu lịch sử để điều chỉnh ước lượng', 'Giữ ước lượng của nhóm để tạo áp lực làm nhanh hơn', 'Bỏ khâu xin phép ra khỏi tiến độ', 'Nhân đôi mọi ước lượng của dự án'], 'ECO: "utilize benchmarks and historical data". Chỉ điều chỉnh chỗ có căn cứ.']
  ]
});
