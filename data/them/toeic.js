/* Part 7, bài ba văn bản (triple passages). Tự soạn theo dạng đề, không phải đề của ETS. */
const BA = [['tip', 'Mỗi bài 5 câu, mục tiêu <b>6 phút</b>. Thường có 1–2 câu phải ghép thông tin từ hai văn bản: thấy tên, ngày, giá ở văn bản này thì tìm bảng hoặc danh sách ở văn bản kia.']];
L('toeic-x01', {
  t: 'Ba văn bản 1: đặt phòng hội thảo', m: 10, g: ['Đọc ba văn bản và trả lời 5 câu trong 6 phút', 'Ghép được thông tin giữa thông báo, email và hóa đơn'], k: BA,
  q: [{ h: 'Questions refer to the following price list, e-mail, and reply.', p: `<b>Lakeside Conference Center – Room Rates</b>
Birch Room: up to 20 people, $180 per half day
Cedar Room: up to 45 people, $320 per half day
Maple Hall: up to 120 people, $650 per half day
Rates include a projector and wireless Internet. Catering must be ordered at least five business days in advance. Groups that book two or more half days receive a 10 percent discount on the room rate.
<b>To:</b> bookings@lakesidecc.example
<b>From:</b> Dana Whitfield
<b>Date:</b> Monday, March 3
Hello,
I would like to reserve a room for a staff training session on Tuesday, March 11, from 9:00 A.M. to 5:00 P.M. We expect 38 participants. We will need lunch for everyone, including six vegetarian meals. Could you also tell me whether microphones are available?
Thank you,
Dana Whitfield, Corwell Insurance
<b>To:</b> Dana Whitfield
<b>From:</b> Luis Ortega
<b>Date:</b> Tuesday, March 4
Dear Ms. Whitfield,
Thank you for your inquiry. The room you need is available on March 11, for both the morning and the afternoon. Wireless microphones can be rented for $25 each per day. Since your session falls exactly five business days after today, please send us your final lunch order by the end of the day. Free parking is available behind the building; the front entrance will be closed that week because of repairs to the steps.
Sincerely,
Luis Ortega, Events Coordinator`,
    v: `Trung tâm hội nghị Lakeside, giá phòng. Phòng Birch: tối đa 20 người, 180 đô nửa ngày. Phòng Cedar: tối đa 45 người, 320 đô nửa ngày. Sảnh Maple: tối đa 120 người, 650 đô nửa ngày. Giá gồm máy chiếu và Internet không dây. Đồ ăn phải đặt trước ít nhất năm ngày làm việc. Nhóm đặt từ hai nửa ngày trở lên được giảm 10 phần trăm tiền phòng.
Email của Dana Whitfield, thứ Hai 3/3: Tôi muốn đặt phòng cho buổi đào tạo nhân viên thứ Ba 11/3, từ 9 giờ sáng tới 5 giờ chiều. Dự kiến 38 người. Cần bữa trưa cho tất cả, trong đó sáu suất chay. Bên mình có micro không?
Trả lời của Luis Ortega, thứ Ba 4/3: Phòng bà cần còn trống ngày 11/3, cả sáng và chiều. Micro không dây thuê 25 đô một cái một ngày. Vì buổi học cách hôm nay đúng năm ngày làm việc, xin gửi đơn đặt bữa trưa cuối cùng trước hết ngày hôm nay. Có chỗ đỗ xe miễn phí phía sau tòa nhà; cửa trước sẽ đóng tuần đó vì sửa bậc thềm.`,
    w: [['in advance', '', 'trước'], ['inquiry', '', 'yêu cầu hỏi thông tin'], ['catering', '', 'dịch vụ ăn uống'], ['coordinator', '', 'điều phối viên']],
    q: [
      ['p7', 'What is included in the room rates?', ['Use of a projector', 'A light lunch', 'Wireless microphones', 'Reserved parking'], 'Rates include a projector and wireless Internet. Micro thuê riêng.'],
      ['p7', 'Which room will Ms. Whitfield most likely reserve?', ['Cedar Room', 'Birch Room', 'Maple Hall', 'A combination of two rooms'], '38 người: Birch chỉ 20, Cedar tối đa 45 là vừa. Ghép email với bảng giá.'],
      ['p7', 'What is suggested about the cost of the room for Corwell Insurance?', ['It will be reduced by 10 percent.', 'It will be charged by the hour.', 'It must be paid by March 4.', 'It includes meals for 38 people.'], 'Cả sáng và chiều là hai nửa ngày nên được giảm 10%.'],
      ['p7', 'What does Mr. Ortega ask Ms. Whitfield to do on March 4?', ['Submit a final meal order', 'Pay a deposit for the room', 'Visit the conference center', 'Choose a different date'], 'Send us your final lunch order by the end of the day (email gửi ngày 4/3).'],
      ['p7', 'What is mentioned about the building?', ['One of its entrances will not be in use.', 'Its parking area will be repaired.', 'It has recently been expanded.', 'It is closed on Tuesdays.'], 'The front entrance will be closed that week because of repairs to the steps.']
    ] }]
});
L('toeic-x02', {
  t: 'Ba văn bản 2: tuyển dụng', m: 10, g: ['Đối chiếu yêu cầu trong tin tuyển dụng với thư ứng tuyển', 'Trả lời 5 câu trong 6 phút'], k: BA,
  q: [{ h: 'Questions refer to the following advertisement, e-mail, and schedule.', p: `<b>Harbor Street Books – Assistant Store Manager</b>
We are looking for an assistant manager for our downtown store. The successful candidate will supervise a team of eight, prepare weekly work schedules, and organize two author events each month. Requirements: at least three years of experience in retail, strong communication skills, and willingness to work on Saturdays. Experience with event planning is preferred but not required. Send a résumé and a cover letter to Joan Petrie by April 20.
<b>To:</b> Joan Petrie
<b>From:</b> Kenji Mori
<b>Date:</b> April 16
<b>Subject:</b> Assistant Store Manager
Dear Ms. Petrie,
I am writing to apply for the position at your downtown store. For the past four years I have worked at Fenton Garden Supply, where I now lead the sales floor on weekends. Although organizing events would be new to me, I created the store's customer newsletter, which has 2,000 readers. I am available for an interview any weekday except Wednesday, when I attend an evening course in accounting. My résumé is attached.
Sincerely,
Kenji Mori
<b>Interview Schedule – Week of April 27</b>
Monday 10:00 A.M. – Alicia Byrne (phone)
Tuesday 2:00 P.M. – Kenji Mori (in person, downtown store)
Tuesday 4:00 P.M. – Robert Sands (in person, downtown store)
Thursday 11:00 A.M. – Priti Shah (video call)
Note from J. Petrie: Please have each candidate meet Tom Alvarez, the store manager, for fifteen minutes after the interview. He will be away on Thursday, so arrange a separate call for Ms. Shah.`,
    v: `Hiệu sách Harbor Street, trợ lý quản lý cửa hàng. Chúng tôi tìm trợ lý quản lý cho cửa hàng ở trung tâm. Người được chọn sẽ quản lý nhóm tám người, lập lịch làm việc hằng tuần và tổ chức hai buổi gặp tác giả mỗi tháng. Yêu cầu: ít nhất ba năm kinh nghiệm bán lẻ, giao tiếp tốt, sẵn sàng làm thứ Bảy. Có kinh nghiệm tổ chức sự kiện là lợi thế, không bắt buộc. Gửi sơ yếu lý lịch và thư ứng tuyển cho Joan Petrie trước ngày 20/4.
Email của Kenji Mori ngày 16/4: Tôi viết để ứng tuyển vị trí ở cửa hàng trung tâm. Bốn năm qua tôi làm ở Fenton Garden Supply, hiện phụ trách khu bán hàng vào cuối tuần. Tuy việc tổ chức sự kiện còn mới với tôi, tôi đã lập bản tin khách hàng của cửa hàng, có 2.000 người đọc. Tôi phỏng vấn được mọi ngày trong tuần trừ thứ Tư, hôm đó tôi học lớp kế toán buổi tối. Sơ yếu lý lịch đính kèm.
Lịch phỏng vấn tuần 27/4. Thứ Hai 10 giờ: Alicia Byrne (điện thoại). Thứ Ba 14 giờ: Kenji Mori (trực tiếp, cửa hàng trung tâm). Thứ Ba 16 giờ: Robert Sands (trực tiếp, cửa hàng trung tâm). Thứ Năm 11 giờ: Priti Shah (gọi video). Ghi chú của J. Petrie: cho mỗi ứng viên gặp Tom Alvarez, quản lý cửa hàng, mười lăm phút sau phỏng vấn. Anh ấy vắng thứ Năm nên hãy hẹn cuộc gọi riêng cho cô Shah.`,
    w: [['supervise', '', 'giám sát, quản lý'], ['retail', '', 'bán lẻ'], ['candidate', '', 'ứng viên'], ['résumé', '', 'sơ yếu lý lịch'], ['attach', '', 'đính kèm']],
    q: [
      ['p7', 'What is one duty of the assistant store manager?', ['Preparing staff schedules', 'Ordering garden supplies', 'Teaching accounting courses', 'Interviewing authors for a newsletter'], 'Prepare weekly work schedules.'],
      ['p7', 'Which preferred qualification does Mr. Mori lack?', ['Experience in planning events', 'Three years of retail work', 'Availability on weekends', 'Communication skills'], 'Tin tuyển dụng: event planning is preferred. Email: organizing events would be new to me.'],
      ['p7', 'What is indicated about Mr. Mori?', ['He already works on weekends.', 'He owns a garden supply store.', 'He is a regular customer of the bookstore.', 'He has published a book.'], 'I now lead the sales floor on weekends.'],
      ['p7', 'Who will most likely NOT meet Mr. Alvarez in the store?', ['Ms. Shah', 'Mr. Mori', 'Mr. Sands', 'Ms. Petrie'], 'Thứ Năm ông Alvarez vắng, cô Shah phỏng vấn qua video và có cuộc gọi riêng.'],
      ['p7', 'In the e-mail, the word "lead" is closest in meaning to', ['manage', 'follow', 'clean', 'advertise'], 'Lead the sales floor: phụ trách, quản lý khu bán hàng.']
    ] }]
});
L('toeic-x03', {
  t: 'Ba văn bản 3: đơn hàng giao thiếu', m: 10, g: ['Đọc hóa đơn, khiếu nại và thư trả lời', 'Tính được số tiền liên quan từ bảng'], k: BA,
  q: [{ h: 'Questions refer to the following invoice, online form, and e-mail.', p: `<b>Northfield Office Supply – Invoice 48213</b>
Ship to: Tran Design Studio, 55 Alder Road
Order date: June 2 – Scheduled delivery date: June 6
Desk lamp, black – 4 × $35.00 = $140.00
Paper, box of 10 – 6 × $28.00 = $168.00
Office chair, gray – 2 × $120.00 = $240.00
Subtotal: $548.00 – Shipping: Free (orders over $500)
Total: $548.00
<b>Northfield Office Supply – Customer Support Form</b>
Name: Minh Tran – Invoice number: 48213 – Date: June 7
Message: Our order arrived one day late, which was not a problem. However, we received only one chair, and one of the lamps has a broken switch. We have new staff starting on June 16, so we need the second chair before that date. For the lamp, a refund is fine, as three will be enough for us.
<b>To:</b> Minh Tran
<b>From:</b> Greta Holm, Northfield Office Supply
<b>Date:</b> June 8
Dear Mr. Tran,
We apologize for the problems with your order. The missing chair was left at our warehouse by mistake. It was sent this morning by express delivery and should reach you on June 10. There is no charge for this service. The refund for the lamp will appear on your credit card within five business days. You do not need to return the damaged item. As a thank-you for your patience, we have added a coupon for 15 percent off your next order; please use it by August 31.
Best regards,
Greta Holm`,
    v: `Hóa đơn 48213 của Northfield Office Supply. Giao tới Tran Design Studio, 55 Alder Road. Đặt ngày 2/6, ngày giao 6/6. Đèn bàn đen 4 × 35 = 140 đô. Giấy, hộp 10: 6 × 28 = 168 đô. Ghế văn phòng xám 2 × 120 = 240 đô. Cộng 548 đô, miễn phí giao (đơn trên 500 đô).
Phiếu hỗ trợ của Minh Tran, 7/6: Đơn tới trễ một ngày, không sao. Nhưng chúng tôi chỉ nhận được một ghế, và một đèn bị hỏng công tắc. Nhân viên mới bắt đầu ngày 16/6 nên cần chiếc ghế thứ hai trước ngày đó. Với cái đèn, hoàn tiền là được, vì ba cái là đủ.
Email của Greta Holm, 8/6: Xin lỗi vì sự cố. Chiếc ghế thiếu bị để sót ở kho. Sáng nay đã gửi chuyển phát nhanh, dự kiến tới ngày 10/6, không tính phí. Tiền hoàn cho cái đèn sẽ vào thẻ trong năm ngày làm việc. Không cần gửi trả món hỏng. Để cảm ơn, chúng tôi tặng phiếu giảm 15 phần trăm cho đơn sau, dùng trước 31/8.`,
    w: [['invoice', '', 'hóa đơn'], ['warehouse', '', 'nhà kho'], ['refund', '', 'tiền hoàn lại'], ['express delivery', '', 'chuyển phát nhanh']],
    q: [
      ['p7', 'Why was there no shipping charge on the order?', ['The total was above a certain amount.', 'The delivery arrived a day late.', 'The customer used a coupon.', 'The studio is near the warehouse.'], 'Free (orders over $500).'],
      ['p7', 'When did the order most likely arrive at the studio?', ['On June 7', 'On June 6', 'On June 8', 'On June 10'], 'Ngày giao ghi 6/6 mà tới trễ một ngày: 7/6. Phải ghép hóa đơn với phiếu.'],
      ['p7', 'How much money will Mr. Tran receive back?', ['$35.00', '$120.00', '$140.00', '$28.00'], 'Hoàn tiền một cái đèn: 35 đô.'],
      ['p7', 'What is true about the missing chair?', ['It should arrive before the new employees start.', 'It will be replaced by a different model.', 'It was damaged during delivery.', 'It must be paid for separately.'], 'Ghế tới 10/6, nhân viên mới bắt đầu 16/6.'],
      ['p7', 'What does Ms. Holm say about the damaged lamp?', ['It can be kept by the customer.', 'It will be repaired free of charge.', 'It must be sent back within five days.', 'It is no longer sold by the company.'], 'You do not need to return the damaged item.']
    ] }]
});
L('toeic-x04', {
  t: 'Ba văn bản 4: khóa học cộng đồng', m: 10, g: ['Đọc lịch học, đánh giá và thư trả lời', 'Suy ra thông tin từ hai nguồn'], k: BA,
  q: [{ h: 'Questions refer to the following schedule, review, and response.', p: `<b>Eastwood Community Center – Evening Classes, Fall</b>
Basic Pottery – Mondays, 6:30–8:30 P.M. – Instructor: Helen Ward – $140 (materials included)
Digital Photography – Tuesdays, 7:00–9:00 P.M. – Instructor: Omar Aziz – $120 (bring your own camera)
Italian Cooking – Wednesdays, 6:00–8:30 P.M. – Instructor: Paolo Ricci – $165 (ingredients included)
Home Repair – Thursdays, 7:00–8:30 P.M. – Instructor: Sue Lang – $95 (tools provided)
All classes run for eight weeks, starting the week of September 15. Members of the center receive $20 off any class.
<b>Review posted by Carla Jensen, November 20</b>
I signed up because I wanted to do something practical, and I learned far more than I expected. Ms. Lang explains every step patiently, and everyone has the chance to practice. I have already fixed two doors and a dripping tap at home! My only complaint is the room. It is next to the kitchen, and after the cooking class moved to the same evening as ours, it was sometimes so noisy that we could not hear the instructor. As a member, I paid a very reasonable price, and I would gladly take a second course.
<b>Response from the Center, November 24</b>
Dear Ms. Jensen,
Thank you for your kind words, which we have passed on to your instructor. We are sorry about the noise. The cooking class had to move to a different evening in October because of Mr. Ricci's schedule. In the winter term, your instructor's class will take place in the new workshop on the second floor. We are also planning an advanced course for people who completed the fall class. Registration opens on December 5.
Eastwood Community Center`,
    v: `Trung tâm cộng đồng Eastwood, lớp buổi tối mùa thu. Gốm cơ bản: thứ Hai 18:30–20:30, Helen Ward, 140 đô (gồm vật liệu). Nhiếp ảnh số: thứ Ba 19:00–21:00, Omar Aziz, 120 đô (tự mang máy ảnh). Nấu món Ý: thứ Tư 18:00–20:30, Paolo Ricci, 165 đô (gồm nguyên liệu). Sửa nhà: thứ Năm 19:00–20:30, Sue Lang, 95 đô (có dụng cụ). Các lớp kéo dài tám tuần, bắt đầu từ tuần 15/9. Hội viên được giảm 20 đô mỗi lớp.
Đánh giá của Carla Jensen, 20/11: Tôi đăng ký vì muốn làm gì đó thực tế, và học được nhiều hơn mong đợi. Cô Lang giải thích từng bước rất kiên nhẫn, ai cũng được thực hành. Tôi đã sửa được hai cánh cửa và một vòi nước rỉ ở nhà. Điều duy nhất tôi phàn nàn là căn phòng. Nó cạnh nhà bếp, và sau khi lớp nấu ăn chuyển sang cùng buổi tối với lớp tôi thì có lúc ồn đến mức không nghe được người dạy. Là hội viên, tôi trả giá rất hợp lý, và sẵn lòng học khóa thứ hai.
Trả lời của trung tâm, 24/11: Cảm ơn lời khen, chúng tôi đã chuyển tới người dạy. Xin lỗi vì tiếng ồn. Lớp nấu ăn phải đổi sang buổi tối khác trong tháng 10 vì lịch của ông Ricci. Học kỳ đông, lớp của người dạy bạn sẽ học ở xưởng mới trên tầng hai. Chúng tôi cũng đang chuẩn bị khóa nâng cao cho người đã xong lớp mùa thu. Mở đăng ký từ 5/12.`,
    w: [['instructor', '', 'người dạy'], ['ingredient', '', 'nguyên liệu'], ['dripping tap', '', 'vòi nước rỉ'], ['reasonable', '', 'hợp lý'], ['workshop', '', 'xưởng thực hành']],
    q: [
      ['p7', 'What is true about all of the classes on the schedule?', ['They last for eight weeks.', 'They include materials.', 'They finish at the same time.', 'They are taught by two instructors.'], 'All classes run for eight weeks.'],
      ['p7', 'How much did Ms. Jensen most likely pay for her class?', ['$75', '$95', '$100', '$120'], 'Lớp của cô Lang (Home Repair) 95 đô, hội viên giảm 20 đô: 75 đô.'],
      ['p7', 'To which evening was the cooking class moved?', ['Thursday', 'Monday', 'Tuesday', 'Friday'], 'Chuyển sang đúng buổi của lớp cô Lang, tức thứ Năm.'],
      ['p7', 'What will change in the winter term?', ['The location of the home repair class', 'The price for members of the center', 'The instructor of the cooking class', 'The length of the photography class'], 'Lớp của cô Lang sẽ học ở xưởng mới tầng hai.'],
      ['p7', 'What might Ms. Jensen do on December 5?', ['Sign up for an advanced course', 'Apply for a job as an instructor', 'Attend a class on cooking', 'Pick up tools from the center'], 'Cô muốn học khóa thứ hai; đăng ký khóa nâng cao mở ngày 5/12.']
    ] }]
});
L('toeic-x05', {
  t: 'Ba văn bản 5: đổi lịch chuyến đi', m: 10, g: ['Đọc lịch trình, thông báo của hãng tàu và tin nhắn', 'Xác định giờ mới sau khi lịch thay đổi'], k: BA,
  q: [{ h: 'Questions refer to the following itinerary, notice, and text-message chain.', p: `<b>Travel Itinerary – Nadia Rahman, Bexley Pharmaceuticals</b>
Wednesday, October 8
7:40 A.M. Depart Kingsport Station, Express 214
10:15 A.M. Arrive Marlow City
11:00 A.M. Tour of the Marlow City laboratory with Dr. Ian Cole
1:00 P.M. Lunch with the research team
2:30 P.M. Presentation: new packaging line (Room 6)
5:20 P.M. Depart Marlow City, Express 231
7:55 P.M. Arrive Kingsport Station
<b>Coastal Rail – Service Notice</b>
Because of track maintenance, the following changes apply on October 7 and 8. Express trains 210 to 220 will leave Kingsport 50 minutes later than scheduled. Travel times are not affected. Evening express trains will run as usual. Passengers who no longer wish to travel may request a full refund at any station until October 10.
<b>Text messages, October 7</b>
Nadia Rahman (3:12 P.M.): Hi Ian. I just saw the notice from Coastal Rail. My train tomorrow is affected, so I can't be at the laboratory at eleven.
Ian Cole (3:15 P.M.): No problem. We could do the tour after your presentation instead. The lab is open until six.
Nadia Rahman (3:16 P.M.): That would be tight. My train home is at 5:20.
Ian Cole (3:18 P.M.): The tour takes only an hour, and the station is ten minutes away. Your presentation is planned for one hour, right?
Nadia Rahman (3:19 P.M.): Right. OK, that works. Then I'll have some free time before lunch.
Ian Cole (3:20 P.M.): Great. I'll pick you up at the station.`,
    v: `Lịch trình của Nadia Rahman, Bexley Pharmaceuticals, thứ Tư 8/10. 7:40 rời ga Kingsport, tàu nhanh 214. 10:15 tới Marlow City. 11:00 tham quan phòng thí nghiệm với TS Ian Cole. 13:00 ăn trưa với nhóm nghiên cứu. 14:30 thuyết trình về dây chuyền đóng gói mới (phòng 6). 17:20 rời Marlow City, tàu nhanh 231. 19:55 về tới Kingsport.
Thông báo của Coastal Rail: do bảo trì đường ray, trong hai ngày 7 và 8/10 các tàu nhanh số 210 tới 220 rời Kingsport muộn hơn lịch 50 phút. Thời gian chạy không đổi. Tàu nhanh buổi tối chạy như thường. Hành khách không muốn đi nữa có thể xin hoàn toàn bộ tiền ở bất kỳ ga nào tới 10/10.
Tin nhắn ngày 7/10. Nadia: Chào Ian. Tôi vừa thấy thông báo của Coastal Rail. Chuyến mai của tôi bị ảnh hưởng nên tôi không tới phòng thí nghiệm lúc mười một giờ được. Ian: Không sao. Mình tham quan sau buổi thuyết trình cũng được. Phòng thí nghiệm mở tới sáu giờ. Nadia: Thế thì sát giờ quá. Tàu về của tôi lúc 5:20. Ian: Tham quan chỉ mất một tiếng, ga cách mười phút. Bài thuyết trình dự kiến một tiếng phải không? Nadia: Đúng. Vậy là ổn. Thế thì trước bữa trưa tôi có chút thời gian rảnh. Ian: Tuyệt. Tôi sẽ đón ở ga.`,
    w: [['itinerary', '', 'lịch trình'], ['laboratory', '', 'phòng thí nghiệm'], ['maintenance', '', 'bảo trì'], ['tight', '', 'sát, eo hẹp (thời gian)']],
    q: [
      ['p7', 'At what time will Ms. Rahman most likely arrive in Marlow City?', ['At 11:05 A.M.', 'At 10:15 A.M.', 'At 8:30 A.M.', 'At 1:00 P.M.'], 'Tàu 214 trễ 50 phút, thời gian chạy không đổi: 10:15 + 50 phút = 11:05.'],
      ['p7', 'What is indicated about Ms. Rahman\'s trip home?', ['Her train will leave at the scheduled time.', 'Her train will leave 50 minutes late.', 'She will be driven to Kingsport.', 'She will stay in Marlow City overnight.'], 'Evening express trains will run as usual; tàu 231 không nằm trong nhóm 210–220.'],
      ['p7', 'At 3:16 P.M., what does Ms. Rahman mean when she writes, "That would be tight"?', ['There may not be enough time.', 'The room may be too small.', 'The budget is limited.', 'The laboratory will be crowded.'], 'Lo không kịp chuyến tàu 5:20.'],
      ['p7', 'When will the tour of the laboratory most likely begin?', ['At about 3:30 P.M.', 'At 11:00 A.M.', 'At 1:00 P.M.', 'At about 5:20 P.M.'], 'Sau bài thuyết trình 14:30, dài một tiếng: khoảng 15:30.'],
      ['p7', 'What does the notice say about refunds?', ['They are available until October 10.', 'They are given only at Kingsport Station.', 'They cover half of the ticket price.', 'They must be requested online.'], 'May request a full refund at any station until October 10.']
    ] }]
});
L('toeic-x06', {
  t: 'Ba văn bản 6: khai trương nhà hàng', m: 10, g: ['Đọc bài báo, thực đơn khuyến mãi và đánh giá', 'Làm đúng 6 phút như đề thật'], k: BA,
  q: [{ h: 'Questions refer to the following article, coupon, and online review.', p: `<b>New Life for the Old Post Office</b>
WESTBROOK, May 4 – After standing empty for nine years, the former post office on Grant Street will open its doors again on May 16, this time as a restaurant. Owner Isabel Moreno, who also runs a popular café near the university, said that she wanted to preserve the character of the building. "We kept the original counter and the brass mailboxes," she explained. The restaurant, called The Sorting Room, will seat 70 guests and employ 18 people, most of them from the neighborhood. A terrace with 24 additional seats is expected to open in July.
<b>The Sorting Room – Opening Offer</b>
Enjoy a free dessert with any main course!
Valid Monday to Thursday, from May 18 to June 11.
One coupon per person. Not valid for takeout orders. Please show this coupon when you order. Reservations are recommended: 555-0142.
<b>Online review by George Palmer – posted June 3</b>
My wife and I visited The Sorting Room last Saturday to celebrate our anniversary. The building is wonderful; I used to mail packages there as a student, so seeing the old mailboxes again made me smile. The fish was excellent, and our server was attentive even though the place was full. We were a little disappointed that our coupon could not be used, but that was our own mistake, as we had not read it carefully. The only real problem was the noise: with the high ceiling, conversation was difficult. We will return when we can sit outside.`,
    v: `Cuộc sống mới cho bưu điện cũ. Westbrook, 4/5: Sau chín năm bỏ trống, bưu điện cũ trên phố Grant sẽ mở cửa lại ngày 16/5, lần này là nhà hàng. Chủ là Isabel Moreno, cũng đang điều hành một quán cà phê đông khách gần trường đại học, cho biết muốn giữ nét riêng của tòa nhà. "Chúng tôi giữ quầy cũ và các hộp thư bằng đồng". Nhà hàng tên The Sorting Room có 70 chỗ, thuê 18 người, phần lớn là người trong khu. Sân ngoài trời thêm 24 chỗ dự kiến mở vào tháng 7.
Ưu đãi khai trương: miễn phí món tráng miệng khi gọi món chính. Áp dụng thứ Hai tới thứ Năm, từ 18/5 tới 11/6. Mỗi người một phiếu. Không áp dụng cho đơn mang về. Đưa phiếu khi gọi món. Nên đặt chỗ trước: 555-0142.
Đánh giá của George Palmer, đăng 3/6: Vợ chồng tôi tới The Sorting Room thứ Bảy tuần trước để kỷ niệm ngày cưới. Tòa nhà tuyệt vời; hồi sinh viên tôi hay gửi bưu kiện ở đây nên thấy lại hộp thư cũ là mỉm cười. Món cá rất ngon, người phục vụ chu đáo dù quán kín chỗ. Hơi tiếc là không dùng được phiếu, nhưng là lỗi của chúng tôi vì không đọc kỹ. Vấn đề thật sự duy nhất là tiếng ồn: trần cao nên khó nói chuyện. Chúng tôi sẽ quay lại khi có thể ngồi bên ngoài.`,
    w: [['former', '', 'trước đây, cũ'], ['preserve', '', 'gìn giữ'], ['brass', '', 'đồng thau'], ['terrace', '', 'sân ngoài trời'], ['attentive', '', 'chu đáo']],
    q: [
      ['p7', 'What is the purpose of the article?', ['To announce the opening of a business', 'To describe the history of postal services', 'To advertise jobs at a university', 'To report the closing of a café'], 'Bài báo về nhà hàng sắp mở trong bưu điện cũ.'],
      ['p7', 'What is indicated about Ms. Moreno?', ['She operates more than one business.', 'She used to work at the post office.', 'She studied at the local university.', 'She designed the brass mailboxes.'], 'Who also runs a popular café near the university.'],
      ['p7', 'Why was Mr. Palmer unable to use his coupon?', ['He visited on a day when it was not valid.', 'He had ordered his food to take home.', 'He did not make a reservation.', 'He visited after the offer had ended.'], 'Ông tới thứ Bảy, phiếu chỉ dùng từ thứ Hai tới thứ Năm. Ngày vẫn trong hạn tới 11/6.'],
      ['p7', 'What did Mr. Palmer enjoy about the building?', ['Its original mailboxes', 'Its quiet atmosphere', 'Its large terrace', 'Its new ceiling'], 'Seeing the old mailboxes again made me smile.'],
      ['p7', 'When will Mr. Palmer most likely return to the restaurant?', ['In July or later', 'Before June 11', 'On his next anniversary', 'On the following Monday'], 'Muốn ngồi ngoài trời, mà sân dự kiến mở tháng 7.']
    ] }]
});
