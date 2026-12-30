/* PMP 01–06: Nền tảng */
L('pmp-01', {
  t: 'Kỳ thi PMP 2026 và cách học',
  g: ['Biết đề mới hỏi gì, trọng số bao nhiêu', 'Hiểu vì sao Business Environment giờ quan trọng gấp ba'],
  k: [
    ['fig', '<svg viewBox="0 0 400 172" role="img" aria-label="Tỷ trọng ba miền. Đề 2026: People 33, Process 41, Business Environment 26 phần trăm. Đề cũ: 42, 50, 8."><g font-size="13"><text x="0" y="14" font-weight="700">Đề 2026</text><text x="0" y="102" font-weight="700">Đề cũ</text></g><g fill="var(--pmp)"><rect x="0" y="42" width="131" height="24" rx="4"/><rect x="133" y="42" width="163" height="24" rx="4" opacity=".65"/><rect x="298" y="42" width="102" height="24" rx="4" opacity=".35"/><rect x="0" y="130" width="167" height="24" rx="4"/><rect x="169" y="130" width="198" height="24" rx="4" opacity=".65"/><rect x="369" y="130" width="31" height="24" rx="4" opacity=".35"/></g><g font-size="12"><text x="0" y="36">People 33%</text><text x="133" y="36">Process 41%</text><text x="298" y="36">Business 26%</text><text x="0" y="124">42%</text><text x="169" y="124">50%</text><text x="400" y="124" text-anchor="end">8%</text></g></svg>', 'Tỷ trọng câu hỏi theo miền, trước và sau 09/07/2026.'],
    ['ul', ['Đề có 26 nhiệm vụ: People 8, Process 10, Business Environment 8.', 'Khoảng 40% tình huống predictive, 60% agile và hybrid, trộn trong cả ba miền.', 'Có hai dạng mới: <b>case</b> (một tình huống dài, nhiều câu hỏi) và <b>graphic-based</b> (đọc biểu đồ rồi trả lời).', 'Đề không theo sát một cuốn sách. PMBOK Guide chỉ là tài liệu tham khảo.']],
    ['table', ['Việc phải có', 'Ghi chú'], [
      ['35 giờ đào tạo', 'Khóa trực tuyến tự học cũng được nếu có bài đánh giá cuối khóa. Sách và đề luyện không được tính. Người có CAPM còn hiệu lực được miễn mục này.'],
      ['Kinh nghiệm dẫn dắt dự án', '36 tháng với bằng đại học (24 tháng nếu chương trình học được PMI GAC công nhận), trong 10 năm gần nhất, không tính trùng tháng.'],
      ['Đề thi thử trọn 240 phút', 'Ít nhất 2–3 lần trước ngày thi.']]],
    ['terms', [
      ['ECO (Examination Content Outline)', 'đề cương nội dung thi', 'Văn bản gốc quyết định đề hỏi gì.'],
      ['domain / task / enabler', 'miền / nhiệm vụ / ví dụ công việc', 'Ba cấp của ECO.'],
      ['pretest question', 'câu thử nghiệm', 'Không tính điểm, trộn ngẫu nhiên nên không nhận ra được.']]]
  ],
  q: [
    ['pe0', 'Trong đề PMP 2026, miền nào chiếm tỷ trọng lớn nhất?', ['Process', 'People', 'Business Environment', 'Ba miền bằng nhau'], 'Process 41%, People 33%, Business Environment 26%.'],
    ['pe0', 'So với đề cũ, miền nào tăng tỷ trọng mạnh nhất?', ['Business Environment, từ 8% lên 26%', 'People, từ 42% lên 50%', 'Process, từ 41% lên 50%', 'Không miền nào thay đổi, chỉ đổi tên gọi'], 'Quản trị, thay đổi, rủi ro, vấn đề và cải tiến liên tục được gom về Business Environment nên miền này tăng hơn ba lần.'],
    ['pe0', 'Cách hiểu nào đúng về tỷ lệ phương pháp trong đề?', ['Khoảng 60% là agile và hybrid, rải ở cả ba miền', '60% là agile và chỉ nằm trong miền Process', 'Toàn bộ đề theo hướng predictive', 'Agile chỉ xuất hiện ở câu case'], 'ECO ghi khoảng 40% predictive, 60% chia cho agile và hybrid, không gắn riêng với miền nào.'],
    ['pe0', 'Hình thức học nào KHÔNG được tính vào 35 giờ đào tạo bắt buộc?', ['Tự đọc sách và làm đề luyện', 'Khóa của đối tác đào tạo được PMI ủy quyền', 'Khóa trực tuyến có bài đánh giá cuối khóa', 'Chương trình do công ty tổ chức'], 'ECO ghi rõ sách và đề luyện đơn thuần không được chấp nhận. Ba hình thức kia nằm trong danh sách được công nhận.'],
    ['pe0', 'Bạn dẫn dự án A từ tháng 1 đến tháng 3, dự án B từ tháng 2 đến tháng 5. Tổng kinh nghiệm được tính là bao nhiêu tháng?', ['5', '7', '4', '3'], 'Tháng trùng nhau chỉ tính một lần. Từ tháng 1 đến hết tháng 5 là 5 tháng.']
  ]
});

L('pmp-02', {
  t: 'Dự án, giá trị và 6 nguyên tắc',
  g: ['Định nghĩa dự án thành công theo cách mới của PMI', 'Dùng 6 nguyên tắc để loại đáp án sai'],
  k: [
    ['p', 'PMBOK Guide bản 8 định nghĩa dự án là một <b>nỗ lực tạm thời, trong bối cảnh riêng, nhằm tạo ra giá trị</b>. Dự án thành công khi giá trị mang lại xứng đáng với công sức và chi phí. Đúng hạn, đúng ngân sách vẫn quan trọng, nhưng tự nó chưa nói lên dự án có thành công hay không.'],
    ['table', ['Nguyên tắc', 'Hiểu nhanh', 'Đáp án tốt thường…'], [
      ['Adopt a holistic view', 'Nhìn cả hệ thống', 'xét tác động lên các phần khác trước khi làm'],
      ['Focus on value', 'Bám giá trị', 'hỏi lại mục tiêu kinh doanh'],
      ['Embed quality into processes and deliverables', 'Xây chất lượng từ đầu', 'phòng ngừa thay vì đợi kiểm tra'],
      ['Be an accountable leader', 'Lãnh đạo có trách nhiệm', 'nhận trách nhiệm, minh bạch, trung thực'],
      ['Integrate sustainability within all project areas', 'Đưa bền vững vào mọi mặt', 'xét tác động môi trường, xã hội, kinh tế'],
      ['Build an empowered culture', 'Xây văn hóa trao quyền', 'để nhóm tham gia quyết định']]],
    ['flow', ['Đầu ra (output)<small>phần mềm chấm công mới</small>', 'Kết quả (outcome)<small>chốt lương nhanh hơn 3 ngày</small>', 'Lợi ích (benefit)<small>giảm chi phí làm thêm giờ</small>', 'Giá trị (value)<small>lợi ích lớn hơn chi phí bỏ ra</small>']],
    ['terms', [
      ['output / outcome', 'đầu ra / kết quả', 'Đầu ra là thứ làm ra; kết quả là thay đổi nó mang lại.'],
      ['value', 'giá trị', 'Mức xứng đáng, quan trọng hoặc hữu ích đối với các bên liên quan.'],
      ['stewardship', 'sự chăm lo có trách nhiệm', 'Giữ gìn nguồn lực và lòng tin được giao.']]]
  ],
  q: [
    ['pe0', 'Dự án bàn giao đúng hạn, đúng ngân sách nhưng người dùng gần như không dùng sản phẩm. Theo cách nhìn hiện nay của PMI, đánh giá nào hợp lý nhất?', ['Chưa thành công trọn vẹn vì lợi ích mong đợi chưa đạt', 'Thành công vì đã đạt cả thời hạn lẫn ngân sách', 'Thất bại vì khâu quản lý chi phí làm chưa tốt', 'Không thể đánh giá, vì dự án đã được đóng lại chính thức'], 'PMI đặt giá trị cảm nhận lên trên bộ ba ràng buộc. Đúng hạn và đúng ngân sách là thành công về quản lý, chưa phải thành công của dự án.'],
    ['pe0', 'Đâu là outcome chứ không phải output?', ['Thời gian xử lý đơn hàng giảm 40%', 'Ứng dụng đặt hàng phiên bản 1.0', 'Tài liệu hướng dẫn sử dụng', 'Khóa đào tạo cho 50 nhân viên'], 'Outcome là sự thay đổi do đầu ra mang lại. Ba lựa chọn còn lại đều là thứ được làm ra.'],
    ['pe0', 'Một thành viên đề xuất kiểm thử dồn vào cuối dự án để kịp mốc trước mắt. Nguyên tắc nào bị vi phạm rõ nhất?', ['Embed quality into processes and deliverables', 'Integrate sustainability within all project areas', 'Build an empowered culture', 'Adopt a holistic view'], 'Chất lượng phải được đưa vào trong quá trình làm. Dồn kiểm thử về cuối khiến lỗi bị phát hiện muộn và tốn kém.'],
    ['pe0', 'Quản lý dự án phát hiện mình báo sai số liệu tiến độ tháng trước. Hành động nào thể hiện nguyên tắc accountable leader?', ['Báo ngay sai sót, đưa số liệu đúng và tác động của nó', 'Sửa âm thầm trong báo cáo tháng này', 'Chờ xem có ai phát hiện không', 'Yêu cầu người tổng hợp số liệu nhận lỗi trước ban lãnh đạo'], 'Chịu trách nhiệm gồm cả minh bạch về sai sót của mình. Che giấu hoặc đổ lỗi luôn là đáp án sai trong đề PMP.'],
    ['pe0', 'Nguyên tắc nào là điểm mới rõ rệt của PMBOK Guide bản 8 so với bản 7?', ['Tích hợp tính bền vững vào mọi mặt của dự án', 'Tập trung vào giá trị thay vì chỉ làm đủ đầu việc', 'Đưa chất lượng vào quy trình', 'Nhìn toàn hệ thống'], 'Năm nguyên tắc kia phát triển từ 12 nguyên tắc của bản 7; bền vững là nguyên tắc mới.']
  ]
});

L('pmp-03', {
  t: '7 miền hiệu suất, 5 vùng trọng tâm',
  g: ['Gọi tên 7 miền hiệu suất của PMBOK 8', 'Hiểu 5 vùng trọng tâm không phải là các giai đoạn'],
  k: [
    ['table', ['Miền hiệu suất', 'Câu hỏi nó trả lời', 'Số quy trình'], [
      ['Governance', 'Ai quyết, theo luật nào, tích hợp ra sao?', '9'], ['Scope', 'Làm gì và không làm gì?', '6'], ['Schedule', 'Khi nào xong?', '3'],
      ['Finance', 'Tốn bao nhiêu, đáng không?', '4'], ['Stakeholders', 'Ai bị ảnh hưởng, họ cần gì?', '7'], ['Resources', 'Ai làm, dùng gì?', '5'], ['Risk', 'Điều gì có thể xảy ra?', '6']]],
    ['flow', ['Initiating', 'Planning', 'Executing', 'Monitoring and Controlling', 'Closing']],
    ['p', 'Năm mục trên gọi là <b>focus areas</b>. Chúng chồng lên nhau và lặp lại, không phải năm giai đoạn nối đuôi. Theo dõi và kiểm soát chạy song song suốt dự án.'],
    ['table', ['Tên cũ', 'Tên trong bản 8'], [
      ['Develop Project Charter', 'Initiate Project or Phase'], ['Perform Integrated Change Control', 'Assess and Implement Changes'],
      ['Create WBS', 'Develop Scope Structure'], ['Determine Budget', 'Develop Budget'], ['Develop Team và Manage Team', 'Lead the Team']]],
    ['tip', 'Đề không bắt đọc thuộc 40 quy trình. Bạn cần biết việc nào thường làm trước việc nào, và tài liệu nào chứa thông tin gì.'],
    ['terms', [
      ['performance domain', 'miền hiệu suất', 'Nhóm hoạt động liên quan, cùng quyết định kết quả dự án.'],
      ['focus area', 'vùng trọng tâm', 'Cách gọi trong bản 8, trước đây là process group.'],
      ['project charter', 'điều lệ dự án', 'Cho phép dự án tồn tại và trao quyền cho quản lý dự án.']]]
  ],
  q: [
    ['pe0', 'Mục nào KHÔNG phải miền hiệu suất trong PMBOK Guide bản 8?', ['Procurement', 'Governance', 'Finance', 'Stakeholders'], 'Bảy miền là Governance, Scope, Schedule, Finance, Stakeholders, Resources, Risk. Mua sắm từng là một lĩnh vực kiến thức trong bản 6, còn ở bản 8 không phải một miền.'],
    ['pe0', 'Nhận định nào đúng về các vùng trọng tâm (focus areas)?', ['Chúng chồng lấn và lặp lại trong suốt dự án', 'Chúng là năm giai đoạn phải làm tuần tự', 'Chỉ dùng cho dự án predictive', 'Monitoring and Controlling chỉ bắt đầu khi Executing kết thúc'], 'Focus area mô tả loại hoạt động, không phải giai đoạn. Ngay cả agile cũng có khởi động, lập kế hoạch, thực hiện, kiểm soát và khép lại.'],
    ['pe0', 'Tài liệu nào chính thức cho phép dự án bắt đầu và trao quyền cho quản lý dự án sử dụng nguồn lực?', ['Project charter', 'Project management plan', 'Business case', 'Scope baseline'], 'Charter do nhà tài trợ phê duyệt. Business case giải thích vì sao nên làm, còn kế hoạch quản lý dự án mô tả sẽ làm thế nào.'],
    ['pe0', 'Bạn vừa được giao một dự án đang chạy và muốn hiểu vì sao tổ chức đầu tư vào nó. Nên xem tài liệu nào trước?', ['Business case', 'Risk register', 'Issue log', 'WBS dictionary'], 'Business case nêu vấn đề, phương án và lợi ích kỳ vọng. Ba tài liệu kia phục vụ việc điều hành hằng ngày.'],
    ['pe0', 'Miền nào chứa nhiều quy trình nhất, gồm cả việc đánh giá thay đổi và đóng dự án?', ['Governance', 'Risk', 'Stakeholders', 'Scope'], 'Governance có 9 quy trình, phần lớn kế thừa từ quản lý tích hợp trước đây.']
  ]
});

L('pmp-04', {
  t: 'Chọn predictive, agile hay hybrid',
  g: ['Chọn cách tiếp cận dựa trên mức chắc chắn của yêu cầu', 'Nhận ra tình huống nên dùng hybrid'],
  k: [
    ['table', ['Tiêu chí', 'Predictive', 'Adaptive / agile'], [
      ['Yêu cầu', 'Rõ và ổn định', 'Chưa rõ, còn thay đổi'],
      ['Bàn giao', 'Một lần hoặc theo giai đoạn', 'Tăng dần, thường xuyên'],
      ['Thay đổi', 'Qua kiểm soát thay đổi', 'Cập nhật vào backlog'],
      ['Phản hồi khách hàng', 'Ở các mốc chính', 'Mỗi vòng lặp'],
      ['Chi phí sửa sai', 'Cao, nên cần tính trước', 'Thấp, nên thử được']]],
    ['grid2', { x: 'Mức chưa rõ về yêu cầu: thấp → cao', y: 'Mức chưa rõ về kỹ thuật', c: [['Hybrid', 'Yêu cầu rõ, công nghệ mới: làm thử sớm phần khó'], ['Agile', 'Cả hai đều chưa rõ: vòng lặp ngắn, học nhanh'], ['Predictive', 'Cả hai đều rõ: lập kế hoạch từ đầu'], ['Hybrid / agile', 'Công nghệ quen, yêu cầu mở: bàn giao tăng dần']] }],
    ['p', '<b>Hybrid</b> kết hợp cả hai. Ví dụ: xây nhà máy theo predictive vì có giấy phép và nền móng, còn phần mềm điều khiển thì làm theo agile.'],
    ['trap', 'Đừng chọn agile chỉ vì nó mới. Khi quy định bắt buộc thiết kế được duyệt đầy đủ trước khi làm, predictive hoặc hybrid mới hợp.'],
    ['terms', [
      ['development approach', 'cách tiếp cận phát triển', 'Predictive, adaptive hoặc hybrid.'],
      ['tailoring', 'điều chỉnh cho phù hợp', 'Chủ động chọn bớt, thêm hoặc sửa cách làm theo bối cảnh.'],
      ['delivery cadence', 'nhịp bàn giao', 'Một lần, nhiều lần, định kỳ hoặc liên tục.']]]
  ],
  q: [
    ['pr1', 'Công ty dược xây kho lạnh theo tiêu chuẩn nhà nước; thiết kế phải được phê duyệt trước khi thi công và gần như không đổi. Cách tiếp cận nào phù hợp nhất?', ['Predictive', 'Agile với vòng lặp hai tuần', 'Kanban', 'Không cần chọn cách tiếp cận'], 'Yêu cầu rõ, thay đổi tốn kém và có phê duyệt bắt buộc. Lập kế hoạch từ đầu giảm rủi ro nhất.'],
    ['pr1', 'Khách hàng muốn một ứng dụng cho thị trường mới nhưng chưa biết người dùng cần gì. Bạn nên đề xuất gì?', ['Làm theo agile, đưa bản nhỏ ra sớm để lấy phản hồi', 'Yêu cầu khách ký chốt đặc tả đầy đủ rồi mới làm', 'Hoãn dự án đến khi yêu cầu rõ', 'Chọn predictive và để dự phòng thật lớn'], 'Yêu cầu chưa rõ thì học nhanh bằng bản nhỏ. Ép chốt đặc tả chỉ che đi điều chưa biết.'],
    ['pr1', 'Dự án thiết bị y tế: phần cứng theo quy định nghiêm ngặt, phần mềm hiển thị thì yêu cầu thay đổi liên tục. Lựa chọn nào hợp lý?', ['Hybrid: phần cứng predictive, phần mềm agile', 'Toàn bộ agile để thống nhất', 'Toàn bộ predictive để dễ kiểm soát', 'Tách thành hai dự án của hai công ty khác nhau'], 'Mỗi phần có mức chắc chắn khác nhau nên phối hợp hai cách. Ép cả hai về một kiểu sẽ gây khó cho một bên.'],
    ['pr1', 'Việc đầu tiên nên làm trước khi đề xuất cách tiếp cận là gì?', ['Đánh giá nhu cầu, độ phức tạp và quy mô của dự án', 'Hỏi nhóm thích cách nào', 'Dùng lại cách của dự án gần nhất để đỡ mất thời gian', 'Lập tiến độ chi tiết'], 'ECO đặt "Assess project needs, complexity, and magnitude" trước bước đề xuất cách tiếp cận.'],
    ['pr1', 'Tổ chức lâu nay dùng predictive nay muốn chuyển một dự án sang agile, nhưng ban lãnh đạo vẫn đòi báo cáo theo mốc. Bước đi tốt nhất?', ['Điều chỉnh: làm việc theo vòng lặp, báo cáo theo mốc mà lãnh đạo cần', 'Bỏ hẳn báo cáo theo mốc, vì dự án agile chỉ cần bảng công việc là đủ', 'Từ chối dùng agile', 'Yêu cầu lãnh đạo học Scrum trước'], 'Tailoring là chọn cách phù hợp với cả nhóm lẫn tổ chức. Nhu cầu thông tin của lãnh đạo là chính đáng.']
  ]
});

L('pmp-05', {
  t: 'Tư duy chọn đáp án của PMI',
  g: ['Có một quy trình 4 bước để xử lý câu tình huống', 'Nhận ra 6 kiểu đáp án gần như luôn sai'],
  k: [
    ['flow', ['Đang ở đâu?<small>predictive hay agile, giai đoạn nào</small>', 'Vấn đề thật là gì?<small>gạch chân câu cuối</small>', 'Đã hiểu đủ chưa?<small>chưa thì phân tích trước</small>', 'Ai có quyền?<small>nhóm, PM, sponsor, PO</small>']],
    ['cmp', ['Thường đúng', ['Tìm hiểu, phân tích nguyên nhân trước khi hành động', 'Trao đổi trực tiếp với người liên quan', 'Theo quy trình đã thống nhất', 'Trao quyền cho nhóm, gỡ trở ngại', 'Đánh giá tác động rồi mới trình thay đổi']], ['Thường sai', ['Báo cấp trên ngay khi chưa thử xử lý', 'Bỏ qua quy trình vì gấp', 'Không làm gì, chờ xem', 'Thay người ngay khi có xung đột', 'Tự ý thêm việc ngoài phạm vi', 'Đổ lỗi hoặc che thông tin']]],
    ['p', 'Chú ý từ khóa trong câu hỏi: <b>first / next</b> hỏi bước kế tiếp, <b>best</b> hỏi cách tốt nhất, <b>should have done</b> hỏi việc đáng lẽ phải làm từ trước.'],
    ['trap', 'Khi hai đáp án đều đúng, chọn đáp án xảy ra <b>trước</b> nếu đề hỏi "first". Ví dụ: ghi nhận yêu cầu, rồi "đánh giá tác động", sau đó mới "trình người có thẩm quyền duyệt".'],
    ['terms', [
      ['servant leadership', 'lãnh đạo phục vụ', 'Đặt nhu cầu của nhóm lên trước để nhóm làm tốt.'],
      ['escalate', 'đưa lên cấp cao hơn', 'Chỉ khi vượt quyền hạn hoặc đã thử xử lý.'],
      ['root cause', 'nguyên nhân gốc', 'Thứ cần tìm trước khi chọn giải pháp.']]]
  ],
  q: [
    ['pe0', 'Một thành viên chủ chốt liên tục trễ hạn. Quản lý dự án nên làm gì đầu tiên?', ['Gặp riêng để tìm hiểu nguyên nhân', 'Báo cho quản lý trực tiếp của người đó', 'Chuyển việc cho người khác', 'Ghi vào biên bản đánh giá'], 'Đề hỏi việc đầu tiên: phải hiểu nguyên nhân. Ba lựa chọn kia là hành động khi chưa có thông tin.'],
    ['pe0', 'Khách hàng nhờ thêm một tính năng nhỏ, "chỉ mất hai giờ". Dự án theo predictive. Nên làm gì tiếp theo?', ['Đánh giá tác động của yêu cầu', 'Làm luôn để giữ quan hệ', 'Từ chối vì ngoài phạm vi', 'Trình ngay lên ban kiểm soát thay đổi'], 'Thay đổi phạm vi phải qua quy trình. Trong bốn lựa chọn, đánh giá tác động là việc làm trước nhất; trình người có thẩm quyền duyệt là bước sau đó.'],
    ['pe0', 'Trong dự án agile, một bên liên quan muốn thêm tính năng mới giữa vòng lặp. Cách xử lý phù hợp nhất?', ['Mời họ gặp product owner để đưa vào backlog', 'Lập yêu cầu thay đổi trình ban kiểm soát', 'Thêm ngay vào vòng lặp nhóm đang làm', 'Giải thích rằng agile không nhận thay đổi'], 'Yêu cầu mới vào product backlog và product owner sắp thứ tự. Chỉ khi thay đổi vượt thẩm quyền của nhóm, như đổi ngân sách đã duyệt, mới cần tới quy trình kiểm soát của tổ chức.'],
    ['pe0', 'Nhà cung cấp mời bạn đi du lịch trước khi bạn chọn nhà thầu. Bạn nên làm gì?', ['Từ chối và báo theo quy định của tổ chức', 'Nhận, nhưng vẫn chấm thầu công bằng', 'Nhận nếu cả nhóm cùng đi', 'Từ chối và loại nhà cung cấp mà không báo ai'], 'Câu đạo đức: tránh xung đột lợi ích và minh bạch theo quy định. Tự ý loại nhà cung cấp cũng là bỏ qua quy trình.'],
    ['pe0', 'Lúc nào quản lý dự án nên đưa vấn đề lên nhà tài trợ?', ['Khi vấn đề vượt quyền hạn hoặc ngưỡng đã định', 'Mỗi khi trong nhóm phát sinh một xung đột', 'Khi kết quả có thể ảnh hưởng uy tín của mình', 'Ngay khi phát hiện bất kỳ rủi ro nào'], 'Leo thang có ngưỡng rõ ràng. Báo mọi việc lên trên cho thấy quản lý dự án chưa làm phần việc của mình.']
  ]
});

L('pmp-06', {
  t: 'Kiểm tra 1: nền tảng', mode: 'test', lim: 15, pick: 5,
  g: ['Áp dụng quy trình 4 bước vào tình huống mới', 'Đạt từ 70%'],
  k: [['tip', 'Đọc câu cuối trước để biết đề hỏi gì, sau đó mới đọc tình huống. Mỗi câu khoảng 80 giây.']],
  q: [
    ['pe0', 'Dự án vừa khởi động. Nhà tài trợ và giám đốc vận hành hiểu mục tiêu khác nhau. Việc nên làm đầu tiên là gì?', ['Mời hai bên trao đổi để thống nhất mục tiêu', 'Lập WBS theo cách hiểu của nhà tài trợ, vì họ trả tiền', 'Chọn mục tiêu nào dễ đo lường hơn', 'Bắt đầu làm rồi điều chỉnh dần về sau'], 'Thiếu mục tiêu chung thì mọi kế hoạch đều sai hướng. Thống nhất trước khi lập kế hoạch chi tiết.'],
    ['pr1', 'Yếu tố nào nghiêng về lựa chọn predictive? (Chọn 2)', ['Yêu cầu ổn định và đã được hiểu rõ', 'Chi phí thay đổi về sau rất cao', 'Khách hàng muốn thấy bản dùng được mỗi tháng', 'Thị trường biến động nhanh', 'Nhóm muốn thử nhiều phương án'], 'Yêu cầu rõ và thay đổi tốn kém thì nên tính trước. Ba yếu tố còn lại nghiêng về agile.', { m: 2 }],
    ['pe0', 'Ngày cuối trước khi bàn giao, bạn phát hiện một lỗi an toàn nhỏ mà khách hàng chưa biết. Nên làm gì?', ['Thông báo cho khách hàng và đề xuất cách xử lý', 'Bàn giao đúng hạn rồi âm thầm sửa trong thời gian bảo hành', 'Ghi vào bài học kinh nghiệm', 'Chờ khách hàng tự phát hiện'], 'Trung thực và an toàn đứng trước tiến độ. Che thông tin luôn là đáp án sai.'],
    ['pe0', 'Tài liệu nào mô tả cách dự án sẽ được thực hiện, theo dõi và kết thúc?', ['Project management plan', 'Project charter', 'Business case', 'Benefits management plan'], 'Charter cho phép dự án, business case giải thích lý do đầu tư, benefits management plan nói khi nào và bằng cách nào lợi ích được thu về.'],
    ['pe0', 'Phát biểu nào thể hiện nguyên tắc "holistic view"?', ['Xét xem rút tiến độ tác động gì đến đội vận hành', 'Giao toàn bộ quyết định cho nhà tài trợ dự án', 'Tối ưu thật tốt riêng phần việc của nhóm mình', 'Kiểm tra sản phẩm kỹ hơn ở giai đoạn cuối'], 'Nhìn toàn hệ thống là xét tác động qua lại giữa các phần, kể cả phần ngoài dự án.'],
    ['pr1', 'Nhóm mới lập cho dự án hybrid hỏi nên dùng những tài liệu nào. Câu trả lời tốt nhất?', ['Giữ tài liệu bắt buộc và tài liệu dự án thật sự cần', 'Dùng toàn bộ mẫu biểu mà PMO cung cấp', 'Không lập tài liệu nào cả, vì dự án có một phần làm theo agile', 'Dùng đúng bộ tài liệu của dự án trước đó'], 'Đó là tailoring: đủ để phối hợp và kiểm soát, không thừa.']
  ]
});
