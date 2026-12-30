/* Luyện nghe N1 bài dài, phần 2. Lời thoại tự soạn. */
const NG2 = [['ul', ['Nghe một lượt như trong phòng thi, chỉ ghi chú ngắn.', 'Chấm xong mới mở lời thoại. Câu nào sai, tìm đúng chỗ nghe hụt: từ lạ, nói nhanh, hay hiểu sai ý.', 'Nghe lại và nhại theo hai câu khó nhất.']]];
L('n1-x17', {
  t: 'Nghe dài 5: đổi kế hoạch vào phút chót', m: 12,
  g: ['Theo kịp hội thoại có nhiều lần đổi ý', 'Nghe bài giảng ngắn, nắm luận điểm thay vì ví dụ'],
  k: [...NG2, ['tip', 'Khi người nói đổi ý, có tín hiệu: <b>あ、待って、やっぱり、いや、それなら</b>. Chỉ tính quyết định sau cùng.']],
  q: [
    { n: 'ホテルで、女の人と係の人が、会議の会場について話しています。係の人は、このあとまず何をしますか。', s: `F:すみません、明日、こちらの会議室をお借りしている山本ですが、参加者が急に増えまして、三十人の予定が、四十五人になりそうなんです。
M:さようでございますか。今のお部屋ですと、四十人までとなっております。隣の部屋との間の壁を外せば、六十人まで入れますが、あいにく隣は、午前中、別のお客様がお使いです。
F:うちは十時からなんですが…。
M:でしたら、二階の大きなお部屋はいかがでしょう。料金は、二万円ほど上がってしまいますが。
F:二万円ですか。会社に聞いてみないと、何とも言えませんね。あ、でも、椅子だけ並べて、机をなくせば、今の部屋でも入りませんか。
M:机なしでしたら、五十人は大丈夫です。ただ、お食事を召し上がるご予定では。
F:ああ、お弁当を出すんでした。膝の上では、ちょっと失礼ですよね。
M:お食事だけ、一階のレストランの個室になさっては。十二時からでしたら、空いているかもしれません。
F:それ、いいですね。それなら、机は要らないし、部屋も今のままで済みます。
M:では、すぐに確認してまいります。もし空いておりましたら、椅子は、今晩のうちに並べ替えておきます。
F:助かります。お弁当の数は、私から業者に連絡しておきますので。`,
      v: `F:Xin lỗi, tôi là Yamamoto, mai có thuê phòng họp ở đây. Người tham dự đột nhiên tăng, dự kiến ba mươi giờ có lẽ thành bốn mươi lăm.
M:Vậy ạ. Phòng hiện tại chứa tối đa bốn mươi người. Nếu bỏ vách ngăn với phòng bên thì được sáu mươi, nhưng không may buổi sáng phòng bên có khách khác dùng.
F:Bên tôi bắt đầu từ mười giờ…
M:Nếu vậy phòng lớn ở tầng hai thì sao ạ? Phí sẽ tăng khoảng hai mươi nghìn yên.
F:Hai mươi nghìn ạ. Phải hỏi công ty đã, tôi chưa nói được gì. À, nhưng nếu chỉ xếp ghế, bỏ bàn đi thì phòng hiện tại có vừa không?
M:Không có bàn thì năm mươi người vẫn ổn. Nhưng quý khách có dự định dùng bữa thì phải ạ?
F:À đúng, có phát cơm hộp. Để trên đùi mà ăn thì hơi thất lễ.
M:Hay riêng bữa ăn thì dùng phòng riêng của nhà hàng tầng một? Từ mười hai giờ thì có thể còn trống.
F:Hay quá. Thế thì không cần bàn, phòng cũng giữ nguyên được.
M:Vậy tôi đi xác nhận ngay. Nếu còn trống thì trong tối nay chúng tôi sẽ xếp lại ghế.
F:May quá. Số cơm hộp thì tôi sẽ tự báo cho bên cung cấp.`,
      w: [['あいにく', 'あいにく', 'không may'], ['個室', 'こしつ', 'phòng riêng'], ['並べ替える', 'ならべかえる', 'xếp lại']],
      q: [['ltask', '係の人は、このあとまず何をしますか。', ['レストランの個室が空いているか調べる', '会議室の椅子を並べ替える', '二階の部屋に変えた場合の料金を知らせる', '弁当の数を業者に連絡する'], 'では、すぐに確認してまいります: xác nhận phòng riêng của nhà hàng. Xếp ghế là tối nay, sau khi biết còn trống. Cơm hộp do khách tự báo.']] },
    { n: '大学の授業で、先生が話しています。', sp: 1, s: `M:昔話には、「見てはいけない」と言われたものを、主人公が見てしまう、という話が、実に多くあります。箱を開ける、扉の向こうをのぞく、振り返る。そして、たいてい、大切なものを失います。約束は守りなさい、という教訓だと説明されることが多いですね。確かに、子どもに聞かせるなら、それでいいでしょう。ただ、私が面白いと思うのは、どの話でも、聞き手は、主人公が必ず見るということを、初めから知っている、という点です。知っていて、待っている。もし主人公が約束を守ったら、どうでしょう。何も失わない代わりに、話はそこで終わってしまいます。つまり、禁止というのは、破られるために置かれた、物語を動かす仕掛けなんですね。教訓だけを取り出してしまうと、この仕掛けが見えなくなる。今日から皆さんと読む昔話も、何を教えているか、の前に、どう作られているか、という目で見ていきたいと思います。`,
      v: `M:Trong truyện cổ có rất nhiều chuyện nhân vật chính lỡ nhìn thứ được dặn là "không được nhìn". Mở hộp, hé cửa, ngoảnh lại. Và thường là đánh mất điều quý giá. Người ta hay giải thích đó là bài học: hãy giữ lời hứa. Quả thật nếu kể cho trẻ con thì thế là được. Nhưng điều tôi thấy thú vị là ở truyện nào người nghe cũng biết ngay từ đầu rằng nhân vật chính nhất định sẽ nhìn. Biết và chờ. Nếu nhân vật giữ lời thì sao? Đổi lại việc không mất gì, câu chuyện kết thúc ngay ở đó. Tức là điều cấm được đặt ra để bị phá, là cơ cấu làm câu chuyện chuyển động. Nếu chỉ rút bài học ra thì không còn thấy cơ cấu này. Những truyện cổ chúng ta cùng đọc từ hôm nay, tôi cũng muốn nhìn bằng con mắt "nó được làm ra như thế nào" trước khi hỏi "nó dạy điều gì".`,
      w: [['教訓', 'きょうくん', 'bài học răn dạy'], ['仕掛け', 'しかけ', 'cơ cấu, mẹo sắp đặt'], ['のぞく', 'のぞく', 'hé nhìn']],
      q: [['lgist', '先生が、昔話について伝えたいことは何ですか。', ['話がどう組み立てられているかに、目を向けてほしい。', '約束を守ることの大切さを、子どもに教えてほしい。', '主人公が約束を破る話は、教訓として正しくない。', '結末を知らずに読んだほうが、昔話は面白くなる。'], '何を教えているか、の前に、どう作られているか、という目で見ていきたい. Phần "bài học giữ lời" là cách giải thích thông thường.']] },
    { n: '家族三人が、祖母の誕生日のお祝いについて話しています。', sp: 1, s: `F:おばあちゃんの八十歳のお祝い、どうしようか。レストランを予約するなら、そろそろ決めないと。
M:去年の店は？ 個室もあって、静かだったじゃないか。
F:おばあちゃん、あのとき、階段が大変だったって、後から言ってたのよ。
M2:じゃあ、うちに呼んで、ぼくが料理するよ。
F:気持ちはうれしいけど、うちに来たら、おばあちゃん、絶対に手伝おうとするわよ。主役を働かせるわけにはいかないでしょう。
M:温泉旅行は？ 前に、行きたいって言ってた気がするけど。
F:長い時間、車に乗るのは、お医者さんに止められてるの。
M2:おばあちゃんちに、料理を届けてもらうのは？ 最近は、店の人が来て、片付けまでやってくれるサービスもあるよ。
M:へえ、そんなのがあるのか。それなら、階段を上らなくていいし、車も要らないな。
F:しかも、おばあちゃん、最近庭の花がきれいだって、だれかに見せたがってたし。
M2:じゃあ、花を見ながら食べられるね。ぼくはケーキだけ焼いていくよ。`,
      v: `F:Mừng thọ tám mươi của bà thì làm sao đây? Nếu đặt nhà hàng thì phải quyết sớm.
M:Chỗ năm ngoái thì sao? Có phòng riêng, yên tĩnh mà.
F:Sau đó bà có nói lúc ấy leo cầu thang mệt lắm.
M2:Thế thì mời bà tới nhà mình, con nấu.
F:Tấm lòng thì mẹ vui, nhưng tới nhà mình thế nào bà cũng đòi phụ. Không thể để nhân vật chính phải làm.
M:Đi suối nước nóng thì sao? Hình như trước đây bà nói muốn đi.
F:Bác sĩ dặn bà không được ngồi xe lâu.
M2:Hay gọi đồ ăn tới nhà bà? Dạo này có dịch vụ người của quán tới, làm luôn cả dọn dẹp đấy.
M:Ồ, có cả cái đó à. Thế thì chẳng cần cầu thang hay xe.
F:Với lại dạo này bà khoe hoa trong vườn đẹp, cứ muốn cho ai xem.
M2:Vậy là vừa ngắm hoa vừa ăn được. Con chỉ nướng bánh mang tới thôi.`,
      w: [['主役', 'しゅやく', 'nhân vật chính'], ['見せたがる', 'みせたがる', 'muốn khoe, muốn cho xem']],
      q: [['linteg', 'お祝いは、どうすることになりましたか。', ['祖母の家に、料理を運んでもらって食べる', '去年と同じレストランの個室で食べる', '自分たちの家に祖母を呼び、息子が料理する', '祖母を連れて、温泉に旅行する'], '階段 → nhà hàng bị loại; 手伝おうとする → ở nhà mình bị loại; 車 → suối nước nóng bị loại. Con trai chỉ nướng bánh.']] }
  ]
});

L('n1-x18', {
  t: 'Nghe dài 6: phàn nàn, thuyết trình, nhận việc', m: 12,
  g: ['Nhận ra điều người nói thật sự không hài lòng', 'Nghe bản tin và trả lời hai câu hỏi về hai người'],
  k: [...NG2, ['tip', 'Câu hỏi về điều không hài lòng: người Nhật thường khen trước rồi mới nói <b>ただ、もう少し、欲を言えば</b>.']],
  q: [
    { n: '会社で、男の人と女の人が、研修について話しています。女の人は、研修のどんなところが残念だったと言っていますか。', s: `M:先週の研修、どうだった？ 三日間もあったんでしょう。
F:長いから、途中で疲れるかと思ったけど、そうでもなかったよ。講師の話は面白かったし、資料もきれいにまとまってて。
M:へえ、珍しく褒めるね。でも、参加費が高いって、出発前は文句を言ってたじゃない。
F:まあ、内容を考えたら、あんなものかな。ただね、最後の日に、グループで自分の職場の問題を発表する時間があったの。
M:ああ、人前で話すの、苦手だもんね。
F:それはいいのよ。準備もしていったし。私が言いたいのは、その後。発表したら、講師が「素晴らしいですね」って言って、拍手して、おしまい。どのグループにも同じ。
M:いいじゃない、褒めてもらえて。
F:だって、何日もかけて考えたのよ。ここは現実的じゃないとか、こういうやり方もあるとか、専門家なら言えることがあるはずでしょう。それを聞きたくて行ったようなものなのに。
M:なるほどね。じゃあ、来年は、だれも行かないほうがいい？
F:ううん、最初の二日間だけでも、行く価値はあると思う。`,
      v: `M:Khóa đào tạo tuần trước thế nào? Những ba ngày nhỉ.
F:Dài nên tôi tưởng giữa chừng sẽ mệt, mà không đến nỗi. Giảng viên nói thú vị, tài liệu cũng tóm gọn đẹp.
M:Chà, hiếm khi thấy chị khen. Nhưng trước khi đi chị còn kêu phí tham gia đắt mà.
F:Thì nghĩ tới nội dung chắc cũng cỡ đó. Chỉ có điều, ngày cuối có giờ các nhóm trình bày vấn đề ở nơi làm việc của mình.
M:À, chị ngại nói trước đám đông mà.
F:Cái đó không sao. Tôi có chuẩn bị rồi. Điều tôi muốn nói là sau đó. Trình bày xong, giảng viên bảo "tuyệt vời quá", vỗ tay, hết. Nhóm nào cũng y vậy.
M:Được khen thì tốt chứ sao.
F:Nhưng tôi đã nghĩ mấy ngày trời đấy. Chỗ này không thực tế, hay có cách làm thế này, chuyên gia thì phải có điều nói được chứ. Tôi đi gần như là để nghe điều đó mà.
M:Ra vậy. Thế sang năm khỏi ai đi thì hơn à?
F:Không, chỉ riêng hai ngày đầu tôi nghĩ cũng đáng đi rồi.`,
      w: [['文句', 'もんく', 'lời phàn nàn'], ['拍手', 'はくしゅ', 'vỗ tay'], ['現実的', 'げんじつてき', 'thực tế']],
      q: [['lpoint', '女の人は、研修のどんなところが残念だったと言っていますか。', ['発表に対して、具体的な助言がなかったところ', '三日間もあって、途中で疲れてしまったところ', '内容の割に、参加費が高すぎたところ', '人前で、発表しなければならなかったところ'], '専門家なら言えることがあるはず / それを聞きたくて行ったようなもの. Chuyện dài ngày, phí, nói trước đám đông đều được chị nói là không sao.']] },
    { n: 'テレビで、女の人が話しています。', sp: 1, s: `F:冷蔵庫の奥で、いつ買ったのか分からない瓶を見つけて、捨てた経験はありませんか。食べ物を無駄にしない工夫というと、買いすぎない、冷凍する、といったことがよく言われます。どれも正しいのですが、続かないんですね。忙しいと、忘れてしまう。私が十年続けているのは、もっと簡単なことです。冷蔵庫の一番手前、目の高さの所に、小さな籠を一つ置く。そして、早く食べたほうがいい物だけを、そこに入れるんです。家族には、「おなかがすいたら、まず籠を見て」とだけ言ってあります。半分残った豆腐、少し柔らかくなったトマト。奥にあれば忘れられてしまう物でも、目の前にあると、不思議と誰かが食べてくれるんです。無駄が出るのは、心がけが足りないからではなくて、見えないからなんですね。意志に頼らずに、見えるようにする。これは、冷蔵庫に限らず、家の中のいろいろなことに使える考え方だと思います。`,
      v: `F:Bạn đã bao giờ tìm thấy trong góc tủ lạnh một cái lọ không biết mua từ bao giờ rồi phải vứt chưa? Nói tới mẹo không lãng phí đồ ăn, người ta hay bảo đừng mua nhiều quá, hãy đông lạnh. Đều đúng, nhưng không giữ được lâu. Bận là quên. Điều tôi làm suốt mười năm đơn giản hơn. Đặt một cái giỏ nhỏ ở ngay phía trước, ngang tầm mắt trong tủ lạnh. Rồi chỉ cho vào đó thứ nên ăn sớm. Với gia đình tôi chỉ dặn "đói thì nhìn cái giỏ trước". Nửa miếng đậu phụ còn lại, quả cà chua hơi mềm. Để trong góc thì bị quên, mà ở trước mắt thì lạ thay lại có người ăn cho. Lãng phí xảy ra không phải vì thiếu ý thức mà vì không nhìn thấy. Không dựa vào ý chí mà làm cho nó nhìn thấy được. Tôi nghĩ đây là cách nghĩ dùng được cho nhiều việc trong nhà, không chỉ tủ lạnh.`,
      w: [['手前', 'てまえ', 'phía trước, gần mình'], ['籠', 'かご', 'cái giỏ'], ['心がけ', 'こころがけ', 'ý thức, sự lưu tâm'], ['意志', 'いし', 'ý chí']],
      q: [['lgist', '女の人は、何について話していますか。', ['目に付くようにすることで、無駄を減らす方法', '食べ物を長く保存するための、冷凍のこつ', '家族の一人一人に、節約の意識を持たせる方法', '冷蔵庫の中を、いつも清潔に保つ方法'], '意志に頼らずに、見えるようにする. Đông lạnh và ý thức tiết kiệm được nhắc để so sánh.']] },
    { n: 'ニュースを聞いて、夫婦が話しています。', s: `N:市は来月から、空き家を活用する新しい制度を始めます。内容は四つです。第一に、空き家を貸したい持ち主と、借りたい人を結び付ける相談窓口。第二に、空き家を店や仕事場に直す場合、工事費の半分を補助する制度。第三に、持ち主に代わって、市が月に一度、空気の入れ替えや庭の見回りをするサービス。こちらは有料です。そして第四に、傷みがひどく、使えない家を取り壊す費用の補助です。
F:ねえ、これ、田舎のお義母さんの家に使えるんじゃない？ もう三年も空いてるでしょう。
M:うーん、貸すとなると、母さんの荷物を全部片付けなきゃいけないだろう。まだ、その気になれないんだよな。でも、窓を開けに行くだけで、往復四時間はきついし、だれかが見てくれるなら、お金を払ってもいいよ。
F:そうね。じゃあ、あなたはそれで申し込むとして…。実は、私、別のことを考えてたの。
M:別のこと？
F:ほら、友達と、小さな喫茶店をやりたいって話してたじゃない。商店街の外れに、手ごろな空き家があって、持ち主も貸していいって言ってくれてるの。ただ、台所の工事に、思ったよりお金がかかりそうで。
M:なるほど、半分出してもらえるなら、大きいね。`,
      v: `N:Từ tháng sau, thành phố bắt đầu chế độ mới để tận dụng nhà bỏ trống. Có bốn nội dung. Thứ nhất, quầy tư vấn kết nối chủ nhà muốn cho thuê với người muốn thuê. Thứ hai, trợ cấp một nửa phí thi công khi sửa nhà trống thành cửa hàng hoặc nơi làm việc. Thứ ba, dịch vụ thành phố thay chủ nhà mỗi tháng một lần mở cửa cho thoáng khí và xem xét vườn; dịch vụ này có thu phí. Thứ tư, trợ cấp phí phá dỡ nhà hư hại nặng không dùng được.
F:Này, cái này dùng được cho nhà mẹ ở quê chứ nhỉ? Bỏ trống ba năm rồi còn gì.
M:Ừm, cho thuê thì phải dọn hết đồ của mẹ. Anh vẫn chưa sẵn lòng. Nhưng chỉ để mở cửa sổ mà đi về bốn tiếng thì mệt quá, có người trông giúp thì trả tiền cũng được.
F:Phải đấy. Vậy anh đăng ký cái đó… Thật ra em đang nghĩ tới chuyện khác.
M:Chuyện khác?
F:Thì em với bạn từng nói muốn mở quán cà phê nhỏ ấy. Cuối khu phố buôn bán có căn nhà trống vừa phải, chủ nhà cũng bảo cho thuê được. Chỉ là sửa bếp chắc tốn hơn em nghĩ.
M:Ra vậy, được trả cho một nửa thì đáng kể đấy.`,
      w: [['空き家', 'あきや', 'nhà bỏ trống'], ['見回り', 'みまわり', 'đi xem xét, tuần tra'], ['取り壊す', 'とりこわす', 'phá dỡ'], ['手ごろ', 'てごろ', 'vừa phải, vừa tầm']],
      q: [
        ['linteg', '質問1：夫は、どの制度を利用しようと思っていますか。', ['市が家の様子を見に行くサービス', '貸したい人と借りたい人のための相談窓口', '店や仕事場に直す工事の補助', '家を取り壊す費用の補助'], '窓を開けに行くだけで往復四時間 / だれかが見てくれるなら、お金を払ってもいい = dịch vụ thứ ba, có thu phí. Cho thuê thì その気になれない.'],
        ['linteg', '質問2：妻は、どの制度を利用したいと思っていますか。', ['店や仕事場に直す工事の補助', '市が家の様子を見に行くサービス', '貸したい人と借りたい人のための相談窓口', '家を取り壊す費用の補助'], 'Mở quán cà phê, sửa bếp tốn tiền, 半分出してもらえる = chế độ thứ hai. Chủ nhà đã đồng ý nên không cần quầy tư vấn.']
      ] }
  ]
});

L('n1-x19', {
  t: 'Nghe dài 7: họp dự án và bàn chuyện nhà', m: 12,
  g: ['Nghe cuộc họp có số liệu và thời hạn', 'Giữ được mạch bài nói dài hơn một phút'],
  k: [...NG2, ['tip', 'Khi nghe số, ghi ngay số và <b>đơn vị, đối tượng</b> đi kèm. Đề hay đổi số này sang đối tượng khác.']],
  q: [
    { n: '会社で、課長と女の人が、新しい商品について話しています。女の人は、このあとまず何をしますか。', s: `M:新しい水筒の件だけど、試しに使ってもらった人の感想、まとまった？
F:はい。五十人のうち、八割の方が「また使いたい」と答えています。軽さの評価が、特に高いです。
M:いいね。じゃあ、予定どおり、来月から工場で作り始められるかな。
F:それが、一つ気になることがありまして。「ふたが開けにくい」という声が六件あったんですが、調べてみたら、六人とも六十歳以上の方だったんです。
M:六件か。全体から見れば、少ないとも言えるけど。
F:はい。ただ、今回試していただいた中で、六十歳以上の方は八人だけなんです。
M:えっ、八人中六人？ それは見過ごせないな。ふたの形を変えたほうがいいか。
F:私もそう思って、設計の担当に相談しましたら、溝を深くするだけで、だいぶ違うはずだと。試作品なら、明日にはできるそうです。
M:じゃあ、それを使って、もう一度、その年代の人に試してもらおう。人数は、二十人は欲しいな。
F:分かりました。協力してくださる方を探すのは、少し時間がかかりますので、すぐに始めます。工場への連絡はどうしましょうか。
M:結果が出るまで待ってもらうしかないね。それは僕から話しておくよ。`,
      v: `M:Vụ bình nước mới, cảm nhận của người dùng thử tổng hợp xong chưa?
F:Vâng. Trong năm mươi người, tám mươi phần trăm trả lời "muốn dùng nữa". Độ nhẹ được đánh giá đặc biệt cao.
M:Tốt. Vậy theo kế hoạch tháng sau bắt đầu sản xuất ở nhà máy được chứ?
F:Có một điểm tôi băn khoăn. Có sáu ý kiến "nắp khó mở", tôi xem lại thì cả sáu đều là người từ sáu mươi tuổi trở lên.
M:Sáu à. Nhìn tổng thể thì cũng có thể nói là ít.
F:Vâng. Nhưng trong số người dùng thử lần này, chỉ có tám người từ sáu mươi tuổi trở lên.
M:Hả, sáu trên tám người? Không bỏ qua được rồi. Có lẽ nên đổi hình dạng nắp.
F:Tôi cũng nghĩ vậy và đã hỏi bên thiết kế, họ bảo chỉ cần làm rãnh sâu hơn là khác nhiều. Mẫu thử thì ngày mai có.
M:Vậy dùng mẫu đó cho những người ở lứa tuổi ấy thử lại lần nữa. Tôi muốn ít nhất hai mươi người.
F:Tôi hiểu rồi. Tìm người hợp tác hơi mất thời gian nên tôi bắt đầu ngay. Còn báo cho nhà máy thì sao ạ?
M:Đành phải nhờ họ chờ tới khi có kết quả. Việc đó để tôi nói.`,
      w: [['水筒', 'すいとう', 'bình nước'], ['見過ごす', 'みすごす', 'bỏ qua'], ['溝', 'みぞ', 'rãnh'], ['試作品', 'しさくひん', 'mẫu thử']],
      q: [['ltask', '女の人は、このあとまず何をしますか。', ['新しい試作品を試してくれる、六十歳以上の人を探す', '設計の担当者に、ふたの形を相談する', '工場に連絡して、作り始めるのを待ってもらう', '五十人の感想を、もう一度まとめ直す'], '協力してくださる方を探すのは時間がかかるので、すぐに始めます. Thiết kế đã hỏi rồi; nhà máy do trưởng phòng nói.']] },
    { n: '講演会で、医者が話しています。', sp: 1, s: `M:診察室で、私が必ずする質問が一つあります。「ほかに、気になることはありませんか」。これを、いつ聞くかが問題なんです。若いころは、診察の終わりに、立ち上がりながら聞いていました。すると、ほとんどの方が「いえ、大丈夫です」とおっしゃる。そして、出口のドアに手をかけてから、「そういえば先生、関係ないと思いますが」と、大事なことを話し始めるんですね。これは、患者さんが悪いんじゃない。こちらが、もう終わりだという空気を出しながら聞いていたからなんです。それで、質問を、診察の初めに持ってくることにしました。椅子に座って、パソコンも見ないで聞く。それだけで、出てくる話が変わりました。診察の時間は、長くなるどころか、かえって短くなったんです。言葉は同じでも、いつ、どんな姿勢で言うかによって、相手に届く意味は変わる。それを、私は、ドアの前で振り返る患者さんたちから教わりました。`,
      v: `M:Trong phòng khám có một câu tôi luôn hỏi: "Còn điều gì khác khiến anh chị lo không?". Vấn đề là hỏi lúc nào. Hồi trẻ, tôi hỏi khi khám xong, vừa hỏi vừa đứng dậy. Thế là hầu hết đáp "dạ không, ổn ạ". Rồi khi tay đã đặt lên cửa ra mới nói: "À bác sĩ ơi, chắc không liên quan nhưng…" và bắt đầu kể điều quan trọng. Không phải lỗi của bệnh nhân. Vì tôi vừa hỏi vừa tỏ ra là đã xong rồi. Thế nên tôi chuyển câu hỏi lên đầu buổi khám. Ngồi xuống ghế, không nhìn máy tính mà hỏi. Chỉ vậy thôi mà chuyện được kể ra đã khác. Thời gian khám chẳng những không dài ra mà còn ngắn lại. Lời thì giống nhau, nhưng tùy nói lúc nào, với tư thế nào mà ý nghĩa tới người nghe thay đổi. Tôi học được điều đó từ những bệnh nhân ngoảnh lại trước cánh cửa.`,
      w: [['診察', 'しんさつ', 'khám bệnh'], ['姿勢', 'しせい', 'tư thế, thái độ'], ['～どころか', 'どころか', 'chẳng những không… mà còn']],
      q: [['lgist', '医者が最も言いたいことは何ですか。', ['質問は、するときの状況によって伝わり方が変わる。', '患者は、大事なことを隠そうとすることが多い。', '診察の時間は、できるだけ短くしたほうがよい。', '診察では、パソコンを使わないほうが正確である。'], '言葉は同じでも、いつ、どんな姿勢で言うかによって、相手に届く意味は変わる. Bác sĩ nói rõ 患者さんが悪いんじゃない.']] },
    { n: '会社で、三人が、社員食堂について話しています。', sp: 1, s: `F:社員食堂を使う人が減っていて、このままでは続けられないそうです。何か、いい案はありませんか。
M:値段を下げるのが一番じゃないですか。外で食べる人が増えたのは、近くに安い店ができたからでしょう。
F2:でも、今でも、材料費ぎりぎりなんです。これ以上下げると、会社が払う分が増えてしまいます。
F:料理の種類を増やすのは？ いつも同じだという声が多いですし。
F2:種類を増やすと、余る物も増えるんですよね。前に一度やって、捨てる量が倍になりました。
M:じゃあ、いっそ食堂はやめて、弁当を売るだけにするとか。
F:それも考えたんですが、ほかの部署の人と話せる場所がなくなるのは困る、という意見が、アンケートで一番多かったんです。
M:なるほど、食べるためだけじゃないんですね。
F2:それなら、時間を延ばすのはどうでしょう。今は十二時から一時までで、混んで座れないから外へ行く、という人が、かなりいるんです。
F:あ、値段でも味でもなく、混雑ですか。それなら、休み時間を部署ごとにずらしてもらえば、席も足りますね。
M:費用もかからないし、まず、それからやってみましょう。`,
      v: `F:Người dùng nhà ăn công ty đang giảm, cứ thế này thì không duy trì được. Có ý hay nào không ạ?
M:Hạ giá là nhất chứ? Người ăn ngoài tăng là vì gần đây có quán rẻ mở ra mà.
F2:Nhưng hiện giờ giá đã sát tiền nguyên liệu rồi. Hạ nữa thì phần công ty phải trả tăng lên.
F:Tăng số món thì sao? Nhiều người kêu lúc nào cũng y vậy.
F2:Tăng món thì đồ thừa cũng tăng. Trước đây làm một lần, lượng phải bỏ tăng gấp đôi.
M:Hay bỏ hẳn nhà ăn, chỉ bán cơm hộp thôi?
F:Tôi cũng nghĩ tới, nhưng trong khảo sát, ý kiến nhiều nhất là mất chỗ nói chuyện với người phòng khác thì rất tiếc.
M:Ra vậy, đâu chỉ để ăn.
F2:Nếu thế thì kéo dài thời gian thì sao? Bây giờ là mười hai giờ tới một giờ, khá nhiều người nói đông quá không có chỗ ngồi nên mới ra ngoài.
F:À, không phải giá cũng không phải vị, mà là đông à. Vậy nhờ các phòng lệch giờ nghỉ nhau thì cũng đủ chỗ.
M:Cũng không tốn chi phí, trước hết làm thử từ cái đó đi.`,
      w: [['ぎりぎり', 'ぎりぎり', 'sát nút'], ['部署', 'ぶしょ', 'phòng ban'], ['ずらす', 'ずらす', 'dời lệch đi'], ['混雑', 'こんざつ', 'đông đúc']],
      q: [['linteg', '三人は、まず何をすることにしましたか。', ['部署によって、昼休みの時間を変える', '料理の値段を下げる', '料理の種類を増やす', '食堂をやめて、弁当だけを売るようにする'], '混雑 mới là nguyên nhân → 休み時間を部署ごとにずらしてもらえば、席も足りる. Ba phương án kia đều bị bác kèm lý do.']] }
  ]
});

L('n1-x20', {
  t: 'Nghe dài 8: tổng duyệt phần nghe dài', m: 12,
  g: ['Làm liền ba bài, không dừng giữa các bài', 'So tỷ lệ đúng với bộ nghe đầu tiên'],
  k: [...NG2, ['tip', 'Bỏ lỡ một câu thì bỏ hẳn, nghe tiếp câu sau. Tiếc câu trước là lý do mất hai câu liền.']],
  q: [
    { n: 'テレビで、司会者が、作家に話を聞いています。作家が、毎朝同じ喫茶店で書いているのはなぜですか。', s: `F:先生は、三十年間、毎朝、同じ喫茶店で原稿をお書きになっているそうですね。静かで、集中できるお店なんでしょうか。
M:いやいや、駅の隣ですからね。電車の音はするし、朝は出勤前の人で、にぎやかなものです。
F:では、コーヒーがお好きで。
M:コーヒーは、実は、胃が弱くてあまり飲めないんですよ。いつも紅茶を一杯だけ。店の人には申し訳ないくらいです。
F:そうなんですか。ご自宅に、立派な書斎をお持ちだと伺っていますが。
M:ええ、あるんですがね、書斎にいると、書けないときに、書けない理由を考えてしまうんです。椅子が悪いとか、暑いとか。それで一日が終わる。ところが、あの店では、八時になると、いつもの人たちが入ってきて、いつもの席に座って、八時半には、みんな仕事に出ていくでしょう。それを見ていると、書ける、書けないじゃなくて、自分も自分の仕事をしなければ、という気持ちになる。
F:周りの人たちに、背中を押されるわけですね。
M:話したことは一度もないんですけどね。向こうは、私を、暇な老人だと思っているでしょう。`,
      v: `F:Nghe nói suốt ba mươi năm, sáng nào ông cũng viết bản thảo ở cùng một quán cà phê. Hẳn là quán yên tĩnh, dễ tập trung ạ?
M:Không đâu, ngay cạnh ga mà. Có tiếng tàu, buổi sáng thì ồn ào người ghé trước khi đi làm.
F:Vậy là vì ông thích cà phê?
M:Cà phê thì thật ra dạ dày tôi yếu nên không uống được mấy. Lúc nào cũng chỉ một tách trà. Thấy có lỗi với quán nữa.
F:Vậy ạ. Tôi nghe nói ở nhà ông có phòng viết rất đẹp.
M:Có, nhưng ngồi trong phòng viết, lúc không viết được tôi cứ nghĩ lý do vì sao không viết được. Tại ghế dở, tại nóng. Rồi hết ngày. Còn ở quán đó, tám giờ là những người quen mặt vào, ngồi chỗ quen, tám rưỡi thì ai cũng đi làm. Nhìn thế, không còn là chuyện viết được hay không, mà tôi thấy mình cũng phải làm việc của mình.
F:Tức là ông được những người xung quanh thúc đẩy.
M:Tôi chưa từng nói chuyện với họ lần nào. Chắc họ nghĩ tôi là ông già rảnh rỗi.`,
      w: [['書斎', 'しょさい', 'phòng làm việc, phòng viết'], ['出勤', 'しゅっきん', 'đi làm'], ['胃', 'い', 'dạ dày']],
      q: [['lpoint', '作家が、毎朝同じ喫茶店で書いているのはなぜですか。', ['仕事に向かう人たちを見て、自分も働こうと思えるから', '家よりも静かで、仕事に集中することができるから', '店の人や客と話していると、書く材料が見つかるから', '自宅の書斎が、暑くて使いにくいから'], '自分も自分の仕事をしなければ、という気持ちになる. Quán ồn chứ không yên; ông chưa từng nói chuyện với ai; "ghế, nóng" chỉ là cái cớ ông tự nghĩ ra.']] },
    { n: '説明会で、男の人が話しています。', sp: 1, s: `M:私たちの団体では、使わなくなった子どもの自転車を集めて、直して、必要な家庭に渡しています。始めて八年、これまでに千台ほどになりました。最初は、とにかく数を集めようと、壊れた物でも、何でも引き受けていたんです。すると、倉庫はあふれるし、直すのに追われて、肝心の、渡す相手を探す時間がなくなってしまいました。ある年、ようやく届けたら、「うちの子、もう大きくなって、乗れません」と言われましてね。申し込みから半年もたっていたんです。それで、やり方を逆にしました。先に、必要な人の話を聞く。身長はどのくらいか、いつまでに必要なのか。それから、それに合う一台を探して、直す。集まる数は、半分に減りました。でも、子どもの手に渡る数は、逆に増えたんです。善意というのは、集めることに夢中になると、行き先を忘れてしまう。今日、皆さんに、自転車をくださいとは申しません。身近に、困っているお子さんがいたら、教えていただきたいのです。`,
      v: `M:Tổ chức chúng tôi gom xe đạp trẻ em không còn dùng, sửa lại rồi trao cho gia đình cần. Bắt đầu được tám năm, tới nay khoảng một nghìn chiếc. Ban đầu chúng tôi cứ lo gom số lượng, hỏng hay gì cũng nhận. Thế là kho tràn, cuống cuồng sửa, đến mức không còn thời gian cho việc cốt yếu là tìm người để trao. Có năm mãi mới giao tới nơi thì người ta bảo "con tôi lớn rồi, không đi được nữa". Đã nửa năm từ lúc đăng ký. Vậy là chúng tôi đảo ngược cách làm. Nghe người cần trước: cao bao nhiêu, cần trước khi nào. Rồi mới tìm một chiếc hợp và sửa. Số gom được giảm một nửa. Nhưng số tới tay trẻ em lại tăng. Lòng tốt mà mải mê thu gom thì quên mất nơi phải đến. Hôm nay tôi không xin mọi người xe đạp. Tôi muốn nhờ mọi người cho biết, nếu quanh mình có cháu nào đang cần.`,
      w: [['肝心', 'かんじん', 'cốt yếu'], ['善意', 'ぜんい', 'lòng tốt'], ['夢中', 'むちゅう', 'mải mê'], ['行き先', 'いきさき', 'nơi đến']],
      q: [['lgist', '男の人が、集まった人たちに頼んでいることは何ですか。', ['自転車を必要としている子どもがいたら、知らせること', '家で使わなくなった子どもの自転車を寄付すること', '壊れた自転車の修理を手伝うこと', '自転車を置く倉庫を貸すこと'], 'Câu cuối: 自転車をくださいとは申しません。困っているお子さんがいたら、教えていただきたい.']] },
    { n: '図書館で、係の人の説明を聞いて、大学生の二人が話しています。', s: `N:当館の学習スペースは、四か所ございます。まず、一階のオープン席。予約は要りません。会話もできますが、昼間は、親子連れの方も多く、にぎやかです。次に、二階の静かな部屋。こちらは会話と、パソコンのご使用をご遠慮いただいております。三階には、グループ室がございます。四人から八人で、二時間まで。前日までのご予約が必要です。最後に、同じ三階の個人用ブース。一人用で、パソコンも使え、電源もございます。当日、受付でお申し込みください。ただし、一回三時間までで、隣のグループ室の声が聞こえることもございます。
M:発表の準備、どこでやる？ 二人だと、グループ室は無理だな。
F:うん。それに予約もしてないしね。とりあえず、今日は分かれて、自分の担当を進めない？
M:そうだな。僕は、資料の本を三冊読まなきゃいけないんだ。人の声がすると、全然頭に入らないんだよ。
F:私はグラフを作るから、パソコンがないと始まらないし、電池も、もうあまりなくて。
M:じゃあ、決まりだな。三時間後に、一階で待ち合わせて、少し打ち合わせよう。
F:あそこなら、話しても怒られないしね。`,
      v: `N:Thư viện chúng tôi có bốn khu học tập. Trước hết là ghế mở ở tầng một, không cần đặt trước, nói chuyện được, nhưng ban ngày nhiều gia đình có con nhỏ nên ồn. Tiếp theo là phòng yên tĩnh tầng hai, xin không nói chuyện và không dùng máy tính. Tầng ba có phòng nhóm, bốn tới tám người, tối đa hai tiếng, cần đặt trước ít nhất một ngày. Cuối cùng là buồng cá nhân cũng ở tầng ba, cho một người, dùng được máy tính và có ổ điện. Đăng ký tại quầy ngay trong ngày, nhưng mỗi lần tối đa ba tiếng, và đôi khi nghe thấy tiếng nói từ phòng nhóm bên cạnh.
M:Chuẩn bị thuyết trình ở đâu đây? Hai người thì phòng nhóm không được rồi.
F:Ừ. Với lại mình cũng chưa đặt. Hôm nay tạm tách ra, mỗi người làm phần của mình nhé?
M:Được đấy. Tớ phải đọc ba cuốn tài liệu. Có tiếng người là chẳng vào đầu chút nào.
F:Tớ làm biểu đồ nên không có máy tính thì không bắt đầu được, mà pin cũng sắp hết.
M:Vậy quyết thế. Ba tiếng nữa hẹn ở tầng một, bàn một chút.
F:Ở đó thì nói chuyện cũng không bị mắng.`,
      w: [['親子連れ', 'おやこづれ', 'gia đình có con nhỏ đi cùng'], ['遠慮いただく', 'えんりょいただく', 'xin vui lòng không'], ['電源', 'でんげん', 'nguồn điện'], ['打ち合わせる', 'うちあわせる', 'bàn trước']],
      q: [
        ['linteg', '質問1：男の学生は、このあとどこで勉強しますか。', ['二階の静かな部屋', '一階のオープン席', '三階のグループ室', '三階の個人用ブース'], '本を三冊読む / 人の声がすると頭に入らない. Cậu không cần máy tính nên phòng yên tĩnh là hợp. Buồng cá nhân thì có thể nghe tiếng từ phòng nhóm.'],
        ['linteg', '質問2：女の学生は、このあとどこで勉強しますか。', ['三階の個人用ブース', '一階のオープン席', '二階の静かな部屋', '三階のグループ室'], 'Cần máy tính và ổ điện (電池もあまりない). Tầng một chỉ là chỗ hẹn sau ba tiếng.']
      ] }
  ]
});
