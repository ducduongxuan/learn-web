/* PMP 16–27: Miền Business Environment */
L('pmp-16', {
  t: 'Quản trị dự án (governance)',
  g: ['Biết ai có quyền quyết điều gì', 'Dùng ngưỡng (threshold) để biết lúc nào phải báo lên'],
  k: [
    ['p', '<b>Governance</b> là khung gồm cơ cấu, quy tắc, thủ tục và chính sách để ra quyết định. Nó trả lời: ai quyết, dựa vào đâu, khi nào phải báo lên.'],
    ['table', ['Mức lệch chi phí (ví dụ)', 'Ai quyết'], [['Dưới 5%', 'Quản lý dự án'], ['5–10%', 'Nhà tài trợ'], ['Trên 10%', 'Ban chỉ đạo (steering committee)']]],
    ['table', ['Kiểu PMO', 'Mức kiểm soát', 'Làm gì'], [['Supportive', 'Thấp', 'Cung cấp mẫu, đào tạo, tư vấn'], ['Controlling', 'Vừa', 'Yêu cầu tuân theo khung và biểu mẫu'], ['Directive', 'Cao', 'Trực tiếp quản lý dự án']]],
    ['cmp', ['OPA: tài sản quy trình của tổ chức', ['Quy trình, mẫu biểu, kho bài học', 'Nằm trong tầm kiểm soát nội bộ']], ['EEF: yếu tố môi trường', ['Luật, thị trường, văn hóa, hạ tầng', 'Dự án phải chấp nhận']]],
    ['terms', [
      ['governance', 'quản trị', 'Khung ra quyết định và giám sát.'],
      ['threshold', 'ngưỡng', 'Mức mà khi đạt tới hoặc vượt qua thì phải thực hiện hành động đã định, thường là báo lên.'],
      ['phase gate', 'cổng giai đoạn', 'Điểm dừng để quyết định đi tiếp, chỉnh hay dừng.'],
      ['PMO', 'văn phòng quản lý dự án', 'Ba kiểu: supportive, controlling, directive.']]]
  ],
  q: [
    ['be1', 'Quy định: lệch chi phí trên 10% phải trình ban chỉ đạo. Dự báo hiện tại vượt 12%. Bạn nên làm gì?', ['Trình ban chỉ đạo kèm phân tích và phương án xử lý', 'Tìm cách cắt giảm trước, nếu không được mới báo cáo', 'Dùng quỹ dự phòng quản lý để bù phần vượt', 'Điều chỉnh baseline chi phí rồi thông báo sau'], 'Đã vượt ngưỡng thì phải theo đường leo thang. Quản lý dự án không được tự dùng quỹ dự phòng quản lý khi chưa được cấp có thẩm quyền duyệt.'],
    ['be1', 'PMO của công ty cung cấp biểu mẫu và tư vấn, nhưng không bắt buộc dự án phải dùng. Đây là kiểu PMO nào?', ['Supportive', 'Controlling', 'Directive', 'Matrix'], 'Supportive hỗ trợ và ít kiểm soát. Controlling yêu cầu tuân thủ, directive trực tiếp quản lý.'],
    ['be1', 'Đâu là yếu tố môi trường doanh nghiệp (EEF)?', ['Luật lao động của nước sở tại', 'Mẫu biên bản họp của công ty', 'Kho bài học kinh nghiệm', 'Quy trình mua sắm nội bộ'], 'EEF nằm ngoài tầm kiểm soát của dự án. Ba lựa chọn kia là OPA.'],
    ['be1', 'Mục đích chính của cổng giai đoạn (phase gate) là gì?', ['Quyết định dự án đi tiếp, điều chỉnh hay dừng', 'Ăn mừng việc hoàn thành một giai đoạn', 'Thay quản lý dự án nếu bị chậm tiến độ', 'Nghỉ giữa hai giai đoạn cho nhóm hồi sức'], 'Đó là điểm kiểm soát của governance: còn đáng đầu tư tiếp hay không.'],
    ['be1', 'Khi nào nên xác định thước đo thành công của dự án?', ['Lúc khởi động, cùng các bên liên quan chính', 'Khi bắt đầu thử nghiệm sản phẩm', 'Khi nhà tài trợ hỏi kết quả', 'Sau khi đóng dự án để đánh giá khách quan'], 'Thước đo đặt từ đầu mới định hướng được quyết định. Đặt sau dễ chọn số liệu cho đẹp.']
  ]
});

L('pmp-17', {
  t: 'Tuân thủ (compliance)',
  g: ['Có trình tự xử lý một yêu cầu tuân thủ mới', 'Biết đưa tuân thủ vào dự án agile'],
  k: [
    ['flow', ['Xác định yêu cầu', 'Phân loại', 'Tìm mối đe dọa', 'Chọn cách đáp ứng', 'Đo mức tuân thủ']],
    ['table', ['Nhóm', 'Ví dụ'], [['An toàn, sức khỏe', 'Đồ bảo hộ, giới hạn giờ làm'], ['Bảo mật, dữ liệu', 'Quy định bảo vệ dữ liệu cá nhân'], ['Môi trường, bền vững', 'Xử lý chất thải, phát thải'], ['Ngành', 'Tiêu chuẩn thiết bị y tế, tài chính']]],
    ['p', 'Tuân thủ là <b>bắt buộc</b>, không đem ra đánh đổi với tiến độ hay chi phí. Trong agile, đưa yêu cầu tuân thủ vào <b>backlog</b> và <b>Definition of Done</b> để kiểm tra ở mọi vòng lặp.'],
    ['trap', 'Đáp án "làm trước, xin phép sau" hoặc "chờ có người nhắc" luôn sai với câu hỏi tuân thủ.'],
    ['terms', [
      ['compliance', 'sự tuân thủ', 'Đáp ứng luật, tiêu chuẩn, chính sách.'],
      ['audit', 'kiểm tra độc lập', 'Xác nhận quy trình có được làm đúng không.'],
      ['noncompliance', 'không tuân thủ', 'Có thể dẫn tới phạt, đình chỉ, mất uy tín.']]]
  ],
  q: [
    ['be2', 'Một luật bảo vệ dữ liệu sẽ có hiệu lực sau ba tháng, đúng lúc dự án phát hành hệ thống lưu thông tin khách hàng. Việc đầu tiên?', ['Phân tích tác động của luật cùng chuyên gia pháp lý', 'Dừng dự án cho đến khi luật có hiệu lực', 'Phát hành sớm hơn để tránh luật mới', 'Ghi vào danh sách rủi ro rồi làm tiếp như cũ, chờ luật ra'], 'Phải hiểu yêu cầu và hậu quả trước khi chọn cách đáp ứng. Chỉ ghi lại mà không phân tích là chưa đủ.'],
    ['be2', 'Nhóm đề nghị bỏ bước kiểm tra an toàn điện để kịp hạn. Bạn trả lời thế nào?', ['Không bỏ được; cùng nhóm tìm cách khác để kịp hạn', 'Đồng ý nếu khách hàng ký miễn trừ trách nhiệm', 'Đồng ý lần này và ghi vào bài học kinh nghiệm', 'Để nhà tài trợ quyết định vì liên quan tiến độ'], 'Yêu cầu an toàn không thương lượng. Tiến độ thì có thể tìm phương án khác.'],
    ['be2', 'Dự án agile cho ngân hàng phải tuân thủ nhiều quy định. Cách nào giúp tuân thủ đều đặn nhất?', ['Đưa yêu cầu tuân thủ vào Definition of Done', 'Dành vòng lặp cuối cùng để kiểm tra tuân thủ', 'Giao cho phòng pháp chế kiểm tra sau phát hành', 'Bỏ agile vì không hợp với ngành có quy định'], 'Kiểm tra ở mỗi vòng lặp thì phát hiện sớm. Dồn về cuối là rủi ro lớn nhất.'],
    ['be2', 'Bạn phát hiện nhóm đã xử lý chất thải sai quy định tuần trước. Nên làm gì?', ['Báo cáo theo quy trình, đánh giá hậu quả và khắc phục', 'Sửa ngay từ hôm nay và không nhắc lại chuyện cũ với bất kỳ ai', 'Chờ cơ quan chức năng kiểm tra rồi giải trình', 'Chuyển trách nhiệm cho nhà thầu vận chuyển'], 'Minh bạch và khắc phục là nghĩa vụ. Im lặng sẽ làm hậu quả nặng hơn.'],
    ['be2', 'Cách nào đo được mức độ tuân thủ của dự án?', ['Đối chiếu định kỳ với danh sách yêu cầu và lưu bằng chứng', 'Hỏi nhóm xem có ai thấy vi phạm nào không rồi ghi vào báo cáo', 'Đếm số ngày dự án không bị nhắc nhở', 'So sánh với một dự án khác cùng ngành'], 'Cần tiêu chí cụ thể và bằng chứng. Không bị nhắc không có nghĩa là đang tuân thủ.']
  ]
});

L('pmp-18', {
  t: 'Kiểm soát thay đổi trong predictive',
  g: ['Thuộc trình tự xử lý một yêu cầu thay đổi', 'Phân biệt hành động khắc phục, phòng ngừa và sửa lỗi'],
  k: [
    ['flow', ['Ghi vào change log', 'Đánh giá tác động', 'Trình người có thẩm quyền (CCB)', 'Duyệt: cập nhật phần bị ảnh hưởng', 'Thông báo và thực hiện']],
    ['table', ['Loại', 'Nhằm', 'Ví dụ'], [
      ['Corrective action', 'Đưa kết quả trở lại đúng kế hoạch', 'Thêm người để bù tiến độ đang trễ'],
      ['Preventive action', 'Tránh lệch trong tương lai', 'Đào tạo trước khi dùng thiết bị mới'],
      ['Defect repair', 'Sửa sản phẩm lỗi', 'Đổ lại phần bê tông không đạt'],
      ['Updates', 'Cập nhật tài liệu, kế hoạch', 'Sửa bản vẽ theo ý kiến mới']]],
    ['ul', ['Mọi thay đổi chạm tới <b>baseline</b> đều phải qua kiểm soát thay đổi.', 'Yêu cầu nào cũng được ghi lại, kể cả khi <b>bị từ chối</b>.', 'Ai cũng có thể đề xuất, kể cả bằng lời; nhưng phải được ghi nhận chính thức.']],
    ['terms', [
      ['CCB (change control board)', 'ban kiểm soát thay đổi', 'Nhóm duyệt hoặc từ chối các thay đổi thuộc thẩm quyền của mình. Thay đổi nhỏ có thể được giao cho quản lý dự án quyết.'],
      ['change log', 'sổ thay đổi', 'Ghi mọi yêu cầu và trạng thái của nó.'],
      ['baseline', 'đường cơ sở', 'Bản đã duyệt của phạm vi, tiến độ, chi phí, dùng để so sánh.']]]
  ],
  q: [
    ['be3', 'CCB vừa phê duyệt một thay đổi về phạm vi. Việc tiếp theo là gì?', ['Cập nhật baseline, kế hoạch và báo các bên liên quan', 'Cho nhóm thực hiện ngay, còn tài liệu để cuối dự án cập nhật', 'Đánh giá tác động lên chi phí và tiến độ', 'Ghi yêu cầu thay đổi vào change log'], 'Ghi log và đánh giá tác động đã làm trước khi trình. Sau khi duyệt thì cập nhật tài liệu, thông báo, rồi thực hiện.'],
    ['be3', 'Bạn phát hiện một thành viên đã tự làm một thay đổi chưa được duyệt theo lời khách hàng. Nên làm gì trước?', ['Đánh giá tác động và đưa vào quy trình kiểm soát thay đổi', 'Yêu cầu gỡ bỏ ngay phần đã làm mà không cần xem xét', 'Chấp nhận vì khách hàng hài lòng với thay đổi đó', 'Báo quản lý của thành viên để có hình thức kỷ luật'], 'Phải biết tác động rồi mới quyết giữ hay gỡ, theo đúng quy trình. Sau đó nhắc nhóm về cách nhận yêu cầu.'],
    ['be3', 'Nhóm được tập huấn trước khi vận hành máy mới để giảm khả năng sai sót. Đây là loại hành động nào?', ['Preventive action', 'Corrective action', 'Defect repair', 'Contingency plan'], 'Phòng trước khi lệch xảy ra. Corrective action là khi đã lệch.'],
    ['be3', 'CCB từ chối một yêu cầu thay đổi. Quản lý dự án nên làm gì?', ['Cập nhật change log và thông báo cho người yêu cầu', 'Xóa yêu cầu đó khỏi mọi tài liệu', 'Thực hiện một phần nhỏ để người yêu cầu bớt buồn', 'Trình lại y nguyên vào buổi họp sau'], 'Lưu vết quyết định và truyền đạt tình trạng là một phần của nhiệm vụ này.'],
    ['be3', 'Khách hàng cần thay đổi khẩn cấp trong đêm vì lý do an toàn, CCB không thể họp. Cách tốt nhất?', ['Theo thủ tục khẩn cấp đã định trong kế hoạch thay đổi', 'Tự duyệt vì quản lý dự án có toàn quyền', 'Chờ đến phiên họp CCB theo lịch hằng tháng', 'Bảo nhóm làm ngay và không ghi lại gì cho nhanh, xong việc là được'], 'Kế hoạch quản lý thay đổi tốt có sẵn đường cho tình huống khẩn, và vẫn phải ghi lại, báo cáo sau.']
  ]
});

L('pmp-19', {
  t: 'Thay đổi trong agile và hybrid',
  g: ['Chọn đúng cơ chế thay đổi cho từng phần của dự án', 'Giữ được thời hạn khi backlog phình to'],
  k: [
    ['cmp', ['Agile', ['Yêu cầu mới vào product backlog', 'Product owner sắp thứ tự', 'Không đổi mục tiêu của vòng lặp đang chạy']], ['Predictive', ['Yêu cầu thay đổi chính thức', 'CCB quyết', 'Cập nhật baseline']], ['Hybrid', ['Phần nào theo cơ chế của phần đó', 'Thay đổi chạm mốc, hợp đồng, baseline thì qua kiểm soát']]],
    ['p', 'Agile cố định <b>thời gian và chi phí</b>, để <b>phạm vi</b> linh hoạt. Predictive thường cố định phạm vi, rồi ước lượng thời gian và chi phí. Nhớ điều này sẽ chọn đúng đáp án "cắt gì khi bị trễ".'],
    ['terms', [
      ['product backlog', 'danh sách việc của sản phẩm', 'Danh sách được sắp thứ tự, nơi tiếp nhận yêu cầu mới trong Scrum và nhiều nhóm agile.'],
      ['iteration goal', 'mục tiêu vòng lặp', 'Được giữ ổn định khi vòng lặp đang chạy.'],
      ['scope creep', 'phạm vi phình ngoài kiểm soát', 'Thêm việc mà không điều chỉnh thời gian, chi phí, nguồn lực.']]]
  ],
  q: [
    ['be3', 'Dự án hybrid: phần mềm làm agile, phần cứng đã chốt baseline. Một yêu cầu mới làm lùi mốc giao phần cứng. Xử lý thế nào?', ['Đưa qua quy trình kiểm soát thay đổi', 'Thêm vào product backlog của nhóm phần mềm', 'Để nhóm phần cứng tự quyết định', 'Chờ tới buổi review cuối vòng lặp'], 'Thay đổi chạm tới baseline phần cứng nên đi theo cơ chế của phần predictive.'],
    ['be3', 'Backlog cứ tăng đều trong khi ngày phát hành cố định. Hành động nào hợp lý nhất?', ['Cùng product owner sắp lại thứ tự và bỏ mục ít giá trị', 'Tăng số giờ làm mỗi ngày cho đến khi kịp hạn', 'Khóa backlog, không nhận thêm yêu cầu nào nữa', 'Xin lùi ngày phát hành mỗi khi có mục mới được thêm vào'], 'Thời gian cố định thì phạm vi phải linh hoạt. Khóa backlog trái với tinh thần đón nhận thay đổi.'],
    ['be3', 'Nhóm dùng Scrum. Giữa Sprint, khách hàng nói Sprint Goal không còn ý nghĩa vì thị trường đã đổi. Ai nên quyết định bước tiếp?', ['Product owner, sau khi trao đổi với nhóm', 'Ban kiểm soát thay đổi (CCB) của công ty khách hàng', 'Lập trình viên trưởng của nhóm', 'Không ai, vì Sprint không được đổi'], 'Trong Scrum, chỉ Product Owner có quyền hủy Sprint khi Sprint Goal lỗi thời.'],
    ['be3', 'Nhóm agile bực mình vì khách đổi ý sau mỗi buổi review. Người dẫn dắt nên nói gì?', ['Thay đổi sau review là phản hồi có ích và nằm trong dự tính', 'Từ nay khách chỉ được đổi ý tối đa hai lần', 'Nhóm nên chốt yêu cầu bằng chữ ký của khách', 'Nhóm nên bớt cho khách xem sản phẩm dở dang để khách ít đổi ý hơn'], 'Phản hồi sớm là lý do chọn agile. Có thể cải thiện thêm bằng cách tinh chỉnh backlog cùng khách.'],
    ['be3', 'Trong agile, tình trạng của các thay đổi được cho mọi người biết bằng cách nào phù hợp nhất?', ['Backlog và bảng công việc mà ai cũng xem được', 'Biên bản họp ban kiểm soát thay đổi hằng tháng', 'Thư riêng gửi cho từng người yêu cầu', 'Không cần cho biết vì thay đổi là bình thường'], 'Công cụ chung giúp ai cũng thấy tình trạng. Báo cáo nào đã thỏa thuận trong hợp đồng thì vẫn phải làm.']
  ]
});

L('pmp-20', {
  t: 'Trở ngại và vấn đề',
  g: ['Phân biệt rủi ro, vấn đề và trở ngại', 'Biết lúc rủi ro biến thành vấn đề thì làm gì'],
  k: [
    ['table', ['', 'Risk', 'Issue', 'Impediment'], [
      ['Đã xảy ra?', 'Chưa', 'Rồi', 'Đang chặn việc'], ['Ghi ở đâu', 'Risk register', 'Issue log', 'Bảng trở ngại, bảng công việc'], ['Ai xử lý', 'Risk owner', 'Người được giao, có hạn', 'Nhóm, người dẫn dắt nhóm']]],
    ['flow', ['Đánh giá tác động', 'Xếp ưu tiên', 'Chọn cách gỡ', 'Giao người và hạn', 'Kiểm tra lại']],
    ['p', 'Khi một mối đe dọa xảy ra, nó trở thành vấn đề: ghi vào issue log, cập nhật trạng thái trong risk register và <b>kích hoạt kế hoạch ứng phó</b> đã chuẩn bị. Trở ngại lặp lại nhiều lần cần tìm <b>nguyên nhân gốc</b>, không xử lý từng lần.'],
    ['terms', [
      ['issue log', 'sổ vấn đề', 'Ghi vấn đề, mức ưu tiên, người phụ trách, hạn xử lý, trạng thái.'],
      ['blocker', 'thứ chặn hẳn công việc', 'Phải gỡ thì việc mới đi tiếp.'],
      ['trigger', 'dấu hiệu kích hoạt', 'Báo rằng rủi ro sắp hoặc đã xảy ra.']]]
  ],
  q: [
    ['be4', 'Nhà cung cấp xác nhận sẽ giao trễ hai tuần. Rủi ro này đã có trong risk register cùng kế hoạch ứng phó. Bước tiếp theo?', ['Ghi vào issue log và thực hiện kế hoạch ứng phó', 'Phân tích lại xác suất của rủi ro này', 'Tìm nhà cung cấp mới ngay lập tức', 'Xin nhà tài trợ thêm hai tuần cho tiến độ chung của dự án'], 'Đã chắc chắn xảy ra thì không còn là rủi ro. Kế hoạch đã có sẵn thì dùng nó trước.'],
    ['be4', 'Trong họp hằng ngày có ba trở ngại được nêu. Nên xử lý cái nào trước?', ['Cái ảnh hưởng nhiều nhất tới mục tiêu vòng lặp', 'Cái được nêu ra đầu tiên', 'Cái dễ xử lý nhất', 'Cái của người có chức vụ cao nhất trong cuộc họp'], 'Xếp ưu tiên theo tác động. Việc dễ có thể làm xen nhưng không phải tiêu chí.'],
    ['be4', 'Lần thứ tư trong hai tháng, môi trường thử nghiệm bị sập. Cách tiếp cận tốt nhất?', ['Tìm nguyên nhân gốc và xử lý dứt điểm', 'Khởi động lại nhanh như các lần trước', 'Thêm hai ngày dự phòng vào mỗi vòng lặp', 'Báo với khách hàng rằng hệ thống không ổn định'], 'Lặp lại là dấu hiệu chỉ mới chữa triệu chứng.'],
    ['be4', 'Một vấn đề cần phòng mua sắm phối hợp nhưng hai tuần nay chưa có tiến triển. Nên làm gì?', ['Làm việc với phòng mua sắm, thống nhất người phụ trách và hạn', 'Ghi chú "đang chờ" trong issue log rồi làm việc khác', 'Tự mua hàng bằng tiền của dự án cho nhanh gọn hơn', 'Đóng vấn đề vì nó nằm ngoài quyền kiểm soát của nhóm dự án hiện tại'], 'Vấn đề cần có người phụ trách và hạn rõ ràng. Nếu vẫn tắc thì mới đưa lên cấp cao hơn.'],
    ['be4', 'Thông tin nào nên có trong issue log? (Chọn 3)', ['Người phụ trách', 'Mức ưu tiên', 'Hạn xử lý', 'Xác suất xảy ra', 'Lương của người phụ trách'], 'Xác suất thuộc risk register, vì vấn đề thì đã xảy ra rồi.', { m: 3 }]
  ]
});

L('pmp-21', {
  t: 'Rủi ro 1: nhận diện và phân tích',
  g: ['Viết được một câu rủi ro đủ ba phần', 'Xếp ưu tiên bằng ma trận xác suất – tác động'],
  k: [
    ['p', 'Rủi ro là sự kiện <b>chưa chắc chắn</b>, nếu xảy ra sẽ tác động <b>tốt hoặc xấu</b>. Xấu là threat, tốt là opportunity.'],
    ['read', 'Vì <b>[nguyên nhân]</b>, có thể <b>[sự kiện]</b>, dẫn tới <b>[tác động]</b>. Ví dụ: Vì kho chỉ có một nhà cung cấp, có thể hàng về trễ, dẫn tới chậm bàn giao hai tuần.'],
    ['fig', '<svg viewBox="0 0 400 214" role="img" aria-label="Ma trận xác suất nhân tác động: góc trên phải là rủi ro cao nhất"><g font-size="12.5" text-anchor="middle"><g fill="var(--pmp)"><rect x="96" y="14" width="96" height="48" opacity=".3"/><rect x="194" y="14" width="96" height="48" opacity=".65"/><rect x="292" y="14" width="96" height="48"/><rect x="96" y="64" width="96" height="48" opacity=".12"/><rect x="194" y="64" width="96" height="48" opacity=".3"/><rect x="292" y="64" width="96" height="48" opacity=".65"/><rect x="96" y="114" width="96" height="48" opacity=".06"/><rect x="194" y="114" width="96" height="48" opacity=".12"/><rect x="292" y="114" width="96" height="48" opacity=".3"/></g><g font-weight="700"><text x="144" y="43">Vừa</text><text x="340" y="143">Vừa</text><text x="242" y="93">Vừa</text><text x="144" y="143">Thấp</text><text x="144" y="93">Thấp</text><text x="242" y="143">Thấp</text><text x="242" y="43">Cao</text><text x="340" y="93">Cao</text><text x="340" y="43" style="fill:var(--card)">Rất cao</text></g><text x="144" y="182">nhỏ</text><text x="242" y="182">vừa</text><text x="340" y="182">lớn</text><text x="242" y="204" font-weight="700">Tác động</text><g text-anchor="end"><text x="88" y="43">cao</text><text x="88" y="93">vừa</text><text x="88" y="143">thấp</text></g><text x="4" y="93" text-anchor="start" font-weight="700">Xác suất</text></g></svg>', 'Điểm rủi ro = xác suất × tác động. Rủi ro thấp đưa vào watch list.'],
    ['terms', [
      ['risk register', 'sổ rủi ro', 'Mô tả, xác suất, tác động, người phụ trách, cách ứng phó.'],
      ['qualitative analysis', 'phân tích định tính', 'Xếp ưu tiên nhanh theo xác suất và tác động.'],
      ['quantitative analysis', 'phân tích định lượng', 'Tính bằng số: EMV, mô phỏng Monte Carlo.'],
      ['watch list', 'danh sách theo dõi', 'Rủi ro thấp, chỉ xem lại định kỳ.']]]
  ],
  q: [
    ['be5', 'Câu nào mô tả rủi ro đúng nhất?', ['Vì chỉ có một máy hàn, máy hỏng có thể làm chậm lắp đặt một tuần', 'Máy hàn đã hỏng từ hôm qua nên việc lắp đặt phải dừng lại', 'Dự án có nhiều rủi ro về thiết bị cần được chú ý sớm', 'Cần mua thêm một máy hàn dự phòng trước cuối tháng này'], 'Có đủ nguyên nhân, sự kiện chưa chắc xảy ra và tác động. Máy đã hỏng là vấn đề đã xảy ra; “nhiều rủi ro về thiết bị” quá chung; mua thêm máy là hành động ứng phó.'],
    ['be5', 'Bốn rủi ro có xác suất và tác động (thang 10): A 30% và 8, B 70% và 5, C 90% và 2, D 10% và 10. Rủi ro nào ưu tiên cao nhất?', ['B', 'A', 'C', 'D'], 'A = 2,4; B = 3,5; C = 1,8; D = 1,0. Không chọn theo riêng xác suất hay riêng tác động.'],
    ['be5', 'Rủi ro luôn là điều xấu cho dự án.', 'S', 'Rủi ro có thể là cơ hội, ví dụ tỷ giá đổi theo hướng có lợi. Cơ hội cũng cần kế hoạch để tận dụng.'],
    ['be5', 'Nên làm gì với rủi ro có điểm thấp?', ['Đưa vào watch list và xem lại định kỳ', 'Xóa khỏi risk register cho gọn', 'Lập kế hoạch ứng phó chi tiết như mọi rủi ro khác', 'Chuyển cho nhà thầu chịu trách nhiệm'], 'Rủi ro có thể thay đổi theo thời gian, nên không xóa mà cũng không tốn sức quá mức.'],
    ['be5', 'Kỹ thuật nào giúp nhận diện rủi ro? (Chọn 2)', ['Họp động não với chuyên gia', 'Xem lại bài học từ dự án tương tự', 'Tính earned value', 'Ký biên bản nghiệm thu', 'San bằng nguồn lực'], 'Earned value đo hiệu suất, nghiệm thu thuộc phạm vi, san bằng nguồn lực thuộc tiến độ.', { m: 2 }]
  ]
});

L('pmp-22', {
  t: 'Rủi ro 2: ứng phó, EMV, dự phòng',
  g: ['Gọi đúng tên chiến lược ứng phó', 'Tính được giá trị tiền kỳ vọng (EMV)'],
  k: [
    ['table', ['Với đe dọa', 'Với cơ hội', 'Ý chung'], [
      ['Escalate', 'Escalate', 'Vượt quyền dự án, chuyển lên trên'],
      ['Avoid', 'Exploit', 'Làm cho chắc chắn không / chắc chắn có xảy ra'],
      ['Transfer', 'Share', 'Đưa cho hoặc chia với bên thứ ba'],
      ['Mitigate', 'Enhance', 'Giảm / tăng xác suất hoặc tác động'],
      ['Accept', 'Accept', 'Chấp nhận, có thể kèm quỹ dự phòng']]],
    ['p', '<b>EMV = xác suất × tác động bằng tiền</b>. Đe dọa mang dấu âm, cơ hội mang dấu dương. Cộng lại để ước tính mức dự phòng; con số cuối còn tùy mức rủi ro mà tổ chức chấp nhận.'],
    ['cmp', ['Contingency reserve', ['Cho rủi ro <b>đã biết</b>', 'Nằm trong cost baseline', 'Quản lý dự án dùng']], ['Management reserve', ['Cho rủi ro <b>chưa biết</b>', 'Nằm ngoài cost baseline', 'Phải xin lãnh đạo duyệt']]],
    ['terms', [
      ['EMV', 'giá trị tiền kỳ vọng', 'Xác suất nhân với tác động bằng tiền.'],
      ['residual risk', 'rủi ro còn lại', 'Phần còn sau khi đã ứng phó.'],
      ['secondary risk', 'rủi ro thứ cấp', 'Rủi ro mới sinh ra do chính cách ứng phó.'],
      ['contingency reserve', 'dự phòng cho rủi ro đã biết', 'Thuộc cost baseline.']]]
  ],
  q: [
    ['be5', 'Rủi ro X: 20% khả năng mất 50 triệu. Cơ hội Y: 30% khả năng lợi 20 triệu. EMV tổng là bao nhiêu?', ['−4 triệu', '−30 triệu', '+16 triệu', '−16 triệu'], 'X: 0,2 × (−50) = −10. Y: 0,3 × 20 = +6. Tổng −4 triệu.'],
    ['be5', 'Dự án mua bảo hiểm cho lô hàng vận chuyển qua vùng bão. Đây là chiến lược nào?', ['Transfer', 'Avoid', 'Mitigate', 'Accept'], 'Hậu quả tài chính được chuyển cho công ty bảo hiểm. Rủi ro bão vẫn còn đó.'],
    ['be5', 'Nhóm đổi thiết kế để không phải dùng vật liệu chưa kiểm chứng nữa. Đây là chiến lược nào?', ['Avoid', 'Transfer', 'Mitigate', 'Escalate'], 'Nguyên nhân bị loại bỏ hẳn nên rủi ro không thể xảy ra. Mitigate chỉ làm giảm.'],
    ['be5', 'Tự làm: 70 triệu, 50% khả năng phải sửa thêm 60 triệu. Mua ngoài: 100 triệu, 20% khả năng phải sửa thêm 60 triệu. Theo EMV nên chọn gì?', ['Tự làm, chi phí kỳ vọng 100 triệu', 'Mua ngoài, chi phí kỳ vọng 112 triệu', 'Tự làm, chi phí kỳ vọng 130 triệu', 'Mua ngoài, chi phí kỳ vọng 100 triệu'], 'Tự làm: 70 + 0,5×60 = 100. Mua ngoài: 100 + 0,2×60 = 112. Chọn chi phí kỳ vọng thấp hơn.'],
    ['be5', 'Một sự cố không ai lường tới làm phát sinh thêm việc trong phạm vi dự án và cần thêm tiền. Nguồn nào phù hợp?', ['Management reserve, sau khi được lãnh đạo duyệt', 'Contingency reserve, quản lý dự án tự dùng', 'Ngân sách của dự án khác còn dư', 'Lợi nhuận dự kiến của năm sau'], 'Rủi ro chưa biết thuộc management reserve, nằm ngoài cost baseline nên phải xin duyệt.'],
    ['be5', 'Thuê thêm nhà cung cấp dự phòng để tránh thiếu hàng, nhưng nảy sinh nguy cơ hai nguồn hàng không đồng nhất. Nguy cơ mới này gọi là gì?', ['Secondary risk', 'Residual risk', 'Issue', 'Opportunity'], 'Nó sinh ra trực tiếp từ cách ứng phó. Residual risk là phần còn lại của rủi ro ban đầu.']
  ]
});

L('pmp-23', {
  t: 'Rủi ro 3: theo dõi và rủi ro trong agile',
  g: ['Biết việc cần làm khi rủi ro thay đổi', 'Đưa rủi ro vào backlog và vòng lặp'],
  k: [
    ['ul', ['<b>Risk review</b>: xem lại định kỳ, có rủi ro mới không, rủi ro cũ còn không.', '<b>Risk audit</b>: kiểm tra quy trình quản lý rủi ro có hiệu quả không.', '<b>Trigger</b>: dấu hiệu báo rủi ro sắp xảy ra, để kích hoạt kế hoạch.', '<b>Workaround</b>: ứng phó tức thời cho sự cố chưa có kế hoạch.']],
    ['table', ['Trong agile', 'Dùng để'], [
      ['Spike', 'Vòng nghiên cứu ngắn để giảm điều chưa biết về kỹ thuật'],
      ['Risk-adjusted backlog', 'Đưa việc giảm rủi ro lên sớm, xen với việc tạo giá trị'],
      ['Risk burndown chart', 'Theo dõi tổng mức rủi ro giảm dần qua vòng lặp'],
      ['Demo thường xuyên', 'Giảm rủi ro làm sai nhu cầu']]],
    ['p', 'ECO nêu rõ hai nhóm cần chú ý: <b>rủi ro bảo mật</b> (ví dụ hệ thống yếu) và <b>rủi ro bền vững</b> (môi trường, xã hội). Hãy ghi chúng vào risk register như mọi rủi ro khác.'],
    ['terms', [
      ['spike', 'thử nghiệm ngắn có giới hạn thời gian', 'Đổi một ít thời gian lấy hiểu biết.'],
      ['workaround', 'cách chữa cháy', 'Ứng phó không có trong kế hoạch.'],
      ['risk owner', 'người phụ trách rủi ro', 'Theo dõi rủi ro và bảo đảm biện pháp ứng phó được thực hiện; có thể giao hành động cụ thể cho người khác.']]]
  ],
  q: [
    ['be5', 'Nhóm agile chưa chắc một thư viện mới có chịu được tải lớn không. Nên làm gì trước khi cam kết dùng nó?', ['Làm một spike để thử tải', 'Dùng luôn rồi sửa nếu có lỗi', 'Chờ nhà sản xuất ra bản mới', 'Bỏ tính năng cần tới thư viện đó'], 'Spike là vòng thử ngắn, có giới hạn thời gian, để giảm điều chưa biết.'],
    ['be5', 'Dấu hiệu báo trước của một rủi ro vừa xuất hiện. Quản lý dự án nên làm gì?', ['Báo risk owner để chuẩn bị thực hiện kế hoạch ứng phó', 'Chờ rủi ro thật sự xảy ra rồi mới có hành động', 'Lập một kế hoạch ứng phó mới từ đầu cho chắc chắn', 'Xóa rủi ro khỏi sổ vì nó sắp trở thành vấn đề'], 'Trigger tồn tại để hành động kịp lúc. Kế hoạch đã có thì dùng.'],
    ['be5', 'Sắp xếp backlog thế nào để giảm rủi ro sớm nhất?', ['Đưa hạng mục giá trị cao và rủi ro cao lên trước', 'Làm hết hạng mục dễ trước để lấy đà', 'Để hạng mục rủi ro cao vào vòng lặp cuối cho chắc chắn', 'Sắp theo thứ tự yêu cầu được gửi đến'], 'Làm sớm phần khó thì còn thời gian đổi hướng. Để cuối là lúc thay đổi đắt nhất.'],
    ['be5', 'Kiểm tra bảo mật phát hiện máy chủ thử nghiệm đang dùng mật khẩu mặc định. Dự án chưa bị ảnh hưởng gì. Nên làm gì?', ['Ghi nhận, đánh giá nguy cơ và cho khắc phục ngay', 'Bỏ qua vì đó chỉ là máy chủ thử nghiệm', 'Ghi vào bài học kinh nghiệm để dự án sau tránh lặp lại', 'Chờ phòng công nghệ thông tin tự phát hiện'], 'Mật khẩu mặc định là điểm yếu có thật, phải sửa ngay. Việc bị kẻ xấu truy cập là rủi ro, ghi vào risk register để đánh giá.'],
    ['be5', 'Một sự cố chưa từng được dự tính xảy ra, nhóm nghĩ ngay cách tạm để công việc không dừng. Cách đó gọi là gì?', ['Workaround', 'Contingency plan', 'Risk audit', 'Mitigation'], 'Contingency plan được lập sẵn. Workaround là ứng biến khi chưa có kế hoạch.']
  ]
});

L('pmp-24', {
  t: 'Cải tiến liên tục',
  g: ['Áp dụng vòng PDCA', 'Biến bài học thành thay đổi thật trong tổ chức'],
  k: [
    ['flow', ['Plan<small>chọn điều cần cải tiến</small>', 'Do<small>thử ở quy mô nhỏ</small>', 'Check<small>đo kết quả</small>', 'Act<small>nhân rộng hoặc sửa</small>']],
    ['ul', ['Bài học chỉ có ích khi có <b>hành động, người phụ trách, hạn</b>.', 'Kết quả chuyển thành cập nhật <b>OPA</b>: mẫu biểu, quy trình, danh sách kiểm tra.', 'Agile làm việc này ở retrospective mỗi vòng lặp; predictive nên làm ở cuối mỗi giai đoạn, không đợi cuối dự án.']],
    ['table', ['Công cụ', 'Dùng khi'], [['Retrospective', 'Nhìn lại cách làm việc của nhóm'], ['Value stream mapping', 'Tìm chỗ chờ đợi, lãng phí trong quy trình'], ['Pareto', 'Tìm 20% nguyên nhân gây 80% lỗi'], ['Kaizen', 'Cải tiến nhỏ, đều đặn, ai cũng tham gia']]],
    ['terms', [
      ['PDCA', 'vòng lập kế hoạch – làm – kiểm tra – điều chỉnh', 'Nền của cải tiến liên tục.'],
      ['kaizen', 'cải tiến từng chút', 'Thay đổi nhỏ, liên tục.'],
      ['OPA update', 'cập nhật tài sản quy trình', 'Đưa bài học vào tài liệu chung của tổ chức.']]]
  ],
  q: [
    ['be6', 'Ba retrospective liên tiếp đều nêu cùng một vấn đề mà không có gì thay đổi. Nên làm gì?', ['Chọn một cải tiến cụ thể, giao người làm và kiểm tra ở lần sau', 'Đổi sang hình thức retrospective vui hơn để nhóm có hứng', 'Ngừng làm retrospective vì đã rõ là không có tác dụng', 'Ghi lại vấn đề kỹ hơn để làm tài liệu cho dự án khác'], 'Thiếu ở đây là hành động có chủ. Đổi hình thức hay ghi kỹ hơn không tạo ra thay đổi.'],
    ['be6', 'Nhóm tìm được cách rút ngắn kiểm thử từ 5 ngày còn 2 ngày. Làm gì để cả tổ chức có lợi?', ['Cập nhật vào quy trình chung và chia sẻ với các nhóm khác', 'Giữ làm lợi thế riêng của nhóm trong kỳ đánh giá cuối năm nay', 'Nhắc tới trong buổi tiệc chia tay cuối dự án', 'Yêu cầu các nhóm khác làm theo ngay lập tức'], 'Đưa vào OPA để dùng lại. Các nhóm khác cần được thử và điều chỉnh, không nên ép.'],
    ['be6', 'Theo PDCA, sau khi thử một cách làm mới trong hai tuần thì nên làm gì?', ['Đo kết quả và so với mục tiêu ban đầu', 'Áp dụng ngay cho toàn công ty để kịp quý này', 'Chuyển sang thử một cách khác', 'Viết thành quy định bắt buộc'], 'Sau Do là Check. Nhân rộng thuộc bước Act, sau khi đã có số liệu.'],
    ['be6', 'Nhóm muốn biết thời gian bị lãng phí ở đâu từ lúc nhận yêu cầu đến lúc bàn giao. Công cụ nào hợp nhất?', ['Value stream mapping', 'Biểu đồ Gantt', 'Ma trận RACI', 'Lưới quyền lực – quan tâm'], 'Value stream mapping vẽ cả thời gian làm lẫn thời gian chờ của từng bước.'],
    ['be6', 'Trong dự án predictive kéo dài hai năm, khi nào nên họp rút kinh nghiệm?', ['Cuối mỗi giai đoạn và khi có sự việc đáng chú ý', 'Một lần duy nhất khi đóng dự án', 'Chỉ khi dự án vượt ngân sách', 'Chỉ khi có quản lý dự án mới và cần bàn giao công việc'], 'Rút kinh nghiệm sớm thì còn dùng được cho phần sau của chính dự án.']
  ]
});

L('pmp-25', {
  t: 'Hỗ trợ thay đổi trong tổ chức',
  g: ['Phân biệt quản lý thay đổi dự án và thay đổi tổ chức', 'Dùng ADKAR để tìm chỗ đang kẹt'],
  k: [
    ['cmp', ['Kiểm soát thay đổi (change control)', ['Đổi phạm vi, tiến độ, chi phí và những gì đã duyệt', 'Qua người có thẩm quyền, thường là CCB']], ['Quản lý thay đổi tổ chức', ['Đổi thói quen, cách làm của con người', 'Qua truyền thông, đào tạo, đồng hành']]],
    ['table', ['ADKAR', 'Câu hỏi', 'Nếu thiếu thì'], [
      ['Awareness', 'Họ biết vì sao phải đổi chưa?', 'Truyền đạt lý do'],
      ['Desire', 'Họ có muốn đổi không?', 'Tìm lợi ích với họ, xử lý lo ngại'],
      ['Knowledge', 'Họ biết cách đổi chưa?', 'Đào tạo'],
      ['Ability', 'Họ làm được chưa?', 'Thực hành, kèm cặp'],
      ['Reinforcement', 'Có gì giữ thay đổi không?', 'Ghi nhận, đo lường']]],
    ['p', 'Trước khi đưa thay đổi vào, đánh giá <b>văn hóa tổ chức</b>: mức chấp nhận rủi ro, cách ra quyết định, trải nghiệm với các thay đổi trước đó.'],
    ['terms', [
      ['ADKAR', 'mô hình 5 bước thay đổi ở từng người', 'Awareness, Desire, Knowledge, Ability, Reinforcement.'],
      ['resistance', 'sự kháng cự', 'Thường đến từ lo ngại chưa được lắng nghe.'],
      ['change readiness', 'mức sẵn sàng thay đổi', 'Đánh giá trước khi triển khai.']]]
  ],
  q: [
    ['be7', 'Nhân viên hiểu vì sao phải đổi hệ thống và đã dùng thử thành thạo, nhưng vẫn dùng bảng tính cũ. Họ nói "tôi không muốn đổi". Theo ADKAR, đang kẹt ở đâu?', ['Desire', 'Knowledge', 'Ability', 'Reinforcement'], 'Họ biết cách dùng nhưng không muốn. Đào tạo thêm không giải quyết được, cần cho thấy lợi ích và xử lý lo ngại.'],
    ['be7', 'Dự án của bạn sẽ gộp hai phòng ban. Trước khi lập kế hoạch triển khai nên làm gì?', ['Đánh giá văn hóa và mức sẵn sàng của hai phòng', 'Công bố sơ đồ tổ chức mới ngay hôm nay', 'Tổ chức đào tạo phần mềm chung cho cả hai', 'Chờ hai trưởng phòng tự thống nhất cách làm'], 'Hiểu văn hóa trước rồi mới chọn cách triển khai phù hợp.'],
    ['be7', 'Công ty tái cơ cấu giữa chừng, hai người quan trọng của dự án bị chuyển bộ phận. Việc đầu tiên?', ['Đánh giá tác động lên dự án và các phương án', 'Từ chối cho hai người đó chuyển đi', 'Đề nghị đóng dự án', 'Giữ nguyên kế hoạch và làm thêm giờ để bù lại'], 'ECO: đánh giá tác động của thay đổi tổ chức và xác định hành động cần làm.'],
    ['be7', 'Cách nào giúp thay đổi được duy trì sau khi dự án kết thúc? (Chọn 2)', ['Đo mức sử dụng và ghi nhận người làm tốt', 'Đưa cách làm mới vào quy trình chính thức', 'Xóa hết tài liệu về cách làm cũ và không nhắc lại', 'Kết thúc hỗ trợ ngay ngày đầu để mọi người tự lập', 'Giảm lương những người chậm thích nghi'], 'Đó là phần Reinforcement. Cắt hỗ trợ sớm hoặc phạt dễ làm người ta quay lại cách cũ.', { m: 2 }],
    ['be7', 'Một trưởng nhóm kỳ cựu công khai phản đối quy trình mới. Cách tiếp cận đầu tiên phù hợp?', ['Lắng nghe lo ngại và mời tham gia thử nghiệm', 'Loại người đó khỏi mọi cuộc họp về quy trình mới', 'Nhờ giám đốc yêu cầu người đó phải ủng hộ', 'Triển khai nhanh để người đó không kịp phản đối'], 'Người phản đối thường nhìn ra vấn đề thật. Cho họ tham gia giúp quy trình tốt hơn và giảm kháng cự.']
  ]
});

L('pmp-26', {
  t: 'Biến động bên ngoài',
  g: ['Quét môi trường bằng PESTLE', 'Đưa tác động bên ngoài vào phạm vi hoặc backlog'],
  k: [
    ['table', ['PESTLE', 'Ví dụ ảnh hưởng tới dự án'], [
      ['Political – chính trị', 'Thuế nhập khẩu tăng làm đội giá linh kiện'], ['Economic – kinh tế', 'Lãi suất, tỷ giá thay đổi'], ['Social – xã hội', 'Khách hàng chuyển sang mua trên điện thoại'],
      ['Technological – công nghệ', 'Công nghệ AI làm một tính năng lỗi thời'], ['Legal – pháp lý', 'Quy định mới về dữ liệu'], ['Environmental – môi trường', 'Yêu cầu báo cáo phát thải']]],
    ['flow', ['Theo dõi liên tục', 'Đánh giá, xếp ưu tiên tác động', 'Đề xuất chỉnh phạm vi / backlog', 'Xem lại định kỳ']],
    ['p', 'Biến động bên ngoài có thể làm business case <b>không còn đúng</b>. Khi đó câu hỏi đầu tiên là "dự án này còn đáng làm không?", trước khi hỏi "làm thế nào cho kịp?".'],
    ['terms', [
      ['PESTLE', 'khung quét môi trường 6 yếu tố', 'Chính trị, kinh tế, xã hội, công nghệ, pháp lý, môi trường.'],
      ['SWOT', 'điểm mạnh, yếu, cơ hội, đe dọa', 'Kết hợp yếu tố trong và ngoài.'],
      ['business case', 'luận chứng kinh doanh', 'Lý do đầu tư. Xem lại khi bối cảnh đổi.']]]
  ],
  q: [
    ['be8', 'Đối thủ vừa tung sản phẩm tương tự với giá thấp hơn, trong khi dự án của bạn còn sáu tháng. Nên làm gì trước?', ['Cùng nhà tài trợ xem lại business case và phạm vi', 'Tăng tốc để phát hành sớm hơn bằng mọi giá', 'Tiếp tục theo kế hoạch đã được phê duyệt', 'Giảm giá bán dự kiến để cạnh tranh với đối thủ'], 'Bối cảnh đổi thì kiểm tra xem dự án còn đáng giá và nên điều chỉnh ra sao. Tăng tốc theo hướng cũ có thể là lãng phí.'],
    ['be8', 'Quy định mới buộc sản phẩm có thêm tính năng cho người khuyết tật. Dự án agile. Xử lý thế nào?', ['Đưa vào backlog và product owner xếp ưu tiên cao', 'Lập yêu cầu thay đổi gửi ban kiểm soát thay đổi', 'Để dành cho phiên bản sau khi có thời gian', 'Yêu cầu nhóm làm thêm ngoài giờ trong vòng lặp này'], 'Trong agile, tác động bên ngoài đi vào backlog. Vì là bắt buộc nên cần thứ tự cao.'],
    ['be8', 'Tỷ giá tăng 8% làm chi phí thiết bị nhập khẩu đội lên. Yếu tố này thuộc nhóm nào trong PESTLE?', ['Economic', 'Political', 'Technological', 'Social'], 'Tỷ giá, lãi suất, lạm phát thuộc Economic.'],
    ['be8', 'Khi nào nên xem xét biến động bên ngoài?', ['Liên tục trong suốt dự án', 'Chỉ khi lập business case', 'Khi báo chí đưa tin lớn', 'Một lần ở giữa dự án'], 'ECO dùng từ "continually review the external business environment".'],
    ['be8', 'Một công nghệ mới giúp bỏ hẳn 30% phạm vi mà vẫn giữ nguyên lợi ích. Dự án predictive. Bước hợp lý nhất?', ['Đánh giá tác động và đề xuất thay đổi theo quy trình', 'Bỏ 30% phạm vi ngay để tiết kiệm chi phí', 'Bỏ qua, vì phạm vi đã được phê duyệt từ trước và không thể sửa', 'Để công nghệ này cho dự án kế tiếp dùng thử'], 'Đây là cơ hội từ bên ngoài. Trong predictive, thay đổi phạm vi đi qua kiểm soát thay đổi.']
  ]
});

L('pmp-27', {
  t: 'Kiểm tra 3: Business Environment', mode: 'test', lim: 18, pick: 5,
  g: ['Đạt từ 75% ở miền chiếm 26% đề', 'Phân biệt rủi ro, vấn đề và thay đổi'],
  k: [['tip', 'Xác định trước: chuyện này <b>chưa xảy ra</b> (rủi ro), <b>đã xảy ra</b> (vấn đề), hay là <b>ai đó muốn khác đi</b> (thay đổi)? Mỗi loại có một quy trình riêng.']],
  q: [
    ['be5', 'Đang xây cầu, dự báo nói có thể mưa lớn trong hai tuần tới. Đây là gì?', ['Rủi ro', 'Vấn đề', 'Yêu cầu thay đổi', 'Bài học kinh nghiệm'], 'Chưa chắc xảy ra nên là rủi ro, cần xem lại xác suất và kế hoạch ứng phó.'],
    ['be1', 'Hai giám đốc đưa ra hai chỉ đạo trái nhau cho dự án. Tài liệu nào nên xem đầu tiên?', ['Quy định quản trị và quy trình chuyển vấn đề lên cấp trên', 'WBS và WBS dictionary đã được nhà tài trợ phê duyệt của dự án', 'Risk register mới nhất', 'Kế hoạch quản lý chất lượng'], 'Governance xác định ai có quyền quyết điều gì và khi bất đồng thì đưa lên đâu.'],
    ['be3', 'Khách hàng hài lòng và đề nghị đổi màu giao diện, dự án predictive, việc rất nhỏ. Cách xử lý đúng?', ['Ghi nhận và đưa qua quy trình thay đổi đã định', 'Làm luôn vì việc quá nhỏ', 'Từ chối vì phạm vi đã chốt', 'Đợi tích đủ mười thay đổi nhỏ rồi mới trình một lần'], 'Nhỏ hay lớn đều qua quy trình. Kế hoạch thay đổi có thể cho quản lý dự án tự duyệt mức nhỏ.'],
    ['be4', 'Một vấn đề đã đóng tháng trước nay quay lại nặng hơn. Điều gì có thể đã bị bỏ qua?', ['Xác minh cách xử lý có thật sự hiệu quả', 'Báo cáo vấn đề cho nhà tài trợ ngay từ đầu', 'Mua bảo hiểm cho vấn đề', 'Lập lại điều lệ dự án'], 'Đóng vấn đề cần kiểm tra lại, và cần xử lý nguyên nhân gốc.'],
    ['be2', 'Đoàn kiểm tra sẽ đến sau hai ngày. Nhóm đề nghị ký lùi ngày các biểu mẫu an toàn còn thiếu. Bạn nên làm gì?', ['Không ký lùi; báo đúng thực trạng và khắc phục', 'Ký lùi, vì công việc thực tế đã được làm đầy đủ', 'Ký lùi một nửa, phần còn lại để trống', 'Xin hoãn kiểm tra mà không nêu lý do'], 'Ký lùi ngày là làm sai lệch hồ sơ. Minh bạch và kế hoạch khắc phục mới là hướng đúng.'],
    ['be5', 'Hợp tác với một công ty khác để cùng khai thác cơ hội mà một mình không đủ sức. Đây là chiến lược nào?', ['Share', 'Exploit', 'Enhance', 'Transfer'], 'Chia sẻ cơ hội với bên có khả năng tốt hơn là share. Transfer dành cho đe dọa.'],
    ['be7', 'Người dùng than phiền không ai giải thích vì sao phải đổi hệ thống. Thiếu bước nào của ADKAR?', ['Awareness', 'Knowledge', 'Ability', 'Reinforcement'], 'Awareness là biết lý do cần thay đổi. Nên làm trước cả đào tạo.'],
    ['be6', 'Phân tích 200 lỗi cho thấy hai nguyên nhân gây ra 80% số lỗi. Nên làm gì?', ['Tập trung xử lý hai nguyên nhân đó trước', 'Chia đều công sức cho mọi nguyên nhân', 'Xử lý nguyên nhân hiếm gặp nhất trước', 'Tăng số người kiểm tra ở khâu cuối'], 'Nguyên lý Pareto: ưu tiên nhóm nhỏ nguyên nhân tạo ra phần lớn tác động.'],
    ['be8', 'Chính phủ công bố hỗ trợ tài chính cho sản phẩm tiết kiệm năng lượng. Dự án của bạn có thể đủ điều kiện nếu chỉnh thiết kế. Đây là gì và nên làm gì?', ['Một cơ hội; đánh giá lợi ích và tác động của việc chỉnh', 'Một vấn đề; ghi vào issue log và giao người xử lý', 'Một đe dọa; tìm cách tránh để giữ đúng tiến độ', 'Không liên quan; phạm vi đã được phê duyệt'], 'Biến động bên ngoài có lợi là opportunity. Đánh giá trước rồi mới đề xuất thay đổi.'],
    ['be1', 'Thước đo thành công nào gắn với giá trị kinh doanh nhất?', ['Thời gian giao hàng cho khách giảm 25% sau sáu tháng', 'Hoàn thành 100% số cuộc họp theo kế hoạch đã lập', 'Nộp đủ báo cáo tuần cho PMO trong suốt dự án', 'Số trang tài liệu bàn giao tăng so với dự án trước'], 'Ba chỉ số còn lại đo hoạt động, không đo kết quả mang lại.']
  ]
});
