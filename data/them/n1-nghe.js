/* Luyện nghe N1 bài dài: hội thoại và bài nói 350–650 chữ, gần độ dài đề thật. Lời thoại tự soạn. */
const NG = [['ul', ['Nghe <b>một lượt</b>, không bấm Hiện lời thoại. Ghi chú bằng ký hiệu: tên việc, người làm, thời hạn.', 'Trả lời xong mới đọc lời thoại và bản dịch, tìm đúng câu đã làm mình sai.', 'Nghe lại lần hai, nhìn chữ và đọc nhẩm theo.']]];
L('n1-x13', {
  t: 'Nghe dài 1: chuẩn bị sự kiện và ý kiến khách hàng', m: 12,
  g: ['Nghe ba bài dài, mỗi bài một lượt', 'Bắt được việc phải làm trước tiên khi nhiều việc bị hủy hoặc dời'],
  k: [...NG, ['tip', '課題理解: việc bị gạt đi thường đi với <b>それはもう～、～はいいから、あとで</b>. Việc phải làm ngay đi với <b>とりあえず、先に、それより</b>.']],
  q: [
    { n: '会社で、女の人と男の人が、展示会の準備について話しています。男の人は、このあとまず何をしますか。', s: `F:来週の展示会だけど、準備はどこまで進んでる？
M:はい。会場に送るサンプルは箱詰めが終わりました。あとは、今日の午後、宅配の業者に渡すだけです。
F:そう。パンフレットは？
M:印刷所から、明日の朝届くことになっています。ただ、先ほど確認したら、裏表紙の電話番号が、移転する前のもののままだったんです。
F:ええっ。それ、もう刷り始めてるんじゃない？
M:印刷は今晩からだそうです。直した原稿を五時までに送れば間に合うと言われましたので、データはもう直してあります。あとは部長の確認をいただくだけなんですが、部長、今日は外に出ていらして。
F:部長なら、携帯に送っておけば見てくれるわよ。急ぎだって一言書いて。
M:分かりました。それから、当日の説明係なんですが、佐藤さんが風邪で、出られないかもしれないそうです。代わりの人を探しましょうか。
F:それは私が営業のほうに当たってみる。あなたは、とにかく五時に間に合わせて。サンプルのほうは、業者が来たら、だれかに頼めばいいから。
M:はい、すぐに。`,
      v: `F:Triển lãm tuần sau, chuẩn bị tới đâu rồi?
M:Vâng. Hàng mẫu gửi tới hội trường đã đóng thùng xong. Chỉ còn chiều nay giao cho bên chuyển phát.
F:Vậy à. Còn tờ quảng cáo?
M:Sáng mai nhà in giao tới. Nhưng lúc nãy tôi kiểm tra thì số điện thoại ở bìa sau vẫn là số trước khi chuyển văn phòng.
F:Hả! Chẳng phải họ bắt đầu in rồi sao?
M:Họ bảo tối nay mới in. Gửi bản đã sửa trước năm giờ thì kịp, nên dữ liệu tôi đã sửa xong. Chỉ còn chờ trưởng phòng xác nhận, mà hôm nay trưởng phòng lại ra ngoài.
F:Trưởng phòng thì cứ gửi vào di động là xem cho đấy. Viết thêm một câu là gấp.
M:Tôi hiểu rồi. Còn người thuyết minh hôm đó, nghe nói Sato bị cảm, có thể không tới được. Tôi tìm người thay nhé?
F:Việc đó tôi sẽ hỏi bên kinh doanh. Cậu cứ lo cho kịp năm giờ đã. Hàng mẫu thì khi bên chuyển phát tới, nhờ ai đó là được.
M:Vâng, tôi làm ngay.`,
      w: [['箱詰め', 'はこづめ', 'đóng thùng'], ['裏表紙', 'うらびょうし', 'bìa sau'], ['刷る', 'する', 'in'], ['当たってみる', 'あたってみる', 'thử hỏi, thử dò']],
      q: [['ltask', '男の人は、このあとまず何をしますか。', ['部長に、直した原稿を送って見てもらう', '宅配の業者に、箱詰めしたサンプルを渡す', '原稿の電話番号を直す', '説明係の代わりの人を探す'], 'とにかく五時に間に合わせて. Dữ liệu もう直してあります, chỉ còn chờ trưởng phòng xác nhận qua điện thoại. Hàng mẫu nhờ người khác; người thay do người nữ tìm.']] },
    { n: 'ラジオで、女の人が話しています。', sp: 1, s: `F:私は、地方の小さな旅館を手伝って、もう二十年になります。お客様の声を聞くために、多くの宿では、お帰りの際に紙のアンケートをお願いしますね。うちでも長い間、続けていました。五段階で、料理は何点、部屋は何点、と付けていただくんです。平均は、いつも四を超えていました。ですから、うちは満足していただけている、そう思い込んでいたんです。ところが、常連だと思っていた方が、一人、また一人といらっしゃらなくなる。不思議に思って、思い切って何人かにお電話をしてみました。すると、皆さん口をそろえて、「悪い所はなかったんですよ」とおっしゃる。ただ、「また行く理由も、特に思い付かなくて」と。はっとしました。点数というのは、不満があるかどうかは教えてくれても、心が動いたかどうかまでは教えてくれないんですね。それ以来、アンケートはやめまして、お見送りのときに、一つだけ伺うことにしているんです。「どなたかに話したくなるようなことが、ございましたか」と。`,
      v: `F:Tôi phụ giúp một lữ quán nhỏ ở tỉnh đã hai mươi năm. Để nghe tiếng nói của khách, nhiều nơi nhờ khách điền phiếu khi ra về. Chỗ tôi cũng làm thế lâu năm. Khách chấm theo năm bậc: món ăn mấy điểm, phòng mấy điểm. Trung bình lúc nào cũng trên bốn. Vì thế chúng tôi cứ đinh ninh khách đã hài lòng. Vậy mà những người tôi tưởng là khách quen lần lượt không tới nữa. Lấy làm lạ, tôi đánh bạo gọi điện cho vài người. Ai cũng nói giống nhau: "Có gì không tốt đâu". Chỉ là "cũng chẳng nghĩ ra lý do gì để quay lại". Tôi giật mình. Điểm số cho biết có bất mãn hay không, chứ không cho biết lòng người có rung động hay không. Từ đó chúng tôi bỏ phiếu hỏi, và khi tiễn khách chỉ hỏi một điều: "Có chuyện gì khiến quý khách muốn kể cho ai đó nghe không ạ?"`,
      w: [['常連', 'じょうれん', 'khách quen'], ['口をそろえる', 'くちをそろえる', 'đồng thanh nói'], ['見送り', 'みおくり', 'tiễn']],
      q: [['lgist', '女の人は、主に何について話していますか。', ['点数だけでは分からなかったこと', '常連のお客に電話をかけるときの注意', '料理と部屋の評価を上げるための工夫', 'お客からの苦情に早く対応する方法'], 'Ý chính: 点数は不満があるかどうかは教えてくれても、心が動いたかどうかまでは教えてくれない. Gọi điện chỉ là chi tiết dẫn tới phát hiện đó.']] },
    { n: '家で、夫婦と娘が、犬の散歩について話しています。', sp: 1, s: `F:ねえ、コロの散歩のことなんだけど。お母さん、来月から朝の仕事が始まるから、もう朝は行けないのよ。
M:そうか。じゃあ、僕が会社に行く前に連れていこうか。
F:でも、お父さん、六時半に家を出るじゃない。五時に起きるの？
M:うーん、一週間なら続くかもしれないけど。
F2:私が学校から帰ってから行くよ。夕方一回じゃ、だめなの？
F:獣医さんに、年を取ってきたから、短くてもいいから、一日二回に分けたほうがいいって言われてるの。
F2:じゃあ、朝も私が行く。
F:無理しないで。試験の前になると、どうせ起きられないんだから。
M:隣の木村さん、毎朝、自分の犬を連れて歩いてるよね。頼めないかな。
F:それは悪いわよ。大きい犬だし、二匹は大変でしょう。
F2:ねえ、曜日で分けたら？ お父さんは、会社に遅く行く日があるって言ってたよね。
M:ああ、火曜と木曜は、十時からだ。それなら、ちゃんと起きられる。
F2:じゃあ、残りの平日は私。三日なら頑張れるよ。夕方は毎日行くし。
F:土日は、私が行けるしね。それなら、だれも倒れずに済みそう。`,
      v: `F:Này, chuyện dắt Koro đi dạo ấy. Tháng sau mẹ bắt đầu làm việc buổi sáng nên sáng không đi được nữa.
M:Vậy à. Hay là bố dắt nó đi trước khi tới công ty?
F:Nhưng sáu rưỡi bố đã ra khỏi nhà rồi. Dậy từ năm giờ à?
M:Ừm, một tuần thì chắc còn giữ được.
F2:Con đi học về rồi dắt nó đi. Buổi chiều một lần không được ạ?
F:Bác sĩ thú y bảo nó có tuổi rồi, ngắn cũng được nhưng nên chia làm hai lần một ngày.
F2:Vậy buổi sáng con cũng đi.
F:Đừng cố quá. Tới trước kỳ thi thì đằng nào con cũng không dậy nổi.
M:Bác Kimura bên cạnh sáng nào cũng dắt chó đi dạo mà. Nhờ được không nhỉ?
F:Thế thì phiền người ta. Chó nhà bác to, dắt hai con vất vả lắm.
F2:Hay chia theo thứ đi ạ? Bố bảo có ngày bố đi làm muộn mà.
M:À, thứ Ba và thứ Năm từ mười giờ. Thế thì bố dậy được đàng hoàng.
F2:Vậy những ngày thường còn lại là con. Ba ngày thì con cố được. Chiều thì ngày nào con cũng đi.
F:Thứ Bảy, Chủ nhật thì mẹ đi được. Thế thì chắc không ai phải gục.`,
      w: [['獣医', 'じゅうい', 'bác sĩ thú y'], ['倒れる', 'たおれる', 'gục, ngã bệnh']],
      q: [['linteg', '朝の散歩は、どうすることになりましたか。', ['曜日を決めて、三人で分担する', '父が毎朝、会社に行く前に連れていく', '娘が毎日、朝も夕方も連れていく', '隣の人に頼み、一緒に連れていってもらう'], 'Bố: thứ Ba, thứ Năm. Con gái: ba ngày thường còn lại. Mẹ: cuối tuần. Các phương án kia đều bị bác trong lúc bàn.']] }
  ]
});

L('n1-x14', {
  t: 'Nghe dài 2: lý do thật sự', m: 12,
  g: ['Phân biệt lý do được nhắc tới và lý do thật sự', 'Nghe bài giải thích rồi chọn cho từng người'],
  k: [...NG, ['tip', 'ポイント理解: người nói hay phủ nhận một lý do rồi mới nêu lý do thật: <b>それもあるんですが、というより、実は、決め手は</b>.']],
  q: [
    { n: 'テレビで、アナウンサーが、パン屋の店主に話を聞いています。店主が、店の営業日を週三日に減らした一番の理由は何ですか。', s: `F:こちらのお店は、週に三日しか開いていないのに、いつも行列ができるそうですね。以前は、週六日、営業なさっていたとか。
M:ええ、二年前まではね。
F:やはり、お体のことを考えて、減らされたんでしょうか。朝も早いですし。
M:周りにはそう言われます。まあ、楽になったのは確かですよ。でも、三日しか開けなくても、残りの日に休んでいるわけじゃないんです。
F:と、おっしゃいますと。
M:近くの農家さんを回って、小麦や果物を見せてもらってるんですよ。以前は電話一本で材料が届いてましたから、だれがどんなふうに作ってるのか、恥ずかしながら、何も知らなかった。あるとき、お客さんに「この小麦はどんな味なの」と聞かれて、答えられなかったんです。四十年もパンを焼いてきて、ですよ。
F:それが、きっかけに。
M:ええ。材料をちゃんと知るには、どうしても時間が要る。それで、思い切って店を閉める日を増やしたんです。材料費が上がって、売り上げはどうかと心配もしましたが、おかげさまで、かえって遠くから来てくださる方が増えました。`,
      v: `F:Tiệm này nghe nói một tuần chỉ mở ba ngày mà lúc nào cũng có người xếp hàng. Trước đây bác mở sáu ngày một tuần ạ?
M:Vâng, tới hai năm trước.
F:Quả nhiên là bác nghĩ tới sức khỏe nên giảm bớt ạ? Sáng lại phải dậy sớm.
M:Mọi người hay nói thế. Mà đúng là có nhàn hơn. Nhưng chỉ mở ba ngày không có nghĩa là những ngày còn lại tôi nghỉ.
F:Nghĩa là sao ạ?
M:Tôi đi quanh các nhà nông gần đây, xin xem lúa mì, trái cây. Trước kia gọi một cú điện thoại là nguyên liệu tới, nên nói ra xấu hổ, ai làm và làm thế nào tôi chẳng biết gì. Có lần khách hỏi "lúa mì này vị ra sao" mà tôi không trả lời được. Đã nướng bánh bốn mươi năm rồi đấy.
F:Và đó là khởi đầu.
M:Vâng. Muốn hiểu nguyên liệu cho đàng hoàng thì nhất định cần thời gian. Nên tôi đánh bạo tăng số ngày đóng cửa. Giá nguyên liệu tăng, tôi cũng lo doanh thu ra sao, nhưng nhờ trời, ngược lại khách từ xa tới lại nhiều lên.`,
      w: [['行列', 'ぎょうれつ', 'hàng người xếp'], ['恥ずかしながら', 'はずかしながら', 'nói ra xấu hổ'], ['かえって', 'かえって', 'ngược lại']],
      q: [['lpoint', '店主が、店の営業日を週三日に減らした一番の理由は何ですか。', ['材料について、自分の目で確かめる時間が欲しかったから', '朝の早い仕事が続いて、体を壊してしまったから', '材料費が上がって、毎日焼くと赤字になるから', '開く日を減らして、店の評判をもっと高めたかったから'], '材料をちゃんと知るには、どうしても時間が要る。それで、思い切って店を閉める日を増やした. Sức khỏe là suy đoán của người xung quanh; khách đông lên chỉ là kết quả.']] },
    { n: '講演会で、男の人が話しています。', sp: 1, s: `M:地図の話をしましょう。今は、携帯電話が、目的地まで案内してくれます。次の角を右、と言われるままに歩けば、必ず着く。私も毎日使っています。便利で、手放せません。ところが、去年、旅先で電池が切れましてね。前の日に、同じホテルから同じ駅まで歩いたはずなのに、どちらへ行けばよいのか、まったく分からない。そこで初めて気づいたんです。私は道を歩いたのではなく、指示に従っただけだったんですね。紙の地図の時代は、そうはいきませんでした。川がこちらなら駅はあちらだ、と自分で考える。間違えて、引き返す。面倒ですが、そのうちに、町の形が頭に入っていきました。間違えない道具は、覚える機会も一緒に省いてくれるわけです。だから携帯を捨てなさい、という話ではありませんよ。ただ、二度目に行く所くらいは、携帯をしまって、少し迷ってみてはいかがでしょうか。迷った道というのは、案外、忘れないものです。`,
      v: `M:Ta nói chuyện bản đồ nhé. Bây giờ điện thoại dẫn ta tới tận nơi. Cứ đi theo lời bảo "góc tới rẽ phải" là chắc chắn đến. Tôi cũng dùng hằng ngày. Tiện, không rời ra được. Thế mà năm ngoái, đi du lịch thì hết pin. Hôm trước tôi đã đi bộ từ đúng khách sạn đó tới đúng nhà ga đó, vậy mà hoàn toàn không biết đi hướng nào. Lúc ấy tôi mới nhận ra: tôi không đi trên con đường, tôi chỉ làm theo chỉ dẫn. Thời bản đồ giấy thì không như thế được. Tự nghĩ: sông ở phía này thì ga ở phía kia. Nhầm thì quay lại. Phiền, nhưng dần dần hình dáng thành phố vào trong đầu. Công cụ không cho ta nhầm cũng tiện tay bỏ luôn cơ hội ghi nhớ. Tôi không bảo vì thế hãy vứt điện thoại đi. Chỉ là, ít ra ở nơi tới lần thứ hai, sao ta không cất điện thoại và thử lạc một chút? Con đường từng bị lạc, không ngờ lại khó quên.`,
      w: [['手放せない', 'てばなせない', 'không rời ra được'], ['旅先', 'たびさき', 'nơi đi du lịch'], ['引き返す', 'ひきかえす', 'quay lại']],
      q: [['lgist', '男の人が伝えたいことは何ですか。', ['自分で考えて迷うことで、道を覚えられる。', '旅行のときは、紙の地図を持っていくべきだ。', '携帯電話の案内は、間違っていることが多い。', '便利な道具は、できるだけ使わないほうがよい。'], '間違えない道具は、覚える機会も一緒に省いてくれる → 少し迷ってみては. だから携帯を捨てなさい、という話ではありません loại phương án cuối.']] },
    { n: 'ラジオで、市民講座の案内を聞いて、男の人と女の人が話しています。', s: `N:春の市民講座のご案内です。講座は四つございます。一つ目は「初めての写真」。土曜の午前、全六回、近くの公園を歩きながら撮影の基本を学びます。カメラは貸し出しもございます。二つ目は「やさしい家計簿」。平日の夜、全三回で、お金の流れをつかむこつをお伝えします。三つ目は「声を出して読む」。日曜の午後、全八回、詩や物語を朗読し、最終回には発表会を開きます。四つ目は「庭の手入れ」。土曜の午後、全四回、道具の使い方から、木の切り方まで、実際に庭で教わります。
M:いろいろあるね。僕は、土曜なら空いてるから、写真か庭だな。
F:お父さん、カメラ持ってないじゃない。
M:貸してくれるって言ってたよ。でも、うちの庭の木、去年から伸び放題だろう。業者に頼むと高いし、自分でできるようになれば助かるよ。
F:確かに。じゃあ、私は、人前で話す練習になりそうだから、あれにしようかな。でも、日曜の午後はアルバイトが入ることもあるんだよね。八回は続かないかも。
M:短いのもあったよ。三回だけの。
F:夜のね。お金がたまらないのは、今の私の一番の悩みだし。そっちにする。平日の夜なら、いつも家にいるもん。`,
      v: `N:Xin giới thiệu các lớp học dành cho người dân mùa xuân. Có bốn lớp. Một là "Nhiếp ảnh nhập môn", sáng thứ Bảy, sáu buổi, vừa dạo công viên gần đây vừa học chụp cơ bản. Có cho mượn máy ảnh. Hai là "Sổ chi tiêu dễ làm", tối ngày thường, ba buổi, chỉ mẹo nắm dòng tiền. Ba là "Đọc thành tiếng", chiều Chủ nhật, tám buổi, đọc diễn cảm thơ và truyện, buổi cuối có biểu diễn. Bốn là "Chăm sóc vườn", chiều thứ Bảy, bốn buổi, học ngay tại vườn từ cách dùng dụng cụ tới cách cắt cây.
M:Nhiều thứ nhỉ. Bố rảnh thứ Bảy nên là chụp ảnh hoặc vườn.
F:Bố có máy ảnh đâu.
M:Họ bảo cho mượn mà. Nhưng cây trong vườn nhà mình mọc um tùm từ năm ngoái rồi còn gì. Thuê thợ thì đắt, tự làm được thì đỡ quá.
F:Đúng thật. Con thì chọn lớp kia, chắc luyện được việc nói trước đám đông. Nhưng chiều Chủ nhật có khi con phải làm thêm. Tám buổi chắc không theo nổi.
M:Có lớp ngắn mà. Lớp chỉ ba buổi ấy.
F:Lớp buổi tối nhỉ. Không để dành được tiền là nỗi khổ nhất của con bây giờ. Con chọn lớp đó. Tối ngày thường lúc nào con cũng ở nhà.`,
      w: [['家計簿', 'かけいぼ', 'sổ chi tiêu'], ['朗読', 'ろうどく', 'đọc diễn cảm'], ['伸び放題', 'のびほうだい', 'mọc um tùm']],
      q: [
        ['linteg', '質問1：男の人は、どの講座を選びますか。', ['庭の手入れ', '初めての写真', 'やさしい家計簿', '声を出して読む'], 'うちの庭の木、去年から伸び放題 / 自分でできるようになれば助かる.'],
        ['linteg', '質問2：女の人は、どの講座を選びますか。', ['やさしい家計簿', '声を出して読む', '初めての写真', '庭の手入れ'], 'Lớp đọc bị bỏ vì tám buổi và trùng việc làm thêm. 三回だけの、夜の = sổ chi tiêu.']
      ] }
  ]
});

L('n1-x15', {
  t: 'Nghe dài 3: sửa bài phát biểu, đi viện', m: 12,
  g: ['Nghe hội thoại nơi trường học và cơ quan có nhiều chỉ dẫn', 'Phân biệt việc đã xong, việc để sau, việc làm ngay'],
  k: [...NG, ['tip', '統合理解: khi ba người bàn bạc, viết tên từng phương án và gạch đi mỗi khi có người bác. Phương án còn lại ở câu cuối là đáp án.']],
  q: [
    { n: '大学で、女の学生と先生が、論文について話しています。女の学生は、このあとまず何をしなければなりませんか。', s: `F:先生、論文の第二章、読んでいただけましたでしょうか。
M:うん、読んだよ。よく調べてあるね。資料の数も十分だ。
F:ありがとうございます。結論の部分が弱いかと、自分では思っているんですが。
M:いや、結論は全体が見えてからでいいよ。それよりね、気になったのは、アンケートのところ。百二十人に聞いたとあるけど、年齢の内訳が書いてないでしょう。
F:あ、表にはしてあるんですが、長くなるので外しました。
M:あれは戻したほうがいい。若い人が多いのか、年配の人が多いのかで、数字の意味が変わってくるから。
F:分かりました。すぐに入れます。あと、来週の発表の資料も、そろそろ作り始めたほうがいいでしょうか。
M:発表は論文が元になるんだから、順番としては後だね。それと、引用している田中先生の本、古い版を使ってるよね。新しい版で、書き直されている所があるはずだから、確認してほしい。
F:図書館で探したんですが、貸し出し中で、戻ってくるのが木曜なんです。
M:じゃあ、それは木曜以降でいい。まずは、手元にあるもので直せるところからだね。`,
      v: `F:Thưa thầy, thầy đã đọc chương hai luận văn của em chưa ạ?
M:Ừ, đọc rồi. Em tìm hiểu kỹ đấy. Tài liệu cũng đủ.
F:Em cảm ơn thầy. Em tự thấy phần kết luận hơi yếu.
M:Không, kết luận thì đợi thấy toàn thể rồi hẵng làm. Quan trọng hơn, chỗ thầy băn khoăn là phần khảo sát. Ghi là hỏi một trăm hai mươi người nhưng không ghi cơ cấu độ tuổi.
F:À, em có làm bảng rồi nhưng vì dài nên bỏ ra.
M:Nên đưa lại vào. Người trẻ nhiều hay người lớn tuổi nhiều thì ý nghĩa con số sẽ khác.
F:Em hiểu rồi. Em sẽ đưa vào ngay. Còn tài liệu thuyết trình tuần sau, em nên bắt đầu làm luôn chưa ạ?
M:Thuyết trình dựa trên luận văn nên theo thứ tự là làm sau. Với lại, cuốn của thầy Tanaka em trích dẫn là bản cũ nhỉ. Bản mới hẳn có chỗ viết lại, em kiểm tra giúp.
F:Em tìm ở thư viện rồi nhưng đang có người mượn, thứ Năm mới trả ạ.
M:Vậy việc đó để sau thứ Năm. Trước hết cứ sửa từ những gì có sẵn trong tay.`,
      w: [['内訳', 'うちわけ', 'cơ cấu, chi tiết từng phần'], ['年配', 'ねんぱい', 'người lớn tuổi'], ['引用', 'いんよう', 'trích dẫn'], ['版', 'はん', 'bản in, ấn bản']],
      q: [['ltask', '女の学生は、このあとまず何をしなければなりませんか。', ['回答者の年齢を示す表を、論文に入れる', '結論の部分を書き直す', '来週の発表に使う資料を作り始める', '本の新しい版の内容を確認する'], '結論: làm sau. 発表: 後. 新しい版: 木曜以降. Còn bảng độ tuổi đã làm sẵn, đưa vào được ngay (手元にあるもの).']] },
    { n: '会社の研修で、講師が話しています。', sp: 1, s: `F:新しく人を教える立場になられた皆さんに、一つお願いがあります。後輩がミスをしたとき、つい「どうしてこんなことをしたの」と聞きたくなりますよね。悪気はなくても、聞かれたほうは、責められていると感じて、「すみません」としか答えられなくなります。これでは、何が起きたのか分からないままです。私が勧めているのは、「どうして」を「どこで」に変えることなんです。「どこで迷った？」「どこから違ってきたと思う？」。こう聞かれると、人は手順を思い返して話し始めます。すると、実は渡した説明書が分かりにくかった、というように、教えた側の問題が見つかることも少なくありません。叱るなと言っているのではありません。危険な行為は、その場で止めなければなりませんからね。ただ、同じ失敗を防ぎたいのなら、言葉を一つ変えるだけで、返ってくる情報の量がまるで違うということを、覚えておいていただきたいのです。`,
      v: `F:Với các anh chị vừa bước vào vị trí hướng dẫn người khác, tôi có một đề nghị. Khi đàn em mắc lỗi, ta hay buột miệng "sao em lại làm thế này?". Dù không có ý xấu, người bị hỏi thấy như bị trách và chỉ biết đáp "em xin lỗi". Như thế thì chuyện gì đã xảy ra vẫn không rõ. Điều tôi khuyên là đổi "tại sao" thành "ở đâu". "Em lúng túng ở đâu?", "Em nghĩ bắt đầu lệch từ đâu?". Được hỏi vậy, người ta nhớ lại các bước và bắt đầu kể. Khi đó không ít trường hợp lộ ra vấn đề ở phía người dạy, ví dụ như bản hướng dẫn đưa cho khó hiểu. Tôi không nói là đừng mắng. Hành động nguy hiểm thì phải ngăn ngay tại chỗ. Chỉ là nếu muốn tránh lặp lại lỗi cũ, xin nhớ rằng chỉ đổi một từ thôi, lượng thông tin nhận lại sẽ khác hẳn.`,
      w: [['悪気', 'わるぎ', 'ác ý'], ['手順', 'てじゅん', 'trình tự các bước'], ['まるで違う', 'まるでちがう', 'khác hẳn']],
      q: [['lgist', '講師は、何について話していますか。', ['失敗の原因が分かるような、質問のしかた', '後輩を叱るときに、守るべき順番', '分かりやすい説明書を作る方法', '危険な行為を見つけたときの、正しい対応のしかた'], 'Trọng tâm: 「どうして」を「どこで」に変える để có nhiều thông tin hơn. 叱る và 危険な行為 chỉ là phần rào đón.']] },
    { n: '市役所で、職員三人が、駅前の自転車の問題について話しています。', sp: 1, s: `M:駅前の歩道に止められた自転車、また苦情が来ています。今月だけで十五件です。
F:もう一度、大きな看板を立てますか。
M:看板は、去年三つも増やしたばかりですよ。効果があったのは、最初の二週間だけでした。
M2:撤去の回数を増やすのはどうでしょう。今は月に二回ですよね。
F:撤去には一回十万円以上かかります。予算が持ちません。それに、撤去しても、次の日にはまた並んでいますから。
M:そもそも、駐輪場は空いているんですよ。半分くらいしか使われていない。
F:え、そうなんですか。じゃあ、どうして歩道に止めるんでしょう。
M2:入り口が、駅の反対側にあるからですよ。二、三分の用事に、わざわざ回り道はしません。
F:だったら、こちら側にも入り口を作れませんか。
M:線路の下を通すことになるので、工事に何年もかかります。
M2:では、空いている市の倉庫の前を、短い時間だけ止められる場所にしたらどうですか。買い物くらいなら、あそこで十分です。
F:なるほど。線を引くだけなら、費用もほとんど要りませんね。
M:一か月試して、苦情の数がどう変わるか、見てみましょうか。`,
      v: `M:Xe đạp đỗ trên vỉa hè trước ga lại có phản ánh. Riêng tháng này đã mười lăm vụ.
F:Hay dựng thêm biển lớn lần nữa?
M:Biển thì năm ngoái vừa tăng thêm ba cái đấy. Có tác dụng đúng hai tuần đầu.
M2:Tăng số lần dọn xe thì sao? Bây giờ một tháng hai lần nhỉ.
F:Mỗi lần dọn tốn hơn mười vạn yên. Ngân sách không kham nổi. Mà có dọn thì hôm sau lại xếp hàng như cũ.
M:Vốn dĩ bãi gửi xe đang trống đấy. Chỉ dùng khoảng một nửa.
F:Ơ, thế ạ. Vậy sao họ lại đỗ trên vỉa hè?
M2:Vì lối vào ở phía bên kia ga. Có việc hai ba phút thì chẳng ai cố đi vòng.
F:Thế thì không làm lối vào ở phía bên này được ạ?
M:Phải chạy dưới đường ray nên thi công mất mấy năm.
M2:Vậy biến chỗ trước kho đang trống của thành phố thành nơi đỗ trong thời gian ngắn thì sao? Đi mua đồ thì chỗ đó là đủ.
F:Ra vậy. Chỉ kẻ vạch thì gần như không tốn chi phí.
M:Ta thử một tháng xem số phản ánh thay đổi ra sao nhé.`,
      w: [['撤去', 'てっきょ', 'dỡ bỏ, dọn đi'], ['駐輪場', 'ちゅうりんじょう', 'bãi gửi xe đạp'], ['回り道', 'まわりみち', 'đường vòng'], ['倉庫', 'そうこ', 'nhà kho']],
      q: [['linteg', '三人は、どうすることにしましたか。', ['市の土地に、短時間止められる場所を設ける', '歩道に、止めてはいけないという看板を増やす', '駅のこちら側に、駐輪場の入り口を作る', '歩道の自転車を撤去する回数を増やす'], '看板: chỉ hiệu quả hai tuần. 撤去: tốn tiền. 入り口: mất mấy năm. Còn lại: 倉庫の前を短い時間だけ止められる場所に.']] }
  ]
});

L('n1-x16', {
  t: 'Nghe dài 4: khu phố cũ và việc làm mới', m: 12,
  g: ['Nghe phỏng vấn dài, tìm điều người nói coi trọng nhất', 'Nghe giới thiệu bốn lựa chọn và ghép với điều kiện của hai người'],
  k: [...NG, ['tip', 'Bài giới thiệu bốn lựa chọn: kẻ bảng bốn dòng, ghi <b>thời gian, giá, điểm mạnh, điểm yếu</b>. Hai người sau đó chỉ nói điều kiện, không gọi tên lựa chọn.']],
  q: [
    { n: 'テレビで、アナウンサーが、転職した男の人に話を聞いています。男の人が、今の会社を選んだ決め手は何ですか。', s: `F:大手の銀行から、社員二十人の家具の会社に移られたそうですね。思い切った決断でしたね。
M:よく言われます。給料は三割ほど下がりましたしね。家族には、正直、反対されました。
F:それでも移られたのは、やはり、物を作る仕事に憧れがあったからでしょうか。
M:憧れは、まあ、なくはなかったんですが、それだけなら、休日に趣味で作っていればいいわけで。実際、面接を受けた会社は、ほかにも三つありました。家具を作っている所ばかりです。
F:その中で、今の会社に決められたのは。
M:面接の最後に、社長が、工場に連れていってくれたんです。ちょうど昼休みでしてね。若い職人さんが、社長に向かって「この間の設計、使いにくいですよ」と、はっきり言ったんですよ。社長は怒るどころか、その場で図面を広げて、二人で直し始めた。私は、すっかり忘れられてしまいまして。
F:あはは、面接中なのに。
M:ええ。でも、銀行にいたころは、おかしいと思っても、会議で口に出せる雰囲気ではありませんでした。ああ、ここなら黙っていなくていい、そう思ったんです。家に近いとか、休みが多いとか、条件のいい会社はほかにあったんですけどね。`,
      v: `F:Nghe nói anh chuyển từ ngân hàng lớn sang một công ty nội thất hai mươi người. Một quyết định táo bạo nhỉ.
M:Tôi hay được bảo vậy. Lương cũng giảm chừng ba mươi phần trăm. Nói thật là gia đình phản đối.
F:Dù thế anh vẫn chuyển, có phải vì ao ước được làm nghề tạo ra đồ vật không ạ?
M:Ao ước thì cũng không phải không có, nhưng chỉ thế thôi thì ngày nghỉ làm cho vui là được. Thực ra tôi còn phỏng vấn ba công ty khác nữa. Toàn là nơi làm nội thất.
F:Trong số đó, điều gì khiến anh chọn công ty hiện tại?
M:Cuối buổi phỏng vấn, giám đốc dẫn tôi xuống xưởng. Đúng giờ nghỉ trưa. Một thợ trẻ nói thẳng với giám đốc: "Thiết kế hôm nọ khó dùng lắm". Giám đốc chẳng những không giận mà còn trải bản vẽ ra ngay, hai người bắt đầu sửa. Tôi bị quên bẵng luôn.
F:Ha ha, đang phỏng vấn mà.
M:Vâng. Nhưng hồi ở ngân hàng, thấy lạ cũng không phải bầu không khí có thể nói ra trong cuộc họp. Tôi nghĩ: à, ở đây thì không cần im lặng. Gần nhà, nhiều ngày nghỉ, công ty điều kiện tốt hơn thì có chỗ khác đấy chứ.`,
      w: [['決め手', 'きめて', 'yếu tố quyết định'], ['憧れ', 'あこがれ', 'sự ao ước'], ['職人', 'しょくにん', 'thợ thủ công'], ['図面', 'ずめん', 'bản vẽ']],
      q: [['lpoint', '男の人が、今の会社を選んだ決め手は何ですか。', ['立場に関係なく、意見を言い合えること', '家具を作る仕事に、昔から憧れていたこと', '給料は下がっても、休みが多いこと', '社長が、面接で自分を高く評価してくれたこと'], 'ここなら黙っていなくていい, sau cảnh người thợ trẻ nói thẳng với giám đốc. 休みが多い là điều kiện của công ty khác.']] },
    { n: '町の説明会で、女の人が話しています。', sp: 1, s: `F:この通りの古い建物を残すべきかどうか、皆さんからいろいろなご意見を頂いてきました。残すなら、博物館にすればいい、という声もありました。ただ、私は、建物は、使われなくなったときに、本当に古くなるのだと思うんです。きれいに直して、ガラスの向こうから眺めるだけの家にしてしまえば、形は残っても、暮らしは残りません。隣の町に、昔の銀行を保育園にした所があります。厚い扉は開けたままにして、子どもたちの靴箱が並んでいる。建てた人が見たら驚くでしょうね。でも、毎朝、人が出入りするから、雨漏りにもすぐに気がつくし、壊れた所はその日のうちに直されるんです。私たちの通りの建物にも、そういう次の仕事を見つけてやりたい。昔と同じ使い方でなくていいんです。ですから今日は、残すか壊すかではなく、ここで何ができそうかを、皆さんに伺いたいと思っています。`,
      v: `F:Về việc nên giữ hay không những tòa nhà cũ trên con phố này, chúng tôi đã nhận được nhiều ý kiến. Có tiếng nói rằng nếu giữ thì làm bảo tàng. Nhưng tôi nghĩ một tòa nhà chỉ thật sự cũ đi khi không còn được dùng. Nếu sửa cho đẹp rồi biến thành ngôi nhà chỉ để ngắm qua lớp kính thì hình dáng còn mà cuộc sống không còn. Thị trấn bên có nơi biến ngân hàng cũ thành nhà trẻ. Cánh cửa dày để mở nguyên, tủ giày của bọn trẻ xếp hàng ở đó. Người xây nó mà thấy chắc sẽ ngạc nhiên. Nhưng sáng nào cũng có người ra vào nên dột là biết ngay, chỗ hỏng được sửa ngay trong ngày. Tôi muốn tìm cho những tòa nhà trên phố ta công việc kế tiếp như thế. Không cần dùng giống ngày xưa. Vì vậy hôm nay tôi muốn hỏi mọi người không phải là giữ hay phá, mà là ở đây có thể làm được gì.`,
      w: [['雨漏り', 'あまもり', 'dột'], ['保育園', 'ほいくえん', 'nhà trẻ'], ['出入り', 'でいり', 'ra vào']],
      q: [['lgist', '女の人は、古い建物についてどう考えていますか。', ['新しい使い道を見つけて、使い続けるべきだ。', '昔のままの形に直して、博物館にするべきだ。', '傷みがひどいので、壊して保育園を建てるべきだ。', '昔と同じ使い方ができないなら、残す意味はない。'], '次の仕事を見つけてやりたい。昔と同じ使い方でなくていい. Bảo tàng là ý kiến người khác mà chị bác lại.']] },
    { n: '旅行会社で、係の人の説明を聞いて、男の人と女の人が話しています。', s: `N:日帰りのバス旅行を、四つご紹介します。一番は、山の温泉へ行くコースです。料金は九千円。移動は片道三時間と長めですが、着いてからは自由時間がたっぷりございます。二番は、海辺の市場のコース。七千円です。朝六時の出発で、昼食は各自、市場でお好きな物を召し上がっていただきます。三番は、美術館と庭園のコースで、一万二千円。専門の案内人が付きまして、昼食も料金に含まれます。四番は、果物狩りのコースで、六千円。出発は十時とゆっくりで、三時ごろには戻ってまいります。
F:どれにする？ せっかくだから、何も考えずに、のんびりできるのがいいな。
M:僕は、バスに長く乗るのはちょっとね。腰が痛くなるから。三時間はきついよ。
F:お母さんは、別に腰は悪くないし、着いてから何時間もゆっくりできるなら、バスくらい平気。
M:じゃあ、別々に行ったっていいじゃないか。僕は、朝は弱いけど、だれかの説明を聞きながら回るほうが好きなんだ。一人で見ても、よく分からないし。
F:あら、高いほうね。まあ、お昼も付いてるんだから、そんなに変わらないか。
M:うん。それで、帰ってきたら、お互いに土産話をすればいい。`,
      v: `N:Xin giới thiệu bốn chuyến xe buýt đi về trong ngày. Số một là tuyến đi suối nước nóng trên núi, chín nghìn yên. Di chuyển hơi lâu, một chiều ba tiếng, nhưng tới nơi có rất nhiều thời gian tự do. Số hai là tuyến chợ ven biển, bảy nghìn yên. Khởi hành sáu giờ sáng, bữa trưa mỗi người tự ăn món mình thích ở chợ. Số ba là tuyến bảo tàng mỹ thuật và vườn cảnh, mười hai nghìn yên. Có người hướng dẫn chuyên môn, giá gồm cả bữa trưa. Số bốn là tuyến hái trái cây, sáu nghìn yên. Khởi hành thong thả lúc mười giờ, khoảng ba giờ thì về.
F:Chọn cái nào đây? Đã đi thì muốn chỗ nào thong thả, không phải nghĩ gì.
M:Anh thì ngồi xe lâu hơi ngại. Đau lưng lắm. Ba tiếng thì mệt.
F:Em có đau lưng đâu, tới nơi được thư thả mấy tiếng thì ngồi xe có sao.
M:Thế thì đi riêng cũng được chứ sao. Anh sáng dậy kém, nhưng thích vừa đi vừa nghe ai đó giải thích. Xem một mình cũng chẳng hiểu mấy.
F:Ôi, cái đắt nhất nhỉ. Mà có cả bữa trưa nên cũng không chênh mấy.
M:Ừ. Rồi về kể cho nhau nghe chuyện chuyến đi.`,
      w: [['日帰り', 'ひがえり', 'đi về trong ngày'], ['庭園', 'ていえん', 'vườn cảnh'], ['果物狩り', 'くだものがり', 'hái trái cây'], ['土産話', 'みやげばなし', 'chuyện kể sau chuyến đi']],
      q: [
        ['linteg', '質問1：女の人は、どのコースに行きますか。', ['一番の温泉のコース', '二番の市場のコース', '三番の美術館と庭園のコース', '四番の果物狩りのコース'], '着いてから何時間もゆっくりできるなら、バスくらい平気: khớp 自由時間がたっぷり, đi ba tiếng.'],
        ['linteg', '質問2：男の人は、どのコースに行きますか。', ['三番の美術館と庭園のコース', '一番の温泉のコース', '二番の市場のコース', '四番の果物狩りのコース'], 'だれかの説明を聞きながら回るほうが好き: có 専門の案内人. 高いほう, お昼も付いてる.']
      ] }
  ]
});
