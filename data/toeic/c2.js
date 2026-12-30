/* TOEIC 13–24: Nền tảng 2 */
L('toeic-13', {
  t: 'Part 5: đại từ',
  g: ['Chọn đúng dạng đại từ theo vị trí', 'Dùng đúng those, the other, on one’s own'],
  k: [
    ['table', ['Vị trí', 'Dạng', 'Ví dụ'], [
      ['trước động từ', 'I, he, they', '<b>They</b> agreed.'], ['sau động từ, giới từ', 'me, him, them', 'Contact <b>me</b>.'],
      ['trước danh từ', 'my, his, their', '<b>their</b> office'], ['đứng một mình', 'mine, his, theirs', 'That one is <b>theirs</b>.'],
      ['trùng chủ ngữ / nhấn mạnh', 'myself, himself, themselves', 'He did it <b>himself</b>.']]],
    ['ul', ['<b>those who</b> = những người mà. <b>those of</b> thay cho danh từ số nhiều đã nhắc.', '<b>on one’s own = by oneself</b>: tự mình.', 'Có hai cái: <b>one … the other</b>. Còn nhiều cái: <b>one … another</b>.']]
  ],
  q: [
    ['p5form', 'Mr. Tran prepared the entire report ______.', ['himself', 'him', 'his', 'he'], 'Nhấn mạnh tự mình làm.'],
    ['p5form', 'Employees should keep ______ ID cards with them at all times.', ['their', 'them', 'theirs', 'themselves'], 'Trước danh từ “ID cards”.'],
    ['p5form', 'Our prices are lower than ______ of our competitors.', ['those', 'that', 'them', 'this'], '“Those” thay cho “prices” (số nhiều).'],
    ['p5form', '______ who register early will receive a discount.', ['Those', 'Their', 'That', 'Them'], '“Those who”: những người mà.'],
    ['p5form', 'Ms. Ito designed the logo on her ______.', ['own', 'self', 'herself', 'hers'], '“On her own”: tự mình.'],
    ['p5form', 'We have two printers. One is broken, and ______ is out of ink.', ['the other', 'others', 'other', 'each other'], 'Trong hai cái, cái còn lại là “the other”.'],
    ['p5form', 'If you have any questions, please contact Mr. Diaz or ______.', ['me', 'I', 'myself', 'mine'], 'Tân ngữ của “contact”. Dùng “myself” ở đây là lỗi thường gặp.'],
    ['p5form', 'This laptop is mine, and that one is ______.', ['hers', 'her', 'she', 'herself'], 'Đứng một mình, thay cho “her laptop”.']
  ]
});

L('toeic-14', {
  t: 'Part 4: tin nhắn thoại',
  g: ['Đoán trước bố cục của tin nhắn', 'Bắt được yêu cầu ở cuối bài'],
  k: [
    ['flow', ['Xưng tên, nơi làm<small>Who? Where?</small>', 'Lý do gọi<small>I’m calling about…</small>', 'Chi tiết, vấn đề<small>but, unfortunately</small>', 'Yêu cầu<small>Please call me back…</small>']],
    ['tip', 'Ba câu hỏi gần như luôn theo thứ tự trên. Trả lời xong câu 1 thì mắt chuyển ngay sang câu 2, đừng đợi hết bài.'],
    ['terms', [
      ['worn', 'bị mòn', 'The tires are worn.'],
      ['overnight', 'qua đêm', 'keep the car overnight'],
      ['at no charge', 'miễn phí', '= free of charge'],
      ['approval', 'sự chấp thuận', 'I need your approval.'],
      ['leak', 'sự rò rỉ, bị rò', 'a water leak']]]
  ],
  q: [
    { s: `M: Hello, this message is for Ms. Fields. This is Kevin from Harbor Auto Repair. We’ve finished checking your car. The brakes are fine, but two of the tires are worn and should be replaced. We can do it today for one hundred and eighty dollars. Please call me back before noon to let me know. If I don’t hear from you, we’ll keep the car here overnight at no charge. Thank you.`,
      q: [
        ['p4', 'Where does the speaker work?', ['At a repair shop', 'At a car rental agency', 'At a gas station', 'At a parking garage'], '“Harbor Auto Repair”.'],
        ['p4', 'What problem does the speaker mention?', ['Some tires are worn.', 'The brakes are broken.', 'A part is out of stock.', 'A bill was not paid.'], '“The brakes are fine, but two of the tires are worn.” Thông tin sau “but” là đáp án.'],
        ['p4', 'What should the listener do before noon?', ['Return a call', 'Pick up her car', 'Pay a deposit', 'Buy new tires'], '“Please call me back before noon.”']
      ] },
    { s: `F: Hi, Daniel. It’s Priya from the events team. I’m calling about the client lunch on Thursday. The restaurant just told me that their private room has a water leak, so we can’t use it. I found another place, Lemon Tree Bistro. It’s a five-minute walk from the office, and it has a quiet room for twelve. The menu is a little more expensive, so I need your approval. I’ve just emailed you the menu and the prices. Could you look at them and reply by the end of the day?`,
      q: [
        ['p4', 'Why is the speaker calling?', ['To suggest a new location', 'To cancel a client meeting', 'To order food for the office', 'To report a leak at work'], 'Phòng ở nhà hàng cũ bị rò nước nên đề xuất chỗ khác.'],
        ['p4', 'What does the speaker say about Lemon Tree Bistro?', ['It is close to the office.', 'It is cheaper than the first place.', 'It is closed on Thursdays.', 'It has no private rooms.'], '“A five-minute walk from the office”.'],
        ['p4', 'What does the speaker ask Daniel to do?', ['Review an email', 'Call the restaurant', 'Invite twelve clients', 'Walk to the office'], 'Xem thực đơn và giá đã gửi qua email.']
      ] }
  ]
});

L('toeic-15', {
  t: 'Part 5: mệnh đề quan hệ',
  g: ['Chọn who, which, whose, where trong 15 giây', 'Nhận ra mệnh đề rút gọn'],
  k: [
    ['table', ['Từ', 'Thay cho', 'Phía sau'], [
      ['who / that', 'người', 'động từ (văn nói còn dùng trước S + V)'], ['whom', 'người', 'chủ ngữ + động từ, hoặc sau giới từ'], ['which / that', 'vật', 'động từ hoặc S + V'],
      ['whose', 'sở hữu', '<b>danh từ</b>'], ['where / when', 'nơi / lúc', 'câu đủ ý'], ['what', 'điều mà', 'không có danh từ đứng trước']]],
    ['trap', 'Sau <b>dấu phẩy</b> hoặc <b>giới từ</b> không dùng “that”.'],
    ['p', 'Rút gọn: “anyone <b>who is interested</b> in” → “anyone <b>interested</b> in”; “people <b>who live</b> here” → “people <b>living</b> here”.']
  ],
  q: [
    ['p5link', 'The consultant ______ led the workshop has twenty years of experience.', ['who', 'which', 'whose', 'whom'], 'Người làm chủ ngữ của “led”.'],
    ['p5link', 'We need a supplier ______ prices are competitive.', ['whose', 'who', 'which', 'that'], 'Theo sau là danh từ “prices” thuộc về nhà cung cấp.'],
    ['p5link', 'The building ______ the conference was held is near the station.', ['where', 'which', 'when', 'what'], 'Phần sau đủ ý (“the conference was held”) nên dùng “where”.'],
    ['p5link', 'The brochure, ______ was printed last week, contains two errors.', ['which', 'that', 'who', 'what'], 'Sau dấu phẩy không dùng “that”.'],
    ['p5link', 'The client with ______ we met yesterday has signed the contract.', ['whom', 'who', 'which', 'that'], 'Sau giới từ, chỉ người: “whom”.'],
    ['p5link', 'Please tell us ______ you liked most about your stay.', ['what', 'that', 'whose', 'where'], 'Không có danh từ đứng trước: “what” = điều mà.'],
    ['p5form', 'Anyone ______ in volunteering should contact Ms. Bell.', ['interested', 'interesting', 'interests', 'interest'], 'Rút gọn từ “who is interested in”.'],
    ['p5link', 'The software allows managers to track orders ______ are delayed.', ['that', 'who', 'where', 'they'], 'Vật làm chủ ngữ của “are delayed”.']
  ]
});

L('toeic-16', {
  t: 'Part 7: quảng cáo và thông báo',
  g: ['Đọc câu hỏi trước, đoạn văn sau', 'Xử lý câu hỏi có chữ NOT'],
  k: [
    ['ol', ['Đọc tiêu đề để biết loại văn bản.', 'Đọc câu hỏi, nhớ từ khóa trong đầu (phòng thi TOEIC không cho viết vào đề).', 'Quét tìm từ khóa hoặc <b>từ đồng nghĩa</b> của nó.', 'So từng lựa chọn với bài. Câu <b>NOT</b> thì loại ba ý có trong bài.']],
    ['terms', [
      ['estimate', 'báo giá ước tính', 'a free estimate'],
      ['one-time', 'một lần', 'one-time cleaning'],
      ['extra fee', 'phụ phí', 'for an extra fee'],
      ['shut off', 'ngắt', 'The water will be shut off.'],
      ['inconvenience', 'sự bất tiện', 'We apologize for the inconvenience.'],
      ['resident', 'cư dân', 'a notice to residents']]]
  ],
  q: [
    { h: 'Advertisement', p: `<b>Brightline Cleaning Services</b>
Is your office ready for visitors? Brightline cleans offices, shops, and clinics across the Dunmore area, seven days a week.
• Daily, weekly, or one-time cleaning
• Safe products with no strong smell
• Free estimate within 24 hours
New customers who sign a six-month contract before May 31 receive the first month at half price. Window cleaning is available for an extra fee.
Call 555-0142 or visit brightline.example.com.`,
      q: [
        ['p7', 'For whom is the advertisement most likely intended?', ['Business owners', 'Hotel guests', 'Cleaning staff', 'Home buyers'], 'Dịch vụ cho văn phòng, cửa hàng, phòng khám.'],
        ['p7', 'How can new customers get a discount?', ['By signing a six-month contract in time', 'By ordering window cleaning', 'By calling within 24 hours', 'By visiting the main office'], 'Ký hợp đồng sáu tháng trước 31/5 thì tháng đầu nửa giá.'],
        ['p7', 'Which service costs extra?', ['Window cleaning', 'Weekend service', 'Safe products', 'An estimate'], 'Bài chỉ nói lau cửa kính là tính thêm phí.']
      ] },
    { h: 'Notice', p: `<b>Notice to Residents</b>
The water supply to Maple Court Apartments will be shut off on Thursday, June 12, from 9:00 A.M. to 1:00 P.M. so that a damaged pipe can be replaced. We recommend storing some water the night before. The laundry room will stay closed until Friday morning.
We apologize for the inconvenience. Questions may be directed to the building office at extension 40.`,
      q: [
        ['p7', 'What is the purpose of the notice?', ['To announce a temporary interruption', 'To advertise available apartments', 'To report an increase in water bills', 'To introduce a new building manager'], 'Cắt nước tạm thời để thay ống.'],
        ['p7', 'What are residents advised to do?', ['Save some water in advance', 'Do their laundry on Thursday', 'Check their own water pipes', 'Visit the office before June 12'], '“Storing some water the night before”.'],
        ['p7', 'When can residents use the laundry room again?', ['On Friday', 'On Thursday afternoon', 'On Wednesday night', 'On Saturday'], '“Closed until Friday morning”. Có nước lại từ 1 giờ chiều thứ Năm nhưng phòng giặt vẫn đóng.']
      ] }
  ]
});

L('toeic-17', {
  t: 'Part 5: to V hay V-ing',
  g: ['Thuộc hai nhóm động từ', 'Không nhầm “to” giới từ với “to” nguyên mẫu'],
  k: [
    ['cmp', ['+ to V', ['plan, decide, agree, offer', 'expect, hope, manage, fail', 'would like, be scheduled']], ['+ V-ing', ['consider, suggest, recommend', 'avoid, finish, postpone, enjoy', 'mọi giới từ: before, by, without']]],
    ['table', ['Mẫu có tân ngữ', 'Ví dụ'], [['ask / allow / remind / enable / require + O + to V', 'allow staff <b>to work</b> from home'], ['let / make + O + V', 'let us <b>know</b>'], ['help + (O) + (to) V', 'help customers <b>find</b> it']]],
    ['trap', '“to” là <b>giới từ</b> trong: look forward <b>to meeting</b>, be committed <b>to reducing</b>, be used <b>to working</b>.']
  ],
  q: [
    ['p5verb', 'The company plans ______ two more factories next year.', ['to build', 'building', 'build', 'built'], '“Plan to do”.'],
    ['p5verb', 'Ms. Lee suggested ______ the deadline by a week.', ['extending', 'to extend', 'extend', 'extended'], '“Suggest doing”.'],
    ['p5verb', 'We look forward to ______ closely with you again.', ['working', 'work', 'worked', 'be working'], '“To” là giới từ nên theo sau là V-ing.'],
    ['p5verb', 'The new software enables staff ______ orders more quickly.', ['to process', 'processing', 'process', 'processed'], '“Enable + người + to do”.'],
    ['p5verb', 'Before ______ the machine, read the instructions carefully.', ['operating', 'operate', 'operated', 'operation'], 'Sau giới từ dùng V-ing; có tân ngữ “the machine” nên không dùng danh từ.'],
    ['p5verb', 'Please remember ______ the lights when you leave.', ['to turn off', 'turning off', 'turn off', 'turned off'], '“Remember to do”: nhớ phải làm. “Remember doing”: nhớ là đã làm.'],
    ['p5verb', 'The manager let the team ______ early on Friday.', ['leave', 'to leave', 'leaving', 'left'], '“Let + người + động từ nguyên mẫu”.'],
    ['p5verb', 'The firm is committed to ______ its energy use.', ['reducing', 'reduce', 'reduction', 'reduced'], '“Be committed to doing”.']
  ]
});

L('toeic-18', {
  t: 'Part 3: hiểu ngụ ý và đọc bảng',
  g: ['Suy ra ý định từ ngữ cảnh, không dịch từng chữ', 'Kết hợp thông tin nghe được với bảng cho sẵn'],
  k: [
    ['ul', ['Câu ngụ ý: “Why does the man say, …?”. Đáp án là <b>ý của câu đó trong tình huống</b>, thường không trùng nghĩa đen.', 'Câu có bảng: “Look at the graphic.” Người nói sẽ <b>không đọc thẳng đáp án</b>, chỉ cho manh mối.', 'Bài ba người: hỏi “one of the women”, “the men”. Nghe kỹ giọng.']],
    ['terms', [
      ['It’s tight', 'sát thời gian', 'I know it’s tight, but…'],
      ['Count me in', 'cho tôi tham gia với', 'If you’re going, count me in.'],
      ['first thing in the morning', 'ngay đầu giờ sáng', ''],
      ['make it', 'kịp, tới được', 'I don’t think we’ll make it.']]]
  ],
  q: [
    { s: `F: Thanks for staying late, everyone. How close are we to finishing the catalog?
M: The text is done, but I’m still waiting for photos of the garden chairs.
F2: The photographer said she would send them tonight.
M: Tonight? The printer needs the files by eight tomorrow morning.
F: I know it’s tight, but we’ve done it before. Let’s put the photos in first thing in the morning. I’ll bring breakfast.
F2: In that case, count me in.`,
      q: [
        ['p3', 'What are the speakers working on?', ['A product catalog', 'A garden design', 'A breakfast menu', 'A photo exhibition'], '“How close are we to finishing the catalog?”'],
        ['p3', 'Why does the man say, “Tonight”?', ['He is worried about a deadline.', 'He is free in the evening.', 'He wants to hear the date again.', 'He prefers to work at night.'], 'Ngay sau đó là hạn 8 giờ sáng hôm sau.'],
        ['p3', 'What does one of the women offer to do?', ['Bring some food', 'Take some photos', 'Call the printer', 'Write some text'], '“I’ll bring breakfast.”']
      ] },
    { p: `<table><thead><tr><th>Train</th><th>Departs</th><th>Arrives Milford</th></tr></thead><tbody><tr><td>101</td><td>8:10</td><td>9:55</td></tr><tr><td>205</td><td>9:00</td><td>10:30</td></tr><tr><td>117</td><td>9:40</td><td>11:25</td></tr><tr><td>209</td><td>10:30</td><td>12:00</td></tr></tbody></table>`,
      s: `M: Good morning. I need a ticket to Milford, please. My meeting starts at eleven.
F: Let me check. There’s an express at nine, but it’s completely full.
M: Oh, no. Is there anything earlier?
F: Yes, but it takes a little longer because it stops at every station. You’d still arrive about an hour before your meeting.
M: That’s fine. I’ll take it. Can I pay by card?
F: Of course. The machine is right there.`,
      q: [
        ['p3', 'What is the purpose of the man’s trip?', ['To attend a meeting', 'To visit his family', 'To see a doctor', 'To look for a hotel'], '“My meeting starts at eleven.”'],
        ['p3', 'Look at the graphic. Which train will the man take?', ['101', '205', '117', '209'], 'Chuyến sớm hơn 9:00, tới 9:55, trước cuộc họp khoảng một tiếng.'],
        ['p3', 'How will the man pay?', ['By card', 'In cash', 'By check', 'With a voucher'], '“Can I pay by card?”']
      ] }
  ]
});

L('toeic-19', {
  t: 'Part 5: so sánh và trạng từ',
  g: ['Chọn đúng dạng so sánh', 'Phân biệt late / lately, high / highly, near / nearly'],
  k: [
    ['table', ['Dấu hiệu', 'Dạng'], [['than', 'so sánh hơn'], ['the … of all / in the company', 'so sánh nhất'], ['as … as', 'dạng gốc'], ['much, far, even, considerably +', 'so sánh hơn (không dùng very)'], ['no later than, at least, up to', 'cụm cố định với số, ngày']]],
    ['table', ['Từ', 'Nghĩa', 'Từ dễ nhầm', 'Nghĩa'], [
      ['late', 'muộn', 'lately', 'gần đây'], ['hard', 'chăm, vất vả', 'hardly', 'hầu như không'], ['high', 'cao', 'highly', 'rất, hết sức'], ['near', 'gần', 'nearly', 'gần như, xấp xỉ'], ['close', 'gần', 'closely', 'kỹ, chặt chẽ']]]
  ],
  q: [
    ['p5form', 'This year’s sales were ______ than we had expected.', ['higher', 'high', 'highest', 'highly'], 'Có “than” nên dùng so sánh hơn.'],
    ['p5form', 'Of the three proposals, Mr. Park’s is the ______.', ['most practical', 'more practical', 'practical', 'practically'], '“Of the three … the”: so sánh nhất.'],
    ['p5form', 'The new model is ______ more efficient than the old one.', ['considerably', 'very', 'too', 'so'], 'Nhấn mạnh so sánh hơn: much, far, considerably. Không dùng “very more”.'],
    ['p5form', '______ 300 people attended the opening ceremony.', ['Approximately', 'Approximate', 'Approximation', 'Approximated'], 'Trạng từ đứng trước con số.'],
    ['p5form', 'The deliveries have been arriving ______, so customers are complaining.', ['late', 'lately', 'latest', 'lateness'], '“Arrive late”: tới muộn. “Lately” là gần đây.'],
    ['p5form', 'Applications must be received no ______ than April 30.', ['later', 'late', 'latest', 'lately'], '“No later than”: chậm nhất là.'],
    ['p5form', 'The second version is as ______ as the first, but much cheaper.', ['reliable', 'reliably', 'more reliable', 'reliability'], '“is as ___ as”: tính từ dạng gốc.'],
    ['p5form', 'The seminar was ______ recommended by last year’s participants.', ['highly', 'high', 'higher', 'highest'], '“Highly recommended”: được nhiệt tình giới thiệu.']
  ]
});

L('toeic-20', {
  t: 'Part 7: email',
  g: ['Tìm mục đích ở đoạn đầu, yêu cầu ở đoạn cuối', 'Làm được câu chèn câu và câu đồng nghĩa'],
  k: [
    ['table', ['Loại câu hỏi', 'Cách làm'], [
      ['Why was the email sent?', 'Đọc 2 câu đầu, chú ý sau “unfortunately”, “would like to”'],
      ['What is true / indicated about…?', 'Quét tên riêng, so từng ý'],
      ['The word “X” is closest in meaning to', 'Thay từng lựa chọn vào câu, không theo nghĩa phổ biến'],
      ['Where does the sentence belong?', 'Tìm từ nối: this, however, also, he… phải có thứ để chỉ tới']]],
    ['terms', [
      ['in stock', 'còn hàng', 'These are in stock.'],
      ['cover the cost', 'chi trả chi phí', 'We will cover the cost.'],
      ['premium', 'cao cấp', 'our premium line'],
      ['in time', 'kịp lúc', 'print the logo in time']]]
  ],
  q: [
    { h: 'Email', p: `<b>To:</b> Elena Marsh · <b>From:</b> Thomas Reyes · <b>Date:</b> March 3
<b>Subject:</b> Your order #4471
Dear Ms. Marsh,
Thank you for your order of 40 conference bags. Unfortunately, the navy blue bags you selected are out of stock, and our supplier cannot send more until March 28. — [1] — We understand that your event begins on March 20, so we would like to offer two options.
First, we can send the same bag in dark gray. These are in stock and would reach you by March 10. — [2] — Second, we can send navy bags from our premium line. They normally cost $4 more each, but we would cover the difference. — [3] —
Please let us know your choice by March 6 so that we can print your logo in time. — [4] — I have attached photos of both bags.
Sincerely,
Thomas Reyes, Packwell Supplies`,
      q: [
        ['p7', 'Why did Mr. Reyes write the email?', ['To propose solutions to a problem', 'To confirm that an order was shipped', 'To request payment for some bags', 'To invite Ms. Marsh to an event'], 'Hết hàng, nên đưa ra hai phương án.'],
        ['p7', 'What is true about the gray bags?', ['They are available now.', 'They cost $4 more each.', 'They have no logo.', 'They belong to the premium line.'], '“These are in stock.” Dòng cao cấp là túi navy.'],
        ['p7', 'The word “cover” in paragraph 2 is closest in meaning to', ['pay', 'hide', 'report', 'wrap'], '“Cover the difference”: chi trả phần chênh lệch.'],
        ['p7', 'In which position does the following sentence best belong? “We are very sorry about this delay.”', ['[1]', '[2]', '[3]', '[4]'], '“This delay” phải chỉ tới việc nhà cung cấp chưa gửi hàng được tới 28/3.'],
        ['p7', 'By when should Ms. Marsh reply?', ['March 6', 'March 10', 'March 20', 'March 28'], '“Please let us know your choice by March 6.”']
      ] }
  ]
});

L('toeic-21', {
  t: 'Part 6: điền vào đoạn văn',
  g: ['Đọc cả câu trước và sau chỗ trống', 'Chọn câu chèn phù hợp mạch văn'],
  k: [
    ['table', ['Dạng', 'Nhìn vào'], [['Từ loại, giới từ', 'câu chứa chỗ trống'], ['Thì của động từ', 'ngày tháng và các câu khác trong bài'], ['Từ nối', 'quan hệ giữa câu trước và câu sau'], ['Chèn cả câu', 'câu trước, câu sau, các từ this, it, they']]],
    ['cmp', ['Thêm ý', ['In addition', 'Moreover', 'Also']], ['Đối lập', ['However', 'Nevertheless', 'On the other hand']], ['Kết quả', ['Therefore', 'As a result', 'Accordingly']], ['Điều kiện', ['Otherwise', 'In that case', 'If so']]],
    ['tip', 'Câu chèn: loại câu <b>trái với thông tin đã có</b> trước, rồi mới chọn câu nối mạch tốt nhất.']
  ],
  q: [
    { h: 'Memo', p: `<b>Subject:</b> Parking area
The west parking area will be closed from Monday, May 4, to Friday, May 8. During this period, workers <b>(1) ______</b> the surface and painting new lines. Employees who usually park there should use the area behind Building C. <b>(2) ______</b>, shuttle buses will run between Building C and the main entrance every ten minutes. <b>(3) ______</b> We expect the work to finish on time, but the schedule depends <b>(4) ______</b> the weather.`,
      q: [
        ['p6', '(1)', ['will be repairing', 'repaired', 'have repaired', 'repair'], 'Việc trong tương lai, song song với “painting”: “will be repairing … and painting”.'],
        ['p6', '(2)', ['In addition', 'Nevertheless', 'Otherwise', 'For example'], 'Bổ sung thêm một hỗ trợ cho nhân viên.'],
        ['p6', '(3)', ['Please allow a little extra time for your trip.', 'The buses were sold last year.', 'Building C is now permanently closed.', 'New employees will be hired in May.'], 'Phải đi xe trung chuyển nên cần thêm thời gian. Các câu khác trái mạch hoặc lạc đề.'],
        ['p6', '(4)', ['on', 'of', 'to', 'with'], '“Depend on”.']
      ] },
    { h: 'Letter', p: `Dear Mr. Okafor,
Thank you for subscribing to <i>Modern Kitchen</i> magazine. Your first issue <b>(1) ______</b> by the end of this month. As a new subscriber, you also have full access to our online recipe <b>(2) ______</b>, which contains more than 5,000 dishes. To log in, simply enter the customer number printed on the enclosed card. <b>(3) ______</b> If you have any trouble, our support team is available on weekdays and will be <b>(4) ______</b> to help.`,
      q: [
        ['p6', '(1)', ['will arrive', 'arrived', 'has arrived', 'arriving'], '“By the end of this month” là tương lai.'],
        ['p6', '(2)', ['collection', 'collect', 'collector', 'collected'], '“Recipe collection”: bộ công thức. “which contains” cần danh từ chỉ vật.'],
        ['p6', '(3)', ['Please keep this number in a safe place.', 'Your subscription has already expired.', 'The kitchen will open again next week.', 'We no longer publish recipes online.'], '“This number” chỉ mã khách hàng vừa nhắc.'],
        ['p6', '(4)', ['happy', 'happily', 'happiness', 'happier than'], '“be happy to help”.']
      ] }
  ]
});

L('toeic-22', {
  t: 'Part 4: thông báo và bài nói trong cuộc họp',
  g: ['Đoán loại bài nói từ câu đầu tiên', 'Nghe được chi tiết sau because, however, so'],
  k: [
    ['table', ['Câu mở đầu', 'Loại bài', 'Hay hỏi'], [
      ['Attention, passengers / shoppers', 'thông báo', 'thay đổi gì, vì sao'],
      ['Good morning, everyone. Before we start…', 'họp nội bộ', 'vấn đề, việc tiếp theo'],
      ['Welcome to the … tour', 'hướng dẫn viên', 'điểm đến, lưu ý'],
      ['Are you tired of…?', 'quảng cáo', 'sản phẩm, ưu đãi'],
      ['Good evening. This is … with the news', 'bản tin', 'ai làm gì, khi nào'],
      ['It is my pleasure to introduce…', 'giới thiệu người', 'nghề, thành tích']]],
    ['terms', [
      ['connecting flight', 'chuyến bay nối', 'have a connecting flight'],
      ['patience', 'sự kiên nhẫn', 'Thank you for your patience.'],
      ['draft', 'bản nháp', 'the first draft'],
      ['double', 'gấp đôi', 'double our target']]]
  ],
  q: [
    { s: `F: Attention, passengers on Flight 286 to Denver. Because of strong winds, our departure has been delayed by about forty minutes. The new departure time is 4:15. The gate has also changed. Please go to Gate 22, which is next to the food court. Passengers who have a connecting flight in Denver should speak with an agent at the service desk. Thank you for your patience.`,
      q: [
        ['p4', 'What caused the delay?', ['Strong winds', 'A mechanical problem', 'A late crew', 'Heavy traffic'], '“Because of strong winds”.'],
        ['p4', 'Where is the new gate?', ['Near the food court', 'Near the service desk', 'Across from security', 'In another terminal'], '“Gate 22, which is next to the food court”.'],
        ['p4', 'Who should speak with an agent?', ['Passengers with connecting flights', 'Passengers with large bags', 'Passengers traveling with children', 'Passengers in the first group'], 'Nêu gần cuối bài.']
      ] },
    { s: `M: Good morning, everyone. Before we start, I have some news about our mobile app. Last month it was downloaded more than ten thousand times, which is double our target. However, many users say that the payment page is confusing. So for the next three weeks, the design team will focus only on that page. Sonia will show you the first draft in a moment. Please write down any comments, and we’ll discuss them after her presentation.`,
      q: [
        ['p4', 'What does the speaker say about the app?', ['It was more popular than expected.', 'It was released last week.', 'It is too expensive for users.', 'It will be replaced by a website.'], '“Double our target”: gấp đôi mục tiêu.'],
        ['p4', 'What will the design team work on?', ['A payment page', 'A company logo', 'A sales target', 'A user survey'], '“The payment page is confusing … focus only on that page.”'],
        ['p4', 'What will listeners most likely do next?', ['Watch a presentation', 'Download an app', 'Take a lunch break', 'Vote on a design'], '“Sonia will show you the first draft in a moment.”']
      ] }
  ]
});

L('toeic-23', {
  t: 'Part 5: phân từ V-ing và V-ed',
  g: ['Chọn đúng -ing (gây ra) hay -ed (chịu, cảm thấy)', 'Nhận ra phân từ mở đầu câu'],
  k: [
    ['cmp', ['V-ing: chủ động, gây ra', ['a <b>growing</b> company', 'The results are <b>surprising</b>.', 'visitors <b>entering</b> the plant']], ['V-ed: bị động, cảm thấy', ['the <b>attached</b> file', 'We were <b>surprised</b>.', 'a building <b>located</b> downtown']]],
    ['table', ['Cụm cố định', 'Nghĩa'], [['as requested / as scheduled', 'như yêu cầu / như lịch'], ['When using…, Before leaving…', 'chủ ngữ hiểu ngầm, nghĩa chủ động dùng V-ing; bị động dùng V3 (When asked…)'], ['Located in…, Founded in 1990…', 'mở đầu câu bằng V-ed']]],
    ['tip', 'Hỏi: danh từ đó <b>làm</b> hay <b>bị</b>? Khách <i>cảm thấy</i> không hài lòng → <b>dissatisfied</b> customers.']
  ],
  q: [
    ['p5form', 'The results of the experiment were ______.', ['disappointing', 'disappointed', 'disappoint', 'disappointedly'], 'Kết quả gây thất vọng: -ing.'],
    ['p5form', 'Customers ______ with the service may request a refund.', ['dissatisfied', 'dissatisfying', 'dissatisfy', 'dissatisfaction'], 'Khách cảm thấy không hài lòng: -ed, rút gọn từ “who are dissatisfied”.'],
    ['p5form', '______ in the city center, the hotel is popular with tourists.', ['Located', 'Locating', 'Location', 'Locate'], 'Khách sạn được đặt ở trung tâm.'],
    ['p5form', 'Please review the ______ document and sign page 3.', ['attached', 'attaching', 'attachment', 'attach'], 'Tài liệu được đính kèm.'],
    ['p5form', 'Visitors ______ the factory must wear safety glasses.', ['entering', 'entered', 'enter', 'entrance'], 'Khách đi vào (chủ động): rút gọn từ “who enter”.'],
    ['p5form', 'When ______ a complaint, stay calm and listen first.', ['handling', 'handled', 'handle', 'handles'], '“When + V-ing” khi hai vế cùng chủ ngữ và nghĩa chủ động (bạn xử lý khiếu nại).'],
    ['p5form', 'We have a ______ number of online customers.', ['growing', 'grown', 'grow', 'growth'], '“A growing number of”: số lượng ngày càng tăng.'],
    ['p5form', 'The seminar was so ______ that many people asked for the slides.', ['informative', 'informed', 'information', 'inform'], 'Buổi hội thảo nhiều thông tin: “informative”. “Informed” là “nắm đủ thông tin”: an informed customer, an informed decision.']
  ]
});

L('toeic-24', {
  t: 'Kiểm tra 2: hết phần nền tảng', mode: 'test', lim: 20, pick: 6,
  g: ['Đạt từ 72%', 'Part 5 đúng ít nhất 3 trên 4 câu mới'],
  k: [['p', 'Sau bài này TOEIC tạm nghỉ tới đầu tháng 7 để bạn dồn sức cho PMP và N1. Trong lúc nghỉ, học kho từ TOEIC 5 phút mỗi ngày là đủ giữ nhịp.']],
  q: [
    ['p2', 'Whose turn is it to clean the kitchen?', ['I think it’s mine.', 'Turn it off, please.', 'Yes, it’s clean.'], '“Whose” cần sở hữu.'],
    ['p2', 'Shouldn’t we invite the new clients, too?', ['I’ve already sent the invitations.', 'Two o’clock is fine.', 'No, it isn’t new.'], '“Too” và “two” là bẫy âm. Đáp gián tiếp: đã mời rồi.'],
    { s: `M: Are you tired of keeping paper receipts? At Fenton Office Supplies, we’ve just launched a membership card that keeps every receipt in one place. Sign up at any store this week, and you’ll get fifteen percent off your first purchase. The card is free, and it works at all twelve of our locations. You can also check your points online. Hurry, because the offer ends on Sunday.`,
      q: [
        ['p4', 'What is being advertised?', ['A membership card', 'A printing service', 'A new store', 'An accounting course'], '“We’ve just launched a membership card.”'],
        ['p4', 'What can customers receive this week?', ['A discount', 'A free notebook', 'Free delivery', 'A gift card'], '“Fifteen percent off your first purchase”.'],
        ['p4', 'What is mentioned about the company?', ['It has twelve locations.', 'It opened on Sunday.', 'It sells only online.', 'It makes its own paper.'], '“All twelve of our locations”.']
      ] },
    ['p5link', 'The chef, ______ restaurant won an award, will teach a class.', ['whose', 'who', 'whom', 'which'], 'Theo sau là danh từ “restaurant”: sở hữu.'],
    ['p5verb', 'The board agreed ______ the project for another year.', ['to fund', 'funding', 'fund', 'funded'], '“Agree to do”.'],
    ['p5form', 'The instructions were so ______ that nobody could follow them.', ['confusing', 'confusion', 'confuse', 'confusedly'], 'Hướng dẫn gây khó hiểu: tính từ -ing sau “so”.'],
    ['p5form', 'Our factory is much ______ than it was ten years ago.', ['cleaner', 'clean', 'cleanest', 'cleanly'], '“Much … than”: so sánh hơn.'],
    { h: 'Text messages', p: `<b>Nora Blake (9:12 A.M.)</b> Hi, Victor. I’m at the client’s office, but I left the sample tiles on my desk.
<b>Victor Cho (9:14 A.M.)</b> The small box next to your phone?
<b>Nora Blake (9:15 A.M.)</b> Yes. The presentation starts at 10:30. Is there any way to get them here?
<b>Victor Cho (9:16 A.M.)</b> Luis is driving to the airport at 9:30. He’ll pass right by you.
<b>Nora Blake (9:17 A.M.)</b> You’re a lifesaver! Could he leave them at the reception desk?
<b>Victor Cho (9:18 A.M.)</b> I’ll ask him now.`,
      q: [
        ['p7', 'What problem does Ms. Blake have?', ['She forgot some samples.', 'She missed a flight.', 'She cannot find an office.', 'She lost her phone.'], '“I left the sample tiles on my desk.”'],
        ['p7', 'At 9:17 A.M., what does Ms. Blake most likely mean when she writes, “You’re a lifesaver”?', ['She is grateful for the solution.', 'She needs medical help quickly.', 'She wants Victor to drive instead.', 'She thinks the plan is dangerous.'], 'Thành ngữ: bạn cứu nguy cho tôi rồi. Cô ấy cảm ơn vì có cách gửi mẫu tới.'],
        ['p7', 'What will Mr. Cho most likely do next?', ['Speak to Luis', 'Drive to the airport', 'Call the client', 'Start the presentation'], '“I’ll ask him now.”']
      ] }
  ]
});
