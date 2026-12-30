/* Thông tin 4 tuyến học: mục tiêu, chặng, mốc việc, cấu trúc đề, dạng câu hỏi.
   Nội dung từng bài nằm trong data/<tuyến>/*.js. */

window.TAGS = {
  // JLPT N1
  kanji:  { t: 'n1', g: 'Từ vựng', n: '漢字読み', d: 'Cách đọc kanji' },
  context:{ t: 'n1', g: 'Từ vựng', n: '文脈規定', d: 'Chọn từ theo ngữ cảnh' },
  para:   { t: 'n1', g: 'Từ vựng', n: '言い換え類義', d: 'Từ đồng nghĩa' },
  usage:  { t: 'n1', g: 'Từ vựng', n: '用法', d: 'Cách dùng từ' },
  form:   { t: 'n1', g: 'Ngữ pháp', n: '文法形式の判断', d: 'Chọn dạng ngữ pháp' },
  star:   { t: 'n1', g: 'Ngữ pháp', n: '文の組み立て', d: 'Sắp xếp câu (★)' },
  cloze:  { t: 'n1', g: 'Ngữ pháp', n: '文章の文法', d: 'Ngữ pháp trong đoạn văn' },
  rshort: { t: 'n1', g: 'Đọc hiểu', n: '内容理解（短文）', d: 'Đoạn ngắn' },
  rmid:   { t: 'n1', g: 'Đọc hiểu', n: '内容理解（中文）', d: 'Đoạn vừa' },
  rlong:  { t: 'n1', g: 'Đọc hiểu', n: '内容理解（長文）', d: 'Bài dài' },
  rinteg: { t: 'n1', g: 'Đọc hiểu', n: '統合理解', d: 'So sánh hai bài A/B' },
  rclaim: { t: 'n1', g: 'Đọc hiểu', n: '主張理解', d: 'Nắm chủ trương tác giả' },
  rinfo:  { t: 'n1', g: 'Đọc hiểu', n: '情報検索', d: 'Tìm thông tin' },
  ltask:  { t: 'n1', g: 'Nghe hiểu', n: '課題理解', d: 'Nghe xem phải làm gì' },
  lpoint: { t: 'n1', g: 'Nghe hiểu', n: 'ポイント理解', d: 'Nghe điểm mấu chốt' },
  lgist:  { t: 'n1', g: 'Nghe hiểu', n: '概要理解', d: 'Nghe ý chính' },
  quick:  { t: 'n1', g: 'Nghe hiểu', n: '即時応答', d: 'Phản xạ câu ngắn' },
  linteg: { t: 'n1', g: 'Nghe hiểu', n: '統合理解（聴解）', d: 'Nghe và tổng hợp' },

  // PMP: 26 nhiệm vụ của đề cương 2026
  pe0: { t: 'pmp', g: 'Nền tảng', n: 'Nền tảng', d: 'Nguyên tắc, miền hiệu suất, tư duy làm bài' },
  pe1: { t: 'pmp', g: 'People', n: 'Common vision', d: 'Xây dựng tầm nhìn chung' },
  pe2: { t: 'pmp', g: 'People', n: 'Manage conflicts', d: 'Quản lý xung đột' },
  pe3: { t: 'pmp', g: 'People', n: 'Lead the team', d: 'Lãnh đạo nhóm' },
  pe4: { t: 'pmp', g: 'People', n: 'Engage stakeholders', d: 'Gắn kết các bên liên quan' },
  pe5: { t: 'pmp', g: 'People', n: 'Align & manage expectations', d: 'Thống nhất và quản lý kỳ vọng (nhiệm vụ 5 và 6)' },
  pe7: { t: 'pmp', g: 'People', n: 'Knowledge transfer', d: 'Chuyển giao tri thức' },
  pe8: { t: 'pmp', g: 'People', n: 'Communication', d: 'Truyền thông' },
  pr1: { t: 'pmp', g: 'Process', n: 'Integrated plan', d: 'Kế hoạch tích hợp, chọn cách tiếp cận' },
  pr2: { t: 'pmp', g: 'Process', n: 'Scope', d: 'Phạm vi' },
  pr3: { t: 'pmp', g: 'Process', n: 'Value-based delivery', d: 'Bàn giao theo giá trị' },
  pr4: { t: 'pmp', g: 'Process', n: 'Resources', d: 'Nguồn lực' },
  pr5: { t: 'pmp', g: 'Process', n: 'Procurement', d: 'Mua sắm' },
  pr6: { t: 'pmp', g: 'Process', n: 'Finance', d: 'Tài chính, EVM' },
  pr7: { t: 'pmp', g: 'Process', n: 'Quality', d: 'Chất lượng' },
  pr8: { t: 'pmp', g: 'Process', n: 'Schedule', d: 'Tiến độ' },
  pr9: { t: 'pmp', g: 'Process', n: 'Project status', d: 'Đánh giá trạng thái' },
  pr10:{ t: 'pmp', g: 'Process', n: 'Closure', d: 'Kết thúc dự án' },
  be1: { t: 'pmp', g: 'Business Environment', n: 'Governance', d: 'Quản trị dự án' },
  be2: { t: 'pmp', g: 'Business Environment', n: 'Compliance', d: 'Tuân thủ' },
  be3: { t: 'pmp', g: 'Business Environment', n: 'Changes', d: 'Kiểm soát thay đổi' },
  be4: { t: 'pmp', g: 'Business Environment', n: 'Impediments & issues', d: 'Trở ngại và vấn đề' },
  be5: { t: 'pmp', g: 'Business Environment', n: 'Risk', d: 'Rủi ro' },
  be6: { t: 'pmp', g: 'Business Environment', n: 'Continuous improvement', d: 'Cải tiến liên tục' },
  be7: { t: 'pmp', g: 'Business Environment', n: 'Organizational change', d: 'Thay đổi tổ chức' },
  be8: { t: 'pmp', g: 'Business Environment', n: 'External changes', d: 'Thay đổi từ bên ngoài' },

  // Scrum: các vùng trọng tâm của PSM I
  sth: { t: 'scrum', g: 'Khung Scrum', n: 'Empiricism & Values', d: 'Thực nghiệm và 5 giá trị' },
  stm: { t: 'scrum', g: 'Khung Scrum', n: 'Scrum Team', d: 'Ba trách nhiệm (accountabilities) trong nhóm' },
  sev: { t: 'scrum', g: 'Khung Scrum', n: 'Events', d: 'Sự kiện' },
  sar: { t: 'scrum', g: 'Khung Scrum', n: 'Artifacts', d: 'Tạo tác và cam kết' },
  sdn: { t: 'scrum', g: 'Khung Scrum', n: 'Done', d: 'Definition of Done, chất lượng' },
  sco: { t: 'scrum', g: 'Con người', n: 'Self-management & coaching', d: 'Tự quản, hỗ trợ, huấn luyện' },
  spr: { t: 'scrum', g: 'Sản phẩm', n: 'Product & forecasting', d: 'Giá trị, dự báo, các bên liên quan' },

  // TOEIC
  p1:     { t: 'toeic', g: 'Listening', n: 'Part 1', d: 'Mô tả ảnh' },
  p2:     { t: 'toeic', g: 'Listening', n: 'Part 2', d: 'Hỏi – đáp' },
  p3:     { t: 'toeic', g: 'Listening', n: 'Part 3', d: 'Hội thoại' },
  p4:     { t: 'toeic', g: 'Listening', n: 'Part 4', d: 'Bài nói' },
  p5form: { t: 'toeic', g: 'Reading', n: 'Part 5 · từ loại', d: 'Dạng từ, đại từ, so sánh' },
  p5verb: { t: 'toeic', g: 'Reading', n: 'Part 5 · động từ', d: 'Thì, thể, dạng động từ' },
  p5link: { t: 'toeic', g: 'Reading', n: 'Part 5 · từ nối', d: 'Giới từ, liên từ, quan hệ từ' },
  p5vocab:{ t: 'toeic', g: 'Reading', n: 'Part 5 · từ vựng', d: 'Nghĩa của từ' },
  p6:     { t: 'toeic', g: 'Reading', n: 'Part 6', d: 'Điền vào đoạn văn' },
  p7:     { t: 'toeic', g: 'Reading', n: 'Part 7', d: 'Đọc hiểu' }
};

window.TRACKS = {
  n1: {
    id: 'n1', code: 'N', name: 'JLPT N1', color: 'var(--n1)', mins: 15, lang: 'ja-JP',
    goal: 'Đỗ N1 kỳ tháng 7/2027',
    target: 'Tổng từ 100/180 điểm và mỗi phần từ 19/60 điểm.',
    exam: '2027-07-04', examNote: 'Ngày này đã được Japan Foundation Sydney đăng cho kỳ tháng 7/2027. Vẫn cần xem thông báo của nơi bạn đăng ký.',
    weekly: true, start: '2026-12-28', count: 185,
    rhythm: [
      ['Thứ 2', 'Từ vựng'], ['Thứ 3', 'Ngữ pháp'], ['Thứ 4', 'Đọc hiểu'], ['Thứ 5', 'Nghe hiểu'],
      ['Thứ 6', 'Từ vựng + ngữ pháp'], ['Thứ 7', 'Đề tổng hợp'], ['Chủ nhật', 'Ôn tập và kiểm tra']
    ],
    facts: [
      ['Kiến thức ngôn ngữ và Đọc hiểu', '110 phút. Từ vựng 4 dạng, ngữ pháp 3 dạng, đọc 6 dạng câu hỏi.'],
      ['Nghe hiểu', '55 phút, 5 dạng câu hỏi, khoảng 30 câu. Đề mẫu cũ hơn tháng 12/2022 dùng thời lượng nghe 60 phút, làm vẫn tốt nhưng dài hơn đề hiện nay một chút.'],
      ['Tỷ lệ đỗ', 'Kỳ 12/2025: 24,0% ở Nhật và 34,2% ở nước ngoài.'],
      ['Điều kiện đỗ', 'Tổng ≥ 100/180 và cả 3 phần (kiến thức ngôn ngữ, đọc, nghe) đều ≥ 19/60. Một phần dưới 19 là trượt dù tổng cao. Điểm được quy đổi từ việc bạn đúng những câu nào, không phải cộng số câu đúng, nên 60% số câu đúng không có nghĩa là 60% điểm.'],
      ['Khi nào có kết quả', 'Kỳ 7/2026 tại Nhật: xem trên mạng từ 27/8, giấy báo gửi ngày 25/9. Vì vậy thi tháng 7/2027 thì khoảng cuối tháng 8 mới biết kết quả.'],
      ['Số câu', 'Chỉ là mốc tham khảo, mỗi kỳ có thể chênh vài câu.']
    ],
    phases: [
      { n: 'Xây nền và nhận diện dạng đề', from: '2026-12-28', to: '2027-05-02',
        goal: 'Cứ hai đến năm tuần giải một đề, chữa kỹ rồi vá dạng yếu. Bài học và kho từ mỗi ngày bù phần từ và ngữ pháp còn thiếu.',
        gates: [ { x: 'Đề 2 đúng từ 55%', mock: 'n1-t2', min: 55 }, { x: 'Đề 3 đúng từ 60%', mock: 'n1-t3', min: 60 },
                 { x: 'Từ vựng và ngữ pháp đúng từ 70%', tags: ['kanji','context','para','usage','form','star','cloze'], min: 70 },
                 { x: 'Đọc hiểu đúng từ 60%', tags: ['rshort','rmid','rlong','rinteg','rclaim','rinfo'], min: 60 },
                 { x: 'Nghe hiểu đúng từ 60%', tags: ['ltask','lpoint','lgist','quick','linteg'], min: 60 } ] },
      { n: 'Luyện đề và tốc độ', from: '2027-05-03', to: '2027-05-30',
        goal: 'Chỉ một đề trong chặng này, vì đây cũng là lúc PMP vào chặng cuối. Giữ nhịp 30 giây một câu từ vựng, 45 giây một câu ngữ pháp, 5–6 phút một đoạn đọc vừa.',
        gates: [ { x: 'Đề 4 đúng từ 70%', mock: 'n1-t4', min: 70 },
                 { x: 'Từ vựng và ngữ pháp đúng từ 75%', tags: ['kanji','context','para','usage','form','star','cloze'], min: 75 },
                 { x: 'Đọc hiểu đúng từ 65%', tags: ['rshort','rmid','rlong','rinteg','rclaim','rinfo'], min: 65 },
                 { x: 'Nghe hiểu đúng từ 65%', tags: ['ltask','lpoint','lgist','quick','linteg'], min: 65 } ] },
      { n: 'Tổng ôn và thi thử', from: '2027-05-31', to: '2027-06-30',
        goal: 'Khép các lỗi còn lặp lại, làm hai đề đầy đủ ngày 20/6 và 27/6 đúng khung giờ thi, giữ nhịp đến ngày thi.',
        gates: [ { x: 'Từ vựng và ngữ pháp đúng từ 80%', tags: ['kanji','context','para','usage','form','star','cloze'], min: 80 },
                 { x: 'Đọc hiểu đúng từ 70%', tags: ['rshort','rmid','rlong','rinteg','rclaim','rinfo'], min: 70 },
                 { x: 'Nghe hiểu đúng từ 70%', tags: ['ltask','lpoint','lgist','quick','linteg'], min: 70 } ] }
    ],
    chapters: [
      { t: 'Công việc và đánh giá', n: 7, p: 0 }, { t: 'Kinh tế', n: 7, p: 0 }, { t: 'Tính cách', n: 7, p: 0 },
      { t: 'Cảm xúc', n: 7, p: 0 }, { t: 'Xã hội', n: 7, p: 0 }, { t: 'Khoa học và công nghệ', n: 7, p: 0 },
      { t: 'Môi trường', n: 7, p: 0 }, { t: 'Sức khỏe', n: 7, p: 0 }, { t: 'Luật và chính sách', n: 7, p: 0 },
      { t: 'Giáo dục và nghiên cứu', n: 7, p: 0 }, { t: 'Ngôn ngữ và truyền thông', n: 7, p: 0 }, { t: 'Phó từ và từ tượng hình', n: 7, p: 0 },
      { t: 'Động từ ghép', n: 7, p: 0 }, { t: 'Từ katakana', n: 7, p: 0 }, { t: 'Văn hóa và nghệ thuật', n: 7, p: 0 },
      { t: 'Đời sống và sự cố', n: 7, p: 0 }, { t: 'Quan hệ con người', n: 7, p: 0 }, { t: 'Tính từ dễ nhầm', n: 7, p: 0 },
      { t: 'Tốc độ 1: từ vựng, ngữ pháp', n: 7, p: 1 }, { t: 'Tốc độ 2: đọc hiểu', n: 7, p: 1 },
      { t: 'Tốc độ 3: nghe hiểu', n: 7, p: 1 }, { t: 'Tốc độ 4: phối hợp', n: 7, p: 1 },
      { t: 'Tổng ôn 1', n: 7, p: 2 }, { t: 'Tổng ôn 2', n: 7, p: 2 }, { t: 'Thi thử 1', n: 7, p: 2 }, { t: 'Thi thử 2', n: 7, p: 2 },
      { t: 'Về đích', n: 3, p: 2 }
    ],
    cover: [
      ["Ngữ pháp","them","108 mẫu và hơn 300 câu luyện.","bạn đỗ N2 đã lâu, nên ôn lại kính ngữ và ngữ pháp N2 bằng một cuốn sách bất kỳ trong tháng 1 và 2."],
      ["Dạng đề và cách làm bài","ok","đủ 18 dạng câu, có bấm giờ.","Không cần thêm."],
      ["Từ vựng và kanji","them","266 từ trong bài và 1.405 từ trong kho.","học hết kho, 9 từ mỗi ngày, và lưu từ mới gặp khi đọc bài bên ngoài."],
      ["Đọc hiểu","them","khoảng 120 câu đoạn ngắn và vừa, thêm 12 bài dài gần bằng đề thật vào thứ Tư.","20 phút vào những ngày không có bài dài: xã luận, tùy bút, sách luyện đọc N1."],
      ["Nghe hiểu","ngoai","câu phản xạ ngắn và 24 bài nghe dài, nhưng đều là giọng máy.","20–30 phút mỗi ngày với băng thật, ưu tiên hội thoại và bài nói dài: file nghe đề mẫu, tin tức, podcast. Nghe một lượt, đọc lời, rồi nghe lại."],
      ["Giải đề","them","bốn đề từ vựng, ngữ pháp, đọc hiểu, tổng cộng 276 câu.","năm đề đầy đủ có nghe: hai đề chính thức miễn phí và ba đề trong sách luyện đề có băng."]
    ],
    ready: { p: "Lấy điểm dư vì đề luyện chỉ cho điểm ước tính, còn điểm thật tính theo cách khác. Ngưỡng 125 là kinh nghiệm an toàn, không phải con số của ban tổ chức.",
      late: "Kỳ tháng 7/2027 cứ thi để biết sức mình, rồi thi lại tháng 12/2027. Hai lượt thi là phần dự phòng, vì N1 không cho dời ngày.",
      c: [
        {id:"n1-tong",x:"Hai đề đầy đủ gần nhất đều từ 125/180",max:180,min:125,n:2},
        {id:"n1-thap",x:"Phần thấp nhất ở hai đề đó đều từ 30/60",max:60,min:30,n:2},
        {mock:"n1-t4",min:70,x:"Đề 4 trên trang từ 70%"},
        {deck:"n1",min:95,x:"Học xong ít nhất 95% kho từ N1"}
      ] },
    sets: [{ id: 'n1-x01', d: '2027-01-06', g: 'Đọc dài, thứ Tư' }, { id: 'n1-x02', d: '2027-01-13', g: 'Đọc dài, thứ Tư' }, { id: 'n1-x03', d: '2027-01-20', g: 'Đọc dài, thứ Tư' }, { id: 'n1-x04', d: '2027-01-27', g: 'Đọc dài, thứ Tư' }, { id: 'n1-x05', d: '2027-02-03', g: 'Đọc dài, thứ Tư' }, { id: 'n1-x06', d: '2027-02-10', g: 'Đọc dài, thứ Tư' }, { id: 'n1-x07', d: '2027-02-17', g: 'Đọc dài, thứ Tư' }, { id: 'n1-x08', d: '2027-02-24', g: 'Đọc dài, thứ Tư' }, { id: 'n1-x09', d: '2027-03-03', g: 'Đọc dài, thứ Tư' }, { id: 'n1-x10', d: '2027-03-10', g: 'Đọc dài, thứ Tư' }, { id: 'n1-x11', d: '2027-03-17', g: 'Đọc dài, thứ Tư' }, { id: 'n1-x12', d: '2027-03-24', g: 'Đọc dài, thứ Tư' }, { id: 'n1-x13', d: '2027-01-17', g: 'Nghe dài, Chủ nhật' }, { id: 'n1-x14', d: '2027-01-24', g: 'Nghe dài, Chủ nhật' }, { id: 'n1-x15', d: '2027-02-07', g: 'Nghe dài, Chủ nhật' }, { id: 'n1-x16', d: '2027-02-14', g: 'Nghe dài, Chủ nhật' }, { id: 'n1-x17', d: '2027-02-28', g: 'Nghe dài, Chủ nhật' }, { id: 'n1-x18', d: '2027-04-04', g: 'Nghe dài, Chủ nhật' }, { id: 'n1-x19', d: '2027-04-25', g: 'Nghe dài, Chủ nhật' }, { id: 'n1-x20', d: '2027-05-23', g: 'Nghe dài, Chủ nhật' }],
    setsName: 'Bài đọc dài và nghe dài', setsNote: 'Mười hai bài đọc bằng độ dài đề thật và tám bộ nghe hội thoại, bài nói dài. Có bản dịch và từ khó, mở ra sau khi trả lời.',
    mocks: [{ id: 'n1-t1', d: '2027-01-31', min: 50 }, { id: 'n1-t2', d: '2027-03-28', min: 55 }, { id: 'n1-t3', d: '2027-04-18', min: 60 }, { id: 'n1-t4', d: '2027-05-16', min: 70 }],
    /* Thứ tự giải đề: mã đề trong mocks hoặc mã việc trong todos */
    plan: ['n1-de0', 'n1-t1', 'n1-de1', 'n1-t2', 'n1-t3', 'n1-gua', 'n1-t4', 'n1-de2', 'n1-de3'],
    odds: {
      p: 'Chưa chắc. Bài học trên trang chỉ khoảng 46 giờ, trong khi N1 đòi vốn từ và sức đọc lớn hơn nhiều. Ngoài bài trên trang, nên dành thêm ít nhất 6 giờ mỗi tuần, tức khoảng 50 phút mỗi ngày, cho đọc dài, nghe băng thật và giải đề; điểm đề đầu còn thấp thì cần 12 giờ trở lên.',
      r: [['Đề đầu dưới 70/180', 'Rất thấp', 'Thấp, nên nhắm tháng 12/2027'], ['Đề đầu 70–100/180', 'Thấp', 'Trung bình, cần học thêm đều mỗi ngày'], ['Đề đầu trên 100/180, dùng tiếng Nhật hằng ngày', 'Khá', 'Cao']],
      d: ['<b>Trước 10/1, làm đề chính thức 2012</b> để biết mình ở dòng nào của bảng. Đỗ N2 đã lâu thì phần từ vựng và nghe thường tụt trước. Dưới 70/180 thì đổi mục tiêu sang kỳ tháng 12/2027.', '<b>Kho từ N1 mỗi ngày.</b> Đây là phần bù lớn nhất cho số từ ít trong bài.', '<b>Đọc văn bản dài</b> 20 phút mỗi ngày: 12 bài dài trên trang vào thứ Tư, ngày khác đọc xã luận, tùy bút.', '<b>Nghe người thật</b> 20–30 phút mỗi ngày. Giọng trên trang là giọng máy, đều và rõ hơn băng thi.', '<b>Đi hết chín đề trong lịch giải đề</b>, và chữa xong đề này mới làm đề sau.']
    },
    todos: [
      { id: 'n1-de0', d: '2027-01-10', x: 'Đề chính thức 2012, làm trọn cả phần nghe, để biết điểm xuất phát. Phần nghe đề này dài 60 phút, đề hiện nay 55 phút', ls: [['Từ vựng','https://www.jlpt.jp/samples/sample2012/pdf/N1V.pdf'],['Ngữ pháp','https://www.jlpt.jp/samples/sample2012/pdf/N1G.pdf'],['Đọc','https://www.jlpt.jp/samples/sample2012/pdf/N1R.pdf'],['Đề giấy phần nghe','https://www.jlpt.jp/samples/sample2012/pdf/N1L.pdf'],['Lời thoại nghe','https://www.jlpt.jp/samples/sample2012/pdf/N1script.pdf'],['Phiếu trả lời','https://www.jlpt.jp/samples/sample2012/pdf/N1sheet.pdf'],['Đáp án','https://www.jlpt.jp/samples/sample2012/pdf/N1answer.pdf']] },
      { id: 'n1-kho', d: '2027-01-04', x: 'Bắt đầu kho từ N1: số từ mới mỗi ngày do trang tự chia', u: '#/kho/n1', ul: 'Mở kho từ' },
      { id: 'n1-lich', d: '2027-02-01', x: 'Kiểm tra lịch thi và hạn đăng ký JLPT kỳ 1/2027. Thi ở Việt Nam thì xem thông báo của điểm thi nơi bạn đăng ký, hạn thường khác Nhật', u: 'https://info.jees-jlpt.jp/', ul: 'Trang đăng ký tại Nhật' },
      { id: 'n1-dk', d: '2027-03-01', x: 'Đăng ký thi ngay khi mở đơn. Năm 2026 tại Nhật nhận từ 17/3 đến 7/4; nơi thi ở nước ngoài có thể mở sớm hơn và hết chỗ nhanh' },
      { id: 'n1-gua', d: '2027-05-02', x: 'Đề đầy đủ thứ hai trong sách luyện đề có băng. Đây là điểm quyết định: dưới 85/180 thì vẫn thi để lấy kinh nghiệm, nhưng đặt mục tiêu đỗ vào tháng 12/2027' },
      { id: 'n1-de1', d: '2027-02-21', x: 'Đề đầy đủ thứ nhất trong sách luyện đề có băng, có bấm giờ (110 phút + 55 phút nghe)' },
      { id: 'n1-de2', d: '2027-06-20', x: 'Đề chính thức 2018, làm đúng khung giờ thi thật. Phần nghe đề này dài 60 phút, đề hiện nay 55 phút. Đừng mở đề này trước ngày làm', ls: [['Từ vựng','https://www.jlpt.jp/samples/sample2018/pdf/N1V.pdf'],['Ngữ pháp','https://www.jlpt.jp/samples/sample2018/pdf/N1G.pdf'],['Đọc','https://www.jlpt.jp/samples/sample2018/pdf/N1R.pdf'],['Đề giấy phần nghe','https://www.jlpt.jp/samples/sample2018/pdf/N1L.pdf'],['Lời thoại nghe','https://www.jlpt.jp/samples/sample2018/pdf/N1script.pdf'],['Phiếu trả lời','https://www.jlpt.jp/samples/sample2018/pdf/N1sheet.pdf'],['Đáp án','https://www.jlpt.jp/samples/sample2018/pdf/N1answer.pdf']] },
      { id: 'n1-de3', d: '2027-06-27', x: 'Đề đầy đủ thứ ba trong sách luyện đề, làm như buổi thi thật: đúng giờ, 110 phút, nghỉ, rồi 55 phút nghe' },
      { id: 'n1-sach', d: '2027-01-18', x: 'Mua sách luyện đề N1 có băng nghe, gồm ít nhất ba đề đầy đủ' }
    ],
    sources: [
      ['Thay đổi thời gian và số câu nghe N1 từ kỳ 12/2022 (jlpt.jp)', 'https://www.jlpt.jp/topics/202208051659676565.html'],
      ['Tỷ lệ đỗ kỳ 12/2025 (jlpt.jp, PDF)', 'https://www.jlpt.jp/statistics/pdf/2025_2_2.pdf'],
      ['Ngày thi 04/07/2027 (Japan Foundation Sydney)', 'https://sydney.jpf.go.jp/language/for-learners/jlpt/'],
      ['Ngày có kết quả kỳ 7/2026 (JEES)', 'https://info.jees-jlpt.jp/news/26-1gohi_kokuchi.html'],
      ['Trang đăng ký thi tại Nhật (JEES)', 'https://info.jees-jlpt.jp/'],
      ['Tổng hợp cấu trúc và điểm đỗ (Wikipedia tiếng Nhật)', 'https://ja.wikipedia.org/wiki/日本語能力試験']
    ],
    note: 'Câu hỏi do trang này tự soạn theo dạng đề đã công bố, không phải đề thi thật. Khi soạn (25/12/2026) trang jlpt.jp đang tạm ngưng nên cấu trúc đề được đối chiếu qua nguồn khác. Phần nghe dùng giọng đọc của thiết bị, tốc độ và ngữ điệu khác băng thật.'
  },

  pmp: {
    id: 'pmp', code: 'P', name: 'PMP', color: 'var(--pmp)', mins: 20, lang: 'en-US',
    goal: 'Đỗ PMP tháng 6/2027',
    target: 'Ba đề trọn 180 câu đều từ 80% rồi mới vào phòng thi.',
    exam: '2027-06-12', examNote: 'Ngày đề xuất. Đặt trước kỳ N1 ba tuần để hai kỳ thi không dồn vào nhau. Bạn tự chọn lịch khi đăng ký.',
    seg: [['2026-12-29', '2027-03-20', [2, 4, 6]], ['2027-03-22', '2027-06-11', [1, 3, 5]]], count: 72,
    facts: [
      ['Phiên bản', 'Đề mới áp dụng từ 09/07/2026, theo Examination Content Outline (ECO) 2026.'],
      ['Tỷ trọng', 'People 33% · Process 41% · Business Environment 26%.'],
      ['Số câu, thời gian', '180 câu trong 240 phút, trong đó 170 câu tính điểm và 10 câu thử nghiệm không báo trước. Có hai lần nghỉ 10 phút, lần đầu sau phần case.'],
      ['Cách tiếp cận', 'Khoảng 40% predictive, 60% agile và hybrid, trải đều cả ba miền.'],
      ['Dạng câu', 'Một đáp án, nhiều đáp án, câu theo tình huống dài (case), câu đọc biểu đồ. Thi tại trung tâm còn có kéo thả, bấm điểm, danh sách thả xuống.'],
      ['Điều kiện dự thi', '35 giờ đào tạo quản lý dự án, và kinh nghiệm dẫn dắt dự án trong 10 năm gần nhất: 36 tháng nếu có bằng đại học (24 tháng nếu chương trình được PMI GAC công nhận), 48 tháng với cao đẳng, 60 tháng với tốt nghiệp THPT. Các tháng trùng nhau chỉ tính một lần. Có CAPM còn hiệu lực thì được miễn 35 giờ.'],
      ['Kinh nghiệm được tính thế nào', 'PMI tính việc dẫn dắt dự án, không đòi chức danh quản lý dự án. Ghi sẵn tên dự án, vai trò, thời gian và người xác nhận được, vì hồ sơ có thể bị chọn kiểm tra.'],
      ['Số lần thi', 'Tối đa ba lần trong một năm kể từ khi hồ sơ được duyệt, mỗi lần thi lại phải đóng phí.'],
      ['Ngôn ngữ', 'Tôi chưa tìm thấy tiếng Việt trong danh sách ngôn ngữ của đề. Hãy chuẩn bị thi tiếng Anh, hoặc tiếng Nhật nếu bạn đọc nhanh hơn.']
    ],
    phases: [
      { n: 'Nền tảng, People và Business Environment', from: '2026-12-29', to: '2027-03-20',
        goal: 'Hiểu tư duy ra quyết định của PMI, nắm People, Business Environment và bốn nhiệm vụ Process đầu tiên (kế hoạch, phạm vi, giá trị, tiến độ).',
        gates: [ { x: 'People đúng từ 70%', tags: ['pe1','pe2','pe3','pe4','pe5','pe7','pe8'], min: 70 },
                 { x: 'Business Environment đúng từ 70%', tags: ['be1','be2','be3','be4','be5','be6','be7','be8'], min: 70 },
                 { x: 'Kế hoạch, phạm vi, giá trị, tiến độ đúng từ 70%', tags: ['pr1','pr2','pr3','pr8'], min: 70 } ] },
      { n: 'Hoàn tất Process, đào sâu agile', from: '2027-03-22', to: '2027-04-30',
        goal: 'Tính được EVM, đường găng, EMV. Đọc được burndown, CFD. Làm quen câu case và câu biểu đồ.',
        gates: [ { x: 'Process đúng từ 70%', tags: ['pr4','pr5','pr6','pr7','pr8','pr9','pr10'], min: 70 } ] },
      { n: 'Luyện đề tiếng Anh', from: '2027-05-01', to: '2027-06-11',
        goal: 'Chuyển hẳn sang câu hỏi tiếng Anh, giữ nhịp khoảng 80 giây một câu. Thứ Bảy hằng tuần làm một đề. Tuần nào Chủ nhật có đề N1 (2/5 và 16/5) thì chữa bài PMP từ thứ Hai.',
        gates: [ { x: 'Đề thi thử số 1 (60 câu mới) đúng từ 75%', mock: 'pmp-t1', min: 75 },
                 { x: 'Đề thi thử số 2 (60 câu mới) đúng từ 80%', mock: 'pmp-t2', min: 80 },
                 { x: 'People đúng từ 75%', tags: ['pe1','pe2','pe3','pe4','pe5','pe7','pe8'], min: 75 },
                 { x: 'Process đúng từ 75%', tags: ['pr1','pr2','pr3','pr4','pr5','pr6','pr7','pr8','pr9','pr10'], min: 75 },
                 { x: 'Business Environment đúng từ 75%', tags: ['be1','be2','be3','be4','be5','be6','be7','be8'], min: 75 } ] }
    ],
    chapters: [
      { t: 'Nền tảng', n: 6, p: 0 }, { t: 'Miền People', n: 9, p: 0 }, { t: 'Miền Business Environment', n: 12, p: 0 },
      { t: 'Process: kế hoạch, phạm vi, giá trị, tiến độ', n: 9, p: 0 },
      { t: 'Process: tài chính, chất lượng, nguồn lực, mua sắm', n: 11, p: 1 }, { t: 'Agile, hybrid và dạng câu mới', n: 7, p: 1 },
      { t: 'Luyện đề tiếng Anh 1', n: 6, p: 2 }, { t: 'Luyện đề tiếng Anh 2', n: 6, p: 2 }, { t: 'Tổng ôn', n: 6, p: 2 }
    ],
    cover: [
      ["Kiến thức theo đề cương 2026","ok","đủ các nhiệm vụ của ba miền, 72 bài.","Không cần thêm giáo trình."],
      ["Công thức và đọc biểu đồ","ok","EVM, đường găng, EMV, burndown, CFD.","Không cần thêm. Làm lại câu sai."],
      ["Đọc tiếng Anh","them","mười bộ tiếng Anh từ giữa tháng 1, và từ tháng 5 thì toàn tiếng Anh, có tra từ.","bắt đầu từ tháng 1, đi theo bốn mốc 200, 450, 750 và 1.000 câu tiếng Anh ở phần việc cần làm; mục tiêu dưới 80 giây một câu."],
      ["Số câu tình huống","them","398 câu trong bài, 150 câu tiếng Anh khó và hai đề 60 câu.","800–1.000 câu từ một ngân hàng câu hỏi theo đề mới từ tháng 7/2026. 150 câu trên trang được tính vào số này."],
      ["Thi thử trọn đề","ngoai","đề dài nhất là 60 câu.","ba đề 180 câu trong 240 phút."],
      ["Hồ sơ dự thi","ngoai","không nộp được trên trang này.","bạn đã đủ điều kiện, nên chỉ cần gom chứng nhận 35 giờ và danh sách dự án rồi nộp trong tháng 1."]
    ],
    ready: { p: "PMI không công bố điểm đậu, nên không thể tính ra xác suất chính xác. Ngưỡng 80% là mức an toàn tự đặt.",
      late: "Dời lịch, đừng thi thử vận may. Bạn được thi tối đa ba lần trong một năm từ khi hồ sơ được duyệt, nhưng mỗi lần thi lại đều mất phí.",
      c: [
        {id:"pmp-full",x:"Ba đề trọn 180 câu gần nhất đều từ 80%",max:100,min:80,n:3},
        {mock:"pmp-t1",min:75,x:"Đề số 1 trên trang từ 75%"},
        {mock:"pmp-t2",min:80,x:"Đề số 2 trên trang từ 80%"},
        {todo:"pmp-hs",x:"Hồ sơ đã được PMI duyệt (đánh dấu ở phần việc cần làm)"}
      ] },
    sets: [{ id: 'pmp-x01', d: '2027-01-15', g: 'Thứ Sáu, tháng 1 và 2' }, { id: 'pmp-x02', d: '2027-01-22', g: 'Thứ Sáu, tháng 1 và 2' }, { id: 'pmp-x03', d: '2027-02-05', g: 'Thứ Sáu, tháng 1 và 2' }, { id: 'pmp-x04', d: '2027-02-19', g: 'Thứ Sáu, tháng 1 và 2' }, { id: 'pmp-x05', d: '2027-02-26', g: 'Thứ Sáu, tháng 1 và 2' }, { id: 'pmp-x06', d: '2027-04-03', g: 'Tháng 4 và 5' }, { id: 'pmp-x07', d: '2027-04-10', g: 'Tháng 4 và 5' }, { id: 'pmp-x08', d: '2027-04-17', g: 'Tháng 4 và 5' }, { id: 'pmp-x09', d: '2027-04-24', g: 'Tháng 4 và 5' }, { id: 'pmp-x10', d: '2027-05-09', g: 'Tháng 4 và 5' }],
    setsName: 'Câu tình huống tiếng Anh khó', setsNote: 'Mười bộ, mỗi bộ 15 câu dài như đề thật, có ba bộ thêm phần case. Xếp sau khi đã học chủ đề tương ứng, nên hãy làm theo ngày.',
    mocks: [{ id: 'pmp-t1', d: '2027-05-01', min: 75 }, { id: 'pmp-t2', d: '2027-05-15', min: 80 }],
    odds: {
      p: 'Bạn đã đủ điều kiện dự thi, nên phần còn lại là luyện đề. Chỉ học trên trang thì chưa đủ: từ tháng 1 nên dành thêm khoảng 3 giờ mỗi tuần, tới tháng 4 và 5 tăng lên 6–9 giờ để làm câu tình huống tiếng Anh và đề 180 câu.',
      r: [['Có kinh nghiệm, tiếng Anh đọc chậm', 'Thấp', 'Khá'], ['Có kinh nghiệm, đọc tiếng Anh tốt', 'Trung bình', 'Cao']],
      d: ['<b>Ngân hàng câu hỏi tiếng Anh theo đề mới (từ tháng 7/2026)</b>, làm ít nhất 800–1.000 câu tình huống.', '<b>Ba đề trọn 180 câu trong 240 phút.</b> Hai đề trên trang chỉ dài bằng một phần ba.', '<b>Đọc tiếng Anh từ tháng 1</b>, đừng đợi tới tháng 5. Khi chưa hiểu từ nào, bấm vào từ đó để tra.', '<b>Nộp hồ sơ trong tháng 1</b>, vì có thể bị chọn kiểm tra.']
    },
    todos: [
      { id: 'pmp-dk', d: '2027-01-08', x: 'Gom giấy tờ kinh nghiệm: tên dự án, vai trò, thời gian, người xác nhận được. Không tính trùng tháng' },
      { id: 'pmp-35x', d: '2027-01-08', x: 'Tìm lại chứng nhận 35 giờ đào tạo. Từ 1/12/2026 PMI siết quy định về khóa học trực tiếp, nên kiểm tra khóa của bạn có được chấp nhận không' },
      { id: 'pmp-hs', d: '2027-01-17', x: 'Nộp hồ sơ dự thi trên pmi.org. Nộp sớm để còn thời gian nếu bị chọn kiểm tra. Đánh dấu khi hồ sơ đã được duyệt', u: 'https://www.pmi.org/certifications/project-management-pmp', ul: 'Trang PMP của PMI' },
      { id: 'pmp-lich', d: '2027-02-28', x: 'Đóng phí, đặt lịch thi 12/6, chọn ngôn ngữ và hình thức thi' },
      { id: 'pmp-cau1', d: '2027-02-28', x: 'Làm xong 200 câu tình huống tiếng Anh trong ngân hàng câu hỏi theo đề mới (từ tháng 7/2026)' },
      { id: 'pmp-cau2', d: '2027-03-31', x: 'Làm xong 450 câu tiếng Anh' },
      { id: 'pmp-cau3', d: '2027-04-30', x: 'Làm xong 750 câu tiếng Anh' },
      { id: 'pmp-mock1', d: '2027-05-08', x: 'Đề trọn 180 câu lần 1. Dưới 65% thì dời lịch trước 12/5: dời trong vòng 30 ngày trước ngày thi thường mất thêm khoảng 70 USD, còn 48 giờ cuối thì mất phí thi. Đọc lại quy định của PMI khi đặt lịch' },
      { id: 'pmp-mock2', d: '2027-05-22', x: 'Đề trọn 180 câu lần 2' },
      { id: 'pmp-cau4', d: '2027-05-25', x: 'Làm xong 1.000 câu tiếng Anh' },
      { id: 'pmp-mock3', d: '2027-05-29', x: 'Đề trọn 180 câu lần 3. Ba đề đều từ 80% thì giữ lịch' },
      { id: 'pmp-du', d: '2027-06-05', x: 'Ngày dự phòng: chưa đủ ba đề từ 80% thì làm một đề 180 câu mới, đủ rồi thì ôn miền yếu nhất. Vẫn chưa đạt thì dời ngày thi' }
    ],
    sources: [
      ['Trang giới thiệu đề PMP mới (pmi.org)', 'https://www.pmi.org/certifications/project-management-pmp/new-exam'],
      ['Đề cương ECO 2026 (pmi.org, PDF)', 'https://www.pmi.org/-/media/pmi/documents/public/pdf/certifications/new-pmp-examination-content-outline-2026.pdf'],
      ['Trang chứng chỉ PMP: điều kiện và cách đăng ký (pmi.org)', 'https://www.pmi.org/certifications/project-management-pmp']
    ],
    note: 'Câu hỏi tự soạn theo 26 nhiệm vụ của ECO 2026, không phải câu hỏi của PMI. Bài học trên trang giúp giữ nhịp và ôn trọng tâm; để đỗ bạn vẫn cần ngân hàng câu hỏi tiếng Anh và ba đề thi thử trọn 240 phút. PMP và PMBOK là nhãn hiệu của PMI.'
  },

  scrum: {
    id: 'scrum', code: 'S', name: 'Scrum (PSM I)', color: 'var(--scrum)', mins: 15, lang: 'en-US',
    goal: 'Lấy chứng chỉ PSM I trong tháng 3/2027',
    target: 'Đúng từ 95% ở đề thi thử số 2, đạt 100% bài Scrum Open ba lần liền trước khi thi.',
    exam: '2027-03-21', examNote: 'Ngày đề xuất. PSM I thi trực tuyến lúc nào cũng được. Ngày dự phòng trong tháng 3 là thứ Bảy 27/3.',
    ref: 'Không có lịch bắt buộc. Bộ nào đúng dưới 85% thì đọc các bài được gợi ý ở cuối bộ đó, mỗi bài khoảng 15 phút.',
    seg: [['2027-01-04', '2027-02-26', [1]], ['2027-03-01', '2027-03-05', [1, 5]]], count: 36,
    sets: [{ id: 'scrum-x01', xem: ['scrum-01', 'scrum-02', 'scrum-03'] }, { id: 'scrum-x02', xem: ['scrum-04', 'scrum-05', 'scrum-06', 'scrum-07'] }, { id: 'scrum-x03', xem: ['scrum-09', 'scrum-10', 'scrum-14'] }, { id: 'scrum-x04', xem: ['scrum-11', 'scrum-12', 'scrum-13'] }, { id: 'scrum-x05', xem: ['scrum-16', 'scrum-17', 'scrum-18', 'scrum-19'] }, { id: 'scrum-x06', xem: ['scrum-20', 'scrum-27'] }, { id: 'scrum-x07', xem: ['scrum-23', 'scrum-24'] }, { id: 'scrum-x08', xem: ['scrum-22', 'scrum-25', 'scrum-26'] }, { id: 'scrum-x09', xem: ['scrum-28'] }, { id: 'scrum-x10', xem: ['scrum-29'] }],
    setsName: 'Bộ câu hỏi theo kiểu dump', setsNote: 'Mỗi tuần một bộ 25 câu tiếng Anh, trả lời xong thấy đáp án và giải thích ngay. Câu sai tự quay lại sau 1, 3 và 7 ngày. Đây là câu tự soạn, không phải câu hỏi thật của Scrum.org.',
    facts: [
      ['Chứng chỉ', 'Professional Scrum Master I của Scrum.org. Không bắt buộc học khóa, không phải gia hạn.'],
      ['Đề thi', '80 câu trong 60 phút, tức 45 giây một câu. Đậu từ 85%, tức khoảng 68 câu.'],
      ['Dạng câu', 'Một đáp án, nhiều đáp án, đúng/sai. Câu nhiều đáp án có thể không cho biết phải chọn mấy, nên hãy xét từng lựa chọn một.'],
      ['Ngôn ngữ', 'Tiếng Anh, tiếng Nhật, tiếng Trung giản thể.'],
      ['Lệ phí', '200 USD cho một lần thi. Mã thi không hết hạn nhưng chỉ dùng một lần; thi lại phải mua lượt mới.'],
      ['Tài liệu gốc', 'Scrum Guide 2020, khoảng 13 trang. Có bản tiếng Việt và tiếng Nhật.']
    ],
    phases: [
      { n: 'Bộ 1–6: khung Scrum', from: '2027-01-04', to: '2027-02-14',
        goal: 'Mỗi thứ Hai một bộ. Thuộc 3 trụ cột, 5 giá trị, 3 trách nhiệm, 5 sự kiện, 3 tạo tác và 3 cam kết.',
        gates: [ { x: 'Bộ 1–6 đúng từ 85% ở lần đầu', sets: ['scrum-x01', 'scrum-x02', 'scrum-x03', 'scrum-x04', 'scrum-x05', 'scrum-x06'], min: 85 } ] },
      { n: 'Bộ 7–10: tình huống và câu bẫy', from: '2027-02-15', to: '2027-03-05',
        goal: 'Phân biệt điều Scrum Guide quy định với thói quen bên ngoài; xử lý tình huống nhiều nhóm, nợ kỹ thuật, dự báo.',
        gates: [ { x: 'Bộ 7–10 đúng từ 88% ở lần đầu', sets: ['scrum-x07', 'scrum-x08', 'scrum-x09', 'scrum-x10'], min: 88 } ] },
      { n: 'Luyện đề tiếng Anh', from: '2027-03-06', to: '2027-03-20',
        goal: 'Làm đề tiếng Anh với nhịp 45 giây một câu.',
        gates: [ { x: 'Đề thi thử số 1 (80 câu mới) đúng từ 90%', mock: 'scrum-t1', min: 90 },
                 { x: 'Đề thi thử số 2 (80 câu mới) đúng từ 95%', mock: 'scrum-t2', min: 95 } ] }
    ],
    chapters: [
      { t: 'Nền tảng và Scrum Team', n: 8, p: 0 }, { t: 'Sự kiện', n: 7, p: 0 }, { t: 'Tạo tác và Done', n: 6, p: 0 },
      { t: 'Vận dụng', n: 9, p: 1 }, { t: 'Luyện đề', n: 6, p: 2 }
    ],
    cover: [
      ["Kiến thức Scrum Guide","ok","10 bộ câu hỏi phủ hết Scrum Guide 2020, và 36 bài giảng để tra khi làm sai.","Không cần khóa học thêm."],
      ["Luyện câu hỏi và tốc độ","ok","250 câu tiếng Anh theo bộ, 205 câu trong bài giảng và hai đề 80 câu trong 60 phút.","Không cần mua dump. Dump quảng cáo là đề thật thường có đáp án sai hoặc theo bản Scrum Guide cũ, và dùng đề rò rỉ có thể khiến chứng chỉ bị thu hồi."],
      ["Đọc bản gốc tiếng Anh","them","có trích và giải thích.","đọc trọn Scrum Guide tiếng Anh ba lần, mỗi lần khoảng 40 phút."],
      ["Bài Open miễn phí","ngoai","có đường dẫn.","Scrum Open và Product Owner Open, làm đến khi đạt 100%. Scrum Developer Open thì làm nếu còn thời gian."]
    ],
    ready: { p: "Đề thật cần 85%. Đề thật có thể khó hơn đề trên trang và các bài Open, nên ngưỡng ở đây đặt cao hơn hẳn mức đậu.",
      late: "Chưa đạt thì chưa mua lượt thi. PSM I thi được bất cứ ngày nào: lùi sang thứ Bảy 27/3, vẫn chưa đạt thì lùi tiếp sang tháng 4. Trượt thì mua lượt mới và thi lại, không phải chờ.",
      c: [
        {mock:"scrum-t1",min:90,x:"Đề số 1 trên trang từ 90%"},
        {mock:"scrum-t2",min:95,x:"Đề số 2 trên trang từ 95%"},
        {id:"sc-open",x:"Scrum Open ba lần gần nhất đều 100%",max:100,min:100,n:3},
        {id:"sc-po",x:"Product Owner Open hai lần gần nhất đều 100%",max:100,min:100,n:2}
      ] },
    mocks: [{ id: 'scrum-t1', d: '2027-03-07', min: 90 }, { id: 'scrum-t2', d: '2027-03-14', min: 95 }],
    odds: {
      p: 'Đây là chứng chỉ gần tầm tay nhất trong bốn mục tiêu, nhưng điểm đậu 85% và 45 giây một câu tiếng Anh vẫn khó. Lịch này chỉ dành cho Scrum một buổi mỗi tuần để ưu tiên N1 và PMP, nên phải làm lại hết câu sai và đọc Scrum Guide bản tiếng Anh. Hai tuần cuối cần thêm 3–4 giờ mỗi tuần cho đề thi thử và các bài Open.',
      r: [['Chưa biết Scrum, tiếng Anh đọc chậm', 'Thấp', 'Khá'], ['Chưa biết Scrum, đọc tiếng Anh ổn', 'Trung bình', 'Cao'], ['Đang làm việc trong Scrum Team', 'Khá', 'Rất cao']],
      d: ['<b>Đọc Scrum Guide bản tiếng Anh ít nhất ba lần</b>, vì câu hỏi bám rất sát cách diễn đạt trong đó.', '<b>Scrum Open và Product Owner Open đạt 100% nhiều lần.</b> Hai bài này miễn phí nhưng dễ hơn đề thật.', '<b>Hai đề 80 câu trên trang</b>: chỉ lần làm đầu tiên mới đo đúng sức.', '<b>Chưa đạt 95% ở đề số 2 thì dời ngày thi</b>, vì mỗi lần thi lại tốn thêm 200 USD.']
    },
    todos: [
      { id: 'sc-guide', d: '2026-12-30', x: 'Đọc trọn Scrum Guide 2020 lần 1 (khoảng 40 phút)', u: 'https://scrumguides.org/', ul: 'scrumguides.org' },
      { id: 'sc-tk', d: '2027-02-13', x: 'Tạo tài khoản Scrum.org và làm thử Scrum Open (miễn phí)', u: 'https://www.scrum.org/open-assessments/scrum-open', ul: 'Scrum Open' },
      { id: 'sc-guide2', d: '2027-02-14', x: 'Đọc Scrum Guide lần 2, gạch chân các từ chỉ mức độ như "only", "at most", "must"' },
      { id: 'sc-po', d: '2027-02-25', x: 'Làm Product Owner Open (15 câu, miễn phí) đến khi đạt 100% hai lần liền. Scrum Developer Open làm thêm nếu còn thời gian', u: 'https://www.scrum.org/open-assessments', ul: 'Các bài Open' },
      { id: 'sc-guide3', d: '2027-03-06', x: 'Đọc Scrum Guide lần 3 bằng tiếng Anh, bấm giờ' },
      { id: 'sc-open', d: '2027-03-16', x: 'Đạt 100% Scrum Open ba lần liên tiếp' },
      { id: 'sc-mua', d: '2027-03-18', x: 'Đề số 2 đạt từ 95% và Scrum Open 100% ba lần liền thì mua lượt thi PSM I. Mã thi được gửi trong vòng một ngày làm việc và không hết hạn. Kiểm tra mạng, chọn chỗ yên tĩnh', u: 'https://www.scrum.org/assessments/professional-scrum-master-i-certification', ul: 'Trang PSM I' }
    ],
    sources: [
      ['PSM I: cấu trúc, lệ phí, điểm đậu (scrum.org)', 'https://www.scrum.org/assessments/professional-scrum-master-i-certification'],
      ['Scrum Guide 2020 (scrumguides.org)', 'https://scrumguides.org/'],
      ['Các bài đánh giá miễn phí (scrum.org)', 'https://www.scrum.org/open-assessments'],
      ['Bảng thuật ngữ Scrum (scrum.org)', 'https://www.scrum.org/resources/scrum-glossary']
    ],
    note: 'Lộ trình chọn PSM I vì không bắt buộc khóa học và không phải gia hạn. Nếu công ty yêu cầu CSM của Scrum Alliance, bạn cần học khóa bắt buộc trước khi thi; các bài ở đây vẫn dùng được. Câu hỏi tự soạn theo Scrum Guide 2020, không phải câu hỏi thật của Scrum.org.'
  },

  toeic: {
    id: 'toeic', code: 'T', name: 'TOEIC L&R', color: 'var(--toeic)', mins: 20, lang: 'en-US',
    goal: 'Đạt 730+ TOEIC cuối tháng 9/2027',
    target: 'Mốc mặc định 730. Đổi điểm mục tiêu và ngày thi trong Cài đặt.',
    exam: '2027-09-26', examNote: 'Lịch của Nhật đã công bố: 26/9 (chứng chỉ gửi khoảng 15/10). Nếu cần có chứng chỉ ngay trong tháng 9 thì chọn kỳ thứ Bảy 4/9 (chứng chỉ gửi khoảng 23/9). Thi ở Việt Nam thì xem lịch của IIG.',
    seg: [['2027-03-23', '2027-06-10', [2, 4]], ['2027-07-05', '2027-09-25', [1, 2, 4, 6]]], count: 72,
    facts: [
      ['Listening', '100 câu, khoảng 45 phút. Part 1: 6 · Part 2: 25 · Part 3: 39 · Part 4: 30.'],
      ['Reading', '100 câu, 75 phút. Part 5: 30 · Part 6: 16 · Part 7: 54.'],
      ['Thang điểm', '10–990, mỗi phần 5–495. Sai không bị trừ điểm nên không bỏ trống câu nào.'],
      ['Nhịp làm bài', 'Part 5: 20–25 giây một câu. Part 6: 2 phút một bài. Part 7: khoảng 1 phút một câu.']
    ],
    phases: [
      { n: 'Nền ngữ pháp và làm quen 7 phần', from: '2027-03-23', to: '2027-06-10',
        goal: 'Hai buổi mỗi tuần, vừa đủ để giữ nhịp trong lúc ôn PMP và N1.',
        gates: [ { x: 'Part 5 đúng từ 70%', tags: ['p5form','p5verb','p5link','p5vocab'], min: 70 },
                 { x: 'Part 1–2 đúng từ 75%', tags: ['p1','p2'], min: 75 } ] },
      { n: 'Tăng tốc theo chủ đề', from: '2027-07-05', to: '2027-09-04',
        goal: 'Bốn buổi mỗi tuần theo 9 chủ đề công sở, tập trung Part 3, 4, 7.',
        gates: [ { x: 'Part 3–4 đúng từ 70%', tags: ['p3','p4'], min: 70 },
                 { x: 'Part 5 đúng từ 75%', tags: ['p5form','p5verb','p5link','p5vocab'], min: 75 },
                 { x: 'Part 6 đúng từ 70%', tags: ['p6'], min: 70 },
                 { x: 'Part 7 đúng từ 70%', tags: ['p7'], min: 70 } ] },
      { n: 'Luyện đề', from: '2027-09-05', to: '2027-09-25',
        goal: 'Giữ đúng nhịp thời gian, khép lỗi lặp lại.',
        gates: [ { x: 'Đề thi thử Reading (100 câu mới) đúng từ 75%', mock: 'toeic-t1', min: 75 },
                 { x: 'Listening đúng từ 75%', tags: ['p1','p2','p3','p4'], min: 75 },
                 { x: 'Reading đúng từ 75%', tags: ['p5form','p5verb','p5link','p5vocab','p6','p7'], min: 75 } ] }
    ],
    chapters: [
      { t: 'Nền tảng 1', n: 12, p: 0 }, { t: 'Nền tảng 2', n: 12, p: 0 },
      { t: 'Văn phòng', n: 4, p: 1 }, { t: 'Nhân sự và tuyển dụng', n: 4, p: 1 }, { t: 'Mua hàng và giao nhận', n: 4, p: 1 },
      { t: 'Tài chính và hợp đồng', n: 4, p: 1 }, { t: 'Đi công tác', n: 4, p: 1 }, { t: 'Sản xuất và kỹ thuật', n: 4, p: 1 },
      { t: 'Tiếp thị và bán hàng', n: 4, p: 1 }, { t: 'Sự kiện và cộng đồng', n: 4, p: 1 }, { t: 'Nhà cửa và sức khỏe', n: 4, p: 1 },
      { t: 'Luyện đề 1', n: 4, p: 2 }, { t: 'Luyện đề 2', n: 4, p: 2 }, { t: 'Về đích', n: 4, p: 2 }
    ],
    cover: [
      ["Ngữ pháp Part 5 và 6","ok","khoảng 250 câu.","Không cần thêm. Làm lại câu sai."],
      ["Dạng câu và cách làm bài","ok","đủ bảy phần.","Không cần thêm."],
      ["Từ vựng","them","205 từ trong bài và 262 từ trong kho.","học hết kho, rồi thêm khoảng 1.000 từ từ các đề đã làm, lưu bằng nút Tra từ."],
      ["Part 7","them","76 câu trong bài, sáu bài ba văn bản và một đề Reading 100 câu.","một bộ Part 7 có bấm giờ, hai lần mỗi tuần từ tháng 7."],
      ["Nghe Part 1–4","ngoai","chỉ có giọng máy, Part 1 không có ảnh.","20–30 phút mỗi ngày với băng của sách đề chính thức."],
      ["Thi thử trọn đề","ngoai","chỉ có phần Reading.","sáu đề 200 câu trong 2 giờ, theo ngày ở phần việc cần làm."]
    ],
    ready: { p: "Theo ETS, sai số đo của mỗi phần là khoảng 25 điểm, nên hai lần thi chênh nhau chừng 35 điểm mỗi phần vẫn là bình thường. Vì vậy trung bình hai đề nên cao hơn mục tiêu khoảng 90 điểm.",
      late: "Thi như một lần đo, rồi đăng ký kỳ kế tiếp. TOEIC không có trượt, bạn dùng kết quả của lần cao nhất nếu nơi nhận chấp nhận.",
      c: [
        {id:"to-full",x:"Trung bình hai đề đầy đủ gần nhất từ # điểm",max:990,over:90,avg:1,n:2},
        {mock:"toeic-t1",min:75,x:"Đề Reading trên trang từ 75%"},
        {deck:"toeic",min:95,x:"Học xong ít nhất 95% kho từ TOEIC"}
      ] },
    sets: [{ id: 'toeic-x01', d: '2027-08-04', g: '' }, { id: 'toeic-x02', d: '2027-08-11', g: '' }, { id: 'toeic-x03', d: '2027-08-18', g: '' }, { id: 'toeic-x04', d: '2027-08-25', g: '' }, { id: 'toeic-x05', d: '2027-09-01', g: '' }, { id: 'toeic-x06', d: '2027-09-08', g: '' }],
    setsName: 'Part 7: bài ba văn bản', setsNote: 'Sáu bài, mỗi bài 5 câu trong 6 phút, vào thứ Tư của tháng 8 và đầu tháng 9.',
    mocks: [{ id: 'toeic-t1', d: '2027-09-05', min: 75 }],
    odds: {
      p: 'TOEIC không có đỗ hay trượt, bảng dưới nói về khả năng đạt mốc 730. Từ 500 điểm lên 730 thường cần 200–300 giờ, còn bài trên trang chỉ khoảng 24 giờ. Từ tháng 7 nên dành thêm khoảng 8 giờ mỗi tuần cho nghe băng thật và đề 200 câu.',
      r: [['350–450 điểm', 'Rất thấp', 'Thấp, nên đặt mốc 550–600 trước'], ['500–600 điểm', 'Thấp', 'Trung bình'], ['650–700 điểm', 'Khá', 'Cao']],
      d: ['<b>Làm một đề đầy đủ ngày 11/4</b> để biết điểm xuất phát, rồi chỉnh mục tiêu trong Cài đặt.', '<b>Nghe băng thật mỗi ngày</b> 20–30 phút. Giọng trên trang là giọng máy.', '<b>Kho từ TOEIC mỗi ngày.</b>', '<b>Năm đề 200 câu</b> từ giữa tháng 7 tới 19/9, xem lại từng câu sai.']
    },
    todos: [
      { id: 'to-lich', d: '2027-02-01', x: 'Xem thời gian đăng ký năm 2027 (IIBC báo sẽ công bố trong tháng 1) và chốt ngày thi. Ở Việt Nam xem lịch của IIG', u: 'https://www.iibc-global.org/info/important/imp_98.html', ul: 'Lịch thi 2027 của IIBC' },
      { id: 'to-kho', d: '2027-03-23', x: 'Bắt đầu kho từ TOEIC mỗi ngày, học luôn cả trong lúc bài TOEIC tạm nghỉ', u: '#/kho/toeic', ul: 'Mở kho từ' },
      { id: 'to-goc', d: '2027-04-11', x: 'Làm một đề mẫu trọn 2 giờ để biết điểm xuất phát, rồi chỉnh mục tiêu trong Cài đặt' },
      { id: 'to-mock0', d: '2027-07-18', x: 'Đề 200 câu trước khi đăng ký, để biết mốc 730 có thực tế không' },
      { id: 'to-dk', d: '2027-07-20', x: 'Đăng ký thi. Ở Nhật, đơn đóng trước ngày thi hơn 5 tuần', u: 'https://www.iibc-global.org/english/toeic/test/lr/guide02.html', ul: 'Lịch thi tại Nhật (IIBC)' },
      { id: 'to-mock3', d: '2027-08-08', x: 'Đề 200 câu trong 2 giờ, chữa hết câu sai trong tuần' },
      { id: 'to-mock4', d: '2027-08-22', x: 'Đề 200 câu trong 2 giờ, so với lần trước theo từng phần' },
      { id: 'to-mock', d: '2027-09-12', x: 'Đề 200 câu trong 2 giờ, không dừng, đúng khung giờ thi' },
      { id: 'to-mock2', d: '2027-09-19', x: 'Đề 200 câu lần cuối, tô đáp án đúng nhịp thật' }
    ],
    sources: [
      ['Lịch thi năm 2027 tại Nhật (IIBC)', 'https://www.iibc-global.org/info/important/imp_98.html'],
      ['Cấu trúc bài thi (iibc-global.org)', 'https://www.iibc-global.org/english/toeic/test/lr/about/format.html'],
      ['Sai số đo của điểm TOEIC (ETS, PDF)', 'https://ets.org/pdfs/toeic/toeic-listening-reading-score-user-guide.pdf'],
      ['Sổ tay thí sinh của ETS (PDF)', 'https://www.ets.org/content/dam/ets-org/pdfs/toeic/toeic-listening-reading-test-examinee-handbook.pdf']
    ],
    note: 'Câu hỏi tự soạn theo dạng đề, không phải đề của ETS. Part 1 dùng mô tả bằng chữ thay cho ảnh. Phần nghe là giọng máy, đều và rõ hơn băng thật, nên cần luyện thêm bằng đề có băng. TOEIC là nhãn hiệu của ETS.'
  }
};
