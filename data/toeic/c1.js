/* TOEIC 01–12: Nền tảng 1 */
L('toeic-01', {
  t: 'Bảy phần thi và bài chẩn đoán nhỏ',
  g: ['Biết mỗi phần hỏi gì, nhịp bao nhiêu giây một câu', 'Tìm ra phần nào đang yếu nhất qua 9 câu'],
  k: [
    ['table', ['Phần', 'Số câu', 'Việc phải làm', 'Nhịp'], [
      ['Part 1', '6', 'Nghe 4 câu, chọn câu tả đúng ảnh', 'Nghe một lần'],
      ['Part 2', '25', 'Nghe câu hỏi và 3 câu đáp', 'Nghe một lần'],
      ['Part 3', '39', 'Hội thoại, 3 câu hỏi mỗi bài', 'Đọc trước câu hỏi'],
      ['Part 4', '30', 'Một người nói, 3 câu hỏi mỗi bài', 'Đọc trước câu hỏi'],
      ['Part 5', '30', 'Điền từ vào câu', '20–25 giây'],
      ['Part 6', '16', 'Điền vào đoạn văn', '2 phút một bài'],
      ['Part 7', '54', 'Đọc hiểu', 'khoảng 1 phút']]],
    ['p', 'Sai không bị trừ điểm, nên <b>không bỏ trống câu nào</b>. Phần đọc tự chia thời gian: 10 phút cho Part 5, 8 phút cho Part 6, 55 phút cho Part 7.'],
    ['p', 'Dưới đây là bài chẩn đoán nhỏ. Làm hết sức nhưng đừng lo điểm. Ghi lại phần bạn thấy khó nhất.']
  ],
  q: [
    ['p1', 'Ảnh: một người đàn ông đội mũ bảo hộ đang trèo lên chiếc thang dựa vào tường gạch.', ['He is climbing a ladder.', 'He is painting a wall.', 'He is putting on a helmet.', 'He is carrying some bricks.'], '“Putting on” là đang đội vào. Trong ảnh mũ đã ở trên đầu, phải nói “wearing”.'],
    ['p2', 'When will the new printers arrive?', ['On Friday morning.', 'In the copy room.', 'Yes, I printed it.'], '“When” cần thời gian. “Printed” chỉ lặp âm với “printers”.'],
    { s: `F: Hi, this is Dana from the Riverside Hotel. I’m calling about the flowers for our lobby.
M: Hello, Dana. Is there a problem with this morning’s delivery?
F: The flowers are beautiful, but we received four vases instead of six, and we have a conference starting at noon.
M: I’m sorry about that. I’ll send a driver with the other two right away.`,
      q: [
        ['p3', 'What is the problem?', ['Some items are missing.', 'Some flowers are damaged.', 'A driver got lost.', 'An invoice is incorrect.'], '“Four vases instead of six”: thiếu hai bình.'],
        ['p3', 'What does the man say he will do?', ['Send a driver', 'Give a refund', 'Call a conference planner', 'Visit the hotel himself'], '“I’ll send a driver with the other two right away.”']
      ] },
    ['p5form', 'The committee was impressed by the ______ of the new design.', ['simplicity', 'simple', 'simply', 'simplify'], '“the ___ of” cần danh từ.'],
    ['p5verb', 'All invoices ______ by the accounting team before payment is made.', ['are reviewed', 'review', 'reviewing', 'have reviewed'], 'Hóa đơn được xem xét (bị động), có “by the accounting team”.'],
    ['p5link', 'The store will remain open ______ the renovation.', ['during', 'while', 'because', 'although'], 'Sau chỗ trống là cụm danh từ nên cần giới từ. Ba từ còn lại đi với mệnh đề.'],
    { h: 'Notice', p: `<b>Swimming Pool – Holiday Hours</b>
The pool will close at 4:00 P.M. on Thursday, December 31, and will stay closed on Friday, January 1. Regular hours begin again on Saturday. Members may use the gym as usual on both days.`,
      q: [
        ['p7', 'What is the purpose of the notice?', ['To announce a change in hours', 'To invite people to become members', 'To explain how to use a gym', 'To report repairs to a pool'], 'Thông báo giờ mở cửa dịp nghỉ lễ.'],
        ['p7', 'What can members do on January 1?', ['Use the gym', 'Swim until 4:00 P.M.', 'Renew a membership', 'Take a swimming lesson'], '“Members may use the gym as usual on both days.”']
      ] }
  ]
});

L('toeic-02', {
  t: 'Part 5: chọn đúng dạng từ',
  g: ['Nhìn vị trí chỗ trống là biết cần loại từ gì', 'Trả lời câu từ loại trong 15 giây'],
  k: [
    ['table', ['Vị trí', 'Cần', 'Ví dụ'], [
      ['a / the ___ of', 'danh từ', 'the <b>expansion</b> of the store'],
      ['___ + danh từ', 'tính từ', 'a <b>detailed</b> report'],
      ['be / become / seem ___', 'tính từ', 'It seems <b>reasonable</b>.'],
      ['động từ + ___', 'trạng từ', 'Sales rose <b>sharply</b>.'],
      ['be ___ + V-ed / V-ing', 'trạng từ', 'is <b>carefully</b> checked']]],
    ['cmp', ['Đuôi quen thuộc', ['Danh từ: -tion, -ment, -ness, -ity, -ance', 'Tính từ: -ive, -ful, -able, -al, -ous', 'Trạng từ: -ly']], ['Ngoại lệ hay ra thi', ['Tính từ đuôi -ly: friendly, timely, costly, likely', 'Danh từ đuôi -al: proposal, approval, renewal', 'Danh từ đuôi -ive: representative, initiative']]],
    ['tip', 'Đừng dịch cả câu. Nhìn <b>một từ trước và một từ sau</b> chỗ trống là đủ với phần lớn câu từ loại.']
  ],
  q: [
    ['p5form', 'Ms. Ortega gave a ______ presentation on the budget.', ['persuasive', 'persuade', 'persuasively', 'persuasion'], '“a ___ presentation”: tính từ đứng trước danh từ.'],
    ['p5form', 'Sales have risen ______ since the new website was launched.', ['steadily', 'steady', 'steadiness', 'steadying'], 'Bổ nghĩa cho động từ “have risen”: trạng từ.'],
    ['p5form', 'The ______ of the warehouse will take about three months.', ['expansion', 'expand', 'expansive', 'expanded'], '“The ___ of”: danh từ làm chủ ngữ.'],
    ['p5form', 'Please submit your ______ to the finance department by Friday.', ['proposal', 'propose', 'proposed', 'proposing'], 'Sau “your” cần danh từ. “Proposal” là danh từ dù có đuôi -al.'],
    ['p5form', 'Customers appreciate the ______ service at our downtown branch.', ['friendly', 'friends', 'friend', 'friendliness'], '“Friendly” là tính từ dù có đuôi -ly.'],
    ['p5form', 'The software is ______ updated to improve security.', ['regularly', 'regular', 'regularity', 'regulate'], '“is ___ updated”: trạng từ chen giữa be và V-ed.'],
    ['p5form', 'Employees must complete the ______ training before using the machines.', ['required', 'requiring', 'requirement', 'require'], 'Khóa đào tạo được yêu cầu, nên dùng V-ed.'],
    ['p5form', 'Mr. Han is ______ for approving all travel expenses.', ['responsible', 'responsibly', 'responsibility', 'response'], '“be responsible for”: chịu trách nhiệm về.']
  ]
});

L('toeic-03', {
  t: 'Part 2: câu hỏi Wh-',
  g: ['Bắt được từ để hỏi trong nửa giây đầu', 'Loại ngay câu Yes/No và câu lặp âm'],
  k: [
    ['table', ['Nghe thấy', 'Chờ câu đáp về'], [
      ['When / What time / How soon', 'thời gian'], ['Where', 'nơi chốn, đôi khi là người đang giữ'], ['Who / Whose', 'tên, chức vụ, phòng ban'],
      ['Why', 'lý do, có thể không có “because”'], ['How', 'cách thức, phương tiện, nhận xét'], ['How long / many / often', 'độ dài, số lượng, tần suất'], ['Which', 'the one…, tên cụ thể']]],
    ['trap', 'Ba kiểu bẫy: trả lời <b>Yes/No</b> cho câu Wh-, <b>lặp lại từ</b> trong câu hỏi, và từ <b>nghe na ná</b> (due / due to, train / training).'],
    ['tip', 'Vừa nghe vừa loại. Loại được hai câu thì câu còn lại là đáp án, dù bạn chưa hiểu hết.']
  ],
  q: [
    ['p2', 'Where can I pick up my security badge?', ['At the front desk.', 'Yes, it’s very secure.', 'Before nine o’clock.'], '“Where” cần nơi chốn.'],
    ['p2', 'Who’s in charge of the trade show booth?', ['Ms. Lindgren is, I believe.', 'There’s no extra charge.', 'It shows the new line.'], '“Who” cần người. “Charge” và “shows” là bẫy lặp âm.'],
    ['p2', 'How long is the training session?', ['About two hours.', 'It’s in Room 5.', 'By express train.'], '“How long” cần độ dài thời gian.'],
    ['p2', 'Why was the flight delayed?', ['There was heavy fog.', 'At Gate 12.', 'It lands at six.'], 'Lý do không nhất thiết phải bắt đầu bằng “because”.'],
    ['p2', 'Which of these designs do you prefer?', ['The one with the blue border.', 'Yes, I designed it.', 'I’d prefer to leave early.'], '“Which” thường đi với “the one…”.'],
    ['p2', 'When is the report due?', ['Not until next Wednesday.', 'It’s due to the weather.', 'To the regional manager.'], '“Not until” nghĩa là tới thứ Tư mới phải nộp. “Due to” là vì.'],
    ['p2', 'How do I get to the conference center?', ['Take the number 9 bus.', 'It was a good conference.', 'Around three hundred people.'], '“How do I get to” hỏi cách đi.'],
    ['p2', 'What did Mr. Sato think of the proposal?', ['He asked for a few changes.', 'He’s on the third floor.', 'I’ll propose a date.'], '“What … think of” hỏi ý kiến.']
  ]
});

L('toeic-04', {
  t: 'Part 5: thì của động từ',
  g: ['Tìm dấu hiệu thời gian trước khi chọn thì', 'Không dùng will sau if, when, once'],
  k: [
    ['table', ['Dấu hiệu', 'Thì'], [
      ['every day, usually, always', 'hiện tại đơn'], ['currently, at the moment', 'hiện tại tiếp diễn'],
      ['yesterday, last month, ago', 'quá khứ đơn'], ['since, for, over the past… years, recently, yet', 'hiện tại hoàn thành'],
      ['by the time + quá khứ', 'quá khứ hoàn thành'], ['next week, soon', 'tương lai'], ['by the end of this year', 'tương lai hoàn thành']]],
    ['fig', '<svg viewBox="0 0 400 130" role="img" aria-label="Trục thời gian: quá khứ hoàn thành trước quá khứ đơn, hiện tại hoàn thành kéo từ quá khứ tới nay, tương lai hoàn thành xong trước một mốc"><path d="M12 70h370" stroke="var(--mut)" stroke-width="2"/><path d="M376 63l10 7-10 7" fill="none" stroke="var(--mut)" stroke-width="2"/><g fill="var(--toeic)"><circle cx="50" cy="70" r="7"/><circle cx="118" cy="70" r="7"/><circle cx="318" cy="70" r="7"/></g><path d="M150 70h70" stroke="var(--toeic)" stroke-width="8" stroke-linecap="round"/><path d="M224 50v40" stroke="var(--ink)" stroke-width="2.5"/><g font-size="12.5" text-anchor="middle"><text x="46" y="50">had left</text><text x="118" y="98">arrived</text><text x="172" y="50">has worked</text><text x="224" y="108" font-weight="700">bây giờ</text><text x="318" y="50">will have opened</text></g></svg>', 'Quá khứ hoàn thành luôn xảy ra trước một mốc quá khứ khác.'],
    ['trap', 'Sau <b>if, when, once, as soon as, before, until</b>, việc tương lai vẫn dùng hiện tại: “Once the contract <b>is</b> signed, work will begin.”']
  ],
  q: [
    ['p5verb', 'Over the past five years, the company ______ its production capacity twice.', ['has increased', 'increases', 'is increasing', 'will increase'], '“Over the past five years” kéo tới hiện tại.'],
    ['p5verb', 'By the time the technician arrived, the staff ______ the problem themselves.', ['had solved', 'have solved', 'will solve', 'solve'], 'Giải quyết xong trước khi kỹ thuật viên tới.'],
    ['p5verb', 'Once the contract ______, construction will begin immediately.', ['is signed', 'will be signed', 'signs', 'signing'], 'Mệnh đề “once” dùng hiện tại; hợp đồng được ký nên bị động.'],
    ['p5verb', 'Ms. Kim ______ the Busan office next Thursday.', ['is visiting', 'visited', 'has visited', 'visiting'], 'Hiện tại tiếp diễn diễn tả lịch đã định.'],
    ['p5verb', 'The cafeteria ______ at 7 A.M. every weekday.', ['opens', 'open', 'opening', 'has opened'], '“Every weekday”: việc lặp lại.'],
    ['p5verb', 'By the end of this year, we ______ more than 40 new stores.', ['will have opened', 'had opened', 'were opening', 'opening'], '“By the end of this year”: hoàn thành trước một mốc tương lai.'],
    ['p5verb', 'The shipment ______ yesterday afternoon, two days ahead of schedule.', ['arrived', 'has arrived', 'arrives', 'will arrive'], '“Yesterday” đi với quá khứ đơn, không dùng hiện tại hoàn thành.'],
    ['p5link', 'Mr. Costa has worked in the legal department ______ 2019.', ['since', 'for', 'in', 'during'], '“Since” + mốc bắt đầu, “for” + khoảng thời gian.']
  ]
});

L('toeic-05', {
  t: 'Part 1: tả ảnh',
  g: ['Phân biệt trạng thái có sẵn và việc đang được làm', 'Thuộc 8 từ và cụm tả ảnh hay gặp'],
  k: [
    ['table', ['Mẫu câu', 'Khi nào đúng'], [
      ['is / are + V-ing', 'Người trong ảnh đang làm việc đó'],
      ['has been + V-ed', 'Vật đã ở trạng thái đó, không cần người'],
      ['is being + V-ed', 'Phải thấy <b>có người đang làm</b> việc đó']]],
    ['trap', '<b>putting on</b> là đang mặc vào, <b>wearing</b> là đang mặc sẵn. Ảnh không có người thì câu “is being…” gần như luôn sai.'],
    ['terms', [
      ['lean against', 'dựa vào', 'A bicycle is leaning against a wall.'],
      ['be stacked', 'được xếp chồng', 'Boxes are stacked in a corner.'],
      ['be lined up', 'được xếp thành hàng', 'Chairs are lined up along the wall.'],
      ['face each other', 'ngồi / đứng đối diện nhau', 'Two men are facing each other.'],
      ['browse', 'xem lướt hàng hóa, sách', 'She is browsing in a bookstore.'],
      ['examine', 'xem xét kỹ', 'He is examining a document.'],
      ['railing', 'lan can', 'People are standing by a railing.'],
      ['be unoccupied', 'để trống, không có người dùng', 'Some seats are unoccupied.']]]
  ],
  q: [
    ['p1', 'Ảnh: một phụ nữ đeo kính, hai tay đang gõ bàn phím, ly cà phê đặt cạnh màn hình.', ['She is typing on a keyboard.', 'She is drinking some coffee.', 'She is putting on her glasses.', 'She is turning off a monitor.'], 'Ly cà phê chỉ đặt cạnh màn hình. Kính đã đeo sẵn, không phải đang đeo vào.'],
    ['p1', 'Ảnh: phòng họp không có ai, ghế xếp quanh một chiếc bàn dài.', ['Chairs are arranged around a table.', 'Chairs are being put away.', 'People are seated in a room.', 'A table is being cleaned.'], 'Không có người nên hai câu “being” và câu có “people” đều sai.'],
    ['p1', 'Ảnh: xe đạp xếp thành hàng, khóa vào giá trên vỉa hè. Không có người.', ['Some bicycles are parked in a row.', 'A cyclist is riding on the sidewalk.', 'Some bicycles are being repaired.', 'A rack is being installed outside.'], 'Tả trạng thái: “parked in a row”.'],
    ['p1', 'Ảnh: hai người đàn ông bắt tay nhau qua bàn, trên bàn có giấy tờ.', ['The men are shaking hands.', 'The men are washing their hands.', 'The men are signing some papers.', 'The men are moving a table.'], '“Hands” lặp lại ở câu sai, phải nghe động từ.'],
    ['p1', 'Ảnh: khách hàng đứng trước kệ, tay cầm một hộp và đọc nhãn.', ['A customer is examining a product.', 'A customer is paying at a counter.', 'A customer is stocking some shelves.', 'A customer is pushing a cart.'], '“Stocking shelves” là xếp hàng lên kệ, việc của nhân viên.'],
    ['p1', 'Ảnh: công nhân mặc áo phản quang, đang dỡ thùng các-tông từ xe tải xuống.', ['Boxes are being unloaded from a truck.', 'Boxes have been stacked on a shelf.', 'A truck is being washed.', 'A worker is putting on a vest.'], 'Có người đang dỡ nên “being unloaded” đúng.'],
    ['p1', 'Ảnh: con thuyền buộc ở cầu cảng, mặt nước phẳng lặng, không có người.', ['A boat is tied to a dock.', 'A boat is passing under a bridge.', 'Passengers are boarding a boat.', 'A sail is being raised.'], '“Tied to a dock”: được buộc vào cầu cảng.']
  ]
});

L('toeic-06', {
  t: 'Part 5: hòa hợp chủ vị và bị động',
  g: ['Tìm đúng chủ ngữ thật của câu dài', 'Biết khi nào phải dùng bị động'],
  k: [
    ['table', ['Chủ ngữ', 'Động từ'], [
      ['Each / Every + danh từ số ít', 'số ít'], ['Each of the / One of the + danh từ số nhiều', 'số ít'], ['The number of + danh từ số nhiều', 'số ít'], ['A number of + danh từ số nhiều', 'số nhiều'],
      ['A (of / with / along with B)', 'chia theo A'], ['Either A or B / Neither A nor B', 'chia theo B']]],
    ['p', 'Mẹo tìm bị động: sau chỗ trống <b>không có tân ngữ</b> hoặc có <b>by…</b> thì thường là bị động.'],
    ['trap', 'Các động từ <b>không có bị động</b>: happen, occur, arrive, remain, consist of, take place. “was occurred” luôn sai.']
  ],
  q: [
    ['p5verb', 'The results of the customer survey ______ on the company intranet.', ['are posted', 'is posted', 'posts', 'posting'], 'Chủ ngữ là “results” (số nhiều), được đăng nên bị động.'],
    ['p5verb', 'Each of the candidates ______ two interviews.', ['has', 'have', 'having', 'are having'], '“Each of” chia số ít.'],
    ['p5verb', 'A number of employees ______ interest in the evening course.', ['have expressed', 'has expressed', 'expressing', 'is expressed'], '“A number of” nghĩa là nhiều, chia số nhiều.'],
    ['p5verb', 'The number of online orders ______ sharply last month.', ['increased', 'were increased', 'increase', 'have increased'], '“Last month” đi với quá khứ đơn; “The number of” là số ít.'],
    ['p5verb', 'Your application ______ by our hiring team within five days.', ['will be reviewed', 'will review', 'has reviewed', 'is reviewing'], 'Có “by our hiring team”: bị động.'],
    ['p5verb', 'The incident ______ shortly before the store closed.', ['occurred', 'was occurred', 'occurring', 'has been occurred'], '“Occur” không có dạng bị động.'],
    ['p5verb', 'The old equipment is scheduled ______ next week.', ['to be replaced', 'to replace', 'replacing', 'be replaced'], '“be scheduled to”; thiết bị được thay nên “to be replaced”.'],
    ['p5verb', 'One of the elevators ______ currently out of service.', ['is', 'are', 'been', 'being'], 'Chủ ngữ là “One”.']
  ]
});

L('toeic-07', {
  t: 'Part 2: câu hỏi Yes/No và câu đáp gián tiếp',
  g: ['Nhận ra câu đáp không có Yes hay No', 'Xử lý câu hỏi lựa chọn, lời mời, lời nhờ'],
  k: [
    ['table', ['Loại câu', 'Đáp đúng hay gặp'], [
      ['Have you…? Did you…?', 'Nói thẳng tình trạng: “I’m just checking it.”'],
      ['A or B?', 'Chọn một, “either is fine”, “neither”. <b>Không đáp Yes</b>'],
      ['Why don’t we…? Shall we…?', '“Good idea.” “Sounds great.”'],
      ['Could you…?', '“Sure.” hoặc “Sorry, I’m about to…”'],
      ['Would you mind…?', '“Not at all.” nghĩa là <b>đồng ý</b>']]],
    ['tip', 'Đáp gián tiếp chiếm khá nhiều câu khó: “Let me check”, “It depends”, “Maria is taking care of it”, “Didn’t you get the email?”. Chúng thường đúng.']
  ],
  q: [
    ['p2', 'Have you finished the sales report yet?', ['I’m just checking the figures.', 'Yes, they’re on sale.', 'Twenty copies, please.'], 'Đáp gián tiếp: gần xong.'],
    ['p2', 'Would you like to meet today or tomorrow?', ['Tomorrow works better for me.', 'Yes, I would.', 'Nice to meet you, too.'], 'Câu lựa chọn không đáp “Yes”.'],
    ['p2', 'Could you help me move these boxes?', ['Sure, where do they go?', 'He moved last week.', 'It’s a boxed lunch.'], 'Đồng ý giúp và hỏi thêm.'],
    ['p2', 'Why don’t we take a short break?', ['Good idea. I need some coffee.', 'Because it’s broken.', 'It took two hours.'], '“Why don’t we” là lời rủ, không hỏi lý do.'],
    ['p2', 'Would you mind opening the window?', ['Not at all.', 'It’s mine, thanks.', 'It opens at ten.'], '“Not at all”: không phiền, tức là đồng ý.'],
    ['p2', 'Is Ms. Alvarez joining us for dinner?', ['Her flight was canceled.', 'A table for four.', 'Yes, the dinner was great.'], 'Chuyến bay bị hủy, ngụ ý không tới được.'],
    ['p2', 'Did you book the hotel for the conference?', ['Maria is taking care of it.', 'It’s a very long book.', 'No, at the front desk.'], 'Đáp gián tiếp: người khác lo.'],
    ['p2', 'Should I print the handouts in color?', ['Black and white is fine.', 'They’re in my hand.', 'Yes, he should.'], 'Ngụ ý không cần in màu.']
  ]
});

L('toeic-08', {
  t: 'Part 5: giới từ',
  g: ['Phân biệt by / until, for / during', 'Thuộc 8 cụm giới từ hay ra thi'],
  k: [
    ['table', ['Cặp dễ nhầm', 'Khác nhau'], [
      ['by / until', 'by: hạn chót làm xong · until: kéo dài liên tục tới lúc đó'],
      ['for / during', 'for + độ dài (two weeks) · during + sự kiện (the meeting)'],
      ['within / in', 'within: trong vòng · in: sau khoảng đó'],
      ['between / among', 'giữa các bên riêng biệt (thường là hai) · trong một nhóm']]],
    ['terms', [
      ['comply with', 'tuân thủ', 'comply with the rules'],
      ['be eligible for', 'đủ điều kiện nhận', 'eligible for a refund'],
      ['be familiar with', 'quen thuộc với', 'familiar with the software'],
      ['on behalf of', 'thay mặt cho', 'on behalf of the team'],
      ['prior to', 'trước', 'prior to departure'],
      ['regardless of', 'bất kể', 'regardless of age'],
      ['in addition to', 'ngoài ra còn', 'in addition to a salary'],
      ['in charge of', 'phụ trách', 'in charge of sales']]]
  ],
  q: [
    ['p5link', 'Please return the signed form ______ Friday at the latest.', ['by', 'until', 'within', 'during'], '“At the latest”: hạn chót.'],
    ['p5link', 'The exhibition will run ______ the end of August.', ['until', 'by', 'within', 'among'], 'Triển lãm kéo dài liên tục tới cuối tháng Tám.'],
    ['p5link', 'Refunds are processed ______ five business days.', ['within', 'since', 'until', 'at'], '“Within” + khoảng thời gian: trong vòng.'],
    ['p5link', 'All staff must comply ______ the new safety rules.', ['with', 'to', 'for', 'on'], '“Comply with”.'],
    ['p5link', 'Ms. Reed accepted the award on ______ of the whole team.', ['behalf', 'half', 'part', 'place'], '“On behalf of”: thay mặt.'],
    ['p5link', 'Full-time employees are eligible ______ paid parental leave.', ['for', 'with', 'of', 'about'], '“Eligible for” + danh từ.'],
    ['p5link', '______ to the meeting, please read the attached summary.', ['Prior', 'Before', 'Earlier', 'Advance'], '“Prior to” = before. Bản thân “before” không đi với “to”.'],
    ['p5link', 'The store offers free delivery ______ the purchase amount.', ['regardless of', 'according', 'in spite', 'apart'], 'Ba cụm sau thiếu giới từ: according to, in spite of, apart from.']
  ]
});

L('toeic-09', {
  t: 'Part 3: hội thoại, ý chính và chi tiết',
  g: ['Đọc xong 3 câu hỏi trước khi hội thoại bắt đầu', 'Biết đáp án thường nằm ở đoạn nào'],
  k: [
    ['table', ['Câu hỏi', 'Nghe ở đâu'], [
      ['What are the speakers discussing? Where…? Who…?', 'Một, hai câu đầu'],
      ['What is the problem? Why…?', 'Phần giữa, sau but / unfortunately'],
      ['What does the man offer / suggest?', 'Shall I…? How about…? I could…'],
      ['What will the woman do next?', 'Câu cuối, thường có I’ll…']]],
    ['tip', 'Đáp án thường <b>diễn đạt lại</b>: “leaks” thành “does not work properly”, “boxes” thành “containers”. Từ nghe y hệt có khi là bẫy.'],
    ['terms', [
      ['receipt', 'hóa đơn mua hàng', 'Do you have your receipt?'],
      ['exchange', 'đổi hàng', 'exchange it for a new one'],
      ['be out of', 'hết', 'We’re out of that model.'],
      ['hold', 'giữ lại cho', 'hold one for you'],
      ['belongings', 'đồ đạc cá nhân', 'pack your belongings']]]
  ],
  q: [
    { s: `F: Hi, Marcus. Have you seen the email about the office renovation?
M: Yes, they’re replacing the carpet on our floor next week. Do we have to work from home?
F: Only on Tuesday and Wednesday. But we need to pack everything on our desks by Monday evening.
M: That’s a lot. I’ll pick up some boxes from the mail room this afternoon.`,
      q: [
        ['p3', 'What are the speakers mainly discussing?', ['An office renovation', 'A business trip', 'A new email system', 'A furniture sale'], 'Nêu ngay câu đầu: “the office renovation”.'],
        ['p3', 'What do employees have to do by Monday evening?', ['Pack their belongings', 'Reply to an email', 'Order new desks', 'Choose a carpet color'], '“Pack everything on our desks” được diễn đạt lại thành “belongings”.'],
        ['p3', 'What will the man do this afternoon?', ['Get some boxes', 'Work from home', 'Clean the mail room', 'Call a moving company'], '“I’ll pick up some boxes from the mail room.”']
      ] },
    { s: `M: Excuse me, I bought this coffee maker here last week, and it leaks when I turn it on.
F: I’m sorry to hear that. Do you have your receipt?
M: Yes, right here. I’d rather exchange it than get a refund, if that’s possible.
F: Certainly, but we’re out of that model at the moment. Our store on Pine Street has some. Shall I ask them to hold one for you?
M: That would be great. I drive past there on my way home.`,
      q: [
        ['p3', 'Where does the woman most likely work?', ['At an appliance store', 'At a coffee shop', 'At a repair garage', 'At a delivery company'], 'Khách mua máy pha cà phê ở đây, không phải mua cà phê.'],
        ['p3', 'What does the man want to do?', ['Exchange a product', 'Get his money back', 'Order spare parts', 'Cancel a delivery'], '“I’d rather exchange it than get a refund.”'],
        ['p3', 'What does the woman offer to do?', ['Contact another store', 'Repair the machine', 'Give him a discount', 'Send it to his home'], '“Shall I ask them to hold one for you?”']
      ] }
  ]
});

L('toeic-10', {
  t: 'Part 5: liên từ hay giới từ',
  g: ['Phân biệt nhanh nhờ phần đứng sau chỗ trống', 'Thuộc các cặp both…and, either…or, neither…nor'],
  k: [
    ['table', ['Nghĩa', '+ mệnh đề (S + V)', '+ danh từ'], [
      ['Vì', 'because, since, as', 'because of, due to, owing to'],
      ['Mặc dù', 'although, even though, while', 'despite, in spite of'],
      ['Trong khi', 'while, when', 'during'],
      ['Để', 'so that, in order that', 'for · (in order to + V)'],
      ['Nếu', 'if (nếu), unless (trừ khi), as long as, provided that (miễn là)', 'in case of (trong trường hợp), without (không có)']]],
    ['trap', '<b>However, therefore, nevertheless</b> là trạng từ nối. Chúng không nối hai mệnh đề bằng một dấu phẩy, nên ít khi là đáp án ở đầu mệnh đề phụ.'],
    ['tip', 'Nhìn sau chỗ trống tới hết vế: <b>có động từ chia thì</b> → liên từ. <b>Chỉ có danh từ</b> → giới từ.']
  ],
  q: [
    ['p5link', '______ the rain, the outdoor concert was a great success.', ['Despite', 'Although', 'Even though', 'However'], 'Sau chỗ trống chỉ có “the rain”.'],
    ['p5link', '______ sales were strong, the company reported a loss.', ['Although', 'Despite', 'Due to', 'In spite of'], '“Sales were strong” là mệnh đề.'],
    ['p5link', 'The flight was canceled ______ a technical problem.', ['because of', 'because', 'so that', 'while'], 'Theo sau là cụm danh từ.'],
    ['p5link', 'Please speak quietly ______ the interviews are taking place.', ['while', 'during', 'despite', 'without'], 'Có “are taking place” nên cần liên từ.'],
    ['p5link', 'You may return the item ______ you have the original receipt.', ['as long as', 'in spite of', 'because of', 'rather than'], '“As long as”: miễn là, đi với mệnh đề.'],
    ['p5link', 'Neither the manager ______ the assistant was available.', ['nor', 'or', 'and', 'but'], '“Neither … nor”.'],
    ['p5link', 'We moved the meeting to a larger room ______ everyone could have a seat.', ['so that', 'in order to', 'due to', 'despite'], '“So that” + S + could. “In order to” đi với động từ nguyên mẫu.'],
    ['p5link', 'The hotel offers not only free breakfast ______ airport transportation.', ['but also', 'as well', 'and so', 'or else'], '“Not only … but also”.']
  ]
});

L('toeic-11', {
  t: 'Part 2: câu trần thuật và câu hỏi đuôi',
  g: ['Biết cách đáp một câu không phải câu hỏi', 'Hiểu câu hỏi đuôi và câu hỏi phủ định'],
  k: [
    ['table', ['Nghe thấy', 'Câu đáp hợp lý'], [
      ['Than phiền, nêu vấn đề', 'Đề nghị giúp: “I’ll call the technician.”'],
      ['Nhận xét', 'Đồng tình hoặc bổ sung thông tin'],
      ['Câu hỏi đuôi: …, haven’t you?', 'Đáp như câu Yes/No thường, theo sự thật'],
      ['Phủ định: Isn’t…? Didn’t…?', 'Bỏ phần “not” rồi trả lời bình thường']]],
    ['tip', '“Isn’t the deadline Friday?” → coi như “Is the deadline Friday?”. Đúng thứ Sáu thì <b>Yes</b>, không thì <b>No</b>. Đừng dịch qua tiếng Việt vì dễ đảo ngược.']
  ],
  q: [
    ['p2', 'The projector isn’t working again.', ['I’ll call the technician.', 'It’s a big project.', 'I work on weekends.'], 'Nêu vấn đề thì đáp bằng cách xử lý.'],
    ['p2', 'You’ve been to the Osaka branch, haven’t you?', ['Yes, twice last year.', 'It’s a tree branch.', 'No, I haven’t eaten.'], 'Đáp theo sự thật: đã tới hai lần.'],
    ['p2', 'I can’t find the address of the restaurant.', ['Let me send you a map.', 'A dress for the party.', 'Yes, the food was great.'], '“Address” và “a dress” nghe giống nhau.'],
    ['p2', 'Isn’t the deadline this Friday?', ['It was moved to Monday.', 'The line is too long.', 'Yes, I’m free then.'], 'Đáp gián tiếp: hạn đã đổi.'],
    ['p2', 'The new intern seems to be learning quickly.', ['She asks very good questions.', 'Turn left at the corner.', 'It’s just a quick lunch.'], 'Đồng tình và bổ sung.'],
    ['p2', 'This invoice doesn’t look right.', ['Let me check the total.', 'No, turn left.', 'I like her voice.'], '“Right” ở đây là đúng. Đề nghị kiểm tra lại.'],
    ['p2', 'We’re running low on printer paper.', ['I ordered some this morning.', 'I run every day.', 'It’s the daily newspaper.'], '“Running low on”: sắp hết.'],
    ['p2', 'You’re going to the awards dinner, aren’t you?', ['I haven’t decided yet.', 'It was a lovely prize.', 'Yes, they won.'], 'Câu đáp trung lập, không cần Yes/No.']
  ]
});

L('toeic-12', {
  t: 'Kiểm tra 1: nền tảng', mode: 'test', lim: 18, pick: 5,
  g: ['Đạt từ 70% cho các dạng đã học', 'Part 5 không quá 25 giây một câu'],
  k: [['p', 'Làm liền một mạch: 7 câu nghe rồi 5 câu đọc, sau đó là vài câu lấy từ các bài trước.']],
  q: [
    ['p1', 'Ảnh: đầu bếp đội mũ trắng, đang cắt rau trên thớt.', ['He is chopping some vegetables.', 'He is washing some dishes.', 'He is putting on a hat.', 'He is setting a table.'], 'Mũ đã đội sẵn. “Chop” là cắt, thái.'],
    ['p2', 'How often do you update the website?', ['Every other week.', 'On my computer.', 'Yes, quite often.'], '“Every other week”: hai tuần một lần. Câu Wh- không đáp “Yes”.'],
    ['p2', 'Do you want me to call a taxi?', ['Thanks, but I’ll walk.', 'The tax is included.', 'She called yesterday.'], 'Từ chối lịch sự.'],
    ['p2', 'The lobby looks much brighter now.', ['Yes, they changed the lights.', 'It’s not very heavy.', 'No, his hobby is painting.'], 'Đồng tình và nêu lý do. “Lobby” và “hobby” là bẫy âm.'],
    { s: `M: Hello, Bayview Dental Clinic. This is Omar.
F: Hi, I have an appointment with Dr. Lin at three tomorrow, but something has come up at work. Can I come in later this week?
M: Let me see. Dr. Lin is fully booked until Friday. She has an opening on Friday at 10 A.M. Or you could see Dr. Cole tomorrow at 5:30.
F: I’d prefer to wait for Dr. Lin. Friday is fine.
M: All right. Please arrive ten minutes early to update your insurance information.`,
      q: [
        ['p3', 'Why is the woman calling?', ['To reschedule an appointment', 'To ask about a bill', 'To cancel her insurance', 'To apply for a job'], '“Can I come in later this week?”'],
        ['p3', 'When is the woman’s new appointment?', ['Friday at 10:00 A.M.', 'Tomorrow at 3:00 P.M.', 'Tomorrow at 5:30 P.M.', 'Friday at 5:30 P.M.'], 'Bệnh nhân chọn bác sĩ Lin, thứ Sáu.'],
        ['p3', 'What is the woman asked to do?', ['Arrive a little early', 'Bring a payment', 'Call back on Friday', 'See a different doctor'], '“Please arrive ten minutes early.”']
      ] },
    ['p5form', 'The marketing team worked ______ to finish the campaign on time.', ['diligently', 'diligent', 'diligence', 'more diligent'], 'Bổ nghĩa cho “worked”.'],
    ['p5verb', 'Ms. Novak ______ as sales director since last March.', ['has served', 'serves', 'is serving', 'serve'], '“Since last March” đi với hiện tại hoàn thành.'],
    ['p5link', 'Tickets must be purchased ______ advance.', ['in', 'at', 'on', 'by'], '“In advance”: trước.'],
    ['p5link', '______ the elevator is being repaired, please use the stairs.', ['While', 'During', 'Despite', 'Because of'], 'Có động từ “is being repaired” nên cần liên từ.'],
    ['p5verb', 'All of the samples ______ to the laboratory last night.', ['were sent', 'was sent', 'sent', 'are sending'], '“Samples” số nhiều, được gửi đi.']
  ]
});
