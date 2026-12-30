# Đúng Tuyến – lộ trình học JLPT N1, PMP, Scrum, TOEIC

Web tĩnh (HTML/CSS/JS thuần) chạy trên **GitHub Pages**.

**Dùng ngay:** https://ducduongxuan.github.io/learn-web/

| Tuyến | Mục tiêu | Lịch đề xuất | Số bài |
|---|---|---|---|
| N – JLPT N1 | Đỗ kỳ tháng 7/2027 | Mỗi ngày 15 phút, 28/12/2026 – 30/06/2027 | 185 |
| P – PMP | Thi 12/06/2027 | T3, T5, T7 đến 20/3; sau đó T2, T4, T6 | 72 |
| S – Scrum (PSM I) | Thi 21/03/2027 | Mỗi thứ Hai một bộ 25 câu từ 4/1, xong ngày 5/3 | 10 bộ, 36 bài để tra |
| T – TOEIC L&R | 730+, thi 26/09/2027 | T3, T5 từ 23/3; từ 5/7 học 4 buổi/tuần | 72 |

## Cách hoạt động

- **Hôm nay**: bài cần học, thẻ và câu sai đến hạn, việc cần làm (đăng ký thi, thi thử…).
- **Lộ trình**: từng chặng, điều kiện qua chặng, danh sách bài, cấu trúc đề, nguồn đối chiếu.
- **Bài học**: mục tiêu → kiến thức → Giảng kỹ → Ý chính cần nhớ → câu hỏi có giải thích → ôn lại kiến thức cũ.
- Bài đọc, bài nghe và đề: **bản dịch tiếng Việt** hiện khi trả lời xong các câu của đoạn đó; Giảng kỹ và Ý chính hiện khi làm xong bài, để không lộ đáp án.
- **Sổ tay tóm tắt** (`#/so-tay`): ý chính của mọi bài, gom theo tuần hoặc chủ đề.
- **Tra từ**: chạm vào từ tiếng Nhật hoặc tiếng Anh trong bài để xem cách đọc, nghĩa, âm Hán Việt; hoặc bấm nút *Tra từ* (phím `/`) rồi gõ
  từ Nhật, Anh hay nghĩa Việt. Bấm *Lưu vào thẻ nhớ* để ôn lại. Khi đang làm đề bấm giờ thì tạm khóa.
- **Kho từ** (`#/kho/n1`, `#/kho/toeic`): từ vựng ngoài bài học, trang tự chia số từ mỗi ngày để xong trước ngày thi hai tuần.
- **Đề thi thử** ở trang lộ trình: 9 đề toàn câu mới (N1 4×69 câu, PMP 2×60, Scrum 2×80, TOEIC Reading 100). Điều kiện qua chặng tính theo lần làm đầu tiên.
- **Bộ luyện thêm** (`data/them`): câu mới, hiện đáp án ngay. N1 có 12 bài đọc dài và 8 bộ nghe dài, PMP 150 câu tiếng Anh khó, TOEIC 6 bài ba văn bản.
  Scrum học hẳn theo 10 bộ câu hỏi (250 câu), bài giảng chỉ để tra khi làm sai.
- **Được thi chưa?** ở trang lộ trình: các điều kiện vào phòng thi, có ô ghi điểm đề làm bên ngoài. Bên cạnh là bảng phần nào đã đủ, phần nào phải học thêm
  (`cover` và `ready` trong `data/tracks.js`).
- **Đề tuần** (Thứ Bảy) và các bài N1 bấm giờ từ tháng 5: đồng hồ chạy khi bấm *Bắt đầu*, đáp án chỉ hiện sau khi nộp. **Ôn tuần** (Chủ nhật) chọn câu theo lỗi của bạn.
- Bài chỉ được tính là xong khi đã trả lời hết câu hỏi. Dạng nào chưa đủ 5 câu thì ghi "chưa đủ dữ liệu".
- Câu sai quay lại sau 1, 3, 7 ngày; đúng ba lần liền mới ra khỏi sổ.

Tiến độ lưu trong trình duyệt (localStorage) của từng máy. Chuyển máy: *Cài đặt → Tải file sao lưu*, rồi *Nhập từ file*
ở máy kia. Trên iPhone nên *Chia sẻ → Thêm vào MH chính* vì Safari có thể xóa dữ liệu trang lâu không mở.

Phần nghe dùng giọng đọc có sẵn của thiết bị. Trên Windows nên mở bằng Edge.

## Chạy trên máy

Mở thẳng `index.html`, hoặc:

```powershell
python -m http.server 8080   # rồi mở http://localhost:8080
```

Xem thử một ngày khác: thêm `?ngay=2027-01-05` trước dấu `#`, ví dụ `index.html?ngay=2027-01-05#/`.

## Sửa hoặc thêm nội dung

Nội dung nằm trong `data/<tuyến>/*.js`. Sửa xong phải chạy lệnh dưới để kiểm tra và tạo lại `data/index.js`:

```powershell
node tools/build-index.mjs --stats
git add -A; git commit -m "Sửa nội dung"; git push
```

Sau khi push 1–2 phút, trang tự cập nhật.

```js
L('n1-01-1', {                       // n1-<tuần>-<thứ 1..7>; các tuyến khác: pmp-07, scrum-07, toeic-07
  t: 'Tiêu đề',
  mode: 'lesson',                    // mặc định; 'test' = chấm khi nộp; 'review' = ôn theo câu trả lời
  lim: 15, pick: 4,                  // chỉ cho test/review: số phút gợi ý, số câu lấy thêm từ bài cũ
  g: ['Mục tiêu 1', 'Mục tiêu 2'],
  k: [                               // khối kiến thức
    ['p', '…'], ['ul', ['…']], ['ol', ['…']], ['tip', '…'], ['trap', '…'], ['h', '…'],
    ['table', ['Cột 1', 'Cột 2'], [['…', '…']]], ['flow', ['Bước 1', 'Bước 2<small>ghi chú</small>']],
    ['cmp', ['Bên A', ['…']], ['Bên B', ['…']]], ['fig', '<svg…>', 'chú thích'],
    ['grid2', { x: 'trục ngang', y: 'trục dọc', c: [['trên trái', '…'], ['trên phải', '…'], ['dưới trái', '…'], ['dưới phải', '…']] }],
    ['words', [['từ', 'cách đọc', 'nghĩa', 'âm Hán Việt', 'ví dụ', 'dịch']]],              // thành thẻ nhớ
    ['gram', [['mẫu', 'nghĩa', 'cách nối', 'sắc thái', 'ví dụ', 'dịch']]],                  // thành thẻ nhớ
    ['terms', [['term', 'nghĩa', 'giải thích']]]                                           // thành thẻ nhớ
  ],
  q: [                               // đáp án ĐÚNG luôn viết đầu tiên, trang tự xáo trộn
    ['kanji', 'Câu hỏi', ['đúng', 'sai', 'sai', 'sai'], 'Giải thích'],
    ['sth', 'Câu nhiều đáp án', ['đúng 1', 'đúng 2', 'sai', 'sai'], 'Giải thích', { m: 2 }],
    ['sth', 'Câu đúng/sai', 'Đ', 'Giải thích'],                                            // 'Đ' 'S' hoặc 'T' 'F'
    ['star', 'đầu câu', ['mảnh 1', 'mảnh 2', 'mảnh 3', 'mảnh 4'], 'cuối câu', 2, 'Giải thích'],   // 2 = vị trí ★ (đếm từ 0)
    { h: 'tiêu đề', p: 'đoạn văn', q: [ /* các câu dùng chung đoạn */ ] },
    { n: 'lời dẫn và câu hỏi', s: 'F:…\nM:…', sp: 1, q: [ /* sp: lựa chọn chỉ đọc, không in */ ] }
  ]
});
```

Phần giảng thêm nằm trong `data/more/<tuyến>/<cùng tên file>.js`:

```js
M('n1-01-3', {
  s: [`Ý chính 1`, `Ý chính 2`],                          // bắt buộc, từ 2 ý
  x: [[`Tiêu đề đoạn giảng`, `đoạn 1`, `đoạn 2`]],       // Giảng kỹ
  v: [`Bản dịch đoạn thứ nhất`, null]                    // một mục cho mỗi đoạn văn/bài nghe trong q, đúng thứ tự; null = không dịch
});                                                      // bài nghe: giữ nhãn F: M: F2:… đúng lượt như bản gốc
```

Đề thi thử nằm trong `data/mock/<tuyến>.js`, mã `<tuyến>-t1`, `-t2`…, phải khai báo trong `mocks` của `data/tracks.js`. Mục `plan` (hiện chỉ N1) là thứ tự giải đề, trộn mã đề và mã việc cần làm; đề chính thức chỉ dẫn link tới jlpt.jp, không chép lại nội dung.
Câu “choose all that apply” viết `{ m: 3, all: 1 }`: trang không cho biết phải chọn mấy đáp án.

Bộ luyện thêm nằm trong `data/them/<tuyến>*.js`, mã `<tuyến>-x01`, `-x02`…, khai báo trong `sets` của `data/tracks.js` kèm ngày `d` và nhóm `g`. Đoạn văn, bài nghe phải có
bản dịch `v` viết ngay trong nhóm câu; `w: [['từ', 'cách đọc', 'nghĩa']]` là danh sách từ khó. Tuyến có `ref` (Scrum) thì lịch học chia theo `sets`, bài học không có ngày.

Kho từ `data/kho/<n1|toeic>.js` và từ điển `data/dict/<ja|en>.js`: mỗi dòng một từ, thứ tự cột ghi ở đầu file.
Thẻ của kho từ lưu theo vị trí dòng, nên chỉ thêm ở cuối, không xóa và không đổi thứ tự. Từ điển thì sửa tự do.

Mã dạng câu (`kanji`, `sth`, `pr6`…) khai báo trong `data/tracks.js`. Không đổi thứ tự câu trong bài đã đăng, vì tiến độ
của người học gắn với số thứ tự câu; thêm câu mới thì viết vào cuối.

## Nguồn và giới hạn

Câu hỏi tự soạn theo cấu trúc đề đã công bố, **không phải đề thi thật** và không đại diện cho tổ chức thi nào.
Từ điển và kho từ N1 do Gemini soạn, đã đối chiếu cách đọc bằng máy và rà tay các chỗ lệch; nghĩa vẫn có thể có chỗ chưa chuẩn.
Nguồn đối chiếu ghi ở cuối mỗi trang lộ trình. Lịch thi và lệ phí có thể đổi, hãy xem lại trang chính thức trước khi đăng ký.

## Cấu trúc

```
index.html             khung trang, thanh điều hướng
css/style.css          giao diện sáng/tối, ưu tiên điện thoại
js/store.js            ngày tháng, lưu tiến độ, lịch học, chọn câu ôn, thẻ nhớ
js/speech.js           đọc tiếng Nhật, tiếng Anh
js/quiz.js             vẽ kiến thức, vẽ và chấm câu hỏi
js/lookup.js           tra từ
js/app.js              các trang
data/tracks.js         4 lộ trình: mục tiêu, chặng, mốc việc, cấu trúc đề, nguồn
data/<tuyến>/*.js      nội dung bài
data/more/<tuyến>/*.js ý chính, giảng kỹ, bản dịch
data/them/*.js         bộ luyện thêm
data/mock/*.js         đề thi thử
data/kho/*.js          kho từ ngoài bài học
data/dict/*.js         từ điển tra nhanh
data/index.js          chỉ mục, tạo tự động
tools/build-index.mjs  kiểm tra nội dung và tạo chỉ mục
```
