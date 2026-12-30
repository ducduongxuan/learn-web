/* PMP 67–72: Tổng ôn */
L('pmp-67', {
  t: 'Tổng ôn 1: thứ tự các bước', mode: 'test', lim: 16, pick: 5,
  g: ['Thuộc trình tự của 5 quy trình hay hỏi nhất', 'Đạt từ 80%'],
  k: [
    ['table', ['Quy trình', 'Trình tự'], [
      ['Thay đổi', 'Ghi nhận → đánh giá tác động → người có thẩm quyền quyết → ghi kết quả, thông báo → nếu duyệt: cập nhật, thực hiện, kiểm tra'],
      ['Nghiệm thu', 'Kiểm tra chất lượng → khách hàng nghiệm thu → bàn giao'],
      ['Rủi ro', 'Nhận diện → định tính → định lượng (nếu cần) → kế hoạch ứng phó → thực hiện → theo dõi, lặp lại'],
      ['Xung đột', 'Hai bên tự trao đổi → quản lý dự án hỗ trợ → leo thang'],
      ['Đóng dự án', 'Nghiệm thu → bàn giao → hợp đồng, tài chính → bài học → lưu trữ → giải phóng nguồn lực']]]
  ],
  q: [
    ['be5', 'The team has just finished identifying risks. What should they do next?', ['Assess the probability and impact of each risk', 'Buy insurance for the most expensive risks', 'Assign the contingency reserve to every risk', 'Close the risks that seem to be unlikely'], 'Sau nhận diện là phân tích định tính.'],
    ['be3', 'The impact of a requested change has been analyzed. The change management plan says the change control board must approve this type of change. What comes next?', ['Submit it to the change control board', 'Update the baselines with the change', 'Inform the customer of the new date', 'Ask the team to begin implementation'], 'Kế hoạch giao CCB duyệt loại thay đổi này, nên đánh giá xong thì trình CCB, duyệt rồi mới cập nhật.'],
    ['pr10', 'The customer has formally accepted all deliverables. What should be done next?', ['Transfer the deliverables to operations', 'Release all the project resources', 'Perform quality control inspections', 'Develop the benefits management plan'], 'Nghiệm thu xong thì bàn giao. Giải phóng nguồn lực ở cuối.'],
    ['pe2', 'Two team members could not resolve a conflict by themselves. What should the project manager do next?', ['Facilitate a discussion between them', 'Escalate the conflict to the sponsor', 'Replace both of them on the project', 'Wait for the next team-building event'], 'Bước sau khi tự giải quyết không được là quản lý dự án hỗ trợ.'],
    ['pr5', 'The seller proposals have been received. What should the evaluation team do next?', ['Score them against the published criteria', 'Sign a contract with the cheapest seller', 'Publish new criteria based on the proposals', 'Ask each seller to lower the price by 10%'], 'Chấm theo tiêu chí đã công bố, sau đó mới đàm phán.'],
    ['pr2', 'Requirements have been collected and prioritized. What should the project manager do next in a predictive project?', ['Define the scope statement', 'Create the cost baseline', 'Validate the scope with users', 'Close the requirements phase'], 'Thu thập yêu cầu → xác định phạm vi → WBS.'],
    ['be4', 'An issue has been resolved. What should the project manager do before closing it?', ['Confirm that the solution works as intended', 'Remove the issue from the issue log', 'Transfer the issue to the risk register', 'Reward the team member who solved it'], 'Xác minh hiệu quả trước khi đóng.'],
    ['pr8', 'Activities have been defined and sequenced. What is needed next to develop the schedule?', ['Estimates of the activity durations', 'Formal acceptance of the deliverables', 'A list of the lessons learned so far', 'The final report of the project'], 'Xác định → sắp thứ tự → ước lượng thời gian → lập tiến độ.']
  ]
});

L('pmp-68', {
  t: 'Tổng ôn 2: agile và con người', mode: 'test', lim: 16, pick: 5,
  g: ['Trả lời theo tinh thần trao quyền, giá trị, phản hồi sớm', 'Đạt từ 80%'],
  k: [['table', ['Tình huống', 'Hướng trả lời'], [['Yêu cầu mới giữa vòng lặp', 'Product owner → backlog'], ['Nhóm phụ thuộc người dẫn dắt', 'Trao quyền, đặt ranh giới quyết định'], ['Hạng mục chưa đạt tiêu chí cuối vòng lặp', 'Tìm hiểu, làm rõ tiêu chí, đưa lại backlog'], ['Tốc độ giảm', 'Xem nguyên nhân cùng nhóm ở retrospective'], ['Nhiều việc dở dang', 'Giới hạn WIP, cùng làm cho xong']]]],
  q: [
    ['pr9', 'Velocity has dropped for two iterations in a row. What should the agile project manager do first?', ['Explore the causes together with the team', 'Set a higher velocity target for the team', 'Ask the product owner to cut the backlog', 'Add two new developers to the team'], 'Hiểu nguyên nhân trước. Thêm người lúc này có thể làm chậm hơn.'],
    ['pe3', 'A remote team member rarely speaks in meetings but sends useful ideas by chat afterwards. What should the project manager do?', ['Offer several ways to contribute during meetings', 'Require everyone to speak at least twice per meeting', 'Tell the member that ideas after meetings do not count', 'Stop inviting the member and use only the chat'], 'Tạo điều kiện cho nhiều cách đóng góp, tôn trọng khác biệt.'],
    ['pr3', 'The product owner wants to add low-value features because they are easy. What should the team discuss?', ['Whether they support the product goal', 'Whether they can be done in one day', 'Whether other products also have them', 'Whether the developers enjoy the work'], 'Kiểm tra với mục tiêu và giá trị.'],
    ['pe8', 'Executives cannot see the progress of an agile project. What is the simplest way to improve transparency?', ['Share the team board and burnup chart openly', 'Invite them to attend every daily standup', 'Write a detailed fifty-page monthly report', 'Convert the project to a predictive approach'], 'Information radiator: ai cần thì xem.'],
    ['pr2', 'At the end of the iteration, a user story does not meet its agreed acceptance criteria. What should happen to it?', ['It returns to the backlog to be clarified and reordered', 'It is counted as done because the work was finished', 'It is automatically added to the current iteration again', 'It is deleted because it did not meet the criteria'], 'Quay lại backlog, product owner quyết thứ tự.'],
    ['pe3', 'What is the best way to empower an experienced team?', ['Agree on goals and limits, then let them decide how', 'Approve every decision quickly so they are not blocked', 'Give them full freedom without goals or limits', 'Select one member to make all of the decisions'], 'Trao quyền đi kèm mục tiêu và ranh giới.'],
    ['be4', 'There are many items in progress and few are finished. What should the team do?', ['Limit work in progress and finish items together', 'Start more items so that everyone stays busy', 'Extend the iteration until all items are done', 'Move the unfinished items to a hidden list'], 'Bớt việc dở dang thì dòng chảy nhanh hơn.'],
    ['pe1', 'A team member asks, "Why are we building this?" What does this most likely indicate?', ['The project vision has not been shared well', 'The team member does not want to work', 'The schedule of the project is too tight', 'The product backlog is far too short'], 'Tầm nhìn chưa được truyền đạt rõ.']
  ]
});

L('pmp-69', {
  t: 'Tổng ôn 3: công thức và biểu đồ', mode: 'test', lim: 16, pick: 6,
  g: ['Viết lại trọn bộ công thức từ trí nhớ trong 3 phút', 'Đọc mọi loại biểu đồ mà không cần gợi ý'],
  k: [
    ['p', 'Trước khi kéo xuống: lấy giấy, viết mọi công thức bạn nhớ được. Sau đó so với bảng.'],
    ['table', ['Nhóm', 'Công thức'], [
      ['EVM', 'CV = EV − AC · SV = EV − PV · CPI = EV ÷ AC · SPI = EV ÷ PV'],
      ['Dự báo', 'EAC = BAC ÷ CPI · ETC = EAC − AC · VAC = BAC − EAC · TCPI = (BAC − EV) ÷ (BAC − AC)'],
      ['Ước lượng', 'PERT = (O + 4M + P) ÷ 6 · tam giác = (O + M + P) ÷ 3'],
      ['Khác', 'Kênh = n(n − 1) ÷ 2 · EMV = P × I · WSJF = chi phí trì hoãn ÷ quy mô · cycle time trung bình = WIP trung bình ÷ throughput trung bình']]]
  ],
  q: [
    ['pr6', 'EV = 200, PV = 250, AC = 160. Which statement is true?', ['Behind schedule and under budget', 'Behind schedule and over budget', 'Ahead of schedule and under budget', 'Ahead of schedule and over budget'], 'SV = −50 (chậm), CV = +40 (tiết kiệm).'],
    ['pr6', 'BAC = 500, EV = 200, AC = 250. The overrun came from a single event that will not happen again. What is the EAC?', ['550', '625', '500', '450'], 'Sự cố một lần: AC + (BAC − EV) = 250 + 300 = 550. BAC ÷ CPI = 625 là khi xu hướng tiếp tục.'],
    ['pr9', 'On a cumulative flow diagram, the "in review" band becomes wider every week. What does it mean?', ['Items are entering review faster than they leave', 'The review step is becoming faster every week', 'The team is finishing more items than planned', 'The total scope of the project is shrinking'], 'Dải rộng dần là tồn đọng ở khâu đó.'],
    ['pr8', 'In a stable workflow, a team has an average of 18 items in progress and finishes an average of 6 items per week. What is the average cycle time?', ['3 weeks', '6 weeks', '12 weeks', '108 weeks'], 'Little: 18 ÷ 6 = 3 tuần.'],
    ['pr3', 'Cost of delay and job size: X = 30 and 10, Y = 16 and 4, Z = 21 and 7. Which item comes first under WSJF?', ['Y', 'X', 'Z', 'X and Z together'], 'X = 3, Y = 4, Z = 3. Số lớn nhất làm trước.'],
    ['pr5', 'A cost-plus-incentive-fee contract has a target cost of $200,000, a target fee of $20,000 and an 80/20 (buyer/seller) share. The fee limits are not reached. The actual cost is $180,000. What is the seller\'s fee?', ['$24,000', '$20,000', '$36,000', '$40,000'], 'Tiết kiệm 20.000, bên bán hưởng 20% là 4.000. Phí = 24.000.'],
    ['be5', 'A threat has a 10% probability of causing a loss of $90,000. Preventing it costs $6,000 and removes it completely. Based on EMV only, what should you do?', ['Prevent it, because $6,000 is less than $9,000', 'Accept it, because the probability is only 10%', 'Accept it, because $6,000 is more than $900', 'Transfer it, because the impact is too large'], 'EMV của đe dọa = −0,1 × 90.000 = −9.000. Khoản mất dự kiến 9.000 lớn hơn chi phí phòng ngừa 6.000.']
  ]
});

L('pmp-70', {
  t: 'Tổng ôn 4: đề hỗn hợp', mode: 'test', lim: 25, pick: 20,
  g: ['Giữ nhịp dưới 80 giây một câu trong 20 câu liên tục', 'Đạt từ 80%'],
  k: [
    ['p', 'Đề hôm nay lấy từ mọi miền, ưu tiên câu bạn từng sai. Làm liền một mạch, không tra cứu.'],
    ['tip', 'Khi phân vân giữa hai đáp án, tự hỏi: cái nào <b>giải quyết nguyên nhân</b>, cái nào chỉ <b>xử lý triệu chứng</b>?']
  ]
});

L('pmp-71', {
  t: 'Thi thử rút gọn: 30 câu', mode: 'test', lim: 38, pick: 30, m: 38,
  g: ['Đạt từ 80% trong điều kiện giống thi thật', 'Tập chia thời gian: 10 câu mỗi 13 phút'],
  k: [
    ['p', 'Bài này dài hơn thường lệ (khoảng 38 phút). Tắt thông báo, để điện thoại sang phòng khác.'],
    ['ul', ['Mốc 13 phút: xong câu 10.', 'Mốc 26 phút: xong câu 20.', 'Mốc 38 phút: xong câu 30.']],
    ['p', 'Bài này không thay được đề thử trọn 240 phút. Hãy chắc rằng bạn đã làm ít nhất hai đề như vậy.']
  ]
});

L('pmp-72', {
  t: 'Ngày cuối: ôn nhẹ và chuẩn bị', mode: 'review', pick: 10,
  g: ['Rà nhanh các câu còn trong sổ sai', 'Chuẩn bị xong mọi thứ cho ngày thi'],
  k: [
    ['ul', ['<b>Giấy tờ</b>: giấy tờ tùy thân có ảnh, tên khớp chính xác với tên đăng ký.', '<b>Thi tại nhà</b>: kiểm tra máy, mạng, phòng trống, bàn sạch từ hôm trước.', '<b>Thi tại trung tâm</b>: đi thử đường, đến sớm 30 phút.', '<b>Tối nay</b>: ngủ đủ, không học thêm phần mới.']],
    ['ol', ['Trong bài: đọc câu cuối trước.', 'Nghỉ đúng hai lần 10 phút, đứng dậy vận động.', 'Nhớ là sau mỗi lần nghỉ không quay lại sửa phần trước được.', 'Không bỏ trống câu nào, vì trả lời sai không bị trừ điểm.']],
    ['p', 'Bạn đã đi hết 72 bài. Hãy tin vào những gì đã luyện.']
  ]
});
