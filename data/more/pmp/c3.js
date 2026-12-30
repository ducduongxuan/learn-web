/* Giảng thêm: PMP 16–27 (Business Environment) */
M('pmp-16', {
  s: [`Governance trả lời: ai quyết, dựa vào đâu, khi nào phải báo lên.`, `Trong ngưỡng thì quản lý dự án tự xử lý; vượt ngưỡng thì báo lên.`, `PMO: supportive (thấp), controlling (vừa), directive (cao).`, `OPA là tài sản nội bộ; EEF là môi trường phải chấp nhận.`],
  x: [
    [`Ngưỡng giúp cả hai phía`, `Không có ngưỡng, hoặc bạn báo mọi chuyện nhỏ và lãnh đạo mệt, hoặc bạn im lặng tới khi quá muộn. Ngưỡng 5% nghĩa là: lệch 3% thì bạn tự lo, lệch 7% thì báo dù bạn nghĩ mình xử lý được. Báo lên lúc này không phải yếu kém mà là làm đúng khung.`],
    [`Cách phân biệt OPA và EEF`, `Hỏi: “Đây là tài liệu, quy trình để dự án lấy ra dùng, hay là điều kiện dự án phải chịu?”. Mẫu báo cáo, quy trình mua sắm, kho bài học: lấy ra dùng, là OPA. Luật lao động, tỷ giá, văn hóa công ty, cơ cấu tổ chức, hạ tầng: phải chịu, là EEF.`],
    [`Phase gate`, `Mỗi cổng là một lần hỏi lại: còn đáng làm không? Dừng một dự án không còn giá trị là quyết định tốt. Tiền đã tiêu (sunk cost) không phải lý do để đi tiếp.`]
  ]
});
M('pmp-17', {
  s: [`Tuân thủ là bắt buộc, không đánh đổi với tiến độ hay chi phí.`, `Trình tự: xác định → phân loại → tìm mối đe dọa → chọn cách đáp ứng → đo.`, `Agile: đưa yêu cầu tuân thủ vào backlog và Definition of Done.`],
  x: [
    [`Vì sao đưa vào Definition of Done?`, `Nếu để kiểm tra bảo mật ở cuối, phát hiện vấn đề nghĩa là sửa lại hàng tháng công việc. Đưa vào DoD thì mỗi phần nhỏ được kiểm tra ngay khi xong, nên sai lệch lộ ra sớm và cuối dự án ít bất ngờ hơn.`],
    [`Có quy định mới giữa chừng thì làm gì trước?`, `Đánh giá xem nó ảnh hưởng phần nào, cùng chuyên gia pháp lý hoặc tuân thủ. Sau đó mới đề xuất thay đổi theo đúng cơ chế: qua kiểm soát thay đổi nếu predictive, vào backlog nếu agile. “Dừng dự án ngay” và “làm tiếp vì đã duyệt từ trước” đều cực đoan.`],
    [`Audit khác với kiểm tra sản phẩm`, `Audit quy trình hỏi: “Có làm đúng quy trình không?”. Kiểm tra sản phẩm hỏi: “Món này có đạt không?”. Sản phẩm đạt mà quy trình sai vẫn là không tuân thủ.`]
  ]
});
M('pmp-18', {
  s: [`Trình tự: ghi nhận → đánh giá tác động → người có thẩm quyền quyết (thường là CCB) → cập nhật → thông báo, thực hiện.`, `Đánh giá tác động <b>trước</b>, trình duyệt sau.`, `Corrective đưa về đúng kế hoạch, preventive tránh lệch sau này, defect repair sửa sản phẩm.`, `Bị từ chối vẫn phải ghi vào change log.`],
  x: [
    [`Vì sao không trình ngay lên CCB?`, `Hội đồng sẽ hỏi: tốn thêm bao nhiêu, trễ bao lâu, rủi ro gì? Không có câu trả lời thì họ không quyết được. Đánh giá tác động là chuẩn bị sẵn câu trả lời.`],
    [`Khách hàng quan trọng gọi thẳng xin đổi`, `Dù là khách quan trọng hay thay đổi “nhỏ thôi”, bạn vẫn ghi lại và đánh giá. Đồng ý ngay gây phình phạm vi. Từ chối ngay cũng sai, vì chưa biết tác động và ý tưởng có thể có giá trị. Ai được quyết thì xem kế hoạch quản lý thay đổi.`],
    [`Ba loại hành động`, `Xe đang chạy chậm so với lịch, bạn tăng tốc: <b>corrective</b>. Xe vẫn đúng giờ nhưng bạn thay lốp mòn: <b>preventive</b>. Đèn hỏng, bạn thay bóng: <b>defect repair</b>. Hỏi “đã lệch chưa?” để tách hai loại đầu.`],
    [`Sau khi được duyệt`, `Đừng quên cập nhật những phần kế hoạch và baseline bị ảnh hưởng trước khi làm. Nếu không, tháng sau bạn sẽ so kết quả mới với kế hoạch cũ và báo động nhầm.`]
  ]
});
M('pmp-19', {
  s: [`Agile: yêu cầu mới vào backlog, product owner sắp thứ tự.`, `Predictive: yêu cầu chính thức, CCB quyết.`, `Hybrid: phần nào theo cơ chế của phần đó.`, `Agile thường cố định độ dài vòng lặp hoặc ngân sách, còn <b>phạm vi</b> linh hoạt.`],
  x: [
    [`Tam giác lộn ngược`, `Làm nhà: phạm vi đã chốt, nếu khó hơn dự kiến thì thêm tiền, thêm ngày. Làm báo ra hằng ngày: giờ in và số trang đã chốt, bài nào chưa kịp thì để mai. Agile giống tòa soạn báo. Vì vậy khi trễ trong agile, đáp án là bớt hạng mục ít giá trị, không phải kéo dài vòng lặp.`],
    [`Yêu cầu gấp giữa vòng lặp`, `Mặc định: vào backlog, xét cho vòng lặp sau. Nếu thật sự khẩn, product owner và nhóm cùng bàn đổi lấy một việc có kích cỡ tương đương, miễn không phá mục tiêu. Quản lý dự án tự chèn thêm là sai.`],
    [`Trong hybrid`, `Hỏi thay đổi chạm vào đâu. Đổi thứ tự màn hình của ứng dụng: product owner quyết. Đổi ngày khai trương hoặc điều khoản hợp đồng: qua kiểm soát thay đổi, dù ý tưởng xuất phát từ nhóm agile.`]
  ]
});
M('pmp-20', {
  s: [`Risk: chưa xảy ra. Issue: đã xảy ra. Impediment: đang chặn việc.`, `Rủi ro xảy ra → chuyển sang issue log, kích hoạt kế hoạch đã chuẩn bị.`, `Vấn đề nào cũng cần người phụ trách và hạn.`, `Trở ngại lặp lại → tìm nguyên nhân gốc.`],
  x: [
    [`Một câu chuyện, ba tên gọi`, `Tháng 1: “Nhà cung cấp có thể giao trễ” là rủi ro. Tháng 3: hàng trễ thật là vấn đề. Hai thợ ngồi chờ hàng là trở ngại. Cùng một chuyện nhưng cách xử lý khác nhau: chuẩn bị trước, giải quyết theo hạn, gỡ ngay.`],
    [`Nếu đã có kế hoạch ứng phó`, `Đáp án đúng là thực hiện kế hoạch đó, không phải họp để nghĩ cách mới. Nếu chưa có kế hoạch, ghi vào issue log, đánh giá tác động rồi chọn cách xử lý.`],
    [`Đừng chữa mãi một triệu chứng`, `Tuần nào máy thử nghiệm cũng hỏng và tuần nào cũng có người sửa trong một giờ. Tổng cộng đã mất hàng chục giờ. Tới lần thứ ba, câu hỏi phải là “vì sao nó cứ hỏng?”.`]
  ]
});
M('pmp-21', {
  s: [`Câu rủi ro đủ ba phần: nguyên nhân, sự kiện, tác động.`, `Rủi ro có thể tốt (opportunity) hoặc xấu (threat).`, `Định tính trước để xếp ưu tiên, định lượng sau cho rủi ro lớn.`, `Rủi ro thấp để ở watch list, không xóa.`],
  x: [
    [`Vì sao cần đủ ba phần?`, `“Rủi ro: thời tiết” không giúp được gì. “Vì thi công vào mùa mưa, có thể ngập hố móng, dẫn tới chậm 10 ngày” cho ta ba chỗ để can thiệp: đổi mùa thi công, làm hệ thống thoát nước, hoặc chừa sẵn 10 ngày.`],
    [`Định tính và định lượng`, `Định tính là chấm nhanh thấp, vừa, cao cho tất cả. Định lượng là dùng số liệu để tính mức ảnh hưởng của các rủi ro tới chi phí và tiến độ chung, ví dụ khả năng xong đúng hạn là mấy phần trăm. Việc này tốn công nên thường tập trung vào rủi ro lớn. Dự án nhỏ có thể chỉ cần định tính.`],
    [`Vừa phát hiện một rủi ro mới, làm gì trước?`, `Ghi vào risk register, rồi phân tích, rồi mới chọn cách ứng phó. Đáp án nhảy thẳng tới “giảm thiểu rủi ro” hoặc “xin thêm dự phòng” là đi trước hai bước.`]
  ]
});
M('pmp-22', {
  s: [`Đe dọa: avoid, transfer, mitigate, accept, escalate. Cơ hội: exploit, share, enhance, accept, escalate.`, `EMV = xác suất × tác động; đe dọa âm, cơ hội dương.`, `Contingency cho rủi ro đã biết, trong cost baseline. Management reserve cho điều chưa biết, ngoài baseline.`],
  x: [
    [`Phân biệt avoid và mitigate`, `Đường đèo hay sạt lở. Đi đường khác: <b>avoid</b>, khả năng về 0. Vẫn đi nhưng đi ban ngày, chạy chậm: <b>mitigate</b>, khả năng giảm nhưng vẫn còn. Mua bảo hiểm: <b>transfer</b>, tiền thiệt hại do bên khác chịu, còn sạt lở vẫn có thể xảy ra.`],
    [`Phía cơ hội là hình ảnh soi gương`, `Có thể xong sớm và được thưởng. Đưa người giỏi nhất vào để chắc chắn xong sớm: <b>exploit</b>. Thêm người để dễ xong sớm hơn: <b>enhance</b>. Hợp tác với công ty khác để cùng lấy hợp đồng: <b>share</b>.`],
    [`Hiểu EMV`, `Rủi ro 20% mất 50.000 USD có EMV −10.000. Bạn sẽ không bao giờ mất đúng 10.000: hoặc mất 50.000, hoặc không mất gì. Con số này có ích khi cộng nhiều rủi ro lại để ước mức dự phòng, và khi so hai phương án.`]
  ]
});
M('pmp-23', {
  s: [`Risk review soi rủi ro; risk audit soi quy trình quản lý rủi ro.`, `Trigger báo rủi ro sắp tới; workaround là chữa cháy khi không có kế hoạch.`, `Agile: spike để học, risk-adjusted backlog để làm việc rủi ro cao sớm.`],
  x: [
    [`Vì sao làm phần rủi ro cao trước?`, `Nếu phần khó nhất không làm được, bạn muốn biết ở tuần thứ hai, khi mới tiêu ít tiền, hơn là tháng thứ mười. Để phần khó lại cuối khiến báo cáo đẹp lúc đầu và vỡ lúc cuối.`],
    [`Spike dùng thế nào?`, `Nhóm không biết công nghệ mới có chịu được tải không. Thay vì tranh luận hoặc ước lượng bừa, dành hai ngày thử. Kết quả của spike là hiểu biết, không phải tính năng để giao.`],
    [`Hai tình huống dễ nhầm`, `Dấu hiệu cảnh báo xuất hiện và đã có kế hoạch: thực hiện kế hoạch. Sự cố chưa ai nghĩ tới: dùng workaround trước, sau đó ghi lại và cập nhật risk register.`]
  ]
});
M('pmp-24', {
  s: [`PDCA: lập kế hoạch, thử nhỏ, đo, nhân rộng hoặc sửa.`, `Bài học chỉ có ích khi có hành động, người phụ trách và hạn.`, `Đưa bài học vào OPA để dự án khác cùng hưởng.`, `Pareto tìm ít nguyên nhân gây nhiều lỗi nhất.`],
  x: [
    [`Vì sao phải thử ở quy mô nhỏ?`, `Ý tưởng cải tiến cũng là giả định. Áp một biểu mẫu mới cho mười nhóm cùng lúc rồi mới biết nó rườm rà thì tốn kém. Thử với một nhóm trong hai tuần, đo xem có bớt lỗi không, rồi hãy mở rộng.`],
    [`Bài học nằm yên trong tủ`, `Nhiều dự án có file bài học rất dài mà lỗi vẫn lặp lại. Lý do là “cần giao tiếp tốt hơn” không ai làm được. “Từ tháng sau, danh sách kiểm tra bàn giao có thêm mục thử khôi phục dữ liệu, người phụ trách là trưởng nhóm vận hành” thì làm được.`],
    [`Đọc Pareto`, `Xếp nguyên nhân từ nhiều tới ít, cộng dồn phần trăm. Vài cột đầu thường chiếm khoảng 80% số lỗi. Sửa những cột đó trước. Con số 80/20 là kinh nghiệm, không phải định luật chính xác.`]
  ]
});
M('pmp-25', {
  s: [`Change control đổi phạm vi, tiến độ, chi phí. Quản lý thay đổi tổ chức đổi thói quen con người.`, `ADKAR: biết vì sao, muốn đổi, biết cách, làm được, giữ được.`, `Tìm bước đang kẹt rồi mới chọn cách giúp.`],
  x: [
    [`Vì sao đào tạo xong vẫn không ai dùng?`, `Vì đào tạo chỉ chữa bước Knowledge. Nếu nhân viên nghĩ phần mềm mới sẽ khiến họ mất việc, họ đang kẹt ở Desire. Mở thêm lớp học không có tác dụng. Cần nói chuyện về lo ngại và chỉ ra lợi ích cho chính họ.`],
    [`Đi qua năm bước với chuyện bỏ thuốc lá`, `Biết thuốc có hại (A), thật sự muốn bỏ (D), biết cách bỏ (K), bỏ được trong thực tế (A), có người nhắc và động viên để không hút lại (R). Ai cũng biết thuốc có hại mà nhiều người không bỏ, vì kẹt ở bước hai.`],
    [`Kháng cự là thông tin`, `Người phản đối thường nhìn thấy khó khăn mà nhóm dự án chưa thấy. Đáp án tốt là lắng nghe và mời họ tham gia, không phải lách qua họ hay nhờ lãnh đạo ép.`]
  ]
});
M('pmp-26', {
  s: [`PESTLE: chính trị, kinh tế, xã hội, công nghệ, pháp lý, môi trường.`, `Theo dõi bên ngoài liên tục, không chỉ lúc khởi động.`, `Biến động lớn: hỏi “còn đáng làm không?” trước “làm sao cho kịp?”.`],
  x: [
    [`Chạy nhanh trên con đường sai`, `Dự án làm máy bán vé đang đúng tiến độ, đúng ngân sách. Thành phố vừa thông báo chuyển hết sang vé điện tử. Chỉ số dự án vẫn xanh, nhưng giá trị đã mất. Đây là lý do phải xem lại business case khi bối cảnh đổi.`],
    [`Ai quyết dừng hay tiếp?`, `Quản lý dự án phân tích tác động và trình phương án. Nhà tài trợ hoặc ban chỉ đạo quyết. Tự ý dừng, hoặc biết mà cứ làm tiếp, đều sai.`],
    [`PESTLE và SWOT`, `PESTLE chỉ nhìn ra ngoài, giúp không bỏ sót loại yếu tố nào. SWOT kết hợp trong và ngoài: điểm mạnh, yếu là bên trong; cơ hội, đe dọa là bên ngoài. Thường làm PESTLE trước rồi đưa kết quả vào phần O và T.`]
  ]
});
M('pmp-27', {
  s: [`Hỏi trước: chưa xảy ra, đã xảy ra, hay ai đó muốn khác đi?`, `Tuân thủ và an toàn không bao giờ bị đem ra đánh đổi.`, `Business case sai thì phải xem lại dự án, không chỉ xem lại lịch.`],
  x: [[`Ba quy trình đặt cạnh nhau`, `<b>Rủi ro</b>: ghi → phân tích → lập ứng phó → theo dõi. <b>Vấn đề</b>: ghi → đánh giá → giao người và hạn → kiểm tra. <b>Thay đổi</b>: ghi → đánh giá tác động → người có quyền quyết → cập nhật kế hoạch. Điểm chung: đều ghi lại và đánh giá trước. Nếu trong các lựa chọn có một bước ghi nhận hoặc đánh giá chưa được làm, khả năng cao đó là đáp án.`]]
});
