/* PMP 37–47: Process: tài chính, chất lượng, nguồn lực, mua sắm, trạng thái, đóng dự án */
L('pmp-37', {
  t: 'Tài chính 1: từ ước lượng tới ngân sách',
  g: ['Xếp đúng các lớp của ngân sách', 'Biết độ chính xác của từng loại ước lượng'],
  k: [
    ['fig', '<svg viewBox="0 0 400 192" role="img" aria-label="Ngân sách dự án 940 gồm cost baseline 880 và management reserve 60; cost baseline gồm gói công việc 800 và contingency reserve 80"><g fill="var(--pmp)"><rect x="30" y="126" width="250" height="38" rx="4" opacity=".3"/><rect x="30" y="86" width="250" height="38" rx="4" opacity=".55"/><rect x="30" y="26" width="250" height="38" rx="4" opacity=".16"/></g><path d="M20 75h374" stroke="var(--pmp)" stroke-width="2.5" stroke-dasharray="6 5"/><g font-size="13"><text x="42" y="150">Tổng các gói công việc: 800</text><text x="42" y="110">Contingency reserve: 80</text><text x="42" y="50">Management reserve: 60</text><g font-weight="700"><text x="292" y="116">Cost baseline</text><text x="292" y="134">880</text><text x="292" y="42">Ngân sách</text><text x="292" y="60">940</text></g></g><text x="30" y="184" font-size="12">Quản lý dự án dùng phần dưới vạch. Phần trên phải xin duyệt.</text></svg>', 'Ví dụ, đơn vị triệu đồng: 800 + 80 = 880 (cost baseline), + 60 = 940 (ngân sách).'],
    ['table', ['Loại ước lượng', 'Độ lệch thường dùng'], [['Sơ bộ (rough order of magnitude)', '−25% đến +75%'], ['Chi tiết (definitive)', '−5% đến +10%']]],
    ['ul', ['Chi phí trực tiếp / gián tiếp; cố định / biến đổi.', 'Lập trước lịch <b>theo dõi chi tiêu</b> và mẫu <b>báo cáo tài chính</b>.', 'Nhìn trước các khó khăn: tỷ giá, giải ngân trễ, giới hạn cấp vốn theo quý.']],
    ['terms', [
      ['cost baseline', 'đường cơ sở chi phí', 'Đã gồm contingency, chưa gồm management reserve.'],
      ['ROM estimate', 'ước lượng sơ bộ', 'Dùng lúc khởi động, sai số lớn.'],
      ['funding limit', 'giới hạn cấp vốn', 'Có thể buộc phải dời hoạt động.']]]
  ],
  q: [
    ['pr6', 'Tổng các gói công việc là 500 triệu, dự phòng rủi ro đã biết 50 triệu, management reserve 40 triệu. Cost baseline là bao nhiêu?', ['550 triệu', '590 triệu', '500 triệu', '540 triệu'], 'Cost baseline = 500 + 50. Cộng thêm management reserve mới thành ngân sách 590.'],
    ['pr6', 'Lúc khởi động, bạn đưa ước lượng sơ bộ 1 tỷ đồng. Khoảng hợp lý theo thông lệ là gì?', ['750 triệu đến 1,75 tỷ', '950 triệu đến 1,1 tỷ', '900 triệu đến 1,25 tỷ', '500 triệu đến 1,5 tỷ'], 'ROM: −25% đến +75%. Khoảng 950 triệu đến 1,1 tỷ là của ước lượng chi tiết.'],
    ['pr6', 'Công ty chỉ cấp tối đa 300 triệu mỗi quý, trong khi quý 2 cần 450 triệu. Nên làm gì?', ['Xem lại lịch để dời bớt hoạt động sang quý sau', 'Chi trước 450 triệu rồi giải trình khi quyết toán', 'Dùng management reserve để bù mà không cần xin', 'Bỏ bớt phạm vi quý 2 mà không cần báo ai'], 'Cân đối nhu cầu vốn với giới hạn cấp vốn bằng cách điều chỉnh lịch, rồi đưa qua quy trình nếu chạm baseline.'],
    ['pr6', 'Một rủi ro đã có trong risk register xảy ra, chi phí xử lý bằng đúng mức dự phòng. Dùng nguồn nào?', ['Contingency reserve', 'Management reserve', 'Lợi nhuận của công ty', 'Yêu cầu khách hàng trả thêm'], 'Rủi ro đã biết dùng contingency reserve, theo kế hoạch ứng phó và trong quyền hạn được giao.'],
    ['pr6', 'Chi phí thuê văn phòng chung của công ty phân bổ một phần cho dự án là loại chi phí nào?', ['Gián tiếp', 'Trực tiếp', 'Chìm', 'Cơ hội'], 'Chi phí dùng chung cho nhiều dự án là chi phí gián tiếp.']
  ]
});

L('pmp-38', {
  t: 'Tài chính 2: đọc EVM',
  g: ['Tính CV, SV, CPI, SPI', 'Đọc nhanh tình trạng dự án từ hai chỉ số'],
  k: [
    ['fig', '<svg viewBox="0 0 400 214" role="img" aria-label="Biểu đồ đường cong S: tại tháng 5, PV 100, AC 100, EV 80"><g stroke="var(--line)" stroke-width="1.5" fill="none"><path d="M44 14v164h342"/><path d="M214 14v164" stroke-dasharray="4 5"/></g><path d="M44 178C110 174 160 134 214 100S320 26 380 20" fill="none" stroke="var(--mut)" stroke-width="2.5" stroke-dasharray="7 5"/><path d="M44 178C104 176 170 148 214 114" fill="none" stroke="var(--pmp)" stroke-width="4"/><path d="M44 178C90 172 150 126 214 90" fill="none" stroke="var(--no)" stroke-width="3"/><g font-size="12.5"><text x="206" y="80" font-weight="700" text-anchor="end">AC: đã chi</text><text x="222" y="126" font-weight="700">EV: giá trị đạt được</text><text x="312" y="66">PV: kế hoạch</text><text x="186" y="196">Hôm nay</text><text x="4" y="24">Chi phí</text><text x="342" y="196">Thời gian</text></g></svg>', 'EV nằm dưới cả PV và AC: vừa chậm vừa vượt chi.'],
    ['table', ['Ký hiệu', 'Nghĩa', 'Công thức'], [
      ['PV', 'Giá trị theo kế hoạch tới hôm nay', '% kế hoạch × BAC'], ['EV', 'Giá trị phần đã làm xong', '% hoàn thành × BAC'], ['AC', 'Chi phí thực tế', 'chi phí thực tế của phần việc đã làm'],
      ['CV / CPI', 'Chi phí', 'EV − AC / EV ÷ AC'], ['SV / SPI', 'Tiến độ', 'EV − PV / EV ÷ PV']]],
    ['tip', 'Mọi công thức đều bắt đầu bằng <b>EV</b>. CV, SV <b>âm</b> là xấu; CPI, SPI <b>dưới 1</b> là xấu.'],
    ['terms', [
      ['EV (earned value)', 'giá trị đạt được', 'Phần việc xong, quy ra tiền theo kế hoạch.'],
      ['CPI', 'chỉ số hiệu quả chi phí', 'EV ÷ AC. Dưới 1 là vượt chi.'],
      ['SPI', 'chỉ số hiệu quả tiến độ', 'EV ÷ PV. Dưới 1 là chậm.'],
      ['BAC', 'tổng ngân sách kế hoạch', 'Giá trị kế hoạch của toàn bộ công việc.']]]
  ],
  q: [
    ['pr6', 'BAC 200 triệu. Tới nay kế hoạch 50%, thực tế xong 40%, đã chi 100 triệu. CPI là bao nhiêu?', ['0,8', '1,25', '1,0', '0,4'], 'EV = 40% × 200 = 80. CPI = 80 ÷ 100 = 0,8. Lật ngược phép chia sẽ ra 1,25.'],
    ['pr6', 'Cũng dự án đó (PV 100, EV 80, AC 100), SV là bao nhiêu và nghĩa là gì?', ['−20 triệu, đang chậm tiến độ', '+20 triệu, đang nhanh hơn kế hoạch', '−20 triệu, đang vượt chi phí', '0, đang đúng tiến độ'], 'SV = EV − PV = 80 − 100 = −20. Vượt chi là CV, tính bằng EV − AC.'],
    ['pr6', 'CPI = 1,1 và SPI = 0,9. Tình trạng dự án thế nào?', ['Dưới ngân sách, chậm tiến độ', 'Vượt ngân sách, nhanh tiến độ', 'Dưới ngân sách, nhanh tiến độ', 'Vượt ngân sách, chậm tiến độ'], 'CPI trên 1 là tiết kiệm chi phí, SPI dưới 1 là chậm.'],
    ['pr6', 'Dự án lát 100 m² sàn, giá kế hoạch 1 triệu mỗi m². Đã lát 60 m², đã chi 75 triệu. CV là bao nhiêu?', ['−15 triệu', '+15 triệu', '−25 triệu', '−40 triệu'], 'EV = 60 × 1 = 60. CV = 60 − 75 = −15 triệu, tức vượt chi 15 triệu.'],
    ['pr6', 'SPI bằng 0,95 nhưng hoạt động bị chậm không nằm trên đường găng. Kết luận nào hợp lý?', ['Chưa chắc ngày kết thúc bị ảnh hưởng, cần xem đường găng', 'Thời gian của dự án chắc chắn sẽ dài hơn kế hoạch đúng 5%', 'Dự án đang nhanh hơn kế hoạch 5%', 'SPI tính sai vì hoạt động đó không quan trọng'], 'SPI tính trên mọi hoạt động nên không cho biết đường găng. Nên xem cả hai.']
  ]
});

L('pmp-39', {
  t: 'Tài chính 3: dự báo và dự phòng',
  g: ['Chọn đúng công thức EAC theo tình huống', 'Hiểu TCPI nói gì'],
  k: [
    ['table', ['Tình huống', 'EAC'], [
      ['Cách chi như hiện nay sẽ tiếp tục', 'BAC ÷ CPI'], ['Lệch do sự cố một lần, phần còn lại theo kế hoạch', 'AC + (BAC − EV)'], ['Ước lượng ban đầu không còn đúng', 'AC + ước lượng mới từ dưới lên'], ['Cả chi phí và tiến độ cùng ảnh hưởng', 'AC + (BAC − EV) ÷ (CPI × SPI)']]],
    ['table', ['Chỉ số', 'Công thức', 'Hỏi gì'], [['ETC', 'EAC − AC', 'Từ giờ cần thêm bao nhiêu?'], ['VAC', 'BAC − EAC', 'Cuối cùng lệch bao nhiêu?'], ['TCPI', '(BAC − EV) ÷ (BAC − AC)', 'Phần còn lại phải làm hiệu quả tới mức nào?']]],
    ['p', 'TCPI lớn hơn 1 nghĩa là từ giờ phải làm hiệu quả hơn kế hoạch mới giữ được ngân sách. TCPI càng cao hơn CPI hiện tại, mục tiêu càng khó tin.'],
    ['terms', [
      ['EAC', 'dự báo chi phí khi hoàn thành', 'Tổng chi phí dự kiến ở cuối dự án.'],
      ['ETC', 'chi phí còn cần', 'EAC trừ phần đã chi.'],
      ['TCPI', 'hiệu suất cần đạt để hoàn thành', 'Trên 1 là phải làm tốt hơn kế hoạch.']]]
  ],
  q: [
    ['pr6', 'BAC 200, CPI 0,8 và cách chi sẽ tiếp tục như hiện nay. EAC là bao nhiêu?', ['250', '160', '240', '220'], '200 ÷ 0,8 = 250. Nhân thay vì chia sẽ ra 160.'],
    ['pr6', 'BAC 200, EV 80, AC 100. Phần vượt là do một sự cố chỉ xảy ra một lần. EAC là bao nhiêu?', ['220', '250', '200', '180'], 'AC + (BAC − EV) = 100 + 120 = 220. Từ khóa "một lần" cho biết không dùng BAC ÷ CPI.'],
    ['pr6', 'BAC 200, EV 80, AC 100. TCPI để giữ đúng ngân sách là bao nhiêu?', ['1,2', '0,8', '1,0', '0,83'], '(200 − 80) ÷ (200 − 100) = 120 ÷ 100 = 1,2: mỗi đồng còn lại phải tạo ra 1,2 đồng giá trị.'],
    ['pr6', 'VAC bằng −50 triệu nghĩa là gì?', ['Dự báo cuối dự án sẽ vượt ngân sách 50 triệu', 'Đã chi vượt 50 triệu tính tới hôm nay', 'Còn 50 triệu trong quỹ dự phòng', 'Cần thêm 50 triệu để hoàn thành phần còn lại'], 'VAC = BAC − EAC, nói về thời điểm hoàn thành. Vượt tới hôm nay là CV; cần thêm bao nhiêu là ETC.'],
    ['pr6', 'CPI của dự án là 0,75 sau 60% công việc, còn TCPI để giữ BAC là 2,0. Nên làm gì?', ['Báo cáo theo quy định quản trị và đề xuất dự báo mới', 'Động viên nhóm cố gắng hơn để đạt được TCPI', 'Chờ thêm một tháng xem chỉ số có tự cải thiện hay không', 'Tính lại EV theo cách khác để CPI đẹp hơn'], 'Phải hiệu quả gấp hơn hai lần hiện tại là không thực tế. Cần minh bạch và cập nhật dự báo qua quy trình.']
  ]
});

L('pmp-40', {
  t: 'Chất lượng 1: chi phí chất lượng',
  g: ['Phân loại 4 nhóm chi phí chất lượng', 'Phân biệt chất lượng và cấp hạng, QA và QC'],
  k: [
    ['table', ['', 'Chi phí để làm đúng', 'Chi phí vì làm sai'], [
      ['Loại 1', 'Prevention: đào tạo, quy trình, thiết kế tốt', 'Internal failure: làm lại, bỏ đi (trước khi giao)'], ['Loại 2', 'Appraisal: kiểm thử, kiểm tra, đánh giá', 'External failure: bảo hành, đền bù, mất uy tín']]],
    ['p', 'Phòng ngừa rẻ hơn sửa chữa. Lỗi phát hiện càng muộn càng đắt, đắt nhất là khi khách hàng phát hiện.'],
    ['cmp', ['Quality assurance', ['Soi <b>quy trình</b>', 'Làm có đúng cách không?']], ['Quality control', ['Soi <b>sản phẩm</b>', 'Kết quả có đạt không?']], ['Quality và grade', ['Quality thấp: luôn là vấn đề', 'Grade thấp: ít tính năng, có thể chấp nhận']]],
    ['terms', [
      ['cost of quality (CoQ)', 'chi phí chất lượng', 'Phòng ngừa + đánh giá + lỗi trong + lỗi ngoài.'],
      ['prevention', 'phòng ngừa', 'Giữ lỗi không vào quy trình.'],
      ['grade', 'cấp hạng', 'Phân hạng những thứ cùng công dụng nhưng khác đặc tính kỹ thuật, ví dụ bản thường và bản cao cấp. Khác với chất lượng.']]]
  ],
  q: [
    ['pr7', 'Chi phí nào thuộc external failure?', ['Đổi hàng cho khách trong thời gian bảo hành', 'Đào tạo nhân viên trước khi sản xuất', 'Thuê phòng thí nghiệm thử mẫu', 'Làm lại chi tiết hỏng phát hiện trong xưởng'], 'Lỗi lọt tới khách hàng. Đào tạo là prevention, thử mẫu là appraisal, làm lại trong xưởng là internal failure.'],
    ['pr7', 'Khoản đầu tư nào thường giảm tổng chi phí chất lượng nhiều nhất về lâu dài?', ['Phòng ngừa từ đầu', 'Thêm người kiểm tra ở khâu cuối', 'Tăng quỹ bảo hành', 'Mở rộng bộ phận chăm sóc khách hàng'], 'Ngăn lỗi sinh ra rẻ hơn tìm và sửa lỗi.'],
    ['pr7', 'Điện thoại giá rẻ, ít tính năng nhưng chạy ổn định, đúng thông số. Mô tả nào đúng?', ['Grade thấp, quality cao', 'Grade cao, quality thấp', 'Grade thấp, quality thấp', 'Không thể đánh giá'], 'Ít tính năng là cấp hạng thấp, có thể chấp nhận. Đúng yêu cầu và ổn định là chất lượng cao.'],
    ['pr7', 'Sản phẩm liên tục lỗi dù khâu kiểm tra cuối làm rất kỹ. Nên tập trung vào đâu?', ['Kiểm tra và cải tiến quy trình tạo ra sản phẩm', 'Thêm một lần kiểm tra cuối nữa cho chắc', 'Giảm tiêu chuẩn để ít sản phẩm bị loại hơn', 'Thay toàn bộ người làm ở khâu kiểm tra'], 'Kiểm tra chỉ tìm ra lỗi, không ngăn được lỗi. Gốc rễ nằm ở quy trình.'],
    ['pr7', 'Khi nào nên thu thập yêu cầu về chất lượng cho sản phẩm?', ['Trong lúc lập kế hoạch, cùng với các bên liên quan', 'Khi khách hàng nghiệm thu', 'Sau khi có lỗi đầu tiên', 'Khi nhóm kiểm thử bắt đầu làm việc và cần tiêu chí'], 'Chất lượng được lập kế hoạch và xây vào sản phẩm, không phải thêm ở cuối.']
  ]
});

L('pmp-41', {
  t: 'Chất lượng 2: công cụ và kiểm soát',
  g: ['Chọn đúng công cụ cho từng câu hỏi', 'Đọc biểu đồ kiểm soát và quy tắc 7 điểm'],
  k: [
    ['fig', '<svg viewBox="0 0 400 204" role="img" aria-label="Biểu đồ kiểm soát: đường trung bình, giới hạn trên và dưới, bảy điểm liên tiếp nằm trên trung bình"><g stroke-width="2" fill="none"><path d="M14 34h326M14 160h326" stroke="var(--no)" stroke-dasharray="7 5"/><path d="M14 97h326" stroke="var(--mut)"/></g><rect x="136" y="46" width="172" height="48" rx="8" fill="var(--pmp)" opacity=".14"/><path d="M26 112L52 84 78 120 104 104 146 82 172 72 198 86 224 66 250 78 276 60 300 74 328 110" fill="none" stroke="var(--pmp)" stroke-width="2.5"/><g fill="var(--pmp)"><circle cx="26" cy="112" r="4"/><circle cx="52" cy="84" r="4"/><circle cx="78" cy="120" r="4"/><circle cx="104" cy="104" r="4"/><circle cx="146" cy="82" r="4"/><circle cx="172" cy="72" r="4"/><circle cx="198" cy="86" r="4"/><circle cx="224" cy="66" r="4"/><circle cx="250" cy="78" r="4"/><circle cx="276" cy="60" r="4"/><circle cx="300" cy="74" r="4"/><circle cx="328" cy="110" r="4"/></g><g font-size="12"><text x="346" y="38">Giới hạn</text><text x="346" y="53">trên</text><text x="346" y="93">Trung</text><text x="346" y="108">bình</text><text x="346" y="157">Giới hạn</text><text x="346" y="172">dưới</text><text x="150" y="194" font-weight="700">7 điểm liên tiếp cùng một phía</text></g></svg>', 'Không điểm nào vượt giới hạn, nhưng 7 điểm liên tiếp cùng phía cho thấy quy trình đã lệch, cần tìm nguyên nhân.'],
    ['table', ['Câu hỏi', 'Công cụ'], [
      ['Nguyên nhân có thể là gì?', 'Biểu đồ xương cá (Ishikawa)'], ['Nguyên nhân nào gây nhiều lỗi nhất?', 'Pareto'], ['Quy trình có ổn định không?', 'Biểu đồ kiểm soát'], ['Hai yếu tố có liên hệ không?', 'Biểu đồ phân tán (scatter)'], ['Dữ liệu phân bố ra sao?', 'Histogram']]],
    ['p', 'Agile xây chất lượng ngay trong lúc làm: Definition of Done, kiểm thử tự động, tích hợp liên tục, làm việc theo cặp.'],
    ['terms', [
      ['control chart', 'biểu đồ kiểm soát', 'Theo dõi quy trình có ổn định không.'],
      ['rule of seven', 'quy tắc 7 điểm', '7 điểm liên tiếp cùng phía trung bình là dấu hiệu bất thường.'],
      ['fishbone diagram', 'biểu đồ xương cá', 'Liệt kê nguyên nhân có thể theo nhóm.']]]
  ],
  q: [
    ['pr7', 'Bảy lần đo liên tiếp đều nằm về phía trên đường trung bình nhưng trong giới hạn kiểm soát. Nên làm gì?', ['Tìm nguyên nhân, vì quy trình có dấu hiệu bất thường', 'Không làm gì, vì mọi điểm đo đều vẫn nằm trong giới hạn', 'Nới giới hạn kiểm soát rộng hơn', 'Loại bỏ bảy sản phẩm vừa đo'], 'Quy tắc 7 điểm: xác suất ngẫu nhiên rất thấp, nên cần xem xét.'],
    ['pr7', 'Nhóm muốn liệt kê mọi nguyên nhân có thể khiến khách phàn nàn giao hàng trễ. Công cụ nào hợp nhất?', ['Biểu đồ xương cá', 'Biểu đồ Gantt', 'Biểu đồ kiểm soát', 'Lưới quyền lực – quan tâm'], 'Xương cá giúp động não theo nhóm: con người, máy móc, phương pháp, vật liệu…'],
    ['pr7', 'Đã có số liệu 300 phàn nàn chia theo 8 nguyên nhân. Muốn chọn chỗ cải thiện trước thì dùng gì?', ['Pareto', 'Scatter', 'Histogram theo thời gian', 'Sơ đồ mạng'], 'Pareto sắp nguyên nhân từ nhiều đến ít và cho thấy nhóm nhỏ gây phần lớn vấn đề.'],
    ['pr7', 'Trong agile, việc nào giúp phát hiện lỗi sớm nhất?', ['Kiểm thử tự động chạy mỗi lần ghép mã', 'Vòng lặp kiểm thử riêng ở cuối dự án', 'Khách hàng báo lỗi sau khi phát hành', 'Báo cáo chất lượng hằng quý'], 'Tích hợp và kiểm thử liên tục cho phản hồi trong vài phút.'],
    ['pr7', 'Muốn biết số giờ đào tạo có liên quan tới số lỗi hay không, dùng công cụ nào?', ['Biểu đồ phân tán', 'Pareto', 'WBS', 'Biểu đồ burndown'], 'Scatter đặt hai biến lên hai trục để xem có tương quan không.']
  ]
});

L('pmp-42', {
  t: 'Lập kế hoạch và quản lý nguồn lực',
  g: ['Xử lý khi nguồn lực thiếu hoặc bị tranh giành', 'Biết xem tài liệu nào để biết ai rảnh khi nào'],
  k: [
    ['cmp', ['Nguồn lực con người', ['Kỹ năng, thời gian, địa điểm', 'Thương lượng với quản lý chức năng']], ['Nguồn lực vật chất', ['Thiết bị, vật tư, mặt bằng', 'Đặt hàng, vận chuyển, lưu kho']]],
    ['flow', ['Xác định nhu cầu', 'Ước lượng', 'Có được nguồn lực', 'Theo dõi và tối ưu']],
    ['table', ['Tài liệu', 'Cho biết'], [['Resource breakdown structure', 'Nguồn lực chia theo loại'], ['Resource calendar', 'Ai, thiết bị nào sẵn sàng lúc nào'], ['Resource histogram', 'Lúc nào quá tải'], ['RACI', 'Ai chịu trách nhiệm việc gì']]],
    ['p', 'Thiếu nguồn lực thì đi lần lượt: thương lượng → dùng float để dời → thuê ngoài hoặc đào tạo → báo lên khi vượt quyền.'],
    ['terms', [
      ['functional manager', 'quản lý chức năng', 'Người quản lý nhân sự của phòng ban.'],
      ['resource calendar', 'lịch nguồn lực', 'Ngày làm việc, ngày nghỉ, thời gian sẵn sàng.'],
      ['T-shaped skills', 'kỹ năng chữ T', 'Giỏi sâu một mảng, biết rộng nhiều mảng, giúp nhóm agile linh hoạt.']]]
  ],
  q: [
    ['pr4', 'Quản lý chức năng rút chuyên gia của bạn sang dự án khác trong hai tuần. Nên làm gì trước?', ['Trao đổi với quản lý chức năng để tìm phương án', 'Báo nhà tài trợ yêu cầu trả người ngay lập tức', 'Thuê ngoài một chuyên gia với chi phí cao', 'Đẩy lùi toàn bộ tiến độ thêm hai tuần'], 'Thương lượng trực tiếp là bước đầu. Có thể đổi lịch, chia thời gian, hoặc nhận người thay.'],
    ['pr4', 'Muốn biết kỹ sư điện có rảnh tuần sau không, xem tài liệu nào?', ['Resource calendar', 'Resource breakdown structure', 'Stakeholder register', 'WBS'], 'Lịch nguồn lực ghi thời gian sẵn sàng. RBS chỉ phân loại.'],
    ['pr4', 'Biểu đồ cho thấy một người bị xếp 14 giờ mỗi ngày trong tuần 6, nhưng một phần việc của họ còn float 5 ngày và tuần 7 họ khá rảnh. Cách xử lý ít ảnh hưởng nhất?', ['Dời phần việc còn float sang tuần 7', 'Yêu cầu người đó làm thêm giờ cả tuần', 'Lùi ngày kết thúc dự án', 'Thuê thêm một người mới'], 'Đây là resource smoothing: dời trong phạm vi float, ngày kết thúc không đổi.'],
    ['pr4', 'Nhóm agile hay bị nghẽn vì chỉ một người biết kiểm thử. Giải pháp lâu dài tốt nhất?', ['Khuyến khích thành viên học thêm để hỗ trợ nhau', 'Tuyển hẳn một nhóm kiểm thử riêng biệt cho mọi dự án', 'Bỏ bớt kiểm thử khi người đó quá tải', 'Để người đó tự sắp xếp thứ tự ưu tiên'], 'Kỹ năng chữ T giúp cả nhóm giải quyết điểm nghẽn. Nhóm riêng tạo thêm chờ đợi.'],
    ['pr4', 'Cần cẩu thuê theo ngày đến đúng lịch nhưng nền móng chưa xong nên phải để không ba ngày. Lỗi ở đâu?', ['Lịch nguồn lực chưa khớp với tiến độ công việc', 'Nhà cung cấp cẩu giao hàng không đúng hạn', 'Loại cần cẩu được thuê không phù hợp', 'Hợp đồng thuê thiếu điều khoản phạt'], 'Nguồn lực vật chất cũng cần đồng bộ với tiến độ và cập nhật khi tiến độ thay đổi.']
  ]
});

L('pmp-43', {
  t: 'Mua sắm 1: loại hợp đồng',
  g: ['Chọn loại hợp đồng theo mức rõ của phạm vi', 'Biết bên nào chịu rủi ro'],
  k: [
    ['table', ['Loại', 'Rủi ro chi phí nghiêng về', 'Dùng khi'], [
      ['Fixed price (FFP, FPIF)', 'Bên bán', 'Phạm vi rõ, ít thay đổi'], ['Time and material', 'Chia hai bên', 'Việc nhỏ, chưa rõ khối lượng, cần nhanh'], ['Cost reimbursable (CPIF, CPAF, CPFF)', 'Bên mua', 'Phạm vi chưa rõ, nghiên cứu phát triển']]],
    ['fig', '<svg viewBox="0 0 400 112" role="img" aria-label="Thang rủi ro: FFP rủi ro bên bán cao nhất, CPFF rủi ro bên mua cao nhất"><path d="M30 60h340" stroke="var(--pmp)" stroke-width="5" stroke-linecap="round"/><g fill="var(--card)" stroke="var(--pmp)" stroke-width="4"><circle cx="40" cy="60" r="8"/><circle cx="120" cy="60" r="8"/><circle cx="200" cy="60" r="8"/><circle cx="280" cy="60" r="8"/><circle cx="360" cy="60" r="8"/></g><g font-size="13" font-weight="700" text-anchor="middle"><text x="40" y="38">FFP</text><text x="120" y="38">FPIF</text><text x="200" y="38">T&amp;M</text><text x="280" y="38">CPIF</text><text x="360" y="38">CPFF</text></g><g font-size="12.5"><text x="14" y="94">Bên bán chịu rủi ro</text><text x="386" y="94" text-anchor="end">Bên mua chịu rủi ro</text></g></svg>', 'Phạm vi càng rõ càng nghiêng về bên trái.'],
    ['table', ['Tài liệu mời thầu', 'Hỏi gì'], [['RFI', 'Bên bán có thể làm gì? (tìm hiểu)'], ['RFQ', 'Giá bao nhiêu? (hàng tiêu chuẩn)'], ['RFP', 'Giải pháp thế nào? (việc phức tạp)']]],
    ['terms', [
      ['FFP', 'giá cố định', 'Bên bán chịu phần vượt chi.'],
      ['CPFF', 'hoàn chi phí cộng phí cố định', 'Bên mua chịu phần lớn rủi ro chi phí.'],
      ['SOW', 'mô tả công việc cần mua', 'Đủ rõ để bên bán biết mình làm được không.'],
      ['make-or-buy', 'tự làm hay mua', 'So chi phí, năng lực, rủi ro, thời gian.']]]
  ],
  q: [
    ['pr5', 'Yêu cầu rất rõ và không đổi, bên mua muốn ít rủi ro chi phí nhất. Chọn loại hợp đồng nào?', ['Firm fixed price', 'Cost plus fixed fee', 'Time and material', 'Cost plus award fee'], 'Với FFP, bên bán chịu mọi khoản vượt chi.'],
    ['pr5', 'Dự án nghiên cứu vật liệu mới, chưa ai biết cần bao nhiêu công sức. Loại hợp đồng nào phù hợp?', ['Cost reimbursable', 'Firm fixed price', 'Fixed price incentive', 'Đơn đặt hàng'], 'Phạm vi chưa rõ thì bên bán khó báo giá cố định, hoặc sẽ cộng dự phòng rất cao.'],
    ['pr5', 'Bên mua chịu rủi ro chi phí lớn nhất ở loại hợp đồng nào?', ['CPFF', 'FFP', 'FPIF', 'T&M có mức trần'], 'Bên mua trả mọi chi phí hợp lệ cộng một khoản phí cố định, bên bán ít động lực tiết kiệm.'],
    ['pr5', 'Cần mua 200 máy tính cùng cấu hình tiêu chuẩn. Nên gửi tài liệu nào?', ['RFQ', 'RFP', 'RFI', 'SOW chi tiết 50 trang'], 'Cấu hình đã rõ thì chỉ cần xin báo giá để so sánh, chưa cần đề xuất giải pháp.'],
    ['pr5', 'Hợp đồng CPIF: chi phí mục tiêu 100, phí mục tiêu 10, chia phần tiết kiệm 80/20 (bên mua/bên bán). Chi phí thực tế 90. Bên mua trả tổng cộng bao nhiêu?', ['102', '100', '110', '108'], 'Tiết kiệm 10, bên bán được 20% là 2. Phí = 10 + 2 = 12. Tổng = 90 + 12 = 102.']
  ]
});

L('pmp-44', {
  t: 'Mua sắm 2: chọn và quản lý nhà cung cấp',
  g: ['Xử lý khi nhà cung cấp làm không đạt', 'Biết các dạng hợp đồng hợp với agile'],
  k: [
    ['flow', ['Lập kế hoạch mua', 'Mời thầu, đánh giá', 'Đàm phán, ký', 'Theo dõi, nghiệm thu', 'Đóng hợp đồng']],
    ['ul', ['Đánh giá bằng <b>tiêu chí có trọng số</b> đã công bố trước, không chỉ dựa vào giá.', 'Đàm phán hướng tới lợi ích hai bên và quan hệ lâu dài.', 'Khi có tranh chấp: <b>đọc lại hợp đồng</b> trước. Ưu tiên thương lượng. Không xong thì theo cơ chế ghi trong hợp đồng: hòa giải, rồi trọng tài hoặc tòa án.', 'Hợp đồng là văn bản pháp lý: muốn thay đổi phải bằng <b>văn bản</b>.']],
    ['table', ['Hợp đồng hợp agile', 'Ý chính'], [['Giá cố định theo từng phần tăng trưởng', 'Trả tiền sau mỗi phần dùng được'], ['T&M có mức trần', 'Linh hoạt phạm vi, giới hạn chi'], ['Có quyền kết thúc sớm', 'Dừng khi đã đủ giá trị'], ['Đổi phạm vi cùng quy mô', 'Thay việc cũ bằng việc mới cùng cỡ mà không tốn thêm']]],
    ['terms', [
      ['claim', 'khiếu nại hợp đồng', 'Yêu cầu bồi thường hoặc thay đổi mà hai bên chưa thống nhất.'],
      ['SLA', 'thỏa thuận mức dịch vụ', 'Chỉ tiêu dịch vụ phải đạt.'],
      ['weighted criteria', 'tiêu chí có trọng số', 'Chấm điểm nhà thầu khách quan.']]]
  ],
  q: [
    ['pr5', 'Nhà thầu nói một việc không nằm trong hợp đồng, bạn thì nghĩ là có. Nên làm gì đầu tiên?', ['Xem lại điều khoản và SOW trong hợp đồng', 'Ngừng thanh toán cho đến khi họ làm', 'Gửi vụ việc sang phòng pháp chế để khởi kiện', 'Tự làm phần đó để kịp tiến độ'], 'Hợp đồng là căn cứ. Sau khi rõ điều khoản mới thương lượng.'],
    ['pr5', 'Nhà cung cấp giao trễ ba lần liên tiếp. Bước tiếp theo hợp lý nhất?', ['Họp với họ, xem dữ liệu hiệu suất và thống nhất cách khắc phục', 'Chấm dứt hợp đồng ngay trong ngày để giữ tiến độ dự án', 'Chấp nhận vì đổi nhà cung cấp mất nhiều thời gian hơn', 'Giảm số lần kiểm tra để họ có thêm thời gian giao hàng cho đúng hẹn'], 'Đánh giá hiệu suất và xử lý theo hợp đồng. Chấm dứt là bước sau khi đã thử khắc phục.'],
    ['pr5', 'Bạn muốn dùng agile với một nhà thầu nhưng vẫn cần giới hạn chi phí. Loại hợp đồng nào hợp?', ['Time and material có mức trần', 'Giá cố định cho toàn bộ phạm vi chốt trước', 'Hoàn chi phí không giới hạn', 'Thỏa thuận miệng dựa trên lòng tin'], 'Phạm vi linh hoạt, chi phí có trần. Hợp đồng giá cố định cho toàn bộ phạm vi chốt trước khiến việc thay đổi khó hơn.'],
    ['pr5', 'Hai nhà thầu gần bằng điểm. Một nhà thầu là công ty của em họ bạn. Nên làm gì?', ['Khai báo quan hệ và rút khỏi việc chấm thầu', 'Loại công ty của em họ để tránh dị nghị', 'Vẫn chấm vì bạn tự tin là mình công bằng', 'Chọn công ty em họ vì hiểu rõ năng lực của họ'], 'Xung đột lợi ích phải được khai báo. Tự ý loại cũng không công bằng với nhà thầu đó.'],
    ['pr5', 'Trước khi đóng hợp đồng, cần làm những gì? (Chọn 3)', ['Xác nhận sản phẩm đã được nghiệm thu', 'Giải quyết các khiếu nại còn lại', 'Thanh toán lần cuối và lưu hồ sơ', 'Ký hợp đồng tiếp theo với cùng nhà thầu', 'Đổi điều khoản hợp đồng đã ký'], 'Đóng hợp đồng cần xác nhận hai bên đã hoàn thành nghĩa vụ.', { m: 3 }]
  ]
});

L('pmp-45', {
  t: 'Đánh giá trạng thái dự án',
  g: ['Chọn được chỉ số nói đúng tình trạng', 'Giữ tài liệu dễ tìm và luôn đúng phiên bản'],
  k: [
    ['cmp', ['Leading indicator', ['Báo trước điều sắp xảy ra', 'Số trở ngại chưa gỡ, số việc đang làm dở']], ['Lagging indicator', ['Đo điều đã xảy ra', 'Chi phí đã vượt, số lỗi đã lọt']]],
    ['ul', ['Chỉ số tốt: <b>ít, gắn mục tiêu, dẫn tới hành động</b>.', 'Cảnh giác báo cáo "dưa hấu": ngoài xanh, trong đỏ.', 'Tài liệu cần đúng phiên bản, đúng quyền truy cập, và <b>định kỳ xem lại còn cần không</b>.']],
    ['table', ['Người nhận', 'Cần biết'], [['Nhà tài trợ', 'Có đạt mục tiêu không, cần quyết định gì'], ['Nhóm', 'Việc nào đang tắc, ưu tiên hôm nay'], ['Khách hàng', 'Khi nào dùng được gì']]],
    ['terms', [
      ['leading indicator', 'chỉ số báo trước', 'Giúp hành động sớm.'],
      ['lagging indicator', 'chỉ số kết quả', 'Xác nhận điều đã xảy ra.'],
      ['configuration management', 'quản lý cấu hình', 'Kiểm soát phiên bản của sản phẩm và tài liệu.'],
      ['variance analysis', 'phân tích chênh lệch', 'So thực tế với baseline để tìm nguyên nhân.']]]
  ],
  q: [
    ['pr9', 'Báo cáo tháng nào cũng ghi "xanh", đến tháng cuối bỗng chuyển "đỏ". Nguyên nhân nhiều khả năng nhất?', ['Chỉ số không phản ánh thực tế hoặc nhóm ngại báo xấu', 'Rủi ro luôn dồn lại và xảy ra ở tháng cuối của mọi dự án', 'Nhà tài trợ đọc báo cáo không kỹ', 'Phần mềm báo cáo bị lỗi hiển thị màu'], 'Cần chỉ số khách quan, báo trước được, và môi trường an toàn để nói thật.'],
    ['pr9', 'Đâu là leading indicator?', ['Số trở ngại đang mở tăng dần mỗi ngày', 'Tổng chi phí vượt khi kết thúc dự án', 'Số lỗi khách hàng đã báo quý trước', 'Ngày kết thúc thực tế của giai đoạn 1'], 'Chỉ số báo trước cho phép hành động sớm. Ba chỉ số kia là chuyện đã rồi.'],
    ['pr9', 'Hai kỹ sư làm theo hai phiên bản bản vẽ khác nhau. Điều gì còn yếu?', ['Quản lý cấu hình và phiên bản tài liệu', 'Quản lý xung đột trong nhóm', 'Kế hoạch dự phòng cho rủi ro về kỹ thuật', 'Ước lượng chi phí'], 'Phải có một nguồn chính thức, đúng phiên bản, và người cần dùng thì truy cập được.'],
    ['pr9', 'Nhà tài trợ hỏi "dự án sao rồi?". Câu trả lời nào hữu ích nhất?', ['Đang chậm 5 ngày ở phần giấy phép, cần được duyệt phương án B', 'Mọi việc vẫn ổn, nhóm đang cố gắng hết sức từng ngày để kịp tiến độ', 'Đã họp 12 lần, gửi 40 email, hoàn thành 3 báo cáo', 'Đã xong 63,7% theo số giờ ghi nhận trên hệ thống'], 'Có tình trạng, nguyên nhân và quyết định cần đưa ra.'],
    ['pr9', 'Nhóm mất 6 giờ mỗi tuần để cập nhật một báo cáo không ai dùng. Nên làm gì?', ['Xác nhận với người nhận rồi bỏ hoặc thay báo cáo đó', 'Tiếp tục vì kế hoạch giao tiếp có ghi báo cáo này', 'Giao cho người mới để đỡ tốn thời gian của nhóm', 'Tự động gửi báo cáo cũ lặp lại mỗi tuần'], 'ECO: liên tục đánh giá hiệu quả của việc quản lý tài liệu. Bỏ thì cũng cần báo và cập nhật kế hoạch.']
  ]
});

L('pmp-46', {
  t: 'Đóng dự án hoặc giai đoạn',
  g: ['Xếp đúng thứ tự các bước đóng dự án', 'Biết xử lý dự án bị dừng sớm'],
  k: [
    ['ol', ['Xác nhận mọi sản phẩm đã được <b>nghiệm thu</b>.', '<b>Bàn giao</b> cho đơn vị vận hành, kiểm tra họ đã sẵn sàng.', 'Đóng <b>hợp đồng</b> và quyết toán <b>tài chính</b>.', 'Hoàn tất <b>bài học kinh nghiệm</b>, báo cáo cuối.', '<b>Lưu trữ</b> hồ sơ, cập nhật OPA.', '<b>Giải phóng</b> nguồn lực và ghi nhận đóng góp.']],
    ['p', 'Dự án bị <b>dừng sớm</b> vẫn phải đóng đúng quy trình: ghi lý do, tình trạng sản phẩm, bài học, chuyển giao phần dùng được.'],
    ['trap', 'Đừng giải phóng nhóm trước khi có nghiệm thu chính thức. Đề hay gài đáp án này.'],
    ['terms', [
      ['final acceptance', 'nghiệm thu cuối cùng', 'Xác nhận chính thức của khách hàng hoặc nhà tài trợ.'],
      ['transition plan', 'kế hoạch chuyển giao', 'Đào tạo, tài liệu, hỗ trợ ban đầu cho đơn vị vận hành.'],
      ['administrative closure', 'đóng về hành chính', 'Hồ sơ, tài chính, bài học.']]]
  ],
  q: [
    ['pr10', 'Sản phẩm đã xong, nhóm muốn chuyển sang dự án khác ngay. Quản lý dự án cần có gì trước?', ['Nghiệm thu chính thức của khách hàng', 'Bữa tiệc chia tay của nhóm', 'Dự án kế tiếp được phê duyệt', 'Đánh giá năng lực từng thành viên'], 'Chưa nghiệm thu thì có thể còn việc phải sửa.'],
    ['pr10', 'Dự án bị dừng giữa chừng do công ty đổi chiến lược. Nên làm gì?', ['Thực hiện quy trình đóng, ghi lý do và bài học', 'Ngừng mọi việc và rời đi ngay lập tức', 'Tiếp tục âm thầm phần đã gần hoàn thành cho khỏi phí', 'Xóa hồ sơ vì dự án không có kết quả'], 'Dừng sớm vẫn cần đóng: giữ lại tri thức và phần dùng được.'],
    ['pr10', 'Đội vận hành nhận hệ thống nhưng chưa ai được đào tạo. Điều gì đã bị bỏ sót?', ['Kiểm tra mức sẵn sàng trước khi chuyển giao', 'Nghiệm thu chính thức của khách hàng về sản phẩm', 'Quyết toán hợp đồng', 'Báo cáo cho PMO'], 'ECO: "validate readiness for transition".'],
    ['pr10', 'Việc nào thường làm sau cùng khi đóng dự án?', ['Giải phóng nguồn lực', 'Lấy nghiệm thu', 'Đóng hợp đồng', 'Bàn giao sản phẩm cho khách'], 'Nhóm còn cần cho các bước trước đó, nên giải phóng ở cuối.'],
    ['pr10', 'Khi nào nên xác định tiêu chí để đóng một giai đoạn?', ['Khi lập kế hoạch, trước khi giai đoạn bắt đầu', 'Khi giai đoạn sắp kết thúc', 'Sau khi khách hàng từ chối nghiệm thu lần đầu tiên', 'Khi nhóm thấy đã làm đủ'], 'Tiêu chí rõ từ đầu giúp tránh tranh cãi thế nào là xong.']
  ]
});

L('pmp-47', {
  t: 'Kiểm tra 5: miền Process', mode: 'test', lim: 20, pick: 6,
  g: ['Đạt từ 75% ở miền chiếm 41% đề', 'Tính nhanh EVM không nhìn công thức'],
  k: [['tip', 'Câu EVM: viết ngay ra nháp ba số <b>PV, EV, AC</b>. Đủ ba số là tính được CV, SV, CPI, SPI. Câu dự báo cần thêm BAC và giả định về phần còn lại.']],
  q: [
    ['pr6', 'BAC 500, hoàn thành 60%, đã chi 250, kế hoạch 50%. CPI và SPI là bao nhiêu?', ['CPI 1,2 và SPI 1,2', 'CPI 0,83 và SPI 0,83', 'CPI 1,2 và SPI 0,83', 'CPI 0,83 và SPI 1,2'], 'EV = 300, PV = 250, AC = 250. Cả hai đều 300 ÷ 250 = 1,2: tiết kiệm và nhanh.'],
    ['pr7', 'Đào tạo nhóm về quy trình hàn mới trước khi thi công thuộc loại chi phí chất lượng nào?', ['Prevention', 'Appraisal', 'Internal failure', 'External failure'], 'Ngăn lỗi trước khi xảy ra.'],
    ['pr5', 'Phạm vi chưa rõ, bên mua cần bắt đầu ngay với hai chuyên gia trong ba tuần. Loại hợp đồng nào hợp?', ['Time and material', 'Firm fixed price', 'Fixed price incentive fee', 'Cost plus award fee'], 'Việc nhỏ, ngắn, cần nhanh, trả theo giờ.'],
    ['pr10', 'Khách hàng đã dùng sản phẩm hai tháng nhưng chưa ký nghiệm thu. Nên làm gì?', ['Chủ động gặp để hoàn tất nghiệm thu chính thức', 'Coi như đã nghiệm thu vì họ đang dùng hằng ngày', 'Ngừng hỗ trợ cho đến khi họ ký', 'Đóng dự án rồi xin chữ ký sau'], 'Cần nghiệm thu bằng văn bản mới đóng dự án được.'],
    ['pr9', 'Chỉ số nào phù hợp nhất để nhà tài trợ quyết định có cấp thêm vốn không?', ['EAC so với BAC kèm lợi ích dự kiến', 'Số giờ nhóm làm việc mỗi tuần', 'Số trang tài liệu đã hoàn thành', 'Số cuộc họp với khách hàng'], 'Cần biết cuối cùng tốn bao nhiêu và có đáng không.'],
    ['pr4', 'Hai dự án cùng cần một phòng thí nghiệm trong tháng 6. Bước đầu tiên tốt nhất?', ['Bàn với quản lý dự án kia về lịch và mức ưu tiên', 'Đặt trước phòng thí nghiệm mà không báo cho ai', 'Xin nhà tài trợ quyết định bên nào được dùng', 'Đổi phạm vi để không cần phòng thí nghiệm nữa'], 'Phối hợp trực tiếp trước. Nếu không thống nhất được thì mới đưa lên cấp có quyền.'],
    ['pr6', 'EV 90, AC 100, PV 80. Phát biểu nào đúng?', ['Vượt chi phí nhưng nhanh tiến độ', 'Dưới chi phí và nhanh tiến độ', 'Vượt chi phí và chậm tiến độ', 'Dưới chi phí nhưng chậm tiến độ'], 'CV = −10 (vượt chi), SV = +10 (nhanh).'],
    ['pr7', 'Khách hàng chê sản phẩm dù mọi phép kiểm tra đều đạt. Nguyên nhân nhiều khả năng nhất?', ['Yêu cầu chất lượng chưa phản ánh đúng nhu cầu của khách', 'Nhóm kiểm tra đã làm sai trong mọi lần đo sản phẩm', 'Khách hàng cố tình gây khó để được giảm giá', 'Số lần kiểm tra còn quá ít so với tiêu chuẩn'], 'Đạt tiêu chuẩn sai thì vẫn không hài lòng. Cần xem lại khâu thu thập yêu cầu chất lượng.'],
    ['pr2', 'Trong khi kiểm soát phạm vi, bạn thấy nhóm làm thêm một báo cáo mà không ai yêu cầu. Đây là gì?', ['Gold plating', 'Scope creep do khách hàng', 'Progressive elaboration', 'Defect repair'], 'Nhóm tự thêm việc ngoài phạm vi. Cần dừng và nhắc lại quy trình.'],
    ['pr8', 'SPI là 0,9. Nhóm muốn rút ngắn tiến độ. Cần biết điều gì trước tiên?', ['Hoạt động nào đang nằm trên đường găng', 'Ai trong nhóm làm chậm nhất', 'Ngân sách của năm sau', 'Khách hàng có phàn nàn về tiến độ hay không'], 'Chỉ rút hoạt động găng mới có tác dụng.']
  ]
});
