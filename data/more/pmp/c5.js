/* Giảng thêm: PMP 37–47 */
M('pmp-37', {
  s: [`Ước lượng công việc + contingency = <b>cost baseline</b>; + management reserve = ngân sách.`, `ROM: −25% đến +75%. Chi tiết: −5% đến +10%.`, `Ước lượng chính xác dần khi hiểu công việc hơn.`],
  x: [
    [`Vì sao chia ngân sách thành lớp?`, `Đi du lịch, bạn tính 8 triệu cho vé, phòng, ăn uống. Cộng 800 nghìn vì biết mùa này hay phải đổi vé: đó là contingency, bạn tự dùng. Cộng 600 nghìn gửi vợ hoặc chồng giữ cho chuyện không ai ngờ: đó là management reserve, muốn dùng phải xin.`],
    [`ROM lệch lớn không phải là làm ẩu`, `Lúc mới có ý tưởng, đưa con số chính xác tới từng đồng mới là đáng ngờ. Nên nói bằng khoảng. ROM của 100.000 USD nghĩa là từ 75.000 tới 175.000 USD. Sai lầm là để người nghe coi con số đó như cam kết.`],
    [`Giới hạn cấp vốn`, `Tổng tiền đủ nhưng quý 1 chỉ được chi 200 triệu, trong khi kế hoạch cần 300 triệu. Khi đó phải dời bớt việc sang quý 2. Tiền ảnh hưởng ngược lại tiến độ, nên hai kế hoạch phải làm cùng nhau.`]
  ]
});
M('pmp-38', {
  s: [`PV: đáng lẽ xong bao nhiêu. EV: thật sự xong bao nhiêu. AC: đã chi bao nhiêu.`, `CV = EV − AC, SV = EV − PV; âm là xấu.`, `CPI = EV ÷ AC, SPI = EV ÷ PV; dưới 1 là xấu.`, `Mọi công thức đều bắt đầu bằng EV.`],
  x: [
    [`Hiểu bằng chuyện sơn tường`, `Thuê sơn 10 bức tường, mỗi bức 1 triệu, mỗi ngày một bức. BAC là 10 triệu. Hết ngày 5, thợ sơn được 4 bức và chi phí thực tế cho 4 bức ấy là 6 triệu.`, `PV = 5 triệu (đáng lẽ xong 5 bức). EV = 4 triệu (xong 4 bức). AC = 6 triệu. CV = −2: vượt chi. SV = −1: chậm. CPI = 4 ÷ 6 ≈ 0,67: mỗi đồng bỏ ra chỉ thu về 67 xu công việc. SPI = 0,8: khối lượng xong bằng 80% kế hoạch tới hôm nay.`],
    [`Vì sao không chỉ so AC với PV?`, `Đã chi 6 triệu so với kế hoạch 5 triệu, bạn chưa biết là tốt hay xấu. Nếu thợ đã sơn 7 bức thì đó là tin mừng. Phải có EV mới biết số tiền ấy mua được gì.`],
    [`Đọc nhanh hai chỉ số`, `CPI nói về tiền, SPI nói về thời gian. CPI 1,1 và SPI 0,9: tiết kiệm nhưng chậm, có thể đang thiếu người. Khi trễ mà CPI tốt, có thể cân nhắc chi thêm để đuổi tiến độ.`]
  ]
});
M('pmp-39', {
  s: [`Cách chi hiện tại sẽ kéo dài → EAC = BAC ÷ CPI.`, `Lệch một lần → EAC = AC + (BAC − EV).`, `ETC = EAC − AC; VAC = BAC − EAC.`, `TCPI trên 1: phần còn lại phải làm hiệu quả hơn kế hoạch.`],
  x: [
    [`Tiếp chuyện sơn tường`, `BAC 10, EV 4, AC 6 (triệu). Nếu thợ vẫn sơn với hiệu suất như cũ: EAC = 10 ÷ 0,667 = 15 triệu. Nếu vượt chi chỉ vì một thùng sơn bị đổ: EAC = 6 + (10 − 4) = 12 triệu. Cùng số liệu, khác nguyên nhân, dự báo lệch nhau 3 triệu. Vì vậy phải đọc nguyên nhân trước khi chọn công thức.`],
    [`Từ khóa để chọn`, `“Typical”, “xu hướng tiếp tục” → chia cho CPI. “Atypical”, “một lần”, “sẽ không lặp lại” → cộng phần còn lại. “Ước lượng ban đầu sai” → tính lại từ dưới lên. BAC ÷ CPI chỉ đúng khi giả định cách chi hiện tại tiếp tục, nên hãy tìm giả định ấy trong đề trước khi tính.`],
    [`TCPI nói điều gì?`, `Muốn giữ 10 triệu: TCPI = (10 − 4) ÷ (10 − 6) = 1,5. Từ nay mỗi đồng phải tạo ra 1,5 đồng công việc, trong khi tới giờ chỉ được 0,67. Mục tiêu đó không thực tế. Việc đúng là báo sớm và xin điều chỉnh, không phải hứa sẽ cố.`]
  ]
});
M('pmp-40', {
  s: [`Bốn nhóm chi phí: prevention, appraisal, internal failure, external failure.`, `Phòng ngừa rẻ hơn sửa; lỗi khách phát hiện là đắt nhất.`, `QA soi quy trình, QC soi sản phẩm.`, `Quality thấp luôn là vấn đề; grade thấp có thể chấp nhận.`],
  x: [
    [`Xếp loại bằng hai câu hỏi`, `Một: tiền này chi để tránh lỗi hay vì đã có lỗi? Hai: nếu đã có lỗi, khách đã nhận hàng chưa? Đào tạo thợ: tránh lỗi, prevention. Kiểm thử: tìm lỗi, appraisal. Làm lại trước khi giao: internal failure. Thu hồi hàng: external failure.`],
    [`Quality và grade`, `Điện thoại giá rẻ chỉ có gọi và nhắn tin nhưng chạy bền: grade thấp, quality cao. Điện thoại nhiều tính năng nhưng hay tắt nguồn: grade cao, quality thấp. Khách có thể chủ động chọn grade thấp cho rẻ, nhưng không ai chọn máy hay hỏng.`],
    [`QA hay QC?`, `Lỗi lặp lại ở nhiều sản phẩm thì phải xem quy trình, tức QA. Kiểm từng món trước khi giao là QC. Chỉ tăng QC giống như thêm người lau sàn mà không sửa vòi nước rỉ.`]
  ]
});
M('pmp-41', {
  s: [`Tìm nguyên nhân có thể: xương cá. Tìm nguyên nhân nhiều nhất: Pareto.`, `Quy trình có ổn định không: biểu đồ kiểm soát.`, `Hai yếu tố có liên hệ không: phân tán. Phân bố: histogram.`, `7 điểm liên tiếp cùng phía là bất thường, dù chưa vượt giới hạn.`],
  x: [
    [`Dùng nối tiếp trong một vụ việc`, `Biểu đồ kiểm soát báo quy trình bất thường. Nhóm vẽ xương cá để liệt kê nguyên nhân có thể. Đếm số lần từng nguyên nhân xảy ra rồi vẽ Pareto, thấy hai nguyên nhân gây phần lớn lỗi. Sửa hai cái đó. Mỗi công cụ trả lời một câu hỏi khác nhau.`],
    [`Giới hạn kiểm soát khác giới hạn yêu cầu`, `Giới hạn kiểm soát lấy từ dữ liệu của chính quy trình, cho biết nó dao động bình thường tới đâu. Giới hạn yêu cầu do khách đặt. Một quy trình có thể rất ổn định mà vẫn luôn làm ra hàng không đạt yêu cầu.`],
    [`Vì sao 7 điểm lại đáng ngờ?`, `Tung đồng xu bảy lần mà cả bảy ra cùng một mặt là chuyện hiếm, khoảng 1 trên 64. Vì vậy bảy điểm cùng phía là tín hiệu nên điều tra xem có gì thay đổi, như máy mòn hay đổi nguyên liệu. Đi tìm nguyên nhân trước, đừng vội chỉnh máy.`]
  ]
});
M('pmp-42', {
  s: [`Resource calendar: ai rảnh lúc nào. Histogram: lúc nào quá tải. RACI: ai chịu trách nhiệm.`, `Thiếu người: thương lượng → dùng float → thuê ngoài, đào tạo → báo lên.`, `Nhóm agile cần người chữ T.`],
  x: [
    [`Vì sao thương lượng đứng đầu?`, `Người bạn cần thường thuộc quyền quản lý chức năng. Họ cũng có việc riêng. Nói rõ cần kỹ năng gì, bao lâu, vì sao quan trọng, và hỏi họ cần gì đổi lại, thường có kết quả hơn đơn khiếu nại gửi giám đốc. Bỏ qua họ để lên cấp trên ngay là đáp án sai quen thuộc.`],
    [`Người chữ T giúp gì?`, `Cuối vòng lặp, việc kiểm thử dồn lại. Nếu lập trình viên biết kiểm thử ở mức cơ bản, họ phụ một tay và nhóm xong việc. Nếu ai cũng chỉ biết một nghề, người này ngồi chơi trong khi người kia quá tải.`],
    [`Đọc histogram nguồn lực`, `Cột vượt đường giới hạn là lúc một người bị xếp 60 giờ một tuần. Nếu công việc còn float thì dời trong phạm vi đó (smoothing). Không đủ float thì dùng leveling, có thể làm lùi ngày kết thúc, hoặc xét thêm người.`]
  ]
});
M('pmp-43', {
  s: [`Fixed price: bên bán chịu rủi ro chi phí, cần phạm vi rõ.`, `Cost reimbursable: bên mua chịu, dùng khi phạm vi chưa rõ.`, `T&M: việc nhỏ, cần nhanh, chưa biết khối lượng.`, `RFI để tìm hiểu, RFQ hỏi giá, RFP hỏi giải pháp.`],
  x: [
    [`Taxi hay bao xe?`, `Trả trọn gói 500 nghìn cho chuyến ra sân bay: tắc đường thì tài xế chịu, đó là <b>fixed price</b>. Đi theo đồng hồ: bạn chịu phần tắc đường, giống <b>cost reimbursable</b> hoặc <b>T&M</b>. Biết rõ đi đâu thì nên trọn gói. Đi vòng vòng chưa biết điểm dừng thì không ai dám nhận trọn gói.`],
    [`Ép fixed price khi phạm vi mờ`, `Bên bán hoặc cộng thêm nhiều tiền phòng thân, hoặc ký rồi đòi thêm mỗi khi có thay đổi. Cả hai đều tệ. Chưa rõ thì làm một hợp đồng nhỏ để khảo sát trước, rồi mới ký phần chính.`],
    [`Hai chữ cái cuối cho biết cách trả phí`, `<b>IF</b> là incentive fee: thưởng theo chỉ tiêu tính được, như xong sớm. <b>AF</b> là award fee: thưởng theo đánh giá của bên mua. <b>FF</b> sau “cost plus” là phí cố định, không đổi dù chi nhiều hay ít.`]
  ]
});
M('pmp-44', {
  s: [`Tiêu chí chấm thầu có trọng số, công bố trước.`, `Có tranh chấp: đọc lại hợp đồng trước tiên.`, `Thứ tự thường gặp: thương lượng → hòa giải → trọng tài hoặc tòa án, tùy hợp đồng.`, `Đổi hợp đồng phải bằng văn bản.`],
  x: [
    [`Nhà cung cấp làm không đạt`, `Bước một: đối chiếu với hợp đồng xem đúng là họ vi phạm không, có khi điều khoản viết mơ hồ. Bước hai: trao đổi trực tiếp, nêu bằng chứng, yêu cầu kế hoạch khắc phục. Bước ba: dùng điều khoản phạt hoặc chấm dứt. Đáp án “thay nhà cung cấp ngay” bỏ qua hai bước đầu.`],
    [`Hòa giải và trọng tài`, `Người hòa giải giúp hai bên tự đi tới thỏa thuận, không có quyền phán quyết. Trọng tài nghe cả hai rồi ra quyết định, thường có tính ràng buộc. Càng đi về cuối càng tốn tiền và mất quan hệ.`],
    [`Hợp đồng cho agile`, `Agile cần đổi phạm vi thường xuyên, hợp đồng cứng làm mỗi lần đổi thành một cuộc đàm phán. Cho phép “đổi việc cũ lấy việc mới cùng cỡ” giữ được cả hai: tổng tiền cố định, nội dung linh hoạt.`]
  ]
});
M('pmp-45', {
  s: [`Leading báo trước, lagging xác nhận điều đã xảy ra.`, `Chỉ số tốt thì ít, gắn mục tiêu và dẫn tới hành động.`, `Mỗi người nhận cần một mức chi tiết khác nhau.`, `Tài liệu phải đúng phiên bản và đúng quyền truy cập.`],
  x: [
    [`Leading và lagging`, `Cân nặng cuối tháng là lagging: khi biết thì đã rồi. Số buổi tập mỗi tuần là leading: thấy tuần này bỏ hai buổi, bạn còn kịp sửa. Dự án cần cả hai, nhưng chỉ nhìn lagging giống lái xe bằng gương chiếu hậu.`],
    [`Báo cáo “dưa hấu”`, `Mọi mục đều xanh tới tuần cuối rồi bỗng đỏ rực. Thường vì người báo sợ bị trách. Cách chữa: thống nhất định nghĩa xanh, vàng, đỏ bằng con số; xem sản phẩm thật thay vì phần trăm tự khai; cảm ơn người báo tin xấu sớm.`],
    [`Hai người dùng hai bản vẽ`, `Đây là lỗi quản lý cấu hình, không phải lỗi giao tiếp cá nhân. Cách sửa là một nơi lưu duy nhất, đánh số phiên bản, và thu hồi bản cũ.`]
  ]
});
M('pmp-46', {
  s: [`Nghiệm thu → bàn giao → hợp đồng, tài chính → bài học → lưu trữ → giải phóng nguồn lực.`, `Dự án kết thúc bình thường thì nghiệm thu chính thức làm trước tiên.`, `Dự án dừng sớm vẫn phải đóng đúng quy trình.`],
  x: [
    [`Vì sao thứ tự này?`, `Chưa nghiệm thu mà cho nhóm nghỉ, khách phát hiện lỗi thì không còn ai sửa. Chưa làm bài học mà giải phóng người, kinh nghiệm đi theo họ. Mỗi bước giữ lại thứ cần cho bước sau. Người nào hết việc thì có thể rời đi sớm hơn, miễn các việc đóng dự án vẫn có người làm.`],
    [`Dự án bị hủy giữa chừng`, `Vẫn còn hợp đồng phải thanh lý, phần đã làm có thể dùng được, và lý do hủy là bài học đắt giá. Đáp án “ngừng ngay và chuyển sang dự án khác” bỏ mất cả ba.`],
    [`Bàn giao không chỉ là đưa chìa khóa`, `Đơn vị vận hành cần tài liệu, đào tạo, và người hỗ trợ lúc đầu. Nên mời họ tham gia từ sớm. Tới ngày bàn giao mới gặp nhau lần đầu thì gần như chắc chắn có trục trặc.`]
  ]
});
M('pmp-47', {
  s: [`EVM: viết PV, EV, AC ra nháp trước.`, `Biểu đồ: hỏi “nó cho biết gì?” rồi mới hỏi “làm gì?”.`, `Hợp đồng: phạm vi rõ thì cố định giá, chưa rõ thì hoàn chi phí.`],
  x: [[`Miền Process nên ôn theo trình tự`, `Phần lớn câu sai ở miền này không phải do không biết khái niệm mà do chọn sai thời điểm. Hãy vẽ một trang gồm năm chuỗi: thay đổi, nghiệm thu, rủi ro, mua sắm, đóng dự án. Với mỗi câu sai, đánh dấu tình huống đang đứng ở mắt xích nào. Đáp án thường là mắt xích liền sau.`]]
});
