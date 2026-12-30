/* Luyện đọc N1 bài dài (khoảng 1.000 chữ, bằng độ dài đề thật). Bài tự soạn. v: bản dịch, w: từ khó */
L('n1-x01', {
  t: 'Đọc dài 1: tay nghề sửa đồ', m: 15,
  g: ['Đọc bài tùy bút khoảng 1.000 chữ trong 8 phút, trả lời 4 câu trong 4 phút', 'Nhận ra chỗ tác giả đổi ý so với suy nghĩ ban đầu'],
  k: [['tip', 'Bấm giờ 12 phút. Đọc câu hỏi trước để biết cần tìm gì, rồi đọc trọn bài một lượt. Đánh dấu các từ nối <b>しかし、ところが、つまり</b>: ý chính thường nằm ngay sau đó.']],
  q: [{ h: '次の文章を読んで、後の問いに対する答えとして最もよいものを一つ選びなさい。', p: `駅前の商店街の外れに、傘の修理を専門にする小さな店がある。先日、骨の折れた傘を持って初めて訪ねた。買ったときの値段は二千円ほどで、修理代を聞くと千五百円だという。新しいものを買ったほうが早いのではないか。そう思ったのが顔に出たのだろう、店の主人は笑って言った。「皆さん、だいたい一度はそういう顔をされます」。
引き返すのもきまりが悪く、そのまま預けることにした。待つ間、主人の手元を眺めていた。折れた骨を外し、似た太さの骨を箱の中から探し出し、長さを合わせて切り、糸で布に留めていく。箱の中には、もう直しようのない傘から外したという部品が、種類ごとにきちんと分けられていた。主人によれば、同じ傘でも、壊れ方には持ち主の癖が出るのだという。いつも同じ側に傾けて差す人、濡れたまま畳む人、杖の代わりにする人。「壊れた所を見れば、どう使われてきたかが分かります。だから、元どおりにするだけでは、また同じ所が壊れるんです」。私の傘は、折れた骨の隣の一本にも、細い補強が入れられて戻ってきた。
私はそれまで、修理とは、時間を巻き戻すことだと思っていた。壊れる前の状態に戻す、いわばマイナスをゼロにする作業である。だからこそ、新品を買えば済むものにわざわざ金を払うのは、物への愛着か、環境への配慮か、いずれにせよ損を承知の上での選択だと考えていたのだ。ところが、主人のしていたことは、それとは違っていた。傘が過ごしてきた時間を読み取り、これから先の使われ方を見越して手を加える。戻すのではなく、むしろ先へ進めているのである。
考えてみれば、新品というものは、誰に対しても同じ顔をしている。だれが使うのかを知らないのだから当然だ。使い始めてからの傷みや癖は、普通、価値が下がったしるしとみなされる。しかし、それを手掛かりにして直された物は、世界で一つだけの、その人に合った物になる。そう考えると、千五百円は、傷を消すための代金というより、傘が私のことを知るための代金だったように思えてくる。
もちろん、何もかも修理して使うべきだと言うつもりはない。直せない物もあれば、直すに値しないほど粗雑に作られた物もある。ただ、壊れた瞬間に「買い替え」しか思い浮かばないとしたら、私たちは物だけでなく、それを使ってきた自分の時間まで、一緒に捨てているのかもしれない。雨の日、わずかに重くなった傘を開くたびに、私はあの箱の中の、出番を待つ部品のことを思い出す。`,
    q: [
      ['rlong', '「そういう顔」とあるが、どのような顔か。', ['修理代が、買い替える場合に比べて高すぎると思っている顔', '修理にかかる時間が、思っていたよりもずっと長いので困っている顔', '店の主人の腕前を信用できず、不安に思っている顔', '安い傘を持ってきたことを、恥ずかしく思っている顔'], 'Câu ngay trước: 新しいものを買ったほうが早いのではないか. Tác giả so giá sửa 1.500 yên với giá mua 2.000 yên.'],
      ['rlong', '主人が、折れていない骨にも補強を入れたのはなぜか。', ['持ち主の使い方から見て、また壊れるおそれがあったから', '似た太さの骨が見つからず、強度が足りなかったから', '修理代に見合うだけの作業を、客に見せたかったから', '傘を、買ったときと全く同じ状態に戻したかったから'], '元どおりにするだけでは、また同じ所が壊れる. Người thợ nhìn chỗ hỏng để đoán cách dùng. Phương án cuối ngược hẳn với ý này.'],
      ['rlong', '筆者は、修理についての考えをどのように変えたか。', ['壊れる前に戻す作業から、今後の使われ方に合わせて手を加える作業へ', '環境のためにする作業から、物への愛着を深めるためにする作業へ', '損を承知の上でする作業から、長い目で見れば金の節約になる作業へ', '専門家に任せる作業から、使う人が自分でするべき作業へ'], 'Trước: 時間を巻き戻すこと. Sau ところが: 戻すのではなく、むしろ先へ進めている.'],
      ['rlong', 'この文章で筆者が最も言いたいことは何か。', ['使ってきた時間を生かして直すことで、その物は自分に合った唯一のものになる。', '新品は誰にとっても同じなので、できるだけ買わないほうがよい。', '粗雑に作られた物が増えたため、修理の技術が失われつつある。', '壊れた物をすぐに買い替える人は、自分の過ごしてきた過去を大切にしていない。'], 'Ý chính ở đoạn 4 và 5. もちろん、何もかも修理して使うべきだと言うつもりはない loại phương án cực đoan; câu cuối chỉ là かもしれない, không phải lời trách.']
    ],
    v: `Ở rìa khu phố buôn bán trước ga có một tiệm nhỏ chuyên sửa ô. Hôm trước tôi lần đầu tới đó, mang theo chiếc ô gãy gọng. Lúc mua nó giá chừng hai nghìn yên, hỏi tiền sửa thì họ bảo một nghìn rưỡi. Mua cái mới chẳng phải nhanh hơn sao? Chắc ý nghĩ ấy hiện lên mặt, nên ông chủ cười bảo: "Hầu như ai cũng có vẻ mặt đó một lần".
Quay về thì ngượng, nên tôi cứ gửi sửa. Trong lúc chờ, tôi ngắm đôi tay ông chủ. Ông tháo cái gọng gãy, tìm trong hộp một cái có độ dày tương tự, cắt cho vừa chiều dài rồi khâu vào vải. Trong hộp, các linh kiện tháo từ những chiếc ô không còn sửa được nữa được phân loại ngay ngắn. Theo lời ông, cùng một loại ô nhưng cách hỏng lộ ra thói quen của chủ: người luôn nghiêng về một phía, người gấp khi còn ướt, người dùng thay gậy. "Nhìn chỗ hỏng là biết nó đã được dùng ra sao. Vì vậy nếu chỉ làm lại như cũ thì chỗ đó sẽ lại hỏng". Chiếc ô của tôi trở về với một miếng gia cố mảnh ở cả cái gọng bên cạnh cái bị gãy.
Trước đó tôi nghĩ sửa chữa là quay ngược thời gian: đưa về trạng thái trước khi hỏng, tức là việc đưa số âm về số không. Vì thế, tôi cho rằng bỏ tiền sửa thứ có thể mua mới là vì yêu món đồ hoặc vì nghĩ cho môi trường, đằng nào cũng là chấp nhận thiệt. Thế nhưng điều ông chủ làm lại khác. Ông đọc ra quãng thời gian chiếc ô đã trải qua, rồi can thiệp có tính tới cách nó sẽ được dùng sau này. Không phải đưa nó lùi lại, mà là đưa nó tiến lên.
Nghĩ kỹ thì đồ mới có cùng một khuôn mặt với tất cả mọi người. Cũng phải thôi, vì nó không biết ai sẽ dùng mình. Vết mòn và tật sinh ra khi sử dụng thường bị coi là dấu hiệu mất giá. Nhưng món đồ được sửa dựa trên những dấu hiệu ấy lại trở thành thứ duy nhất trên đời, hợp với chính người đó. Nghĩ vậy, tôi thấy một nghìn rưỡi yên không hẳn là tiền xóa vết thương, mà là tiền để chiếc ô biết về tôi.
Tất nhiên tôi không định nói cái gì cũng phải sửa mà dùng. Có thứ không sửa được, cũng có thứ làm ẩu tới mức không đáng sửa. Nhưng nếu ngay khi đồ hỏng ta chỉ nghĩ được đến chuyện "mua cái khác", thì có lẽ ta đang vứt đi không chỉ món đồ mà cả quãng thời gian của chính mình đã dùng nó. Ngày mưa, mỗi lần mở chiếc ô nặng hơn đôi chút, tôi lại nhớ tới những linh kiện chờ đến lượt trong chiếc hộp kia.`,
    w: [['外れ', 'はずれ', 'rìa, chỗ ngoài cùng'], ['きまりが悪い', 'きまりがわるい', 'ngượng, khó xử'], ['癖', 'くせ', 'thói quen, tật'], ['補強', 'ほきょう', 'gia cố'], ['巻き戻す', 'まきもどす', 'tua lại, quay ngược'], ['愛着', 'あいちゃく', 'sự gắn bó'], ['見越す', 'みこす', 'tính trước, dự liệu'], ['粗雑', 'そざつ', 'cẩu thả, làm ẩu'], ['手掛かり', 'てがかり', 'manh mối'], ['出番', 'でばん', 'lượt ra sân, lúc được dùng']]
  }]
});

L('n1-x02', {
  t: 'Đọc dài 2: cái bẫy của sự dễ hiểu', m: 15,
  g: ['Theo kịp lập luận của bài chủ trương khoảng 1.000 chữ', 'Tách ý tác giả thừa nhận khỏi ý tác giả thật sự bảo vệ'],
  k: [['tip', 'Bài 主張理解 hay có đoạn <b>もちろん～。だが／しかし～</b>. Phần trước là nhượng bộ, phần sau mới là chủ trương. Đáp án sai thường chép đúng câu ở phần nhượng bộ.']],
  q: [{ h: '次の文章を読んで、後の問いに対する答えとして最もよいものを一つ選びなさい。', p: `「分かりやすい」という言葉は、今や最高の褒め言葉の一つである。説明も、本も、政治家の演説も、まず分かりやすさで評価される。難しいことを難しいまま話す人は、不親切か、さもなければ自分でもよく理解していないのだと言われかねない。
分かりやすく伝えようとする努力そのものに、異を唱えるつもりはない。専門家が仲間内の言葉に閉じこもり、外の人を遠ざけてきた歴史は、確かに反省されるべきだろう。だが、分かりやすさがそれ自体で価値を持つかのように扱われるとき、私は立ち止まりたくなる。
分かりやすい説明は、たいてい、何かを省くことによって成り立っている。例外、条件、まだ決着のついていない議論。そうしたものを取り除けば、話の筋は当然すっきりする。問題は、省いたという事実まで省かれてしまうことだ。地図が土地そのものでないことは誰でも知っている。地図には縮尺が書いてあり、描かれていないものがあると、見る側も承知している。ところが、「一分で分かる」とうたう解説には、縮尺がない。受け手は、小さな地図を渡されながら、土地を隅々まで歩いたような気になってしまう。
さらに厄介なのは、分かったという感覚が、問いを終わらせてしまうことである。人は、分からないうちは考え続ける。人に尋ね、本を開き、自分の中でああでもないこうでもないと繰り返す。腑に落ちた瞬間、その動きは止まる。だから、あまりに早く、あまりに滑らかに与えられた理解は、考える時間を節約してくれるようでいて、実は考える機会を奪っているとも言えるのだ。
私は大学で教えているが、近ごろ、授業のあとの感想に「分かりやすかったです」と書かれると、素直に喜べなくなった。むしろ「途中までは分かったが、最後に示された例がどうしても納得できない」と書いてくる学生に、手応えを感じる。その学生は、私の説明の、省かれた部分に手を触れているからである。
では、伝える側はどうすればよいのか。難しく話せ、ということではない。分かりやすく話した上で、「ここから先は省きました」と一言添えることだ。どこまでが確かで、どこからが簡略化なのか。その境目を示すことは、説明の美しさを多少損なうかもしれない。しかし、それによって受け手は、自分がどこに立っているのかを知り、先へ行くかどうかを自分で選ぶことができる。
分かりやすさとは、本来、入り口の広さのことであったはずだ。入り口を広げることに熱心なあまり、その奥に続く道があることを言い忘れているとしたら、それは親切とは呼べない。`,
    q: [
      ['rclaim', '筆者は、分かりやすく伝えようとすることについてどう考えているか。', ['努力自体は認めるが、それだけで価値があるとするのは疑問だ。', '専門家が外の人を遠ざける原因になるので、やめるべきだ。', '自分でもよく理解していない人がすることなので、信用できない。', '最高の褒め言葉にふさわしく、何より優先するべきだ。'], '努力そのものに、異を唱えるつもりはない。だが、それ自体で価値を持つかのように扱われるとき、私は立ち止まりたくなる.'],
      ['rclaim', '「縮尺がない」とは、どういうことか。', ['省かれた部分があることが、受け手に示されていないということ', '説明が短すぎて、受け手に何も伝わらないということ', '実際の土地の広さと、地図の大きさが合っていないということ', '内容があまりにも難しすぎて、専門家にしか理解できないということ'], 'Bản đồ có ghi tỷ lệ nên người xem biết là có phần không được vẽ. Lời giải "một phút hiểu ngay" thì không báo: 省いたという事実まで省かれてしまう.'],
      ['rclaim', '筆者が「途中までは分かったが…納得できない」という感想に手応えを感じるのはなぜか。', ['学生が、説明で省かれた所に気づき、考え続けているから', '学生が、授業を最後まで集中して聞いていたことが分かるから', '自分の説明の下手な部分を、具体的に直すことができるから', '学生が、難しい問題を自分の力で解決したことが分かるから'], '省かれた部分に手を触れているからである. Còn thắc mắc thì còn suy nghĩ, khớp với đoạn 4.'],
      ['rclaim', '筆者の主張に最も合うものはどれか。', ['分かりやすく伝えるときは、省いた部分があることも示すべきだ。', '本当に大切なことは、難しいまま伝えなければならない。', '受け手は、分かりやすい説明を避け、自分で調べるべきだ。', '例外や条件をすべて含めた正確な説明だけが、本当に親切な説明である。'], 'Đoạn áp chót: 分かりやすく話した上で、「ここから先は省きました」と一言添えること. 難しく話せ、ということではない loại phương án hai.']
    ],
    v: `Cụm từ "dễ hiểu" giờ đây là một trong những lời khen cao nhất. Lời giải thích, sách, bài diễn văn của chính trị gia đều được chấm trước hết ở độ dễ hiểu. Người nói chuyện khó mà để nguyên cái khó dễ bị cho là thiếu tử tế, nếu không thì là chính mình cũng chẳng hiểu rõ.
Tôi không định phản đối bản thân nỗ lực truyền đạt cho dễ hiểu. Việc các chuyên gia khép mình trong thứ tiếng của giới mình và đẩy người ngoài ra xa quả là lịch sử đáng xem lại. Nhưng khi sự dễ hiểu được đối xử như thể tự thân nó đã có giá trị, tôi muốn dừng lại.
Lời giải thích dễ hiểu thường có được nhờ lược bỏ điều gì đó: ngoại lệ, điều kiện, những tranh luận chưa ngã ngũ. Bỏ chúng đi thì mạch chuyện dĩ nhiên gọn gàng. Vấn đề là cả việc đã lược bỏ cũng bị lược bỏ nốt. Ai cũng biết bản đồ không phải chính vùng đất. Bản đồ có ghi tỷ lệ, và người xem hiểu là có những thứ không được vẽ. Còn những bài giải thích quảng cáo "một phút là hiểu" thì không có tỷ lệ. Người nhận được đưa cho tấm bản đồ nhỏ mà tưởng như mình đã đi khắp mọi ngóc ngách của vùng đất.
Rắc rối hơn nữa, cảm giác "hiểu rồi" làm câu hỏi chấm dứt. Khi chưa hiểu, người ta còn nghĩ tiếp: hỏi người khác, mở sách, trong đầu lật qua lật lại. Khoảnh khắc thấy thông, chuyển động ấy dừng. Vì vậy, sự hiểu được trao quá nhanh, quá trơn tru trông như tiết kiệm thời gian suy nghĩ, nhưng cũng có thể nói là đang lấy mất cơ hội suy nghĩ.
Tôi dạy đại học, và gần đây, khi thấy cảm nhận sau giờ học ghi "bài giảng dễ hiểu ạ", tôi không còn vui một cách đơn thuần nữa. Trái lại, tôi thấy có kết quả ở sinh viên viết: "Đến giữa bài thì em hiểu, nhưng ví dụ cuối cùng thì em không sao chấp nhận được". Bởi sinh viên đó đang chạm tay vào phần đã bị lược đi trong lời giảng của tôi.
Vậy phía truyền đạt nên làm gì? Không phải là hãy nói cho khó. Mà là nói dễ hiểu, rồi thêm một câu: "Từ chỗ này trở đi tôi đã lược bớt". Đến đâu là chắc chắn, từ đâu là giản lược. Chỉ ra ranh giới ấy có thể làm lời giải thích kém đẹp đi đôi chút. Nhưng nhờ đó người nhận biết mình đang đứng ở đâu, và tự chọn có đi tiếp hay không.
Sự dễ hiểu vốn dĩ phải là độ rộng của lối vào. Nếu vì mải mở rộng lối vào mà quên nói rằng phía sau còn một con đường, thì không thể gọi đó là tử tế.`,
    w: [['異を唱える', 'いをとなえる', 'phản đối'], ['仲間内', 'なかまうち', 'trong giới, trong nhóm với nhau'], ['決着がつく', 'けっちゃくがつく', 'ngã ngũ'], ['縮尺', 'しゅくしゃく', 'tỷ lệ bản đồ'], ['隅々', 'すみずみ', 'mọi ngóc ngách'], ['厄介', 'やっかい', 'phiền phức, rắc rối'], ['腑に落ちる', 'ふにおちる', 'thấy thông, chấp nhận được'], ['手応え', 'てごたえ', 'cảm giác có kết quả'], ['簡略化', 'かんりゃくか', 'giản lược'], ['境目', 'さかいめ', 'ranh giới']]
  }]
});

L('n1-x03', {
  t: 'Đọc dài 3: so sánh hai bài về hỗ trợ dời về quê', m: 13,
  g: ['Đọc hai bài A và B, mỗi bài khoảng 500 chữ', 'Tìm đúng điểm chung và điểm khác, không lẫn ý của bài này sang bài kia'],
  k: [['tip', 'Đọc A, ghi ra giấy ba chữ: đồng ý hay phản đối, lý do, đề xuất. Làm y như vậy với B rồi mới xem câu hỏi.']],
  q: [{ h: '次のAとBの文章を読んで、後の問いに対する答えとして最もよいものを一つ選びなさい。', p: `<b>A</b>
人口の減少に悩む自治体が、都会からの移住者に支援金を出す例が増えている。住宅の改修費を補助する所もあれば、子ども一人につき一時金を渡す所もある。税金の使い方として不公平だという声も聞くが、私は一定の意義があると考えている。引っ越しには金がかかる。関心はあっても、最初の一歩を踏み出せずにいる人の背中を押す効果は、決して小さくないからだ。実際、私の町でも、支援金をきっかけにやって来た家族が、閉まっていた商店を引き継いだ。その店は、今では近所の人が集まる場所になっている。
ただし、金を渡して終わりでは、数年後にまた出て行かれても仕方がない。支援の額を隣の町と競うより、移ってきた人が仕事や人間関係で行き詰まったときに、気軽に相談できる窓口を置くべきだろう。暮らし始めてからの支えがあってこそ、最初の支援金も生きてくるのである。
<b>B</b>
移住者への支援金は、一見、人口減少への有効な対策に見える。しかし、自治体同士が限られた移住希望者を金額で奪い合っているだけで、国全体で見れば人が増えるわけではない。しかも、金額に引かれて来た人は、より条件の良い所が現れれば、そちらへ移ってしまうだろう。
それよりも目を向けるべきは、今そこに住んでいる人たちである。若者が町を離れる理由を尋ねると、仕事がないことと並んで、「何かを始めようとすると、必ず止められる」という答えが多いという。住み続けたいと思える町でなければ、外から人が来ても定着するはずがない。新しいことを試そうとする住民を後押しし、失敗しても責めない空気を作る。遠回りのようだが、今いる人が生き生きと暮らしている町には、金を配らなくても、おのずと人は集まってくるものだ。`,
    q: [
      ['rinteg', '移住者への支援金について、AとBはどのように述べているか。', ['Aは移住のきっかけになると評価し、Bは自治体間の奪い合いにすぎないと見ている。', 'Aは税金の使い方として不公平だとして反対し、Bは人口減少への有効な対策だと認めている。', 'AもBも、金額をもっと増やさなければ効果は出ないと述べている。', 'AもBも、税金の使い方として不公平なのでやめるべきだと述べている。'], 'A: 一定の意義がある (tiếng nói "không công bằng" là của người khác). B: 金額で奪い合っているだけ. 一見…見える ở B là để phủ định ngay sau đó.'],
      ['rinteg', 'AとBが共通して指摘していることは何か。', ['金を渡すだけでは、人が町に住み続けるとは限らない。', '移住してきた人が、地域の商店を引き継ぐべきである。', '若者が町を離れるのは、仕事がないからである。', '自治体は、互いに協力して移住者を増やすべきである。'], 'A: 金を渡して終わりでは、数年後にまた出て行かれても仕方がない. B: より条件の良い所が現れれば、そちらへ移ってしまう.'],
      ['rinteg', '自治体がまず力を入れるべきこととして、AとBが挙げているのは何か。', ['Aは移住した後の相談の場を、Bは今の住民が挑戦しやすい環境を挙げている。', 'Aは支援金の増額を、Bは若者のための仕事の紹介を挙げている。', 'Aは住宅の改修を、Bは失敗した移住者への金銭的な支援を挙げている。', 'Aは住民同士が交流できる場を、Bは支援の額で隣の町との競争に勝つことを挙げている。'], 'A: 気軽に相談できる窓口を置くべき. B: 新しいことを試そうとする住民を後押しし、失敗しても責めない空気を作る.']
    ],
    v: `A. Ngày càng nhiều địa phương khổ vì dân số giảm chi tiền hỗ trợ cho người từ thành thị chuyển về. Có nơi hỗ trợ tiền sửa nhà, có nơi trao một khoản cho mỗi đứa con. Cũng có tiếng nói cho rằng dùng thuế như vậy là không công bằng, nhưng tôi nghĩ nó có ý nghĩa nhất định. Chuyển nhà tốn tiền. Tác dụng đẩy nhẹ sau lưng những người quan tâm mà chưa dám bước bước đầu tiên không hề nhỏ. Thực tế ở thị trấn tôi, một gia đình tới nhờ khoản hỗ trợ đã tiếp quản một cửa hàng vốn đóng cửa, nay thành nơi hàng xóm tụ tập.
Tuy vậy, nếu trao tiền xong là hết thì vài năm sau họ lại đi cũng đành chịu. Thay vì đua số tiền với thị trấn bên cạnh, nên đặt một nơi để người mới tới dễ dàng hỏi khi bế tắc về công việc hay quan hệ. Có chỗ dựa sau khi bắt đầu sống ở đó thì khoản hỗ trợ ban đầu mới phát huy.
B. Tiền hỗ trợ người chuyển đến thoạt nhìn là đối sách hữu hiệu với giảm dân số. Nhưng đó chỉ là các địa phương dùng tiền giành nhau số ít người muốn chuyển, xét cả nước thì người không tăng. Hơn nữa, người tới vì số tiền thì khi có nơi điều kiện tốt hơn sẽ lại sang đó.
Điều đáng nhìn hơn là những người đang sống ở đó. Hỏi người trẻ vì sao rời thị trấn, bên cạnh chuyện không có việc làm, nhiều câu trả lời là "hễ định bắt đầu cái gì là bị ngăn". Nếu không phải nơi khiến người ta muốn ở tiếp thì người ngoài tới cũng không thể trụ lại. Hãy ủng hộ những cư dân muốn thử điều mới, tạo bầu không khí không trách móc khi thất bại. Có vẻ đường vòng, nhưng nơi mà người đang ở sống vui thì không phát tiền, người ta cũng tự khắc tìm đến.`,
    w: [['自治体', 'じちたい', 'chính quyền địa phương'], ['改修', 'かいしゅう', 'cải tạo, sửa chữa'], ['一時金', 'いちじきん', 'khoản trả một lần'], ['背中を押す', 'せなかをおす', 'động viên, thúc đẩy'], ['行き詰まる', 'ゆきづまる', 'bế tắc'], ['奪い合う', 'うばいあう', 'giành giật nhau'], ['定着', 'ていちゃく', 'bám trụ, ổn định'], ['後押し', 'あとおし', 'ủng hộ, hậu thuẫn'], ['おのずと', 'おのずと', 'tự khắc']]
  }]
});

L('n1-x04', {
  t: 'Đọc dài 4: khoảng trống giữa hai ngôn ngữ', m: 15,
  g: ['Đọc tùy bút của một người dịch, khoảng 1.000 chữ', 'Hiểu cách nói ví von và chỉ ra nó ứng với điều gì'],
  k: [['tip', 'Gặp câu hỏi <b>「～」とはどういうことか</b>, tìm lời giải thích trong một hai câu ngay trước và sau. Đáp án diễn đạt lại bằng từ khác, hiếm khi chép nguyên.']],
  q: [{ h: '次の文章を読んで、後の問いに対する答えとして最もよいものを一つ選びなさい。', p: `小説の翻訳を始めて二十年になる。駆け出しのころ、私は、よい翻訳とは透明なガラスのようなものだと信じていた。読者が、間にガラスがあることに気づかないまま、向こうの景色を楽しめる。訳者の気配など、感じさせないに越したことはない。そう教わったし、自分でもそれを目指してきた。
考えが揺らいだのは、ある短編を訳していたときだ。祖母が孫に向かって、昔の貧しい暮らしを語る場面で、原文には、その土地の人しか使わない台所道具の名が出てくる。日本語に、ぴったり当たる言葉はない。「鍋」と訳せば、話は滑らかに流れる。初めはそうした。ところが、読み返すうちに、どうにも落ち着かなくなってきた。祖母が、わざわざその道具の名を口にしたのは、孫がもうそれを知らないからではないか。だとすれば、孫はそこで、ほんの一瞬、つまずいたはずなのだ。私の訳は、そのつまずきを、親切のつもりで取り除いてしまっていた。
結局、私は原語の音をそのまま片仮名で残し、短い説明を添えることもしなかった。編集者は心配した。「読者が引っかかりますよ」。引っかかってほしいのです、と私は答えた。孫と同じ所で、同じように。
それ以来、ガラスという例えを、私はあまり使わなくなった。二つの言葉の間には、必ず、重なり合わない部分がある。それを、欠陥のように感じて埋めようとするのが、訳者の習性である。しかし、その隙間こそが、原文の世界が自分たちの世界とは別のものとして確かに存在することを知らせてくれる。何もかもが自分の言葉で滑らかに読めてしまったら、読者は、遠くへ行ったつもりで、一歩も家を出ていないことになりはしないだろうか。
とはいえ、これは、読みにくい翻訳の言い訳にはならない。訳者の力不足から来る読みにくさと、原文が抱えている抵抗とは、全く別のものだからだ。前者は磨いて消さなければならず、後者は消してはならない。やっかいなことに、その二つは、しばしば同じ一文の中に混ざっている。どちらなのかを見分けるために、私は今日も、同じ一行の前で何時間も座っている。人には、ただぼんやりしているようにしか見えないだろう。
先日、その短編を読んだという高校生から手紙が届いた。例の道具が何なのか、気になって祖母に尋ねたところ、うちにも似たような、名前しか残っていない道具があると、長い話が始まったのだそうだ。訳者が説明を添えていたら、この会話は生まれなかったかもしれない。手紙を読み終えて、私は、あのとき残した小さな隙間から、風が通ったような気がした。`,
    q: [
      ['rlong', '「透明なガラスのようなもの」とは、どのような翻訳か。', ['訳者の存在を感じさせず、読者が内容に入っていける翻訳', '原文の言葉を、一つも変えずにそのまま残した翻訳', '分かりにくい言葉に丁寧な説明を付け加え、理解を助ける翻訳', '訳者の個性がはっきりと表れている、美しい翻訳'], '間にガラスがあることに気づかないまま、向こうの景色を楽しめる / 訳者の気配を感じさせない.'],
      ['rlong', '筆者が、道具の名を「鍋」と訳すのをやめたのはなぜか。', ['孫がその言葉に戸惑ったことを、読者にも感じてほしかったから', '「鍋」では、道具の形や大きさが正確に伝わらないから', '編集者から、読者が引っかかると指摘されたから', '祖母が経験した昔の貧しい暮らしを、読者により詳しく説明したかったから'], '孫はそこで、ほんの一瞬、つまずいたはず / 引っかかってほしいのです。孫と同じ所で、同じように. Người biên tập lo ngược lại.'],
      ['rlong', '「一歩も家を出ていない」とは、どういうことか。', ['自分の世界とは違う世界に、触れることができていないということ', '本を読むだけで、実際に外国へ行こうとしないということ', '分からない言葉に出会うと、その先を読むのをすぐにやめてしまうということ', '原文を読まずに、翻訳だけで満足しているということ'], 'Mọi thứ trôi chảy bằng ngôn ngữ của mình thì không nhận ra 別のものとして確かに存在する thế giới kia.'],
      ['rlong', '翻訳の読みにくさについて、筆者はどう考えているか。', ['訳者の未熟さによるものは直し、原文に由来するものは残すべきだ。', '読者の負担になるだけなので、どのような理由がある場合でも取り除くべきだ。', '原文の世界を伝えるためには、読みにくい箇所が多いほどよい。', '訳者には見分けられないので、編集者が判断するべきだ。'], '前者 (訳者の力不足) は磨いて消さなければならず、後者 (原文が抱えている抵抗) は消してはならない.']
    ],
    v: `Tôi dịch tiểu thuyết đã hai mươi năm. Hồi mới vào nghề, tôi tin bản dịch hay giống như tấm kính trong suốt: người đọc thưởng thức cảnh bên kia mà không nhận ra có kính ở giữa. Càng không để lộ dấu vết người dịch càng tốt. Tôi được dạy như thế và cũng theo đuổi điều đó.
Suy nghĩ ấy lung lay khi tôi dịch một truyện ngắn. Trong cảnh người bà kể cho cháu nghe về cuộc sống nghèo khó ngày xưa, nguyên tác có tên một đồ bếp mà chỉ người vùng đó dùng. Tiếng Nhật không có từ khớp hẳn. Dịch là "cái nồi" thì chuyện trôi chảy. Ban đầu tôi làm vậy. Nhưng đọc đi đọc lại, tôi thấy không yên. Người bà cố ý nói ra tên món đồ ấy, chẳng phải vì đứa cháu không còn biết nó nữa sao? Nếu vậy, hẳn đứa cháu đã vấp một thoáng ở chỗ đó. Bản dịch của tôi, tưởng là tử tế, đã dọn mất cú vấp ấy.
Cuối cùng, tôi giữ nguyên âm gốc bằng katakana, cũng không thêm lời giải thích ngắn nào. Biên tập viên lo: "Người đọc sẽ bị vướng đấy". Tôi đáp: tôi muốn họ vướng. Ở đúng chỗ đứa cháu vướng, theo đúng cách đó.
Từ đó tôi ít dùng hình ảnh tấm kính. Giữa hai ngôn ngữ bao giờ cũng có phần không chồng khít. Coi nó như khiếm khuyết rồi tìm cách lấp là tập tính của người dịch. Nhưng chính khe hở ấy báo cho ta biết thế giới của nguyên tác thật sự tồn tại như một thứ khác với thế giới của mình. Nếu mọi thứ đều đọc trơn tru bằng lời của mình, chẳng phải người đọc tưởng đã đi xa mà thật ra chưa bước ra khỏi nhà một bước sao?
Dẫu vậy, đây không phải cái cớ cho bản dịch khó đọc. Khó đọc do người dịch kém và sức cản vốn có trong nguyên tác là hai thứ hoàn toàn khác. Cái trước phải mài cho mất, cái sau không được xóa. Phiền ở chỗ hai thứ thường lẫn trong cùng một câu. Để phân biệt, hôm nay tôi vẫn ngồi hàng giờ trước cùng một dòng. Người ngoài nhìn vào chắc chỉ thấy tôi đang ngẩn ngơ.
Hôm trước tôi nhận được thư của một học sinh cấp ba đã đọc truyện ấy. Em tò mò món đồ kia là gì nên hỏi bà, và bà bảo nhà mình cũng có một món tương tự chỉ còn lại cái tên, rồi câu chuyện dài bắt đầu. Nếu người dịch thêm lời giải thích, có lẽ cuộc trò chuyện ấy đã không có. Đọc xong thư, tôi có cảm giác một làn gió vừa thổi qua khe hở nhỏ mình để lại dạo đó.`,
    w: [['駆け出し', 'かけだし', 'người mới vào nghề'], ['気配', 'けはい', 'dấu hiệu, hơi hướng'], ['～に越したことはない', 'にこしたことはない', 'không gì hơn là'], ['揺らぐ', 'ゆらぐ', 'lung lay'], ['つまずく', 'つまずく', 'vấp, khựng lại'], ['欠陥', 'けっかん', 'khiếm khuyết'], ['習性', 'しゅうせい', 'tập tính'], ['隙間', 'すきま', 'khe hở'], ['抵抗', 'ていこう', 'sức cản, sự kháng cự'], ['見分ける', 'みわける', 'phân biệt']]
  }]
});

L('n1-x05', {
  t: 'Đọc dài 5: ghi chép thất bại', m: 15,
  g: ['Đọc bài chủ trương về cách tổ chức học từ thất bại', 'Phân biệt nguyên nhân bề mặt và nguyên nhân tác giả nhấn mạnh'],
  k: [['tip', 'Câu hỏi 「なぜか」: tìm <b>からだ、ためである、というのも</b>. Coi chừng phương án nêu đúng một sự thật trong bài nhưng không phải lý do.']],
  q: [{ h: '次の文章を読んで、後の問いに対する答えとして最もよいものを一つ選びなさい。', p: `「失敗から学べ」という言葉に、反対する人はまずいないだろう。書店には失敗談を集めた本が並び、会社の壁には「失敗を恐れるな」と書かれた紙が貼られている。にもかかわらず、同じような失敗が、同じ組織の中で、驚くほど似た形で繰り返される。学ぶ気がないからではない。学ぶべき失敗が、学べる形で残されていないのである。
ある工場で、事故の報告書を十年分読ませてもらったことがある。どの報告書にも原因の欄があり、そこには、判で押したように「確認不足」「注意不足」と書かれていた。対策の欄は「確認を徹底する」である。書いた人が怠けていたわけではない。期限までに提出しなければならず、上司の承認を得なければならず、そして何より、だれかの責任をはっきりさせなければならない。そうした条件の下では、この四文字は、実に便利な言葉なのだ。だれもが納得し、だれも傷つかず、その日のうちに報告は済む。
だが、現場で話を聞いてみると、様子は違ってくる。ある作業員は、確認の手順が書かれた表が、機械の裏側に貼られていて、手袋を外さなければめくれないのだと教えてくれた。別の一人は、急ぐときは三番目の手順を飛ばすのが、暗黙の了解になっていたと言った。二人とも、報告書にはそう書かなかった。聞かれなかったからである。
確認が足りなかったのは事実だろう。しかしそれは、原因というより、結果に付けられた名前にすぎない。なぜ確認できなかったのか。なぜ、しなくても済むと思えたのか。人の内側の「注意」に答えを求めている限り、手袋の話も、三番目の手順の話も、いつまでも表に出てこない。
失敗の記録を役立つものにするために必要なのは、勇気でも反省でもなく、問いの立て方を変えることだと私は思う。「だれが、何を怠ったのか」ではなく、「その人の立場にいたら、自分もそうしただろうか。そうしたとすれば、何がそうさせたのか」と問うのである。前者の問いは、当人を黙らせる。後者の問いは、当人を、その場を最もよく知る案内人に変える。
こう書くと、責任をうやむやにするつもりかと叱られるかもしれない。責任を問うべき場面があることは、私も否定しない。ただ、責任を問う場と、事実を集める場は、分けなければならない。同じ机の上で同時に行おうとすれば、人は必ず、事実のほうを引っ込めるからだ。
記録とは、過去を裁くためのものではなく、まだ見ぬだれかに宛てた手紙なのだと思う。「確認不足」としか書かれていない手紙を受け取って、その人はいったい、何に気をつければよいのだろうか。`,
    q: [
      ['rclaim', '同じような失敗が繰り返される理由を、筆者はどう考えているか。', ['失敗の中身が、後の人の役に立つ形で記録されていないから', '組織の人々に、失敗から学ぼうという意欲がないから', '失敗談の本が多すぎて、どれを読めばよいか分からないから', '失敗を恐れるあまり、だれも報告書を出そうとしないから'], '学ぶ気がないからではない。学べる形で残されていないのである. Phương án hai bị tác giả phủ nhận ngay.'],
      ['rclaim', '「実に便利な言葉」とあるが、なぜ便利なのか。', ['深く調べなくても、だれもが受け入れ、報告を終わらせられるから', '短い言葉なので、だれでもすぐに意味を理解できるから', '事故の責任がだれにもないということを、はっきり示すことができるから', '現場で起きたことを、最も正確に表すことができるから'], 'だれもが納得し、だれも傷つかず、その日のうちに報告は済む. Tiện cho thủ tục, không phải vì chính xác.'],
      ['rclaim', '「当人を、その場を最もよく知る案内人に変える」とはどういうことか。', ['失敗した本人が、背景にある事情を話してくれるようになるということ', '失敗した本人が、後輩を指導する責任者に選ばれるということ', '失敗した本人が、自分の不注意を深く反省し、二度と失敗しなくなるということ', '失敗した本人が、報告書を一人で書き上げるようになるということ'], 'Trái với 黙らせる (làm im tiếng). Hỏi "điều gì khiến người đó làm vậy" thì đương sự kể được chuyện găng tay, chuyện bước thứ ba.'],
      ['rclaim', '筆者の主張に合うものはどれか。', ['事実を集める場は、責任を問う場とは別に設けるべきだ。', '失敗した人の責任は、どのような場合にも問うべきではない。', '報告書の原因の欄には、できるだけ短い言葉で書くべきだ。', '失敗を防ぐには、一人一人の注意力を高めるしかない。'], '責任を問う場と、事実を集める場は、分けなければならない. Tác giả không phủ nhận việc truy trách nhiệm.']
    ],
    v: `Hầu như không ai phản đối câu "hãy học từ thất bại". Hiệu sách bày sách kể chuyện thất bại, tường công ty dán tờ giấy "đừng sợ thất bại". Vậy mà những thất bại giống nhau vẫn lặp lại trong cùng một tổ chức, dưới hình thức giống nhau đến ngạc nhiên. Không phải vì người ta không muốn học. Mà vì những thất bại đáng học không được để lại dưới dạng có thể học.
Tôi từng được đọc mười năm báo cáo tai nạn của một nhà máy. Báo cáo nào cũng có ô nguyên nhân, và ở đó, như đóng dấu, ghi "thiếu kiểm tra", "thiếu chú ý". Ô biện pháp là "kiểm tra triệt để". Không phải người viết lười. Họ phải nộp đúng hạn, phải được cấp trên duyệt, và hơn hết phải làm rõ trách nhiệm thuộc về ai. Trong điều kiện đó, bốn chữ này quả là từ tiện lợi. Ai cũng chấp nhận, không ai bị tổn thương, hồ sơ khép lại ngay trong ngày.
Nhưng nghe chuyện ở hiện trường thì khác. Một công nhân cho tôi biết bảng ghi các bước kiểm tra được dán ở mặt sau máy, không tháo găng thì không lật được. Một người khác nói khi vội thì bỏ qua bước thứ ba đã thành quy ước ngầm. Cả hai đều không viết điều đó vào báo cáo. Vì không ai hỏi.
Thiếu kiểm tra hẳn là sự thật. Nhưng đó chỉ là cái tên gắn cho kết quả hơn là nguyên nhân. Vì sao không kiểm tra được? Vì sao lại nghĩ không làm cũng xong? Chừng nào còn tìm câu trả lời ở "sự chú ý" bên trong con người thì chuyện chiếc găng, chuyện bước thứ ba mãi không lộ ra.
Điều cần để ghi chép thất bại trở nên có ích, theo tôi, không phải dũng khí hay tự kiểm điểm, mà là đổi cách đặt câu hỏi. Không phải "ai đã lơ là việc gì", mà là "nếu ở vị trí người đó, mình có làm thế không; nếu có, điều gì đã khiến mình làm thế". Câu hỏi trước làm đương sự im tiếng. Câu hỏi sau biến đương sự thành người dẫn đường hiểu rõ nơi đó nhất.
Viết thế này có thể tôi sẽ bị mắng là định làm nhòe trách nhiệm. Tôi không phủ nhận có lúc cần hỏi trách nhiệm. Chỉ là nơi hỏi trách nhiệm và nơi thu thập sự thật phải tách ra. Nếu định làm cả hai cùng lúc trên cùng một chiếc bàn, người ta nhất định sẽ giấu sự thật đi.
Tôi nghĩ ghi chép không phải để phán xét quá khứ, mà là bức thư gửi cho một ai đó ta chưa gặp. Nhận được bức thư chỉ ghi "thiếu kiểm tra", người ấy rốt cuộc nên chú ý điều gì đây?`,
    w: [['判で押したように', 'はんでおしたように', 'như đóng dấu, y hệt nhau'], ['徹底', 'てってい', 'triệt để'], ['怠ける', 'なまける', 'lười biếng'], ['暗黙の了解', 'あんもくのりょうかい', 'thỏa thuận ngầm'], ['当人', 'とうにん', 'đương sự'], ['案内人', 'あんないにん', 'người dẫn đường'], ['うやむや', 'うやむや', 'mập mờ, không rõ ràng'], ['引っ込める', 'ひっこめる', 'rút lại, giấu đi'], ['裁く', 'さばく', 'phán xét'], ['宛てる', 'あてる', 'gửi cho']]
  }]
});

L('n1-x06', {
  t: 'Đọc dài 6: chuyến tàu chậm', m: 15,
  g: ['Đọc tùy bút có nhiều câu diễn tả tâm trạng', 'Hiểu quan hệ giữa chuyện kể và điều tác giả rút ra'],
  k: [['tip', 'Tùy bút thường đi từ một chuyện nhỏ tới một nhận xét chung. Tìm câu có <b>～のだと思う、～ではないだろうか</b>: đó là điểm rơi của bài.']],
  q: [{ h: '次の文章を読んで、後の問いに対する答えとして最もよいものを一つ選びなさい。', p: `出張の帰り、大雨で特急が運休になり、やむを得ず各駅停車を乗り継いで帰ることになった。二時間で着くはずのところが、六時間かかるという。隣の席の男性は、乗り込むなり電話で事情を説明し、パソコンを開いた。私も同じことをした。遅れを、少しでも取り戻さなければならない。そう思ったのである。
ところが、三つ目のトンネルを抜けたあたりで、電波が途切れた。送れない原稿を前に、私は手持ち無沙汰になった。仕方なく窓の外を見る。雨に煙る田、色の褪せた看板、だれもいない停留所。特急なら、模様のように流れていくだけの景色が、ここではいちいち名前を持っている。無人駅で五分停車したとき、ホームの端の花壇に、手書きの札が立っているのが見えた。「水やりは気づいた人が」。私はなぜか、その一行を手帳に書き留めた。
乗客も入れ替わっていく。高校生が乗ってきて、二駅で降りる。買い物袋を提げた老人が乗ってきて、向かいの人と当たり前のように天気の話を始め、四駅で降りる。彼らにとって、この列車は「遅い」のではない。毎日の速さなのだ。遅いと感じているのは、終点までの時間を、別の列車と比べている私だけだった。
私たちは、移動の時間を、出発と到着の間に挟まった空白のように扱っている。空白だから、短いほどよいし、短くできないなら、せめて仕事や眠りで埋めようとする。技術は、この空白を縮めることに力を注いできたし、その恩恵を、私も十分に受けている。明日また特急が動けば、私は迷わず特急に乗るだろう。だが、縮められたのは、本当に空白だけだったのだろうか。
手帳の一行のことを考える。あれは、特急の窓からは決して見えなかった。見えなかったというより、見えないものがあったことにさえ、気づかなかったはずである。速さは、私たちから何かを奪うとき、奪ったことを知らせてくれない。そこに、速さというものの、静かな怖さがあるように思う。
六時間後、家に着いた私は、くたびれ果てていた。得をしたなどと言うつもりはない。原稿は遅れ、編集者には頭を下げた。それでも、あの日のことを人に話すとき、私はなぜか、災難に遭ったという口調にならない。あれ以来、急ぎの用のない帰り道には、時折、あえて遅い列車を選んでみる。何かを見つけるためではない。何を見落としているのか分からない、ということを、忘れずにいるためである。`,
    q: [
      ['rlong', '「同じことをした」とあるが、筆者は何をしたのか。', ['連絡を済ませ、遅れを取り戻そうと列車の中で仕事を始めた。', '隣の男性に事情を説明し、どうすれば早く帰れるかを二人で相談した。', '特急の運休に腹を立て、電話で苦情を伝えた。', '仕事を諦めて、窓の外の景色を眺めることにした。'], 'Người bên cạnh 電話で事情を説明し、パソコンを開いた. Tác giả làm y vậy vì 遅れを取り戻さなければならない.'],
      ['rlong', '「遅いと感じているのは…私だけだった」とあるが、なぜか。', ['ほかの乗客は、特急と比べることなく、日常の足として乗っているから', 'ほかの乗客は、仕事がなく、時間に余裕のある人ばかりだったから', 'ほかの乗客は、終点までゆっくり乗るつもりで、時間を気にしていなかったから', 'ほかの乗客は、会話を楽しんでいて、遅れに気づかなかったから'], '毎日の速さなのだ。終点までの時間を、別の列車と比べている私だけ. Họ xuống sau vài ga, không đi tới ga cuối.'],
      ['rlong', '「速さというものの、静かな怖さ」とはどのようなことか。', ['何かを失っても、失ったこと自体に気づかせないこと', '便利になるほど、事故が起きたときの被害が大きくなること', '速さに慣れると、急がない人に対して冷たくなること', '移動の時間が短くなり、休む時間までなくなること'], '奪うとき、奪ったことを知らせてくれない.'],
      ['rlong', '筆者が、時折遅い列車を選ぶのはなぜか。', ['自分には見えていないものがあると、意識し続けるため', '特急の窓からは決して見えない、珍しい景色を見つけるため', '仕事を忘れて、心と体を十分に休ませるため', '技術に頼らない、昔ながらの暮らしに戻るため'], 'Câu cuối: 何かを見つけるためではない。何を見落としているのか分からない、ということを、忘れずにいるため.']
    ],
    v: `Trên đường về sau chuyến công tác, mưa lớn làm tàu tốc hành ngừng chạy, tôi đành về bằng cách nối các chuyến tàu dừng từng ga. Quãng đường lẽ ra hai tiếng, giờ mất sáu tiếng. Người đàn ông ghế bên vừa lên tàu đã gọi điện giải thích rồi mở máy tính. Tôi cũng làm y như thế. Phải gỡ lại phần chậm trễ, dù chỉ chút ít. Tôi đã nghĩ vậy.
Nhưng vừa ra khỏi đường hầm thứ ba thì mất sóng. Trước bản thảo không gửi được, tôi chẳng biết làm gì. Đành nhìn ra cửa sổ. Ruộng mờ trong mưa, biển hiệu bạc màu, bến xe không một bóng người. Những cảnh mà trên tàu tốc hành chỉ trôi qua như hoa văn, ở đây cái nào cũng có tên. Khi tàu dừng năm phút ở một ga không người trực, tôi thấy ở bồn hoa cuối sân ga có tấm biển viết tay: "Ai để ý thì tưới nước". Không hiểu sao tôi chép dòng ấy vào sổ tay.
Hành khách cũng thay nhau. Học sinh cấp ba lên, hai ga thì xuống. Cụ già xách túi đồ lên, bắt chuyện thời tiết với người đối diện như lẽ thường, bốn ga thì xuống. Với họ, chuyến tàu này không "chậm". Đó là tốc độ hằng ngày. Người thấy chậm chỉ có tôi, kẻ đang so thời gian tới ga cuối với một chuyến tàu khác.
Chúng ta coi thời gian di chuyển như khoảng trắng kẹp giữa khởi hành và đến nơi. Là khoảng trắng nên càng ngắn càng tốt, không rút được thì ít ra cũng lấp bằng công việc hay giấc ngủ. Kỹ thuật đã dồn sức thu nhỏ khoảng trắng này, và tôi cũng hưởng lợi đủ. Mai tàu tốc hành chạy lại, tôi sẽ đi tàu tốc hành không do dự. Nhưng thứ bị thu nhỏ có thật chỉ là khoảng trắng?
Tôi nghĩ về dòng chữ trong sổ tay. Từ cửa sổ tàu tốc hành thì tuyệt đối không thấy được. Nói đúng hơn, hẳn tôi còn chẳng nhận ra là có thứ mình không thấy. Khi tốc độ lấy đi của ta điều gì, nó không báo cho ta biết. Tôi nghĩ ở đó có nỗi đáng sợ lặng lẽ của tốc độ.
Sáu tiếng sau về đến nhà, tôi mệt lử. Tôi không định nói là mình được lợi. Bản thảo trễ, tôi phải cúi đầu xin lỗi biên tập viên. Dẫu vậy, khi kể về ngày hôm đó, không hiểu sao giọng tôi không phải giọng của người gặp nạn. Từ đó, những lần về không gấp, thỉnh thoảng tôi thử chọn một chuyến tàu chậm. Không phải để tìm ra điều gì. Mà để không quên rằng mình không biết mình đang bỏ sót điều gì.`,
    w: [['運休', 'うんきゅう', 'ngừng chạy'], ['乗り継ぐ', 'のりつぐ', 'nối chuyến'], ['途切れる', 'とぎれる', 'đứt quãng'], ['手持ち無沙汰', 'てもちぶさた', 'không có gì để làm'], ['褪せる', 'あせる', 'phai màu'], ['花壇', 'かだん', 'bồn hoa'], ['恩恵', 'おんけい', 'lợi ích, ơn huệ'], ['くたびれ果てる', 'くたびれはてる', 'mệt lử'], ['災難', 'さいなん', 'tai nạn, vận rủi'], ['見落とす', 'みおとす', 'bỏ sót']]
  }]
});
