/* PMP 07–15: Miền People */
L('pmp-07', {
  t: 'Xây dựng tầm nhìn chung',
  g: ['Viết được một câu tầm nhìn cho dự án', 'Biết cách xử lý khi các bên hiểu lệch mục tiêu'],
  k: [
    ['p', 'Tầm nhìn chung trả lời: <b>ta làm điều này cho ai, để thay đổi điều gì?</b> Người dẫn dắt phải tạo ra nó cùng các bên liên quan chính, nhắc lại thường xuyên, và cập nhật khi bối cảnh đổi.'],
    ['read', 'Mẫu câu tầm nhìn: Dành cho <b>[ai]</b> đang <b>[gặp vấn đề gì]</b>, <b>[sản phẩm]</b> giúp <b>[lợi ích chính]</b>, khác với <b>[cách hiện tại]</b> ở chỗ <b>[điểm khác biệt]</b>.'],
    ['flow', ['Tạo cùng nhau', 'Truyền đạt', 'Kiểm tra cách hiểu', 'Cập nhật khi bối cảnh đổi']],
    ['table', ['Dấu hiệu hiểu lệch', 'Cách tìm gốc'], [
      ['Hai phòng ban ưu tiên trái ngược nhau', 'Hỏi mỗi bên: "Thành công trông như thế nào?"'],
      ['Nhóm tranh cãi mãi về tính năng', 'Đối chiếu từng tính năng với mục tiêu'],
      ['Nhà tài trợ ngạc nhiên khi xem bản đầu', 'Hỏi "vì sao" nhiều lần để tìm chỗ hiểu khác']]],
    ['terms', [
      ['shared vision', 'tầm nhìn chung', 'Cách hiểu giống nhau về đích đến và lý do.'],
      ['project charter', 'điều lệ dự án', 'Ghi mục đích, mục tiêu đo được, quyền của quản lý dự án.'],
      ['5 Whys', 'hỏi "vì sao" năm lần', 'Kỹ thuật tìm nguyên nhân gốc.']]]
  ],
  q: [
    ['pe1', 'Sau hai tháng, ba phòng ban trong dự án vẫn ưu tiên ba hướng khác nhau. Quản lý dự án nên làm gì trước?', ['Họp các bên để tìm xem cách hiểu mục tiêu lệch từ đâu', 'Chọn hướng của phòng ban có quyền lực lớn nhất', 'Chia dự án thành ba dự án nhỏ cho từng phòng', 'Báo nhà tài trợ rằng các phòng ban không hợp tác'], 'Tìm nguyên nhân gốc của việc hiểu lệch trước, rồi mới thống nhất lại. Chọn bên hoặc báo cấp trên ngay là bỏ qua bước này.'],
    ['pe1', 'Câu nào là tầm nhìn tốt cho dự án phần mềm bệnh viện?', ['Bệnh nhân đặt được lịch khám trong hai phút, không phải xếp hàng', 'Hoàn thành 45 tính năng trước quý ba với ngân sách hai tỷ đồng', 'Dùng công nghệ mới nhất để hiện đại hóa hệ thống của bệnh viện', 'Trở thành nhóm dự án có năng suất cao nhất trong toàn công ty'], 'Tầm nhìn nói về thay đổi cho người dùng. Số tính năng, công nghệ hay danh hiệu của nhóm không cho biết vì sao phải làm.'],
    ['pe1', 'Giữa dự án, công ty có nhà tài trợ mới với ưu tiên khác. Việc nên làm tiếp theo là gì?', ['Trao đổi để hiểu ưu tiên mới và đối chiếu với tầm nhìn hiện tại', 'Tiếp tục theo điều lệ cũ vì tài liệu đó đã được phê duyệt', 'Đổi ngay phạm vi theo ý nhà tài trợ mới để giữ quan hệ', 'Tạm dừng toàn bộ công việc cho đến khi có điều lệ mới'], 'Giữ tầm nhìn luôn cập nhật là một phần của nhiệm vụ này. Hiểu trước, rồi mới đưa thay đổi qua quy trình nếu cần.'],
    ['pe1', 'Trong dự án agile, nhóm liên tục tranh cãi tính năng nào quan trọng hơn. Backlog có sẵn nhưng không ai nói được sản phẩm nhằm mục đích gì. Bạn nên đề xuất gì?', ['Tổ chức buổi xây dựng tầm nhìn sản phẩm cùng product owner', 'Bỏ phiếu để chọn các tính năng cho vòng lặp tới', 'Yêu cầu product owner viết đặc tả chi tiết hơn', 'Để người giàu kinh nghiệm nhất trong nhóm quyết định'], 'Thiếu tầm nhìn thì không có tiêu chí để sắp thứ tự. Bỏ phiếu hay viết thêm đặc tả không giải quyết gốc rễ.'],
    ['pe1', 'Khi nào nên xem lại tầm nhìn của dự án?', ['Định kỳ và mỗi khi bối cảnh hoặc ưu tiên thay đổi', 'Chỉ một lần, vào buổi khởi động dự án', 'Khi dự án đã bàn giao xong sản phẩm', 'Chỉ khi có thành viên mới gia nhập nhóm và cần giới thiệu'], 'ECO ghi "Keep the vision current". Người mới cần được giới thiệu tầm nhìn, nhưng nếu chỉ xem lại vào lúc đó thì sẽ bỏ lỡ những lần bối cảnh thay đổi.']
  ]
});

L('pmp-08', {
  t: 'Quản lý xung đột',
  g: ['Chọn được 1 trong 5 cách xử lý theo tình huống', 'Biết xử lý vi phạm quy tắc nhóm'],
  k: [
    ['table', ['Cách xử lý', 'Kết quả', 'Dùng khi'], [
      ['Collaborate / problem solve', 'Cùng thắng, bền nhất', 'Có thời gian, cả hai ý kiến đều quan trọng'],
      ['Compromise / reconcile', 'Mỗi bên nhường một phần', 'Hai bên ngang sức, cần giải pháp tạm'],
      ['Smooth / accommodate', 'Nhấn điểm chung, nhường bên kia', 'Giữ quan hệ quan trọng hơn vấn đề'],
      ['Force / direct', 'Một bên áp đặt', 'Khẩn cấp, an toàn, pháp lý'],
      ['Withdraw / avoid', 'Gác lại', 'Cần hạ nhiệt hoặc chuẩn bị thêm']]],
    ['p', 'Nguồn xung đột hay gặp: lịch, thứ tự ưu tiên, nguồn lực, ý kiến kỹ thuật, thủ tục, chi phí. <b>Tính cách</b> ít khi là nguyên nhân thật.'],
    ['flow', ['Hai bên tự trao đổi', 'Quản lý dự án hỗ trợ', 'Đưa lên cấp cao hơn khi vượt quyền']],
    ['terms', [
      ['ground rules', 'quy tắc nhóm', 'Do nhóm cùng thống nhất, nên ai cũng có trách nhiệm giữ.'],
      ['team charter', 'thỏa thuận của nhóm', 'Ghi giá trị, cách trao đổi, cách quyết định và xử lý xung đột.'],
      ['collaborate', 'cộng tác giải quyết', 'Cách được ưu tiên khi có đủ thời gian.']]]
  ],
  q: [
    ['pe2', 'Hai kỹ sư trưởng bất đồng về kiến trúc. Cả hai đều có lý lẽ tốt, và nhóm còn hai tuần để quyết. Cách xử lý nào tốt nhất?', ['Cùng ngồi lại phân tích để tìm giải pháp chung', 'Quản lý dự án chọn một phương án cho nhanh', 'Mỗi bên nhường một nửa để giữ hòa khí', 'Tạm gác lại cho đến khi hai người bớt căng'], 'Có thời gian và cả hai ý đều đáng giá thì cộng tác cho kết quả bền nhất. Chia đôi về kỹ thuật thường ra giải pháp kém.'],
    ['pe2', 'Tại công trường xảy ra rò khí. Hai tổ trưởng tranh cãi có nên sơ tán không. Quản lý dự án nên làm gì?', ['Ra lệnh sơ tán ngay', 'Mời hai người phân tích ưu nhược điểm', 'Tìm phương án trung hòa', 'Để hai người tự thống nhất'], 'Tình huống an toàn khẩn cấp là lúc dùng cách chỉ đạo (force/direct).'],
    ['pe2', 'Một thành viên thường đến họp muộn, trái với quy tắc nhóm đã thống nhất. Nên làm gì đầu tiên?', ['Trao đổi riêng, nhắc lại quy tắc và tìm hiểu lý do', 'Phê bình trước cả nhóm để làm gương', 'Báo cáo lên quản lý trực tiếp của người đó để xử lý', 'Dời giờ họp muộn hơn cho mọi người'], 'Bắt đầu nhẹ, riêng tư và dựa trên quy tắc chung. Phê bình công khai làm hỏng lòng tin.'],
    ['pe2', 'Hai thành viên bất đồng nhỏ về cách đặt tên tệp. Quản lý dự án nên làm gì?', ['Khuyến khích hai người tự thống nhất với nhau', 'Viết ngay một quy định đặt tên bắt buộc cho cả dự án', 'Đưa vấn đề ra cuộc họp với nhà tài trợ', 'Chuyển một người sang phần việc khác'], 'Xung đột nhỏ nên được giải quyết ở cấp thấp nhất, bởi chính người trong cuộc.'],
    ['pe2', 'Cách xử lý nào dễ khiến xung đột quay lại nhất vì vấn đề chưa được giải quyết?', ['Withdraw / avoid', 'Collaborate / problem solve', 'Compromise / reconcile', 'Phân tích nguyên nhân gốc'], 'Né tránh chỉ hoãn vấn đề. Nó hữu ích để hạ nhiệt trong chốc lát, không phải giải pháp.']
  ]
});

L('pmp-09', {
  t: 'Dẫn dắt nhóm: giai đoạn và vai trò',
  g: ['Nhận ra nhóm đang ở giai đoạn nào', 'Chọn phong cách lãnh đạo tương ứng, dùng RACI đúng'],
  k: [
    ['table', ['Giai đoạn (Tuckman)', 'Dấu hiệu', 'Người dẫn dắt nên'], [
      ['Forming', 'Lịch sự, dè dặt, hỏi về vai trò', 'Chỉ dẫn rõ, giới thiệu mục tiêu'],
      ['Storming', 'Tranh cãi cách làm, thử giới hạn', 'Huấn luyện, giúp xử lý xung đột'],
      ['Norming', 'Bắt đầu tin nhau, có thói quen chung', 'Hỗ trợ, khuyến khích'],
      ['Performing', 'Phối hợp trơn tru, tự giải quyết', 'Trao quyền, gỡ trở ngại'],
      ['Adjourning', 'Dự án kết thúc, chia tay', 'Ghi nhận đóng góp, chuyển tiếp']]],
    ['p', '<b>RACI</b>: Responsible (người làm), Accountable (người chịu trách nhiệm cuối), Consulted (được hỏi ý kiến), Informed (được thông báo). Mỗi việc chỉ có <b>một</b> người A.'],
    ['trap', 'Thêm hoặc bớt người có thể đẩy nhóm đang Performing quay lại giai đoạn trước. Đề hay hỏi "điều gì có thể xảy ra tiếp theo".'],
    ['terms', [
      ['situational leadership', 'lãnh đạo theo tình huống', 'Đổi phong cách theo mức sẵn sàng của nhóm.'],
      ['RACI matrix', 'ma trận trách nhiệm', 'Cho thấy ai làm, ai chịu trách nhiệm, ai được hỏi, ai được báo.'],
      ['delegate', 'trao quyền', 'Giao cả việc lẫn quyền quyết định.']]]
  ],
  q: [
    ['pe3', 'Nhóm mới gặp nhau tuần đầu, mọi người lịch sự, ít phản biện và hay hỏi "việc này ai làm?". Bạn nên làm gì?', ['Làm rõ mục tiêu, vai trò và cách làm việc chung', 'Trao toàn quyền để nhóm tự tổ chức ngay', 'Chờ xung đột xuất hiện rồi mới can thiệp', 'Đánh giá năng lực từng người và loại người yếu'], 'Đây là giai đoạn Forming, nhóm cần định hướng rõ. Trao toàn quyền phù hợp hơn ở Performing.'],
    ['pe3', 'Tuần thứ tư, nhóm tranh cãi nhiều về cách làm, vài người thách thức quyết định của nhau. Cách dẫn dắt phù hợp?', ['Huấn luyện, giúp nhóm bàn thẳng và thống nhất quy tắc', 'Tách những người hay tranh cãi sang nhóm khác', 'Tự quyết mọi vấn đề để nhóm khỏi mất thời gian', 'Không can thiệp, vì nhóm nào cũng sẽ tự qua được giai đoạn này'], 'Storming là bình thường. Người dẫn dắt giúp nhóm đi qua nhanh hơn, không dập tắt cũng không bỏ mặc.'],
    ['pe3', 'Trong ma trận RACI, một hoạt động có hai người mang chữ A. Vấn đề là gì?', ['Không rõ ai chịu trách nhiệm cuối cùng', 'Thiếu người thực hiện hoạt động', 'Cần thêm chữ A thứ ba để phân xử', 'Không có vấn đề, càng nhiều A càng tốt'], 'Mỗi việc chỉ nên có một người Accountable. Có thể có nhiều R, C hoặc I.'],
    ['pe3', 'Nhóm đang phối hợp rất tốt thì công ty bổ sung bốn người mới. Điều gì nhiều khả năng xảy ra?', ['Nhóm quay lại giai đoạn trước và cần làm quen lại', 'Năng suất tăng ngay theo đúng số người thêm vào', 'Nhóm chuyển thẳng sang giai đoạn Adjourning', 'Không có gì thay đổi vì quy trình đã ổn định'], 'Đổi thành phần làm nhóm phải xây lại lòng tin và cách làm việc. Nên dành thời gian hòa nhập trong kế hoạch.'],
    ['pe3', 'Hai người đều tưởng người kia phụ trách kiểm thử nên không ai làm. Cách khắc phục tốt nhất?', ['Cùng nhóm làm rõ và ghi lại trách nhiệm từng việc', 'Tự làm phần kiểm thử để kịp tiến độ', 'Phạt cả hai người vì thiếu trách nhiệm với công việc chung', 'Bỏ kiểm thử ở lần bàn giao này'], 'Gốc rễ là trách nhiệm chưa rõ. RACI hoặc thỏa thuận nhóm giải quyết được.']
  ]
});

L('pmp-10', {
  t: 'Trao quyền và tạo động lực',
  g: ['Áp dụng các thuyết động lực vào tình huống', 'Dẫn dắt nhóm phân tán và nhóm đa dạng'],
  k: [
    ['table', ['Thuyết', 'Ý chính', 'Từ khóa trong đề'], [
      ['Herzberg', 'Lương, điều kiện làm việc: thiếu thì bất mãn, đủ chưa chắc có động lực. Thành tựu, ghi nhận mới tạo động lực', 'hygiene / motivator'],
      ['McGregor', 'X: phải giám sát chặt. Y: người ta muốn làm tốt', 'Theory X / Y'],
      ['Maslow', 'Nhu cầu đi từ sinh lý, an toàn đến tự thể hiện', 'hierarchy of needs'],
      ['McClelland', 'Thành tựu, gắn kết, quyền lực', 'achievement, affiliation, power']]],
    ['ul', ['<b>Trao quyền</b> = nói rõ kết quả cần đạt và giới hạn, để nhóm chọn cách làm.', '<b>Trí tuệ cảm xúc</b>: tự nhận biết, tự kiểm soát, thấu cảm, kỹ năng quan hệ.', '<b>Nhóm phân tán</b>: luân phiên giờ họp, có kênh trao đổi không đồng bộ, dành thời gian để quen nhau.', '<b>Tiếng nói của nhóm</b>: thay nhóm nói với lãnh đạo, che chắn khỏi can thiệp vô ích.']],
    ['terms', [
      ['empowerment', 'trao quyền', 'Nhóm được tự quyết trong giới hạn rõ ràng.'],
      ['emotional intelligence', 'trí tuệ cảm xúc', 'Hiểu và điều chỉnh cảm xúc của mình và người khác.'],
      ['psychological safety', 'an toàn tâm lý', 'Dám nói thật, dám nhận sai mà không sợ bị trách phạt.']]]
  ],
  q: [
    ['pe3', 'Theo Herzberg, việc sửa điều hòa hỏng ở văn phòng có tác dụng gì?', ['Giảm bất mãn, nhưng không tự tạo ra động lực', 'Tạo động lực lâu dài cho cả nhóm', 'Đáp ứng nhu cầu thành tựu và sự công nhận của nhân viên', 'Không có tác dụng gì với nhóm'], 'Điều kiện làm việc là yếu tố duy trì (hygiene). Động lực đến từ thành tựu, ghi nhận, bản thân công việc.'],
    ['pe3', 'Nhóm giàu kinh nghiệm vẫn hỏi quản lý dự án từng quyết định nhỏ. Cách tốt nhất để thay đổi?', ['Thống nhất loại quyết định nhóm được tự đưa ra', 'Trả lời thật nhanh để nhóm khỏi phải chờ', 'Chỉ định một người thay mình quyết mọi việc', 'Yêu cầu nhóm gửi câu hỏi qua email mỗi tối'], 'Trao quyền cần ranh giới rõ. Trả lời nhanh hoặc đổi người quyết vẫn giữ nguyên sự phụ thuộc.'],
    ['pe3', 'Nhóm ở ba múi giờ, thành viên tại Việt Nam luôn phải họp lúc 23 giờ. Họ bắt đầu vắng mặt. Nên làm gì?', ['Luân phiên giờ họp và dùng thêm kênh không đồng bộ', 'Nhắc họ rằng họp đúng giờ là quy định của nhóm', 'Miễn cho họ dự họp và gửi biên bản sau đó', 'Tuyển người ở cùng múi giờ với trụ sở chính'], 'Chia sẻ sự bất tiện công bằng và giảm phụ thuộc vào họp trực tiếp. Miễn họp hẳn sẽ đẩy họ ra ngoài lề.'],
    ['pe3', 'Một thành viên im lặng hẳn sau khi ý kiến của mình bị cười trong cuộc họp. Việc nên làm trước tiên?', ['Nói chuyện riêng, rồi nhắc nhóm về quy tắc tôn trọng', 'Yêu cầu người đó mạnh dạn hơn ở buổi họp sau', 'Hỏi ý kiến người đó thật nhiều trước mặt mọi người', 'Bỏ qua, vì đây là chuyện nhỏ và sẽ tự qua'], 'Cần thấu cảm và khôi phục an toàn tâm lý. Ép phát biểu trước đông người có thể làm tình hình tệ hơn.'],
    ['pe3', 'Một giám đốc thường gọi thẳng cho thành viên nhóm để giao việc gấp ngoài dự án. Quản lý dự án nên làm gì?', ['Gặp giám đốc, nêu tác động và thống nhất kênh yêu cầu', 'Bảo thành viên tắt điện thoại trong giờ làm việc', 'Để thành viên tự sắp xếp vì họ là người lớn', 'Tính thêm giờ làm vào ngân sách của dự án'], 'Bảo vệ nhóm và đại diện tiếng nói của nhóm bằng trao đổi trực tiếp, có dữ kiện.']
  ]
});

L('pmp-11', {
  t: 'Nhận diện và gắn kết các bên liên quan',
  g: ['Xếp bên liên quan vào lưới quyền lực – quan tâm', 'Đọc được ma trận mức độ gắn kết'],
  k: [
    ['grid2', { x: 'Mức quan tâm: thấp → cao', y: 'Quyền lực', c: [['Keep satisfied', 'Quyền cao, ít quan tâm: giữ hài lòng'], ['Manage closely', 'Quyền cao, quan tâm nhiều: làm việc sát'], ['Monitor', 'Cả hai thấp: theo dõi'], ['Keep informed', 'Quyền thấp, quan tâm nhiều: báo tin đều']] }],
    ['table', ['Bên liên quan', 'Unaware', 'Resistant', 'Neutral', 'Supportive', 'Leading'], [
      ['Trưởng kho', '', 'C', '', 'D', ''],
      ['Giám đốc tài chính', '', '', 'C', 'D', ''],
      ['Nhà tài trợ', '', '', '', '', 'C D']]],
    ['p', 'Ma trận trên là <b>Stakeholder Engagement Assessment Matrix</b>: C là hiện tại (current), D là mong muốn (desired). Khoảng cách C–D cho biết cần tập trung vào ai.'],
    ['p', 'Nhận diện bên liên quan làm <b>sớm và lặp lại suốt dự án</b>. Mô hình salience phân loại theo ba yếu tố khác: quyền lực, tính chính đáng, tính khẩn cấp.'],
    ['terms', [
      ['stakeholder register', 'danh sách bên liên quan', 'Thông tin, nhu cầu, mức ảnh hưởng.'],
      ['engagement', 'sự gắn kết', 'Mức độ tham gia và ủng hộ dự án.'],
      ['salience model', 'mô hình nổi bật', 'Phân loại theo quyền lực, chính đáng, khẩn cấp.']]]
  ],
  q: [
    ['pe4', 'Giám đốc pháp chế có quyền dừng dự án nhưng ít để ý đến nó. Chiến lược nào phù hợp?', ['Keep satisfied', 'Manage closely', 'Keep informed', 'Monitor'], 'Quyền cao, quan tâm thấp: giữ hài lòng, cung cấp vừa đủ thông tin, không làm phiền quá mức.'],
    ['pe4', 'Trong ma trận gắn kết, trưởng kho đang ở "Resistant", mức mong muốn là "Supportive". Bước tiếp theo?', ['Tìm hiểu lý do phản đối và điều chỉnh cách tiếp cận', 'Đề nghị nhà tài trợ thay trưởng kho khác', 'Gửi báo cáo tiến độ hằng ngày cho trưởng kho để tạo áp lực', 'Đổi mức mong muốn thành "Neutral" cho dễ đạt'], 'Muốn đổi thái độ phải biết họ lo điều gì. Gửi nhiều báo cáo hơn không giải quyết lo ngại.'],
    ['pe4', 'Giữa dự án, bạn phát hiện một cơ quan nhà nước có liên quan nhưng chưa có trong danh sách. Việc đầu tiên nên làm?', ['Cập nhật stakeholder register và phân tích nhu cầu của họ', 'Mời họ dự cuộc họp nhóm hằng ngày kể từ hôm nay', 'Tiếp tục như cũ vì kế hoạch các bên liên quan đã được phê duyệt', 'Đưa vấn đề lên ban chỉ đạo để xin hướng xử lý'], 'Nhận diện là việc liên tục. Cần hiểu họ trước khi chọn cách làm việc.'],
    ['pe4', 'Mô hình salience phân loại bên liên quan theo ba yếu tố nào? (Chọn 3)', ['Quyền lực', 'Tính chính đáng', 'Tính khẩn cấp', 'Thâm niên', 'Khoảng cách địa lý'], 'Power, legitimacy, urgency.', { m: 3 }],
    ['pe4', 'Dự án agile, người dùng cuối thường chê sản phẩm khi đã làm xong. Cách gắn kết nào tốt hơn?', ['Mời họ xem và dùng thử ở cuối mỗi vòng lặp', 'Gửi họ bản đặc tả đầy đủ để ký trước', 'Chỉ hỏi ý kiến khi chuẩn bị phát hành', 'Cử một người đại diện viết báo cáo tháng'], 'Phản hồi sớm và đều giúp điều chỉnh khi còn rẻ. Ký đặc tả không thay được việc dùng thử.']
  ]
});

L('pmp-12', {
  t: 'Căn chỉnh và quản lý kỳ vọng',
  g: ['Xử lý khi hai nhóm khách hàng muốn khác nhau', 'Phân biệt đáp ứng kỳ vọng với làm thừa (gold plating)'],
  k: [
    ['flow', ['Nhận diện kỳ vọng<small>cả nội bộ và bên ngoài</small>', 'Đối chiếu với mục tiêu', 'Trao đổi để thống nhất', 'Đo mức hài lòng', 'Điều chỉnh']],
    ['cmp', ['Kỳ vọng nói ra', ['Có trong yêu cầu, hợp đồng', 'Dễ kiểm tra']], ['Kỳ vọng ngầm', ['"Tôi tưởng đương nhiên phải có"', 'Phải chủ động hỏi mới biết']]],
    ['ul', ['Kỳ vọng chênh với kế hoạch đã duyệt: nói <b>sớm</b>, đưa dữ kiện và phương án.', 'Bên liên quan chưa quen cách làm mới: kèm cặp (mentoring) thay vì tranh luận.', '<b>Gold plating</b>: tự thêm thứ khách không yêu cầu. Luôn là đáp án sai trong đề PMP.']],
    ['terms', [
      ['gold plating', 'làm thừa', 'Tự thêm tính năng ngoài phạm vi để "tặng" khách.'],
      ['customer satisfaction', 'sự hài lòng của khách hàng', 'Đo định kỳ, không đợi tới lúc bàn giao.'],
      ['mentoring', 'kèm cặp', 'Người có kinh nghiệm hướng dẫn người khác qua thời gian.']]]
  ],
  q: [
    ['pe5', 'Phòng kế toán muốn báo cáo chi tiết, còn khách hàng bên ngoài muốn giao diện thật đơn giản. Quản lý dự án nên làm gì?', ['Mời hai bên trao đổi, đối chiếu với mục tiêu của dự án', 'Ưu tiên khách hàng bên ngoài vì họ là người trả tiền cho dự án', 'Làm hai phiên bản riêng cho hai bên', 'Để nhóm phát triển chọn cách dễ làm nhất'], 'Điều phối trao đổi để căn chỉnh kỳ vọng theo mục tiêu chung. Làm hai phiên bản là tăng phạm vi khi chưa đánh giá.'],
    ['pe5', 'Dự án đúng tiến độ và ngân sách, nhưng khảo sát cho thấy khách hàng ngày càng ít hài lòng. Bước tiếp theo?', ['Tìm hiểu kỳ vọng nào chưa được đáp ứng', 'Tiếp tục, vì các chỉ số dự án đều tốt', 'Tặng thêm vài tính năng để làm vui lòng khách', 'Dừng khảo sát để tránh ảnh hưởng tinh thần nhóm'], 'Đúng hạn và đúng ngân sách không bảo đảm hài lòng. Tặng thêm tính năng là gold plating.'],
    ['pe5', 'Trưởng phòng kinh doanh nghĩ sản phẩm xong vào tháng 5, trong khi kế hoạch được duyệt ghi tháng 7. Nên làm gì?', ['Trao đổi ngay, cho xem kế hoạch và bàn phương án', 'Chờ tới tháng 5 rồi giải thích lý do', 'Yêu cầu nhóm làm thêm giờ để kịp tháng 5', 'Gửi lại kế hoạch qua email mà không nói gì thêm'], 'Lệch kỳ vọng phải được xử lý sớm và trực tiếp. Có thể có giải pháp giao trước một phần.'],
    ['pe5', 'Một trưởng phòng mới quen với predictive luôn đòi kế hoạch chi tiết 12 tháng cho dự án agile. Cách tiếp cận nào hiệu quả nhất?', ['Hướng dẫn riêng và mời dự vài buổi của nhóm', 'Lập kế hoạch 12 tháng giả định cho vừa ý', 'Từ chối và gửi tài liệu về agile để tự đọc', 'Nhờ nhà tài trợ yêu cầu người đó ngừng hỏi'], 'ECO có nêu "act on mentoring opportunities". Hiểu cách làm rồi thì kỳ vọng sẽ hợp lý hơn.'],
    ['pe5', 'Một lập trình viên tự thêm hiệu ứng đẹp mà khách không yêu cầu, mất thêm hai ngày. Nhận định nào đúng?', ['Đây là gold plating, gây rủi ro và tốn nguồn lực', 'Đây là cách tốt để vượt kỳ vọng của khách hàng với chi phí thấp', 'Được phép, vì không tính thêm tiền', 'Được phép, nếu khách hàng khen'], 'Việc ngoài phạm vi chưa qua đánh giá có thể sinh lỗi, chậm tiến độ và tạo kỳ vọng sai.']
  ]
});

L('pmp-13', {
  t: 'Chuyển giao tri thức',
  g: ['Phân biệt tri thức hiện và tri thức ẩn', 'Giữ tri thức khi người chủ chốt rời đi'],
  k: [
    ['cmp', ['Tri thức hiện (explicit)', ['Viết ra được: tài liệu, mã nguồn, quy trình', 'Chuyển bằng kho tài liệu']], ['Tri thức ẩn (tacit)', ['Nằm trong đầu: kinh nghiệm, trực giác', 'Chuyển bằng làm chung, kể chuyện, kèm cặp']]],
    ['ul', ['Xác định tri thức <b>trọng yếu</b>: nếu người này nghỉ ngày mai, việc gì dừng lại?', 'Ghi <b>lessons learned suốt dự án</b>, không đợi đến cuối.', 'Môi trường tin cậy là điều kiện: không ai chia sẻ sai lầm nếu sẽ bị trách.']],
    ['table', ['Cách làm', 'Hợp với'], [['Làm việc theo cặp, theo sát (shadowing)', 'Tri thức ẩn'], ['Retrospective, cộng đồng thực hành', 'Cả hai'], ['Wiki, lessons learned register', 'Tri thức hiện']]],
    ['terms', [
      ['tacit knowledge', 'tri thức ẩn', 'Khó viết ra, phải học qua tương tác.'],
      ['explicit knowledge', 'tri thức hiện', 'Đã ghi lại được.'],
      ['lessons learned register', 'sổ bài học kinh nghiệm', 'Cập nhật xuyên suốt, cuối dự án chuyển vào kho của tổ chức.']]]
  ],
  q: [
    ['pe7', 'Chuyên gia duy nhất hiểu hệ thống cũ sẽ nghỉ hưu sau hai tháng. Cách nào giữ tri thức tốt nhất?', ['Cho làm việc theo cặp với người kế nhiệm, vừa làm vừa ghi lại', 'Yêu cầu chuyên gia viết một tài liệu đầy đủ trước ngày nghỉ', 'Quay video buổi chia tay để lưu lại các câu chuyện', 'Thuê lại chuyên gia làm cố vấn sau khi nghỉ hưu'], 'Phần lớn tri thức của chuyên gia là tri thức ẩn, chuyển qua làm chung hiệu quả hơn chỉ viết tài liệu.'],
    ['pe7', 'Khi nào nên ghi nhận bài học kinh nghiệm?', ['Trong suốt dự án', 'Chỉ ở buổi họp đóng dự án', 'Chỉ khi dự án gặp thất bại', 'Chỉ khi nhà tài trợ yêu cầu'], 'Ghi ngay khi còn nhớ, và dùng được cho phần còn lại của chính dự án này.'],
    ['pe7', 'Đâu là ví dụ của tri thức ẩn?', ['Cảm nhận được lúc nào khách hàng sắp đổi ý', 'Sơ đồ mạng của hệ thống', 'Danh sách kiểm tra cần làm trước khi bàn giao', 'Biên bản cuộc họp tuần trước'], 'Trực giác từ kinh nghiệm rất khó viết ra. Ba thứ còn lại đã thành văn bản.'],
    ['pe7', 'Trong các buổi nhìn lại, không ai nhắc tới sai sót. Bạn biết có vài lỗi lớn đã được giấu. Nên làm gì?', ['Tạo không khí an toàn, bắt đầu từ sai sót của chính mình', 'Nêu tên người gây lỗi để cả nhóm cùng rút kinh nghiệm', 'Bỏ buổi nhìn lại vì nó không mang lại kết quả gì', 'Yêu cầu mỗi người nộp một bản tự kiểm điểm bằng văn bản'], 'Chia sẻ tri thức cần an toàn tâm lý. Người dẫn dắt làm gương trước.'],
    ['pe7', 'Bạn nhận một dự án tương tự dự án công ty từng làm. Nên xem gì đầu tiên?', ['Kho bài học kinh nghiệm của tổ chức', 'Báo giá của các nhà cung cấp mới', 'Hồ sơ nhân sự của nhóm cũ', 'Bài viết trên mạng về dự án tương tự'], 'Dữ liệu và bài học cũ là tài sản quy trình của tổ chức, giúp tránh lặp lại sai lầm.']
  ]
});

L('pmp-14', {
  t: 'Lập kế hoạch và quản lý giao tiếp',
  g: ['Tính được số kênh giao tiếp', 'Chọn cách truyền tin theo mục đích: push, pull, interactive'],
  k: [
    ['p', 'Số kênh giao tiếp = <b>n × (n − 1) ÷ 2</b>, với n là số người. Nhóm 5 người có 10 kênh, nhóm 10 người có 45 kênh. Thêm người thì kênh tăng nhanh hơn nhiều.'],
    ['table', ['Kiểu', 'Cách làm', 'Khi nào'], [
      ['Interactive', 'Họp, gọi điện, gặp mặt', 'Phức tạp, nhạy cảm, cần phản hồi ngay'],
      ['Push', 'Email, thư, báo cáo gửi đi', 'Cần chắc đã gửi cho người cụ thể'],
      ['Pull', 'Trang nội bộ, wiki, bảng số liệu', 'Nhiều người, họ tự vào xem']]],
    ['flow', ['Ai cần gì?', 'Kênh và tần suất', 'Gửi', 'Phản hồi: đã hiểu đúng chưa?', 'Điều chỉnh kế hoạch']],
    ['p', 'Trong agile, <b>information radiator</b> (bảng Kanban, burndown treo ở nơi ai cũng thấy) giữ minh bạch mà không cần nhiều báo cáo.'],
    ['terms', [
      ['communications management plan', 'kế hoạch giao tiếp', 'Ai, nhận gì, khi nào, qua kênh nào, ai gửi.'],
      ['information radiator', 'bảng thông tin công khai', 'Ai đi qua cũng thấy tình trạng công việc.'],
      ['feedback loop', 'vòng phản hồi', 'Bảo đảm người nhận hiểu đúng ý người gửi.']]]
  ],
  q: [
    ['pe8', 'Nhóm tăng từ 6 lên 10 người. Số kênh giao tiếp tăng thêm bao nhiêu?', ['30', '45', '15', '4'], '6 người: 6×5÷2 = 15. 10 người: 10×9÷2 = 45. Tăng thêm 30. Bẫy là chọn 45, tức tổng số kênh mới.'],
    ['pe8', 'Cần chia sẻ hướng dẫn cho 500 nhân viên, ai cần thì xem. Cách nào phù hợp nhất?', ['Đăng lên trang nội bộ', 'Gọi điện từng người', 'Họp toàn công ty', 'Gửi thư tay'], 'Nhiều người và tự tìm khi cần là giao tiếp kiểu pull.'],
    ['pe8', 'Giám đốc phàn nàn nhận quá nhiều email về dự án và đã bỏ lỡ một quyết định quan trọng. Nên làm gì?', ['Xem lại nhu cầu của giám đốc và chỉnh kế hoạch giao tiếp', 'Đánh dấu mọi email là khẩn cấp để giám đốc chú ý hơn', 'Ngừng gửi email và chờ giám đốc hỏi khi cần', 'Gửi thêm một email tổng hợp vào mỗi buổi tối'], 'Vấn đề là thông tin không khớp nhu cầu. Kế hoạch giao tiếp cần điều chỉnh cho từng bên liên quan.'],
    ['pe8', 'Bạn phải báo cho một thành viên biết họ bị rút khỏi dự án. Cách giao tiếp nào phù hợp?', ['Gặp trực tiếp, nói chuyện riêng', 'Gửi email ngắn gọn', 'Thông báo trong cuộc họp nhóm', 'Cập nhật sơ đồ tổ chức để họ tự thấy'], 'Tin nhạy cảm cần giao tiếp tương tác, có phản hồi và riêng tư.'],
    ['pe8', 'Nhóm agile bị quản lý hỏi tiến độ ba lần mỗi ngày. Giải pháp nào vừa minh bạch vừa ít làm phiền?', ['Đặt bảng công việc và biểu đồ ở nơi quản lý xem được', 'Cử một người trả lời điện thoại của quản lý cả ngày', 'Viết báo cáo chi tiết theo từng giờ', 'Đề nghị quản lý chỉ hỏi vào cuối vòng lặp'], 'Information radiator cho phép tự xem lúc nào cũng được.']
  ]
});

L('pmp-15', {
  t: 'Kiểm tra 2: miền People', mode: 'test', lim: 18, pick: 5,
  g: ['Đạt từ 75% ở miền chiếm 33% đề', 'Phân biệt "làm gì trước" với "cách tốt nhất"'],
  k: [['tip', 'Với câu về con người, đáp án tốt thường là <b>gặp trực tiếp, tìm hiểu, rồi mới hành động</b>. Báo cấp trên, thay người, gửi email hàng loạt thường là bẫy.']],
  q: [
    ['pe3', 'Một thành viên giỏi muốn thử công việc mới để phát triển. Dự án đang có một phần việc phù hợp nhưng rủi ro vừa phải. Bạn nên làm gì?', ['Giao phần việc đó, kèm người hỗ trợ và mốc kiểm tra', 'Từ chối để giữ an toàn cho tiến độ của dự án', 'Giao toàn bộ rồi để người đó tự xoay xở cho nhanh trưởng thành', 'Khuyên người đó tự học ngoài giờ trước đã'], 'Phát triển con người là một phần của dẫn dắt nhóm. Kèm hỗ trợ và mốc kiểm tra giúp kiểm soát rủi ro.'],
    ['pe2', 'Trong nhóm đa quốc gia, một thành viên nói rất thẳng khiến người khác thấy bị xúc phạm. Nên làm gì trước?', ['Giúp nhóm hiểu khác biệt văn hóa và thống nhất cách góp ý', 'Yêu cầu người nói thẳng xin lỗi cả nhóm bằng văn bản', 'Tránh xếp hai bên vào cùng một cuộc họp về sau', 'Bỏ qua vì ai cũng phải tự thích nghi với môi trường'], 'Xem xét bối cảnh của xung đột trước. Thống nhất quy tắc chung là giải pháp bền.'],
    ['pe4', 'Một bên liên quan có quyền lực lớn vừa chuyển từ ủng hộ sang phản đối dự án. Việc đầu tiên nên làm?', ['Gặp trực tiếp để hiểu điều gì đã thay đổi', 'Tìm bên liên quan khác để làm đối trọng', 'Gửi lại bản lợi ích của dự án qua email', 'Báo nhà tài trợ và chờ chỉ đạo tiếp theo'], 'Tìm nguyên nhân trước khi chọn chiến lược gắn kết mới.'],
    ['pe8', 'Báo cáo tháng dài 40 trang, và không ai đọc. Cách cải thiện tốt nhất?', ['Hỏi người nhận cần thông tin gì để quyết định', 'Rút gọn ngẫu nhiên còn 10 trang', 'Gửi hằng tuần để mọi người quen dần', 'Yêu cầu người nhận ký xác nhận đã đọc hết báo cáo'], 'Báo cáo phải khớp nhu cầu ra quyết định của người nhận.'],
    ['pe7', 'Dự án thứ hai mắc đúng lỗi mà dự án trước đã gặp và đã ghi lại cách phòng. Nhóm thứ hai không hề biết chuyện đó. Nguyên nhân là gì?', ['Bài học từ dự án trước không được chia sẻ', 'Hai nhóm đều thiếu người giỏi', 'Ngân sách hai dự án đều quá thấp', 'Khách hàng của hai dự án có yêu cầu giống nhau'], 'Tri thức không được chuyển giao thì lỗi lặp lại.'],
    ['pe1', 'Nhà tài trợ và người dùng cuối mô tả thành công theo hai cách trái ngược. Điều gì nên có nhưng đang thiếu?', ['Tầm nhìn và tiêu chí thành công được thống nhất', 'Phần mềm quản lý dự án đủ mạnh để theo dõi tiến độ', 'Danh sách rủi ro đầy đủ', 'Kế hoạch mua sắm chi tiết'], 'Tầm nhìn chung và tiêu chí thành công nên thống nhất từ đầu và được nhắc lại thường xuyên.'],
    ['pe3', 'Theo thuyết McGregor, người quản lý tin rằng nhân viên muốn làm tốt và tự chịu trách nhiệm thuộc nhóm nào?', ['Theory Y', 'Theory X', 'Hygiene factor', 'Need for power'], 'Theory X cho rằng phải giám sát chặt. Hygiene là của Herzberg, need for power là của McClelland.'],
    ['pe5', 'Khách hàng nội bộ và bên ngoài đánh giá sản phẩm khác nhau. Cách theo dõi nào phù hợp nhất?', ['Đo mức hài lòng của từng nhóm định kỳ và phản ứng kịp', 'Lấy trung bình điểm của hai nhóm khi kết thúc dự án', 'Chỉ đo nhóm bên ngoài vì họ quyết định doanh thu', 'Chỉ đo khi có phàn nàn được gửi đến bằng văn bản'], 'ECO nêu theo dõi cả khách hàng nội bộ lẫn bên ngoài và phản hồi khi cần. Lấy trung bình che mất khác biệt.'],
    ['pe2', 'Xung đột giữa hai thành viên kéo dài ba tuần, bạn đã giúp họ trao đổi hai lần mà không có kết quả, tiến độ bắt đầu bị ảnh hưởng. Bước tiếp theo phù hợp?', ['Nhờ quản lý chức năng hoặc nhân sự cùng tham gia', 'Chờ thêm vài tuần để hai người tự nguôi', 'Công khai chuyện này trong họp toàn dự án để hai người tự sửa', 'Tự nhận phần việc của cả hai người'], 'Đã thử ở cấp thấp mà không được và ảnh hưởng dự án thì đưa lên cấp cao hơn là hợp lý.'],
    ['pe4', 'Khi nào nên cập nhật stakeholder register? (Chọn 2)', ['Khi có người mới bị ảnh hưởng bởi dự án', 'Khi mức độ ủng hộ của một bên thay đổi', 'Chỉ khi nhà tài trợ yêu cầu', 'Chỉ khi dự án đóng lại', 'Không bao giờ, vì đó là tài liệu gốc'], 'Danh sách bên liên quan là tài liệu sống, cập nhật suốt dự án.', { m: 2 }]
  ]
});
