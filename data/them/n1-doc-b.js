/* Luyện đọc N1 bài dài, phần 2. Bài tự soạn. */
L('n1-x07', {
  t: 'Đọc dài 7: so sánh hai bài về thư viện', m: 13,
  g: ['Đọc hai bài A và B về việc thư viện mua sách bán chạy', 'Chỉ ra hai tác giả dựa vào tiêu chí nào'],
  k: [['tip', 'Hai bài cùng chủ đề có thể <b>cùng kết luận nhưng khác lý do</b>, hoặc cùng nhìn một sự việc mà kết luận trái nhau. Tách riêng "kết luận" và "lý do" khi ghi chú.']],
  q: [{ h: '次のAとBの文章を読んで、後の問いに対する答えとして最もよいものを一つ選びなさい。', p: `<b>A</b>
公共図書館が、人気の小説を何十冊もそろえて貸し出すことに、私は疑問を感じている。予約が数百人に上る本を、利用者が早く読みたいと望むのは分かる。だが、一時の人気が去れば、同じ本が棚を埋め、やがて処分されることになる。限られた予算で同じ本を大量に買えば、そのぶん、専門書や地域の資料のように、個人では手に入れにくい本が買えなくなる。
書店で買える本は、書店に任せればよい。図書館の役割は、今日借りたい人の数で本を選ぶことではなく、十年後、二十年後に必要とする人のために、一冊を残しておくことではないだろうか。利用者の数が少ない本ほど、図書館が持っていなければ、だれの目にも触れないまま消えてしまうのである。
<b>B</b>
図書館が人気の本を多く買うことへの批判をよく耳にする。税金で「ただの貸本屋」になっている、というのだ。しかし、現場で働く者として言えば、人気の小説を借りに来た人が、帰りに別の棚の前で足を止める姿を、私は毎日のように見ている。普段本を読まない人にとって、話題の一冊は、図書館という場所への入り口なのだ。何か月も待たされれば、その人は二度と来ないかもしれない。
もちろん、際限なく買ってよいとは思わない。何冊までと上限を決め、読まれなくなった本は、学校や福祉施設に譲る仕組みを整えればよい。貴重な資料を守ることも大切だが、使う人がいなくなれば、資料を守るための予算も、いずれ認められなくなる。広く利用されていることが、結局は、図書館全体を支えているのである。`,
    q: [
      ['rinteg', '図書館が人気の本を多く買うことについて、AとBはどのように考えているか。', ['Aは予算の使い方として疑問だと考え、Bは上限を設ければ意味があると考えている。', 'Aは図書館の利用者が増えるので望ましいと考え、Bは税金の無駄なのでやめるべきだと考えている。', 'AもBも、書店の売り上げが減るのでやめるべきだと考えている。', 'AもBも、予約の数に応じて買う冊数を増やすべきだと考えている。'], 'A: 疑問を感じている vì ngân sách có hạn. B: 際限なく買ってよいとは思わない。上限を決め… nhưng xem đó là 入り口.'],
      ['rinteg', '図書館の役割について、AとBはそれぞれ何を重視しているか。', ['Aは将来必要とする人のために残すことを、Bは今広く利用されることを重視している。', 'Aは地域の人が集まる場を作ることを、Bは専門書をそろえることを重視している。', 'Aは人気の本を早く貸し出すことを、Bは地域の貴重な資料を長く保存することを重視している。', 'Aは書店と協力することを、Bは学校や福祉施設に本を譲ることを重視している。'], 'A: 十年後、二十年後に必要とする人のために、一冊を残しておく. B: 広く利用されていることが、図書館全体を支えている.'],
      ['rinteg', '読まれなくなった人気の本について、AとBはどう述べているか。', ['Aは棚を埋めて処分されると指摘し、Bは他の施設に譲ることを提案している。', 'Aは他の図書館と交換することを提案し、Bは処分するしかないと述べている。', 'AもBも、十年後のために一冊も捨てずに残すべきだと述べている。', 'AもBも、書店に引き取ってもらうことを提案している。'], 'A: 同じ本が棚を埋め、やがて処分される. B: 学校や福祉施設に譲る仕組み.']
    ],
    v: `A. Tôi thấy băn khoăn trước việc thư viện công cộng sắm hàng chục cuốn tiểu thuyết ăn khách để cho mượn. Tôi hiểu người dùng muốn sớm được đọc cuốn sách có tới hàng trăm người đặt trước. Nhưng khi cơn sốt qua đi, những cuốn giống nhau lấp đầy kệ rồi bị thanh lý. Dùng ngân sách có hạn mua nhiều cuốn giống nhau thì sẽ không mua được những sách cá nhân khó có, như sách chuyên môn hay tư liệu địa phương.
Sách mua được ở hiệu sách thì cứ để hiệu sách lo. Vai trò của thư viện chẳng phải là giữ lại một cuốn cho người cần nó mười, hai mươi năm sau, thay vì chọn sách theo số người muốn mượn hôm nay sao? Sách càng ít người dùng, nếu thư viện không giữ thì sẽ biến mất mà không ai nhìn thấy.
B. Tôi hay nghe lời phê phán việc thư viện mua nhiều sách ăn khách, rằng dùng tiền thuế để thành "tiệm cho thuê sách". Nhưng với tư cách người làm tại chỗ, gần như ngày nào tôi cũng thấy người tới mượn tiểu thuyết nổi tiếng dừng chân trước một kệ khác lúc ra về. Với người bình thường không đọc sách, cuốn đang được bàn tán là lối vào nơi gọi là thư viện. Bắt đợi mấy tháng thì có thể họ không quay lại nữa.
Tất nhiên tôi không nghĩ cứ mua vô hạn. Chỉ cần định mức tối đa bao nhiêu cuốn, và lập cơ chế nhường sách không còn ai đọc cho trường học hay cơ sở phúc lợi. Giữ tư liệu quý cũng quan trọng, nhưng nếu không còn người dùng thì ngân sách để giữ tư liệu rồi cũng không được duyệt. Việc được sử dụng rộng rãi rốt cuộc mới nâng đỡ cả thư viện.`,
    w: [['貸し出す', 'かしだす', 'cho mượn'], ['～に上る', 'にのぼる', 'lên tới'], ['処分', 'しょぶん', 'thanh lý, bỏ đi'], ['貸本屋', 'かしほんや', 'tiệm cho thuê sách'], ['際限なく', 'さいげんなく', 'vô hạn'], ['上限', 'じょうげん', 'mức trần'], ['譲る', 'ゆずる', 'nhường lại'], ['福祉施設', 'ふくししせつ', 'cơ sở phúc lợi'], ['いずれ', 'いずれ', 'sớm muộn']]
  }]
});

L('n1-x08', {
  t: 'Đọc dài 8: quyết định theo đa số', m: 15,
  g: ['Theo lập luận trừu tượng về biểu quyết và bàn bạc', 'Nắm được định nghĩa lại của tác giả về một khái niệm quen thuộc'],
  k: [['tip', 'Khi tác giả viết <b>AというよりB、AではなくBである</b>, đó là lúc định nghĩa lại khái niệm. Câu hỏi về "筆者の考える～" hầu như luôn nhắm vào chỗ này.']],
  q: [{ h: '次の文章を読んで、後の問いに対する答えとして最もよいものを一つ選びなさい。', p: `意見が割れたとき、「では、多数決で」と言えば、たいていの会議は片が付く。公平で、速く、後腐れがない。子どもの遊びから国の政治まで、私たちはこの方法に慣れきっている。だが、慣れているということと、よく理解しているということは、必ずしも同じではない。
以前住んでいた集合住宅で、中庭の古い木を切るかどうかをめぐって、住民が対立したことがある。落ち葉の掃除が大変だという人と、木陰がなくなるのは困るという人。話し合いは一時間で行き詰まり、多数決になった。三票差で、切ることに決まった。手続きに問題は何もない。しかし、その後、中庭に出てくる人は目に見えて減った。切ってほしいと言っていた人までが、どことなく居心地が悪そうだった。
なぜだろう、と長く考えていた。負けた側が不満を持つのは分かる。だが、あの重苦しさは、結果への不満だけでは説明がつかない。後になって、反対していた一人からこんな話を聞いた。「切るのは仕方ないと思っていたんです。ただ、だれにも、なぜ残したいのかと聞かれなかった」。
そのとき、私はようやく気づいた。私たちは、一時間話し合ったつもりで、実は、互いの結論を並べていただけだったのだ。切りたい、残したい。その奥にある、膝の悪い人の落ち葉への恐れも、亡くなった夫と植えた木だという事情も、だれの耳にも届いていなかった。多数決は、その沈黙の上に、数字を一つ置いただけである。
多数決が悪いと言いたいのではない。全員が納得するまで話し合えという主張は、美しいが、しばしば、声の大きい人や時間に余裕のある人に有利に働く。どこかで決めなければならない以上、数を数えることは、今のところ、最もましな方法の一つだろう。ただ、それは、議論の代わりになるものではなく、議論を終える方法にすぎない。何を数えているのかを知らないまま数えれば、出てくるのは、意見の分布ではなく、単なる人数である。
私が思うに、よい決定とは、全員が賛成した決定のことではない。反対した人が、「自分の理由は、確かに聞かれた」と言える決定のことである。そういう決定であれば、負けた側も、その結果を自分たちの決定として引き受けることができる。そうでなければ、たとえ一票差であろうと百票差であろうと、決まったのは結果だけで、その場にいた人々の関係は、決まらないまま残される。
切られた木の跡には、今は小さなベンチが置かれているという。座っている人がいるかどうか、私は知らない。`,
    q: [
      ['rclaim', '中庭に出てくる人が減ったことについて、筆者はどのように考えたか。', ['負けた側の不満だけではなく、互いの事情を聞かなかったことに原因がある。', '木陰がなくなり、中庭で過ごすのが快適ではなくなったことが原因である。', '多数決の手続きに間違いがあり、住民が不信感を持ったことが原因である。', '切ることに賛成した人が、落ち葉の掃除をしなくなったことが原因である。'], '結果への不満だけでは説明がつかない → 互いの結論を並べていただけだった. 手続きに問題は何もない loại phương án ba.'],
      ['rclaim', '「数字を一つ置いただけである」とは、どういうことか。', ['理由が語られないまま、票の数だけで決着をつけたということ', '票の差が小さすぎて、結果に意味がなかったということ', '一部の住民が、投票の結果を認めなかったということ', '話し合いに使えるはずの時間が、多数決のために短くなったということ'], 'その沈黙 là việc lý do của nhau không ai nghe thấy. Biểu quyết chỉ chồng một con số lên trên.'],
      ['rclaim', '多数決について、筆者はどう考えているか。', ['決める方法としては認めるが、議論の代わりにはならない。', '声の大きい人に有利に働くので、できるだけ避けるべきだ。', '全員が納得するまで話し合えば、必要のない方法である。', '公平で速いので、議論をせずに用いるのが望ましい。'], '議論の代わりになるものではなく、議論を終える方法にすぎない. "有利に働く" là nói về việc bàn cho tới khi mọi người đồng thuận.'],
      ['rclaim', '筆者の考える「よい決定」とはどのようなものか。', ['反対した人も、自分の理由を聞いてもらえたと感じられる決定', '全員が賛成し、だれからも不満が出ない決定', 'できるだけ大きな票の差がついていて、だれの目にも明らかな決定', '時間をかけず、後に問題を残さない決定'], '反対した人が、「自分の理由は、確かに聞かれた」と言える決定.']
    ],
    v: `Khi ý kiến chia rẽ, chỉ cần nói "vậy thì biểu quyết theo đa số" là hầu hết cuộc họp xong chuyện. Công bằng, nhanh, không để lại dây dưa. Từ trò chơi trẻ con tới chính trị quốc gia, ta quen hẳn với cách này. Nhưng quen và hiểu rõ chưa chắc là một.
Ở khu nhà tập thể tôi từng sống, cư dân có lần đối lập về việc có chặt cây già trong sân giữa hay không. Người thì kêu quét lá vất vả, người thì bảo mất bóng cây sẽ khổ. Bàn một tiếng thì bế tắc, chuyển sang biểu quyết. Chênh ba phiếu, quyết định chặt. Thủ tục không có gì sai. Nhưng sau đó, người ra sân giữa giảm trông thấy. Cả những người từng muốn chặt cũng có vẻ không thoải mái.
Tôi đã nghĩ rất lâu, vì sao vậy? Bên thua bất mãn thì tôi hiểu. Nhưng sự nặng nề đó không thể chỉ giải thích bằng bất mãn về kết quả. Mãi sau tôi nghe một người từng phản đối nói: "Tôi nghĩ chặt cũng đành thôi. Chỉ là chẳng ai hỏi tôi vì sao muốn giữ".
Lúc đó tôi mới nhận ra. Chúng tôi tưởng đã bàn một tiếng, thật ra chỉ bày kết luận của nhau ra. Muốn chặt, muốn giữ. Còn điều nằm sau đó, nỗi sợ lá rụng của người đau đầu gối, hay chuyện đó là cây trồng cùng người chồng đã mất, không lọt vào tai ai. Biểu quyết chỉ đặt lên sự im lặng ấy một con số.
Tôi không muốn nói biểu quyết đa số là xấu. Chủ trương bàn tới khi tất cả đồng thuận thì đẹp, nhưng thường có lợi cho người to tiếng hoặc có nhiều thời gian. Đã phải quyết ở một lúc nào đó thì đếm số, cho đến nay, hẳn là một trong những cách đỡ tệ nhất. Chỉ là nó không thay cho thảo luận, mà chỉ là cách kết thúc thảo luận. Nếu đếm mà không biết mình đang đếm gì, thứ hiện ra không phải phân bố ý kiến mà chỉ là số người.
Theo tôi, quyết định tốt không phải quyết định mà tất cả tán thành. Đó là quyết định mà người phản đối có thể nói "lý do của tôi đã thật sự được nghe". Với quyết định như thế, bên thua cũng có thể nhận kết quả ấy như quyết định của chính mình. Không thì dù chênh một phiếu hay một trăm phiếu, cái được quyết chỉ là kết quả, còn quan hệ giữa những người có mặt vẫn bị bỏ ngỏ.
Nghe nói chỗ cái cây bị chặt nay đặt một băng ghế nhỏ. Có ai ngồi đó không, tôi không biết.`,
    w: [['片が付く', 'かたがつく', 'xong chuyện, được giải quyết'], ['後腐れ', 'あとぐされ', 'dây dưa về sau'], ['木陰', 'こかげ', 'bóng cây'], ['居心地', 'いごこち', 'cảm giác khi ở một nơi'], ['重苦しい', 'おもくるしい', 'nặng nề'], ['説明がつく', 'せつめいがつく', 'giải thích được'], ['まし', 'まし', 'đỡ tệ hơn'], ['分布', 'ぶんぷ', 'phân bố'], ['引き受ける', 'ひきうける', 'nhận lấy']]
  }]
});

L('n1-x09', {
  t: 'Đọc dài 9: sự im lặng của ông tôi', m: 15,
  g: ['Đọc tùy bút gia đình có nhiều ý ngầm', 'Suy ra tình cảm nhân vật từ hành động, không từ lời nói thẳng'],
  k: [['tip', 'Bài kể chuyện hay hỏi <b>気持ち</b>. Bám vào hành động và câu ngay sau hành động. Đừng chọn cảm xúc mạnh nếu bài không có bằng chứng.']],
  q: [{ h: '次の文章を読んで、後の問いに対する答えとして最もよいものを一つ選びなさい。', p: `祖父は、口数の少ない人だった。夏休みに田舎へ行くと、祖母は次から次へと料理を出しながら、学校のことや友達のことを尋ねてくれる。祖父はといえば、食卓の端で新聞を広げ、私が何を話しても「そうか」と言うだけだった。子ども心に、祖父は私に関心がないのだと思っていた。
一度だけ、二人きりで一日を過ごしたことがある。小学五年の夏、祖母が急な用事で町へ出かけ、私は祖父の畑仕事についていくことになった。何を話せばよいのか、朝から気が重かった。ところが祖父は、畑に着くと、鍬を一本よこして、「ここから、あそこまで」とだけ言い、自分は隣の畝を黙々と耕し始めた。私は見よう見まねで土を起こした。まっすぐ進んでいるつもりが、振り返ると大きく曲がっている。祖父は何も言わない。直しにも来ない。ただ、しばらくすると、祖父の鍬の音が、さっきよりゆっくりになっていることに気がついた。いつの間にか、二人は同じ速さで並んで進んでいたのである。
昼に、木の下で握り飯を食べた。祖父は、曲がった私の畝を眺めて、「水は、曲がった所にたまるからな」と言った。叱られたのだと思って、うつむくと、祖父は続けた。「そこの苗が、一番よく育つ年もある」。それきり、また黙ってしまった。その年の秋、祖母から届いた荷物に、見事な芋が入っていた。曲がった所の芋だと、祖父の字で書いた紙切れが添えてあった。祖父から何かをもらったのは、それが最初で最後だったと思う。
祖父が亡くなって、もう十五年になる。私は今、人に話を聞く仕事をしている。初めのころは、相手が黙ると、慌てて次の質問をした。沈黙は、会話の失敗だと思っていたからだ。言葉を継いで、間を埋め、録音を聞き返しては、自分の声ばかりが入っていることに落胆した。
あるとき、質問に詰まって、図らずも、長い沈黙を作ってしまったことがある。気まずさに耐えかねて口を開こうとした瞬間、相手がぽつりと、それまで一度も触れなかった話を始めた。そのとき私の耳に、あの鍬の音がよみがえった。
黙っていることは、何もしていないことではない。相手の速さに、自分の速さを合わせることができる。祖父は、それを言葉にはしなかった。言葉にしていたら、私はきっと、分かったつもりになって、すぐに忘れてしまっただろう。十五年もかかったのは、私が鈍いせいでもあるが、祖父らしい教え方だったとも思うのである。`,
    q: [
      ['rlong', '「朝から気が重かった」とあるが、なぜか。', ['自分に関心がなさそうな祖父と、何を話せばよいか分からなかったから', '暑い中で朝から夕方まで、慣れない畑仕事を続けなければならなかったから', '祖母が急に出かけてしまい、食事の心配をしていたから', '畑仕事が下手なことを、祖父に叱られると思っていたから'], '何を話せばよいのか、朝から気が重かった, cộng với 祖父は私に関心がないのだと思っていた ở đoạn đầu.'],
      ['rlong', '祖父の鍬の音がゆっくりになったのはなぜか。', ['筆者の進む速さに、そっと合わせてくれていたから', '年を取っていて、次第に疲れが出てきたから', '筆者が作った曲がった畝を、どう直そうかと考えていたから', '昼になり、休む場所を探していたから'], '二人は同じ速さで並んで進んでいた; đoạn cuối: 相手の速さに、自分の速さを合わせる.'],
      ['rlong', '「あの鍬の音がよみがえった」とあるが、筆者はこのとき何に気づいたのか。', ['黙っていることが、相手に寄り添うことにもなるということ', '祖父が、本当は自分ともっと話したがっていたということ', '質問を前もって準備しなければ、仕事は成功しないということ', '沈黙が続くと、相手は気まずくなって話し始めるということ'], 'Đoạn cuối giải thích: 黙っていることは、何もしていないことではない. Đối phương nói ra không phải vì ngượng mà vì có khoảng để nói.'],
      ['rlong', '祖父の教え方について、筆者はどう思っているか。', ['言葉で教えられなかったからこそ、時間をかけて深く理解できた。', 'もっと早く言葉で説明してくれていれば、自分も仕事で苦労せずに済んだ。', '厳しい教え方だったが、叱られたおかげで成長できた。', '何も教えてくれなかったので、自分で学ぶしかなかった。'], '言葉にしていたら、分かったつもりになって、すぐに忘れてしまっただろう / 祖父らしい教え方だった.']
    ],
    v: `Ông tôi là người ít lời. Nghỉ hè về quê, bà vừa liên tục bưng món ra vừa hỏi chuyện trường lớp, bạn bè. Còn ông thì mở tờ báo ở góc bàn ăn, tôi kể gì cũng chỉ "vậy à". Trong lòng đứa trẻ, tôi nghĩ ông không quan tâm tới mình.
Chỉ một lần hai ông cháu ở với nhau cả ngày. Hè năm lớp năm, bà có việc gấp lên phố, tôi theo ông ra ruộng. Không biết nói chuyện gì, từ sáng lòng tôi đã nặng. Nhưng tới ruộng, ông đưa tôi một cái cuốc, chỉ nói "từ đây tới kia", rồi lặng lẽ cuốc luống bên cạnh. Tôi bắt chước xới đất. Tưởng đi thẳng mà ngoảnh lại thấy cong vẹo hẳn. Ông không nói gì. Cũng không tới sửa. Chỉ là một lúc sau tôi nhận ra tiếng cuốc của ông chậm hơn lúc nãy. Từ lúc nào không hay, hai người đang tiến song song cùng một tốc độ.
Trưa, chúng tôi ăn cơm nắm dưới gốc cây. Ông nhìn luống đất cong của tôi rồi bảo: "Nước hay đọng ở chỗ cong đấy". Tưởng bị mắng, tôi cúi mặt, thì ông nói tiếp: "Cũng có năm cây chỗ đó lớn tốt nhất". Rồi lại im. Mùa thu năm ấy, trong gói đồ bà gửi có mấy củ khoai rất đẹp, kèm mảnh giấy chữ ông: khoai ở chỗ cong. Tôi nghĩ đó là lần đầu và cũng là lần cuối tôi được ông cho cái gì.
Ông mất đã mười lăm năm. Giờ tôi làm nghề nghe người khác kể chuyện. Hồi đầu, hễ người kia im là tôi vội hỏi câu tiếp. Vì tôi nghĩ im lặng là thất bại của cuộc trò chuyện. Tôi nối lời, lấp khoảng trống, rồi nghe lại băng và thất vọng vì toàn giọng của mình.
Có lần bí câu hỏi, tôi vô tình tạo ra một quãng im dài. Đúng lúc không chịu nổi sự ngượng ngập và định mở miệng, người kia khẽ bắt đầu một chuyện mà trước đó chưa hề nhắc tới. Lúc ấy trong tai tôi vang lại tiếng cuốc ngày nào.
Im lặng không phải là không làm gì. Ta có thể chỉnh tốc độ của mình theo tốc độ người kia. Ông đã không nói điều đó thành lời. Nếu nói ra, chắc tôi tưởng mình hiểu rồi và quên ngay. Mất tới mười lăm năm cũng vì tôi chậm hiểu, nhưng tôi nghĩ đó cũng là cách dạy rất ra ông.`,
    w: [['口数', 'くちかず', 'số lời nói'], ['鍬', 'くわ', 'cái cuốc'], ['畝', 'うね', 'luống đất'], ['黙々と', 'もくもくと', 'lặng lẽ, cặm cụi'], ['見よう見まね', 'みようみまね', 'bắt chước theo'], ['苗', 'なえ', 'cây giống'], ['言葉を継ぐ', 'ことばをつぐ', 'nói tiếp lời'], ['落胆', 'らくたん', 'thất vọng'], ['図らずも', 'はからずも', 'ngoài ý muốn, tình cờ'], ['よみがえる', 'よみがえる', 'sống lại, hiện về']]
  }]
});

L('n1-x10', {
  t: 'Đọc dài 10: câu hỏi của người ngoài nghề', m: 15,
  g: ['Đọc bài chủ trương về quan hệ giữa chuyên gia và người thường', 'Bắt được điều kiện mà tác giả gắn vào ý kiến'],
  k: [['tip', 'Đáp án đúng ở câu 主張 thường ôn hòa và có điều kiện. Phương án dùng <b>すべて、必ず、～だけ</b> thì kiểm tra lại xem bài có nói mạnh như thế không.']],
  q: [{ h: '次の文章を読んで、後の問いに対する答えとして最もよいものを一つ選びなさい。', p: `医療でも建築でも、専門家が素人に意見を求める機会が増えた。委員会には「市民代表」の席が用意され、説明会では質問の時間が設けられる。結構なことである。だが、その席に座ったことのある人なら、おそらく、ある種の空しさを味わったことがあるのではないか。何を言っても、「貴重なご意見をありがとうございます」と受け止められ、そして何も変わらない、あの感じである。
専門家を責めるのはたやすい。しかし、彼らの側にも言い分はある。素人の質問は、しばしば的を外れている。すでに解決済みの問題を蒸し返し、起こりそうもない危険を心配し、費用のことは考えない。それに一つ一つ付き合っていては、仕事が進まない。実際、知識の量だけを比べれば、素人が専門家に勝る点は一つもないのだ。
では、なぜ素人の声を聞かなければならないのか。「税金で行われるのだから」「使うのは市民だから」という説明は、間違ってはいないが、十分ではない。それでは、素人の声は、専門家が渋々払う手数料のようなものになってしまう。私は、もっと積極的な理由があると考えている。
専門家になるということは、問わなくてよいことを覚える過程でもある。初めは不思議に思えたことも、学ぶうちに「そういうものだ」と受け入れ、その上に次の知識を積み重ねていく。そうしなければ先へ進めないし、だからこそ、専門家は速く、正確に判断できる。しかし、土台に組み込まれた前提は、上に積まれた知識が増えるほど、見えにくくなる。素人の的外れな質問は、ときに、この見えなくなった土台に突き当たる。「そもそも、なぜ病院の廊下は、あんなに長いのですか」。そう聞かれて、設計者が、答えに詰まる。昔からそうだったから、という以外の理由が、すぐには見つからないのである。
もちろん、素人の質問のすべてに、そのような力があるわけではない。大半は、やはり的外れなのだろう。だが、どれが土台に届く質問なのかを、専門家があらかじめ選び分けることはできない。選ぶ基準そのものが、その土台の上に建っているからだ。だとすれば、非効率を承知の上で、いったんはすべてに耳を傾けるほかない。
一方、素人の側にも、求められることがある。知らないことを恥じて黙るのでもなく、知らないことを盾に取って相手を困らせるのでもなく、知らないからこそ見えるものを、丁寧に差し出すことだ。専門家の答えに納得したら、素直に引き下がる。納得できなければ、もう一度だけ尋ねてみる。両者の間に必要なのは、尊敬でも対抗でもなく、この「もう一度」に付き合う忍耐なのだと思う。`,
    q: [
      ['rclaim', '「ある種の空しさ」とあるが、どのようなことから感じるものか。', ['意見を言っても、丁寧に礼を言われるだけで、何にも反映されないこと', '専門家に比べて知識が足りず、質問の内容を理解してもらえないこと', '市民代表の席が少なく、発言する機会がほとんど与えられないこと', '専門家同士の議論が難しすぎて、最後までついていけないこと'], '何を言っても「貴重なご意見を…」と受け止められ、そして何も変わらない.'],
      ['rclaim', '筆者は、専門家になる過程をどのように説明しているか。', ['疑問に思わなくなった前提の上に、知識を積み重ねていく過程', '素人の的外れな質問に答えながら、判断の速さを身につけていく過程', '昔からの習慣を疑い、新しい土台を作り直していく過程', '費用や危険を考えずに、理想を追い求めていく過程'], '問わなくてよいことを覚える過程 / 「そういうものだ」と受け入れ、その上に次の知識を積み重ねていく.'],
      ['rclaim', '素人の質問をすべて聞くしかないのはなぜか。', ['どの質問が見えない前提を突くものか、専門家には前もって判断できないから', '素人の質問の大半が、専門家の気づかなかった問題を含んでいるから', '税金を使って行われる事業では、市民の声を聞くことが法律で義務とされているから', 'すべてに答えなければ、市民の信頼を得ることができないから'], '選ぶ基準そのものが、その土台の上に建っているからだ. 大半は的外れ loại phương án hai.'],
      ['rclaim', '専門家と素人の関係について、筆者が最も大切だと考えていることは何か。', ['納得できないときのもう一度の問いに、互いに辛抱強く付き合うこと', '素人が専門家を尊敬し、その判断に従うこと', '専門家と素人が、議論の前に対等な知識を持てるように努力すること', '素人が、知らないことを強みとして専門家に対抗すること'], '尊敬でも対抗でもなく、この「もう一度」に付き合う忍耐.']
    ],
    v: `Trong y tế hay kiến trúc, dịp chuyên gia hỏi ý kiến người ngoài nghề đã nhiều lên. Ủy ban có sẵn ghế "đại diện người dân", buổi giải thích có giờ đặt câu hỏi. Đó là điều tốt. Nhưng ai từng ngồi ghế ấy có lẽ đều nếm một nỗi trống rỗng nào đó: nói gì cũng được đón nhận bằng câu "xin cảm ơn ý kiến quý báu", rồi chẳng có gì thay đổi.
Trách chuyên gia thì dễ. Nhưng họ cũng có lý của họ. Câu hỏi của người ngoài nghề thường trật mục tiêu: lật lại vấn đề đã xong, lo mối nguy khó xảy ra, không nghĩ tới chi phí. Theo từng câu một thì việc không chạy. Quả thật nếu chỉ so lượng kiến thức, người ngoài nghề không hơn chuyên gia ở điểm nào.
Vậy vì sao phải nghe tiếng nói của họ? Lời giải thích "vì làm bằng tiền thuế", "vì người dùng là người dân" không sai nhưng chưa đủ. Như thế tiếng nói ấy thành ra khoản phí mà chuyên gia miễn cưỡng trả. Tôi nghĩ có một lý do tích cực hơn.
Trở thành chuyên gia cũng là quá trình học những điều không cần hỏi nữa. Điều ban đầu thấy lạ, học dần thì chấp nhận "nó là thế", rồi chồng kiến thức kế tiếp lên. Không vậy thì không tiến được, và chính nhờ thế chuyên gia phán đoán nhanh và đúng. Nhưng tiền đề đã nằm trong nền móng thì kiến thức chồng lên càng nhiều càng khó thấy. Câu hỏi trật mục tiêu của người ngoài nghề đôi khi đâm trúng nền móng không còn nhìn thấy ấy. "Mà sao hành lang bệnh viện lại dài thế?". Bị hỏi vậy, người thiết kế bí. Ngoài lý do "xưa nay vẫn thế", không tìm ngay được lý do nào.
Tất nhiên không phải câu hỏi nào của người ngoài nghề cũng có sức mạnh ấy. Phần lớn chắc vẫn là trật. Nhưng chuyên gia không thể chọn trước câu nào chạm tới nền móng. Vì chính tiêu chuẩn để chọn cũng dựng trên nền móng ấy. Nếu vậy thì đành chấp nhận kém hiệu quả mà lắng nghe tất cả một lượt.
Mặt khác, phía người ngoài nghề cũng có điều phải làm. Không phải xấu hổ vì không biết mà im, cũng không lấy cái không biết làm lá chắn để làm khó người ta, mà cẩn thận đưa ra điều thấy được chính nhờ không biết. Nghe chuyên gia trả lời mà thấy thỏa đáng thì vui vẻ lui. Chưa thỏa đáng thì hỏi thêm đúng một lần nữa. Tôi nghĩ điều cần giữa hai bên không phải kính trọng hay đối đầu, mà là sự kiên nhẫn đi cùng cái "một lần nữa" ấy.`,
    w: [['素人', 'しろうと', 'người ngoài nghề'], ['言い分', 'いいぶん', 'lý lẽ của mình'], ['的を外れる', 'まとをはずれる', 'trật mục tiêu, lạc đề'], ['蒸し返す', 'むしかえす', 'lật lại chuyện đã xong'], ['渋々', 'しぶしぶ', 'miễn cưỡng'], ['手数料', 'てすうりょう', 'phí dịch vụ'], ['土台', 'どだい', 'nền móng'], ['突き当たる', 'つきあたる', 'đâm vào, chạm phải'], ['盾に取る', 'たてにとる', 'lấy làm lá chắn'], ['忍耐', 'にんたい', 'sự kiên nhẫn']]
  }]
});

L('n1-x11', {
  t: 'Đọc dài 11: so sánh hai bài về bài tập về nhà', m: 13,
  g: ['Đọc hai bài A và B về việc bỏ bài tập về nhà', 'Trả lời câu "cả A và B đều" mà không bị đánh lừa bởi chi tiết của một bên'],
  k: [['tip', 'Với phương án <b>AもBも</b>, phải tìm được câu chứng minh ở <b>cả hai</b> bài. Chỉ thấy ở một bài thì loại.']],
  q: [{ h: '次のAとBの文章を読んで、後の問いに対する答えとして最もよいものを一つ選びなさい。', p: `<b>A</b>
宿題を廃止する中学校が現れ、話題になっている。全員に同じ量の問題を出しても、分かっている生徒には退屈な作業になり、分からない生徒は答えを写すだけになる。それなら、何を学ぶかを生徒自身に決めさせたほうがよい、というわけだ。考え方としてはうなずける。
しかし、私はこの動きに手放しでは賛成できない。自分で学ぶことを決められるのは、それができる環境にいる生徒だからである。家に静かに勉強できる場所があり、尋ねれば答えてくれる大人がいる生徒は、宿題がなくても困らない。だが、そうでない生徒にとって、宿題は、家で机に向かうための、数少ないきっかけだったのだ。なくすのであれば、放課後に教室を開放し、教員や大学生がそばにいるといった手当てが先に必要だろう。それなしに自由だけを与えれば、差は広がるばかりである。
<b>B</b>
宿題をなくせば学力が下がる、という心配の声は根強い。だが、出された物をこなす習慣が、本当に学力と呼べるのだろうか。私は長年、大学で新入生を教えてきたが、課題を出せばきちんと提出するのに、「気になることを調べてきなさい」と言うと、途方に暮れる学生が少なくない。何を、どこまでやればよいのか、だれかに決めてもらわなければ動けないのだ。
自分で計画を立てる力は、失敗しながらでなければ身につかない。試験の前に慌てたり、手を広げすぎて終わらなかったりする経験を、中学生のうちにしておくことには大きな意味がある。そのとき大人がすべきなのは、代わりに計画を立てることではなく、うまくいかなかった理由を一緒に考えることだ。宿題の廃止は、教える側が楽をするためのものではない。むしろ、一人一人に目を配る手間は増えるのである。`,
    q: [
      ['rinteg', '宿題の廃止について、AとBはどのような立場か。', ['Aは条件が整わないままの廃止に慎重で、Bは廃止に意義があるとしている。', 'Aは考え方そのものが誤りだとして反対し、Bは生徒の学力が下がると心配している。', 'AもBも、すぐに全国の学校で廃止するべきだとしている。', 'AもBも、宿題を続けたほうが生徒のためになるとしている。'], 'A: 考え方としてはうなずける。しかし手放しでは賛成できない. B: 大きな意味がある. 学力が下がる là lời người khác mà B phản bác.'],
      ['rinteg', '宿題の廃止によって起こることとして、Aが心配しているのは何か。', ['家庭の環境によって、生徒の間の差が大きくなること', '生徒が、試験の前に慌てるようになること', '分かっている生徒が、授業に退屈するようになること', '教員の仕事が増え、授業の準備ができなくなること'], '自由だけを与えれば、差は広がるばかりである. Chuyện cuống trước kỳ thi là của B, và B coi đó là có ích.'],
      ['rinteg', 'AとBに共通する考えはどれか。', ['宿題をなくす場合でも、大人の関わりは必要である。', '宿題は、答えを写すだけの無意味な作業である。', '生徒は、失敗を通じてしか計画を立てる力を身につけられない。', '放課後の教室を開放すれば、宿題は必要なくなる。'], 'A: 教員や大学生がそばにいる手当て. B: 一緒に考える / 一人一人に目を配る手間は増える. Các phương án khác chỉ có ở một bài.']
    ],
    v: `A. Có trường cấp hai bỏ bài tập về nhà và thành đề tài bàn tán. Ra cùng một lượng bài cho tất cả thì với em đã hiểu là việc nhàm chán, em chưa hiểu thì chỉ chép đáp án. Vậy để chính học sinh quyết học gì sẽ tốt hơn. Về cách nghĩ thì tôi gật đầu.
Nhưng tôi không thể tán thành hoàn toàn. Những em tự quyết được việc học là vì đang ở trong môi trường cho phép điều đó. Em nào nhà có chỗ học yên tĩnh, có người lớn hỏi là đáp thì không có bài tập cũng không sao. Còn với em không được như vậy, bài tập là một trong số ít cái cớ để ngồi vào bàn ở nhà. Nếu bỏ, trước hết cần có bù đắp, như mở lớp sau giờ học, có giáo viên hoặc sinh viên ở bên. Không có điều đó mà chỉ trao tự do thì khoảng cách chỉ càng rộng ra.
B. Tiếng lo ngại rằng bỏ bài tập thì học lực giảm vẫn dai dẳng. Nhưng thói quen làm cho xong thứ được giao có thật sự gọi là học lực? Tôi dạy sinh viên năm nhất nhiều năm, không ít em giao bài thì nộp đàng hoàng, nhưng bảo "hãy tìm hiểu điều em tò mò" thì lúng túng không biết làm sao. Không có ai quyết cho làm gì, tới đâu thì không nhúc nhích được.
Năng lực tự lập kế hoạch không thể có nếu không qua thất bại. Trải nghiệm cuống lên trước kỳ thi, hay ôm quá nhiều rồi làm không xong, có từ hồi cấp hai là rất có ý nghĩa. Lúc ấy việc người lớn nên làm không phải lập kế hoạch thay, mà cùng nghĩ xem vì sao chưa suôn sẻ. Bỏ bài tập không phải để phía dạy được nhàn. Trái lại, công để mắt tới từng em còn tăng lên.`,
    w: [['廃止', 'はいし', 'bãi bỏ'], ['うなずける', 'うなずける', 'có thể đồng tình'], ['手放しで', 'てばなしで', 'vô điều kiện, không dè dặt'], ['手当て', 'てあて', 'biện pháp bù đắp'], ['根強い', 'ねづよい', 'dai dẳng'], ['こなす', 'こなす', 'làm cho xong'], ['途方に暮れる', 'とほうにくれる', 'lúng túng, không biết làm sao'], ['手を広げる', 'てをひろげる', 'ôm thêm nhiều việc'], ['目を配る', 'めをくばる', 'để mắt tới'], ['手間', 'てま', 'công sức']]
  }]
});

L('n1-x12', {
  t: 'Đọc dài 12: viết khi máy viết được', m: 15,
  g: ['Đọc bài chủ trương trừu tượng khoảng 1.000 chữ đúng nhịp thi', 'Tự tóm bài thành một câu tiếng Nhật trước khi xem câu hỏi'],
  k: [['tip', 'Bài cuối trong chuỗi đọc dài: làm đúng 12 phút, không tra từ. Sau khi chấm, so tốc độ với bài 1.']],
  q: [{ h: '次の文章を読んで、後の問いに対する答えとして最もよいものを一つ選びなさい。', p: `文章を書く機械が、驚くほど自然な文を作るようになった。用件を数語入れれば、礼儀正しい手紙が出てくる。報告書も、挨拶文も、数秒である。では、人が苦労して文章を書く意味は、もうなくなったのだろうか。
この問いに、「機械の文章には心がない」と答える人がいる。気持ちは分かるが、私はこの答え方をあまり信用していない。心のこもらない文章など、人間も昔から山ほど書いてきた。決まり文句を並べただけの挨拶状に、機械の作ったものより多くの心が入っているとは言いにくい。それに、受け取った側に見分けがつかないのなら、心の有無を根拠にするのは、いささか心もとない。
私は、問いの立て方のほうに問題があるのだと思う。文章を書くことの意味を、出来上がった文章の側だけに求めるから、機械と比べて勝ち負けを論じることになる。だが、書いた経験のある人なら知っているはずだ。書くとは、すでに頭の中にあるものを紙に写す作業ではない。書き始めて初めて、自分が何も分かっていなかったことに気づく。「しかし」と書いてみたものの、その後に続ける言葉が見つからず、そもそも逆の話などしていなかったのだと知る。ふさわしい言葉を探しあぐね、三日後に、探していたのは言葉ではなく、自分の態度だったと思い当たる。文章とは、いわば、そうした行きつ戻りつの跡であり、読まれるのは跡のほうだが、書いた人を変えるのは、行きつ戻りつのほうなのである。
そう考えれば、何を機械に任せてよいかも、おのずと見えてくる。会議室の予約の連絡に、自分を変えるほどの苦労は要らない。任せて、浮いた時間を別のことに使えばよい。私も、そうしている。一方、自分が何を考えているのかをまだ知らないとき、つまり、本当に考えなければならないときに、出来上がった文章を先に受け取ってしまえば、私たちは、悩む前に答えを読むことになる。読めば、もっともだと思う。そして、それが初めから自分の考えであったかのように感じる。怖いのは、機械が人のように書くことではない。人が、自分の考えの出どころを問わなくなることである。
学校では、機械を使った作文をどう見破るかが議論されている。しかし、見破る技術を競う前に、なぜ書かせるのかを、教える側がもう一度言葉にする必要があるのではないか。提出された作文が目的なら、だれが書いても同じである。書いている間に起こることが目的なら、それを省いて損をするのは、ほかならぬ本人なのだ。そのことを納得させられないとしたら、問われているのは、機械の性能でも生徒の誠実さでもなく、私たちが書くことに与えてきた意味の貧しさのほうだろう。`,
    q: [
      ['rclaim', '「この答え方をあまり信用していない」のはなぜか。', ['人間の文章にも、心のこもっていないものは多くあるから', '機械の文章にも、書いた人の心が表れることがあるから', '機械の文章は、まだ人間の文章ほど自然ではないから', '受け取った人は、心の有無をすぐに見分けられるから'], '心のこもらない文章など、人間も昔から山ほど書いてきた. Người nhận 見分けがつかない, ngược với phương án cuối.'],
      ['rclaim', '筆者は、書くことの意味をどこに見いだしているか。', ['迷いながら書く間に、書く人自身が変わっていくところ', '頭の中の考えを、正確に紙に写し取ることができるところ', '出来上がった文章が、読む人の心を動かすところ', '機械には作れない、個性的な表現が生まれるところ'], '書いた人を変えるのは、行きつ戻りつのほう. 紙に写す作業ではない loại phương án hai.'],
      ['rclaim', '筆者が「怖い」と感じているのはどのようなことか。', ['与えられた文章を自分の考えだと思い込み、疑わなくなること', '機械が人間よりも優れた文章を書くようになること', '人が文章を書く苦労をしなくなり、浮いた時間を無駄に過ごすこと', '学校で、機械を使った作文を見破れなくなること'], '初めから自分の考えであったかのように感じる / 自分の考えの出どころを問わなくなること.'],
      ['rclaim', '学校での作文について、筆者が主張していることは何か。', ['作文を書かせる目的を、教える側が改めて明らかにするべきだ。', '機械の使用を見破る技術を、早く高めるべきだ。', '機械を使った作文も、出来が良ければ認めるべきだ。', '機械に頼らないように、生徒の誠実さを育てる教育に力を入れるべきだ。'], 'なぜ書かせるのかを、教える側がもう一度言葉にする必要がある. Câu cuối nói vấn đề không nằm ở máy hay sự trung thực của học sinh.']
    ],
    v: `Máy viết văn đã làm ra những câu tự nhiên đến ngạc nhiên. Nhập vài từ về nội dung là ra bức thư lịch sự. Báo cáo, lời chào mừng cũng chỉ vài giây. Vậy ý nghĩa của việc con người vất vả viết đã hết rồi sao?
Có người trả lời: "Văn của máy không có tấm lòng". Tôi hiểu tâm trạng đó, nhưng không mấy tin cách trả lời này. Văn không có tấm lòng thì con người xưa nay cũng viết cả núi. Khó mà nói bức thư chào hỏi chỉ xếp các câu sáo có nhiều tấm lòng hơn thứ do máy làm. Hơn nữa, nếu người nhận không phân biệt được thì lấy chuyện có hay không có tấm lòng làm căn cứ cũng hơi chông chênh.
Tôi nghĩ vấn đề nằm ở cách đặt câu hỏi. Vì chỉ tìm ý nghĩa của việc viết ở phía bài văn đã xong nên mới thành ra so với máy và bàn thắng thua. Nhưng ai từng viết hẳn biết: viết không phải là chép ra giấy thứ có sẵn trong đầu. Bắt đầu viết rồi mới nhận ra mình chẳng hiểu gì. Viết chữ "nhưng" xong lại không tìm được lời nối tiếp, mới biết vốn dĩ mình đâu có nói điều ngược lại. Loay hoay tìm từ thích hợp, ba ngày sau mới vỡ ra thứ mình tìm không phải là từ mà là thái độ của mình. Bài văn có thể nói là dấu vết của sự đi tới đi lui đó; thứ được đọc là dấu vết, nhưng thứ làm người viết thay đổi là việc đi tới đi lui.
Nghĩ vậy thì tự khắc thấy nên giao gì cho máy. Tin nhắn đặt phòng họp không cần nỗi vất vả đến mức thay đổi bản thân. Cứ giao, rồi dùng thời gian dôi ra cho việc khác. Tôi cũng làm vậy. Mặt khác, khi chưa biết mình đang nghĩ gì, tức là lúc thật sự phải nghĩ, mà nhận trước bài văn đã xong, ta sẽ đọc câu trả lời trước khi trăn trở. Đọc thì thấy có lý. Rồi cảm thấy như đó là ý của mình ngay từ đầu. Điều đáng sợ không phải máy viết như người. Mà là người không còn hỏi ý nghĩ của mình từ đâu ra.
Ở trường học, người ta đang bàn cách phát hiện bài văn viết bằng máy. Nhưng trước khi đua kỹ thuật phát hiện, chẳng phải phía dạy cần một lần nữa nói thành lời vì sao lại bắt viết sao? Nếu mục đích là bài văn nộp lên thì ai viết cũng như nhau. Nếu mục đích là điều xảy ra trong lúc viết thì người chịu thiệt khi bỏ qua nó không ai khác là chính người đó. Nếu không thuyết phục được điều ấy, thì cái đang bị chất vấn không phải tính năng của máy hay sự trung thực của học sinh, mà là sự nghèo nàn của ý nghĩa mà chúng ta đã gán cho việc viết.`,
    w: [['用件', 'ようけん', 'nội dung công việc'], ['決まり文句', 'きまりもんく', 'câu sáo'], ['いささか', 'いささか', 'hơi, có phần'], ['心もとない', 'こころもとない', 'chông chênh, không yên tâm'], ['探しあぐねる', 'さがしあぐねる', 'tìm mãi không ra'], ['行きつ戻りつ', 'ゆきつもどりつ', 'đi tới đi lui'], ['思い当たる', 'おもいあたる', 'chợt nhận ra'], ['もっとも', 'もっとも', 'có lý'], ['見破る', 'みやぶる', 'nhìn thấu, phát hiện'], ['ほかならぬ', 'ほかならぬ', 'không ai khác chính là']]
  }]
});
