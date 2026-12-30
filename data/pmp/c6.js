/* PMP 48–54: Agile, hybrid và dạng câu mới */
L('pmp-48', {
  t: 'Agile, Kanban, XP: khi nào dùng gì',
  g: ['Hiểu đúng 4 giá trị của Agile Manifesto', 'Dùng giới hạn WIP để giải điểm nghẽn'],
  k: [
    ['table', ['Coi trọng hơn', 'So với'], [['Con người và tương tác', 'Quy trình và công cụ'], ['Phần mềm chạy được', 'Tài liệu đầy đủ'], ['Cộng tác với khách hàng', 'Đàm phán hợp đồng'], ['Phản ứng với thay đổi', 'Bám theo kế hoạch']]],
    ['p', 'Vế phải <b>vẫn có giá trị</b>, chỉ là vế trái được coi trọng hơn. Đáp án "agile không cần tài liệu / kế hoạch" luôn sai.'],
    ['table', ['Khung', 'Đặc trưng', 'Hợp với'], [['Scrum', 'Vòng lặp cố định, 3 trách nhiệm', 'Phát triển sản phẩm'], ['Kanban', 'Dòng chảy liên tục, giới hạn WIP', 'Hỗ trợ, vận hành, việc đến bất ngờ'], ['XP', 'Lập trình cặp, viết kiểm thử trước, tích hợp liên tục', 'Cần chất lượng kỹ thuật cao']]],
    ['tip', 'Định luật Little: <b>thời gian trung bình để xong một việc = số việc đang làm ÷ số việc xong trong một đơn vị thời gian</b>. Tính bằng số trung bình, khi dòng việc ổn định. Bớt số việc làm dở mà vẫn giữ throughput thì mỗi việc xong nhanh hơn.'],
    ['terms', [
      ['WIP limit', 'giới hạn việc đang làm', 'Đầy rồi thì phải làm xong mới được kéo thêm.'],
      ['pull system', 'hệ thống kéo', 'Người làm tự kéo việc khi có chỗ trống.'],
      ['throughput', 'lượng việc xong mỗi kỳ', 'Đếm số hạng mục, không phải điểm.']]]
  ],
  q: [
    ['pr8', 'Bảng Kanban có cột Kiểm thử giới hạn 3 việc và đang đủ 3. Một lập trình viên vừa làm xong thêm một việc. Người đó nên làm gì?', ['Hỗ trợ làm xong bớt việc trong cột Kiểm thử', 'Đẩy thêm việc vào cột Kiểm thử, thành 4', 'Bắt đầu ngay một việc mới trong lúc chờ', 'Đề nghị nâng giới hạn của cột lên 6'], 'Giới hạn WIP làm lộ điểm nghẽn để cả nhóm cùng gỡ. Làm thêm việc mới chỉ tăng phần dở dang.'],
    ['pr1', 'Câu "phần mềm chạy được hơn là tài liệu đầy đủ" nên hiểu thế nào?', ['Cả hai đều có giá trị, nhưng phần mềm chạy được quan trọng hơn', 'Dự án agile không cần viết bất kỳ tài liệu nào cho khách hàng', 'Tài liệu chỉ được viết sau khi toàn bộ phần mềm đã hoàn thành', 'Khách hàng phải chọn một trong hai, không thể có cả hai'], 'Manifesto nói rõ vế phải vẫn có giá trị.'],
    ['pr1', 'Đội hỗ trợ kỹ thuật nhận yêu cầu bất kỳ lúc nào, mức độ gấp khác nhau. Cách làm nào hợp nhất?', ['Kanban', 'Scrum với vòng lặp bốn tuần', 'Predictive với baseline cố định', 'Lập kế hoạch cho cả năm'], 'Việc đến liên tục, khó đoán thì dòng chảy liên tục phù hợp hơn vòng lặp cố định.'],
    ['pr8', 'Dòng việc ổn định: trung bình có 12 việc đang làm dở và mỗi tuần xong 3 việc. Trung bình một việc mất bao lâu?', ['4 tuần', '3 tuần', '36 tuần', '12 tuần'], '12 ÷ 3 = 4 tuần. Giảm còn 6 việc đang làm mà vẫn xong 3 việc mỗi tuần thì chỉ mất 2 tuần.'],
    ['pr7', 'Thực hành nào thuộc XP? (Chọn 2)', ['Pair programming', 'Test-driven development', 'Phase gate', 'Critical chain', 'Ma trận RACI'], 'XP tập trung vào thực hành kỹ thuật để giữ chất lượng.', { m: 2 }]
  ]
});

L('pmp-49', {
  t: 'Đọc số liệu agile',
  g: ['Đọc được biểu đồ dòng tích lũy (CFD)', 'Phân biệt lead time và cycle time'],
  k: [
    ['fig', '<svg viewBox="0 0 400 214" role="img" aria-label="Biểu đồ dòng tích lũy: dải Kiểm thử rộng dần theo tuần, cho thấy nghẽn ở khâu kiểm thử"><g fill="var(--pmp)"><path d="M40 159L76 137 112 116 148 97 184 79 220 60 256 44 292 28V41L256 57 220 73 184 92 148 111 112 129 76 151 40 167Z" opacity=".16"/><path d="M40 167L76 151 112 129 148 111 184 92 220 73 256 57 292 41V55L256 71 220 87 184 105 148 124 112 143 76 161 40 175Z" opacity=".45"/><path d="M40 175L76 161 112 143 148 124 184 105 220 87 256 71 292 55V119L256 124 220 129 184 137 148 145 112 156 76 169 40 180Z"/><path d="M40 180L76 169 112 156 148 145 184 137 220 129 256 124 292 119V180Z" opacity=".28"/></g><path d="M40 14v166h256" fill="none" stroke="var(--line)" stroke-width="1.5"/><g font-size="12.5"><text x="300" y="36">Chờ làm</text><text x="300" y="54">Đang làm</text><text x="300" y="92" font-weight="700">Kiểm thử</text><text x="300" y="154">Xong</text><text x="40" y="200">Tuần 1</text><text x="256" y="200">Tuần 8</text><text x="4" y="24">Việc</text></g></svg>', 'Dải nào ngày càng rộng, khâu đó đang nghẽn. Ở đây là Kiểm thử.'],
    ['table', ['Chỉ số', 'Đo gì'], [['Lead time', 'Từ lúc yêu cầu tới lúc giao'], ['Cycle time', 'Từ lúc bắt đầu làm tới lúc xong'], ['Velocity', 'Số điểm xong mỗi vòng lặp'], ['Throughput', 'Số việc xong mỗi kỳ'], ['Escaped defects', 'Lỗi lọt tới người dùng']]],
    ['terms', [
      ['cumulative flow diagram', 'biểu đồ dòng tích lũy', 'Bề dày mỗi dải là số việc đang ở khâu đó.'],
      ['lead time', 'thời gian từ yêu cầu tới giao', 'Khách hàng cảm nhận con số này.'],
      ['cycle time', 'thời gian xử lý', 'Từ lúc bắt đầu làm tới lúc xong, gồm cả lúc việc nằm chờ ở giữa.']]]
  ],
  q: [
    ['pr9', 'Trên biểu đồ dòng tích lũy, dải "Kiểm thử" rộng dần qua từng tuần. Điều đó cho thấy gì?', ['Khâu kiểm thử xử lý không kịp lượng việc đổ vào', 'Nhóm kiểm thử đang làm nhanh hơn dự kiến ban đầu', 'Phạm vi của dự án đang giảm dần', 'Số việc đã xong tăng đều mỗi tuần'], 'Bề dày dải là lượng việc tồn ở khâu đó. Nên giới hạn WIP hoặc hỗ trợ khâu này.'],
    ['pr9', 'Khách gửi yêu cầu ngày 1, nhóm bắt đầu ngày 6, giao ngày 10. Lead time và cycle time (hiệu số ngày) là bao nhiêu?', ['Lead time 9, cycle time 4', 'Lead time 4, cycle time 9', 'Lead time 5, cycle time 4', 'Lead time 9, cycle time 5'], 'Lead time: 10 − 1 = 9. Cycle time: 10 − 6 = 4. Phần chênh là thời gian chờ.'],
    ['pr8', 'Velocity ba vòng gần nhất là 30, 34, 26. Nhà tài trợ muốn vòng tới làm 50 điểm. Nên trả lời thế nào?', ['Cho xem số liệu và cùng chọn khoảng 30 điểm giá trị nhất', 'Đồng ý và yêu cầu nhóm làm thêm giờ cho đủ 50 điểm trong vòng tới', 'Từ chối và không giải thích thêm vì nhóm tự quản', 'Ước lượng lại để cùng lượng việc đó thành 50 điểm'], 'Trung bình là 30. Dùng dữ liệu để bàn về phạm vi, không ép tốc độ hay thổi điểm.'],
    ['pr7', 'Số lỗi lọt tới người dùng tăng ba vòng lặp liên tiếp. Việc nên làm trước?', ['Cùng nhóm tìm nguyên nhân và siết Definition of Done', 'Thêm một đợt kiểm thử lớn vào cuối dự án', 'Ngừng thống kê lỗi để nhóm bớt áp lực', 'Tăng số điểm mỗi vòng để bù lại khoảng thời gian sửa lỗi'], 'Tìm nguyên nhân gốc và xây chất lượng ngay trong vòng lặp.'],
    ['pr9', 'Lead time dài 20 ngày nhưng cycle time chỉ 3 ngày; làm xong là giao ngay. Nên cải thiện chỗ nào?', ['Thời gian chờ trước khi bắt đầu làm', 'Tốc độ làm việc của lập trình viên', 'Chất lượng của phần kiểm thử', 'Số giờ họp hằng ngày của nhóm'], '17 trong 20 ngày là chờ trước khi bắt đầu. Làm nhanh hơn cũng chỉ rút được phần của 3 ngày.']
  ]
});

L('pmp-50', {
  t: 'Hybrid và mở rộng quy mô',
  g: ['Nhận diện các kiểu hybrid', 'Chọn cách phối hợp khi có nhiều nhóm agile'],
  k: [
    ['table', ['Kiểu hybrid', 'Ví dụ'], [
      ['Agile rồi tới predictive', 'Phát triển phần mềm theo vòng lặp, sau đó triển khai 200 chi nhánh theo lịch cố định'],
      ['Song song', 'Phần cứng theo kế hoạch, phần mềm theo vòng lặp'],
      ['Predictive là chính, có phần agile', 'Xây nhà máy, riêng khâu thiết kế trải nghiệm làm agile'],
      ['Agile là chính, có phần predictive', 'Ứng dụng làm agile, riêng khâu xin giấy phép theo mốc']]],
    ['ul', ['<b>Scrum of Scrums</b>: đại diện các nhóm gặp nhau đều đặn để xử lý phụ thuộc.', '<b>SAFe, LeSS, Nexus</b>: khung mở rộng. Đề hỏi ý tưởng chung, ít hỏi chi tiết từng khung.', 'Chuyển đổi: thử ở dự án nhỏ, học, rồi mới mở rộng.']],
    ['cmp', ['Product owner', ['Giữ thứ tự backlog', 'Tối đa giá trị']], ['Quản lý dự án trong hybrid', ['Giữ mốc tổng thể, phụ thuộc, rủi ro', 'Phối hợp phần agile và predictive']]],
    ['terms', [
      ['Scrum of Scrums', 'họp đại diện các nhóm', 'Phối hợp phụ thuộc giữa nhiều nhóm agile.'],
      ['hybrid life cycle', 'vòng đời kết hợp', 'Mỗi phần dùng cách phù hợp với nó.'],
      ['pilot', 'thử nghiệm quy mô nhỏ', 'Bước đầu của chuyển đổi.']]]
  ],
  q: [
    ['pr1', 'Phần mềm được làm theo vòng lặp, backlog đổi theo phản hồi. Sau đó nó được lắp tại 200 chi nhánh theo phạm vi và lịch đã lập chi tiết từ đầu. Đây là cách tiếp cận nào?', ['Hybrid, phần agile đi trước phần predictive', 'Agile hoàn toàn, vì phần mềm là chính', 'Predictive hoàn toàn, vì lịch lắp đặt cố định', 'Kanban ở quy mô nhiều nhóm'], 'Mỗi phần dùng cách hợp với đặc điểm của nó.'],
    ['be4', 'Năm nhóm agile cùng một sản phẩm thường chặn việc của nhau. Cơ chế nào giúp trước tiên?', ['Đại diện các nhóm họp ngắn đều đặn về phụ thuộc', 'Gộp cả năm nhóm thành một nhóm 45 người', 'Mỗi nhóm lập kế hoạch riêng và báo cho nhau sau', 'Quản lý dự án nhận và chuyển mọi yêu cầu giữa các nhóm'], 'Scrum of Scrums giúp phụ thuộc lộ ra sớm mà vẫn giữ nhóm nhỏ.'],
    ['pe8', 'PMO yêu cầu nhóm agile nộp báo cáo EVM hằng tháng như dự án predictive. Bạn nên làm gì?', ['Tìm hiểu PMO cần gì rồi chuyển số liệu agile cho phù hợp', 'Từ chối, vì EVM hoàn toàn không dùng được cho dự án agile nào', 'Điền số liệu ước chừng để hoàn thành biểu mẫu', 'Chuyển nhóm sang làm theo predictive'], 'Nhu cầu quản trị là chính đáng, hình thức thì điều chỉnh được.'],
    ['be7', 'Công ty quen predictive muốn áp dụng agile cho toàn bộ 40 dự án. Lời khuyên tốt nhất?', ['Bắt đầu ở vài dự án phù hợp, học rồi mở rộng', 'Chuyển đồng loạt để tránh hai cách làm song song', 'Đợi khi mọi nhân viên có chứng chỉ agile', 'Thuê ngoài toàn bộ để có kết quả nhanh hơn'], 'Thử nhỏ, có bài học và người ủng hộ, rồi mới nhân rộng.'],
    ['pr1', 'Trong dự án hybrid, nhóm phần mềm dùng Scrum. Ai quyết định thứ tự backlog của phần này?', ['Product owner', 'Quản lý dự án', 'Ban kiểm soát thay đổi', 'Trưởng nhóm phần cứng'], 'Quản lý dự án phối hợp tổng thể, còn thứ tự backlog do product owner quyết.']
  ]
});

L('pmp-51', {
  t: 'AI và tính bền vững trong dự án',
  g: ['Dùng AI mà vẫn giữ trách nhiệm và bảo mật', 'Xét tác động môi trường, xã hội, kinh tế khi quyết định'],
  k: [
    ['cmp', ['AI giúp được', ['Tóm tắt biên bản, soạn nháp báo cáo', 'Gợi ý rủi ro từ dữ liệu cũ', 'Dự báo tiến độ, phân loại yêu cầu']], ['Con người vẫn phải', ['Kiểm chứng kết quả', 'Quyết định và chịu trách nhiệm', 'Bảo vệ dữ liệu mật', 'Để ý thiên lệch (bias)']]],
    ['trap', 'Đáp án "làm theo đề xuất của AI vì nó phân tích nhiều dữ liệu hơn" là sai. Trách nhiệm không chuyển cho công cụ được.'],
    ['table', ['Bền vững', 'Câu hỏi khi quyết định'], [['Môi trường', 'Vật liệu, năng lượng, chất thải suốt vòng đời?'], ['Xã hội', 'Ảnh hưởng gì tới người lao động, cộng đồng?'], ['Kinh tế', 'Có hiệu quả về lâu dài, không chỉ lúc bàn giao?']]],
    ['p', 'Bền vững không phải phần thêm vào cuối. Nó nằm trong yêu cầu, tiêu chí chọn nhà cung cấp, chi phí chất lượng, rủi ro và tuân thủ.'],
    ['terms', [
      ['bias', 'thiên lệch', 'Kết quả lệch do dữ liệu hoặc cách huấn luyện.'],
      ['human oversight', 'sự giám sát của con người', 'Người kiểm tra và quyết định cuối cùng.'],
      ['life cycle cost', 'chi phí vòng đời', 'Tính cả vận hành, bảo trì, thải bỏ.']]]
  ],
  q: [
    ['pe3', 'Một thành viên dán toàn bộ hợp đồng mật của khách vào công cụ AI công cộng để tóm tắt. Nên làm gì?', ['Dừng lại, báo theo quy định bảo mật và hướng dẫn cách dùng an toàn', 'Khen vì tiết kiệm được thời gian cho cả nhóm và khuyến khích làm tiếp', 'Yêu cầu xóa bản tóm tắt là đủ, vì công cụ không lưu lại thông tin gì', 'Cấm toàn bộ nhóm dùng mọi công cụ AI từ nay tới hết dự án'], 'Dữ liệu mật có thể đã rò rỉ nên phải báo theo quy định. Cấm hẳn là phản ứng thái quá, cần quy tắc sử dụng.'],
    ['be5', 'Công cụ AI dự báo dự án sẽ xong sớm một tháng, trái với đánh giá của nhóm. Nên làm gì?', ['Xem dữ liệu và giả định của cả hai trước khi kết luận', 'Dùng dự báo của AI vì nó xử lý nhiều dữ liệu hơn', 'Bỏ qua AI vì máy không hiểu công việc của dự án', 'Lấy trung bình giữa hai dự báo cho công bằng'], 'AI là đầu vào để cân nhắc. Phải hiểu vì sao có khác biệt.'],
    ['pr5', 'Hai nhà cung cấp: A rẻ hơn 5%, B dùng vật liệu tái chế và chi phí vận hành thấp hơn 20% trong mười năm. Nên so sánh thế nào?', ['Theo chi phí vòng đời và tiêu chí bền vững đã công bố', 'Theo giá mua, vì ngân sách dự án là giới hạn duy nhất', 'Chọn B ngay vì bền vững luôn quan trọng hơn chi phí', 'Bốc thăm vì hai bên chênh lệch không đáng kể'], 'Nhìn cả vòng đời và dùng tiêu chí minh bạch đã công bố trước.'],
    ['pe0', 'Quản lý dự án dùng AI viết báo cáo, gửi cho nhà tài trợ mà không kiểm lại, và có một số liệu sai. Ai chịu trách nhiệm?', ['Quản lý dự án', 'Nhà cung cấp công cụ AI', 'Thành viên trẻ nhất trong nhóm', 'Không ai, vì đó là lỗi của máy'], 'Người dùng công cụ chịu trách nhiệm kiểm chứng trước khi gửi.'],
    ['be2', 'Khi nào nên xác định yêu cầu về bền vững của dự án?', ['Từ khi lập kế hoạch, cùng với các yêu cầu khác', 'Khi viết báo cáo cuối dự án', 'Khi có khiếu nại của cộng đồng hoặc của báo chí', 'Khi còn dư ngân sách'], 'ECO đưa bền vững vào thông tin cần thiết khi lập kế hoạch, tuân thủ, chi phí chất lượng và rủi ro.']
  ]
});

L('pmp-52', {
  t: 'Dạng câu biểu đồ (graphic-based)', mode: 'lesson',
  g: ['Đọc trục và chú thích trước, rồi mới đọc câu hỏi', 'Giải 5 loại biểu đồ hay gặp'],
  k: [['ol', ['Biểu đồ loại gì? Trục ngang, trục dọc là gì?', 'Điểm bất thường nằm ở đâu?', 'Câu hỏi hỏi <b>ý nghĩa</b> hay hỏi <b>hành động</b>?', 'Hỏi hành động thì vẫn theo tư duy: hiểu nguyên nhân trước.']]],
  q: [
    ['pr9', '<div class="fig"><svg viewBox="0 0 400 176" role="img" aria-label="Burndown: kế hoạch giảm đều; thực tế đi ngang tới ngày 9 rồi rơi thẳng xuống 0"><path d="M40 14v130h340" fill="none" stroke="var(--line)" stroke-width="1.5"/><path d="M40 20L370 144" stroke="var(--mut)" stroke-width="2" stroke-dasharray="6 5"/><path d="M40 20L300 26 334 30 370 144" fill="none" stroke="var(--pmp)" stroke-width="3.5" stroke-linejoin="round"/><g font-size="12.5"><text x="200" y="16" font-weight="700">Thực tế</text><text x="116" y="92">Kế hoạch</text><text x="40" y="164">Ngày 1</text><text x="330" y="164">Ngày 10</text></g></svg></div>Biểu đồ burndown của một vòng lặp. Nên cải thiện điều gì?', ['Chia nhỏ hạng mục và cập nhật tiến độ mỗi ngày', 'Rút ngắn vòng lặp vì nhóm xong rất nhanh', 'Thêm việc vì nhóm rảnh trong chín ngày đầu', 'Không cần gì vì cuối cùng đã về 0'], 'Đường đi ngang rồi rơi thẳng cho thấy việc quá lớn hoặc cập nhật dồn vào cuối, nên suốt chín ngày biểu đồ không cho biết tiến độ thật.'],
    ['pr6', '<div class="fig"><svg viewBox="0 0 400 186" role="img" aria-label="Đường EV nằm trên PV, đường AC nằm trên cả hai tại thời điểm hiện tại"><path d="M40 12v144h340" fill="none" stroke="var(--line)" stroke-width="1.5"/><path d="M260 12v144" stroke="var(--line)" stroke-dasharray="4 5"/><path d="M40 156C140 150 200 120 260 96S350 46 376 36" fill="none" stroke="var(--mut)" stroke-width="2.5" stroke-dasharray="7 5"/><path d="M40 156C130 146 200 104 260 72" fill="none" stroke="var(--pmp)" stroke-width="4"/><path d="M40 156C120 140 190 84 260 40" fill="none" stroke="var(--no)" stroke-width="3"/><g font-size="13" font-weight="700"><text x="268" y="38">AC</text><text x="268" y="72">EV</text><text x="300" y="98">PV</text></g><text x="234" y="176" font-size="12">Hôm nay</text></svg></div>Tình trạng dự án là gì?', ['Nhanh tiến độ, vượt chi phí', 'Chậm tiến độ, vượt chi phí', 'Nhanh tiến độ, dưới chi phí', 'Chậm tiến độ, dưới chi phí'], 'EV trên PV: nhanh. AC trên EV: vượt chi. Luôn so mọi thứ với EV.'],
    ['pr8', '<div class="fig"><svg viewBox="0 0 400 150" role="img" aria-label="P 4 ngày tới R 6 ngày tới U 2 ngày; P tới S 3 ngày tới T 5 ngày tới U"><defs><marker id="gA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--mut)"/></marker></defs><g fill="none" stroke="var(--mut)" stroke-width="2.5" marker-end="url(#gA)"><path d="M70 66L162 36"/><path d="M70 82L106 110"/><path d="M168 116h48"/><path d="M228 34L326 66"/><path d="M282 112L326 84"/></g><g fill="var(--card)" stroke="var(--pmp)" stroke-width="3"><rect x="6" y="54" width="64" height="40" rx="7"/><rect x="164" y="10" width="64" height="40" rx="7"/><rect x="106" y="96" width="62" height="40" rx="7"/><rect x="218" y="96" width="64" height="40" rx="7"/><rect x="328" y="54" width="64" height="40" rx="7"/></g><g text-anchor="middle" font-size="14" font-weight="700"><text x="38" y="79">P · 4</text><text x="196" y="35">R · 6</text><text x="137" y="121">S · 3</text><text x="250" y="121">T · 5</text><text x="360" y="79">U · 2</text></g></svg></div>Nếu R trễ 3 ngày, dự án dài tổng cộng bao nhiêu ngày?', ['15', '14', '17', '12'], 'Ban đầu P–S–T–U = 14 là đường găng, P–R–U = 12. R trễ 3 thì nhánh trên thành 15 và trở thành đường găng mới.'],
    ['pr7', '<div class="fig"><svg viewBox="0 0 400 190" role="img" aria-label="Pareto: thiếu kiểm tra 45, hướng dẫn sai 30, thiết bị 12, vật liệu 8, khác 5 phần trăm"><g fill="var(--pmp)"><rect x="30" y="20" width="56" height="126" rx="4"/><rect x="104" y="62" width="56" height="84" rx="4"/><rect x="178" y="112" width="56" height="34" rx="4"/><rect x="252" y="124" width="56" height="22" rx="4"/><rect x="326" y="132" width="56" height="14" rx="4"/></g><path d="M20 146h370" stroke="var(--line)" stroke-width="1.5"/><g font-size="13" font-weight="700" text-anchor="middle"><text x="58" y="14">45%</text><text x="132" y="56">30%</text><text x="206" y="106">12%</text><text x="280" y="118">8%</text><text x="354" y="126">5%</text></g><g font-size="12" text-anchor="middle"><text x="58" y="162">Thiếu</text><text x="58" y="177">kiểm tra</text><text x="132" y="162">Hướng</text><text x="132" y="177">dẫn sai</text><text x="206" y="162">Thiết bị</text><text x="280" y="162">Vật liệu</text><text x="354" y="162">Khác</text></g></svg></div>Nhóm chỉ đủ sức xử lý hai nguyên nhân trong quý này. Lựa chọn nào hợp lý nhất?', ['Thiếu kiểm tra và hướng dẫn sai, chiếm 75% số lỗi', 'Vật liệu và nhóm khác, vì dễ xử lý và xong sớm', 'Thiết bị và vật liệu, vì liên quan tới chi phí', 'Chia đều công sức cho cả năm nguyên nhân'], 'Pareto dùng để chọn nhóm nguyên nhân tạo phần lớn vấn đề.'],
    ['pe4', '<div class="fig"><svg viewBox="0 0 400 206" role="img" aria-label="Lưới quyền lực và quan tâm: A quyền cao quan tâm thấp, B quyền cao quan tâm cao, C quyền thấp quan tâm cao, D quyền thấp quan tâm thấp"><g fill="none" stroke="var(--line)" stroke-width="1.5"><rect x="80" y="12" width="300" height="160"/><path d="M230 12v160M80 92h300"/></g><g fill="var(--pmp)"><circle cx="128" cy="48" r="13"/><circle cx="332" cy="40" r="13"/><circle cx="318" cy="136" r="13"/><circle cx="140" cy="142" r="13"/></g><g font-size="13" font-weight="700" text-anchor="middle"><text x="128" y="53" style="fill:var(--card)">A</text><text x="332" y="45" style="fill:var(--card)">B</text><text x="318" y="141" style="fill:var(--card)">C</text><text x="140" y="147" style="fill:var(--card)">D</text></g><g font-size="12.5"><text x="4" y="46">Quyền</text><text x="4" y="62">cao</text><text x="4" y="136">Quyền</text><text x="4" y="152">thấp</text><text x="96" y="194">Quan tâm thấp</text><text x="276" y="194">Quan tâm cao</text></g></svg></div>Bên C nên được xử lý theo chiến lược nào?', ['Keep informed', 'Manage closely', 'Keep satisfied', 'Monitor'], 'C ít quyền nhưng quan tâm nhiều: báo tin đều đặn. B là manage closely, A là keep satisfied, D là monitor.']
  ]
});

L('pmp-53', {
  t: 'Dạng câu tình huống dài (case)', mode: 'lesson', m: 18,
  g: ['Đọc case một lần có ghi chú, không đọc lại toàn bộ cho từng câu', 'Tách dữ kiện cần thiết khỏi chi tiết gây nhiễu'],
  k: [
    ['ol', ['Lướt câu hỏi trước nếu giao diện cho phép.', 'Đọc case, ghi ra: <b>cách tiếp cận, mốc, con số, vấn đề đang mở</b>.', 'Mỗi câu chỉ cần 1–2 dữ kiện. Đừng để chi tiết khác kéo đi.']],
    ['p', 'Theo ECO, phần case nằm ở đầu bài thi, trước giờ nghỉ 10 phút đầu tiên. Sau khi nghỉ thì không quay lại sửa được.']
  ],
  q: [
    { h: 'Tình huống', p: `Chuỗi phòng khám An Tâm xây hệ thống đặt lịch cho 12 cơ sở. Dự án làm theo hybrid: phần mềm theo vòng lặp hai tuần, còn máy chủ và mạng theo kế hoạch cố định đã chốt baseline. Ngày khai trương dịch vụ là 01/09 và đã được quảng cáo. Hôm nay là 09/06.
<table><thead><tr><th>Chỉ số</th><th>Giá trị</th></tr></thead><tbody><tr><td>Phần hạ tầng</td><td>SPI 0,88 · CPI 1,02</td></tr><tr><td>Velocity 3 vòng gần nhất</td><td>32 · 30 · 22 điểm</td></tr><tr><td>Backlog còn lại</td><td>150 điểm, còn 6 vòng lặp tới 01/09</td></tr></tbody></table>
Velocity giảm vì hai lập trình viên vừa nghỉ việc. Tuần trước, cơ quan quản lý ban hành quy định mới về lưu trữ dữ liệu bệnh nhân, có hiệu lực từ 01/08. Giám đốc chuyên môn, người có quyền phê duyệt quy trình khám, đã vắng ba buổi review liên tiếp.`,
      q: [
        ['pr8', 'Nếu velocity giữ ở mức của vòng gần nhất, tới ngày khai trương nhóm còn thiếu khoảng bao nhiêu điểm?', ['18 điểm', '0 điểm, vừa đủ', '42 điểm', '128 điểm'], '22 × 6 = 132 điểm, thiếu 150 − 132 = 18. Dùng trung bình 28 sẽ ra 168 và tưởng là dư, nhưng nhóm đã mất hai người.'],
        ['be2', 'Với quy định mới về dữ liệu, nên làm gì đầu tiên?', ['Phân tích tác động cùng bộ phận pháp chế', 'Đưa ngay vào vòng lặp đang chạy', 'Lùi ngày khai trương sang tháng 10', 'Đợi tới 01/08 xem có hướng dẫn thêm không'], 'Hiểu yêu cầu trước, sau đó đưa vào backlog với thứ tự cao và xem có ảnh hưởng baseline hạ tầng không.'],
        ['pr6', 'Phần hạ tầng đang thế nào, và hướng xử lý nào hợp lý?', ['Chậm nhưng dưới ngân sách; xét tăng nguồn lực cho việc găng', 'Nhanh nhưng vượt chi; cắt bớt nguồn lực của việc găng', 'Chậm và vượt chi; xin thêm ngân sách ngay lập tức', 'Đúng kế hoạch; chưa cần thay đổi gì ở phần này'], 'SPI dưới 1 là chậm, CPI trên 1 là tiết kiệm. Vì vậy crashing việc găng là phương án đáng xét, sau khi kiểm tra đường găng và ngân sách còn dùng được.'],
        ['pe4', 'Nên làm gì với giám đốc chuyên môn?', ['Gặp riêng để hiểu lý do và chỉnh cách tham gia', 'Gửi biên bản các buổi review và coi như đã duyệt', 'Đề nghị nhà tài trợ phê bình vì vắng mặt', 'Cho dừng các buổi review đến khi người này dự'], 'Người có quyền phê duyệt mà vắng mặt là rủi ro lớn. Tìm hiểu trước rồi mới chọn cách.'],
        ['pr3', 'Khả năng cao không làm hết backlog trước 01/09. Đề xuất nào tốt nhất?', ['Cùng product owner chọn phần cần cho ngày khai trương, phần còn lại giao sau', 'Yêu cầu nhóm làm thêm giờ mỗi ngày cho đến khi hoàn thành cả 150 điểm', 'Bỏ kiểm thử ở hai vòng lặp cuối để có thêm thời gian làm tính năng', 'Thông báo cho báo chí rằng dịch vụ sẽ khai trương chậm khoảng một tháng'], 'Ngày cố định thì linh hoạt phạm vi theo giá trị. Bỏ kiểm thử hoặc làm quá sức đều là lựa chọn xấu.']
      ] }
  ]
});

L('pmp-54', {
  t: 'Kiểm tra 6: tổng hợp cả ba miền', mode: 'test', lim: 25, pick: 10,
  g: ['Đạt từ 75% trước khi chuyển sang đề tiếng Anh', 'Giữ nhịp khoảng 75–80 giây mỗi câu'],
  k: [['tip', 'Đề thật: 240 phút, tức khoảng <b>78–80 giây một câu</b>. Câu nào quá 2 phút thì chọn tạm, đánh dấu rồi đi tiếp.']],
  q: [
    ['pr1', 'Nhà tài trợ muốn biết ngay chi phí chính xác của một dự án agile vừa khởi động. Trả lời thế nào là tốt nhất?', ['Đưa khoảng ước lượng sơ bộ, nói rõ mức chắc chắn', 'Đưa một con số chính xác cho nhà tài trợ yên tâm', 'Nói rằng dự án agile không thể ước lượng được', 'Hứa sẽ có con số sau khi dự án hoàn thành'], 'Ước lượng sớm có sai số lớn. Minh bạch về mức chắc chắn và hẹn cập nhật dần.'],
    ['pe3', 'Nhóm vừa trải qua một vòng lặp thất bại, tinh thần đi xuống. Người dẫn dắt nên làm gì?', ['Cùng nhóm nhìn lại, tìm bài học và chọn một điều cải thiện', 'Tìm người gây ra thất bại để tránh lặp lại lần nữa ở vòng sau', 'Thưởng tiền để mọi người quên chuyện vừa rồi', 'Tăng mục tiêu vòng tới để bù phần đã mất'], 'Coi thất bại là dữ liệu để học, trong không khí an toàn.'],
    ['be3', 'Sau khi một thay đổi được duyệt và thực hiện, việc nào còn phải làm?', ['Kiểm tra thay đổi đạt kết quả và cập nhật tài liệu', 'Trình lại ban kiểm soát thay đổi để duyệt lần hai', 'Xóa yêu cầu thay đổi khỏi sổ theo dõi', 'Không cần làm gì thêm vì đã được duyệt'], 'Cần xác minh kết quả và giữ tài liệu khớp với thực tế.'],
    ['pr5', 'Nhà cung cấp đề nghị thay vật liệu tương đương vì hết hàng, chỉ hứa miệng là "tốt như nhau". Nên làm gì?', ['Yêu cầu đề nghị bằng văn bản và đánh giá theo hợp đồng', 'Đồng ý ngay để kịp tiến độ, vì họ là đối tác lâu năm của công ty', 'Từ chối ngay và chấm dứt hợp đồng với họ', 'Để kỹ sư tại công trường tự quyết định'], 'Thay đổi hợp đồng phải bằng văn bản và qua đánh giá.'],
    ['be5', 'Tỷ giá có lợi giúp tiết kiệm 5% nếu đặt hàng ngay trong tuần. Nên xử lý thế nào?', ['Đánh giá như một cơ hội rồi quyết định trong thẩm quyền', 'Bỏ qua, vì kế hoạch mua sắm đã được phê duyệt từ đầu dự án', 'Đặt gấp đôi số lượng để tận dụng tối đa', 'Ghi vào issue log và giao người xử lý'], 'Rủi ro tích cực cũng cần được đánh giá và chọn cách ứng phó.'],
    ['pr9', 'Công cụ báo cáo cho thấy 90% việc đã xong, nhưng chưa có gì được khách hàng xem. Rủi ro lớn nhất là gì?', ['Phần đã làm có thể không đúng nhu cầu', 'Công cụ báo cáo chưa được mua bản quyền', 'Khách hàng sẽ phàn nàn vì giao quá sớm', 'Nhóm sẽ hết việc trong vài ngày tới'], 'Chưa có phản hồi thật thì phần trăm hoàn thành không nói lên giá trị.'],
    ['pe2', 'Hai nhóm tranh nhau một môi trường thử nghiệm. Giải pháp nào thể hiện cách "collaborate"?', ['Cùng phân tích nhu cầu và lập lịch dùng chung hợp lý', 'Nhóm đông người hơn được dùng trước', 'Mỗi nhóm dùng một nửa thời gian, bất kể nhu cầu', 'Quản lý dự án bốc thăm chọn nhóm dùng trước'], 'Cộng tác đi từ nhu cầu thật. Chia đôi thời gian là compromise.'],
    ['be6', 'Tổ chức có 200 bài học kinh nghiệm nhưng dự án mới vẫn lặp lỗi cũ. Cải thiện nào thiết thực nhất?', ['Đưa bài học vào mẫu biểu và danh sách kiểm tra đang dùng', 'Yêu cầu mọi người đọc hết 200 bài trước khi bắt đầu', 'Viết thêm nhiều bài học chi tiết hơn sau mỗi dự án', 'Thưởng cho người viết được nhiều bài học nhất'], 'Bài học nằm sẵn trong công việc hằng ngày thì mới được dùng.'],
    ['pr10', 'Một giai đoạn kết thúc, dự án còn tiếp. Việc nào vẫn nên làm?', ['Nghiệm thu giai đoạn và ghi bài học kinh nghiệm', 'Giải tán toàn bộ nhóm dự án', 'Đóng mọi hợp đồng đang chạy', 'Chuyển sản phẩm dở dang cho đội vận hành tự hoàn thiện'], 'Đóng giai đoạn có nghiệm thu và bài học, nhưng nhóm và hợp đồng còn cần thì giữ lại.'],
    ['be1', 'Dự án cần quyết định mua thêm giấy phép trị giá 40 triệu. Quyền của bạn tới 30 triệu. Nên làm gì?', ['Trình người có thẩm quyền kèm phân tích', 'Tách thành hai đơn 20 triệu để tự duyệt', 'Mua trước rồi xin phê duyệt sau', 'Bỏ nhu cầu này vì vượt quyền'], 'Tôn trọng ngưỡng quản trị. Tách đơn để né ngưỡng là vi phạm đạo đức nghề nghiệp.']
  ]
});
