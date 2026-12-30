/* Điều hướng và các trang. */
(function () {
  'use strict';
  const { LES, ORDER } = ST, { esc } = QZ, TIDS = ['n1', 'pmp', 'scrum', 'toeic'];
  const $ = (s, r = document) => r.querySelector(s), main = $('#main');
  let timer = null;

  window.toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 4200); };

  /* ---------- Mảnh dùng chung ---------- */
  const code = l => String(l.no).padStart(2, '0');
  const badge = (tid, no, cls = '') => `<span class="st ${cls}" style="--c:${TRACKS[tid].color}" aria-hidden="true"><i>${TRACKS[tid].code}</i>${no != null ? `<b>${no}</b>` : ''}</span>`;
  const href = l => `#/bai/${l.id}`;
  const kindOf = l => {
    if (l.mock) return 'Đề thi thử';
    if (l.set) return TRACKS[l.tr].ref ? 'Bộ câu hỏi' : 'Luyện thêm';
    if (l.tr !== 'n1') return l.mode === 'test' ? 'Kiểm tra' : l.mode === 'review' ? 'Ôn tập' : 'Bài học';
    return ['Từ vựng', 'Ngữ pháp', 'Đọc hiểu', 'Nghe hiểu', 'Từ vựng + ngữ pháp', 'Đề tổng hợp', 'Ôn tập tuần'][l.i % 7];
  };
  const stLabel = l => {
    const s = ST.status(l.id);
    if (s.s === 'done') return { c: s.weak ? 'weak' : 'done', x: s.n ? `Đúng ${s.k}/${s.n}` : 'Đã xong' };
    if (s.s === 'doing') return { c: 'doing', x: `Đang làm ${s.a}/${s.n}` };
    if (s.s === 'skip') return { c: 'skip', x: 'Đã bỏ qua' };
    return { c: 'new', x: '' };
  };
  const cta = l => ({ done: 'Xem lại', doing: 'Làm tiếp', skip: 'Mở bài', new: 'Bắt đầu' }[ST.status(l.id).s]);
  const doneCount = t => ST.LINE[t].filter(l => ST.isDone(l.id)).length, total = t => ST.LINE[t].length, unit = t => TRACKS[t].ref ? 'bộ' : 'bài';
  const left = d => { const n = D.diff(D.today(), d); return n > 0 ? `còn ${n} ngày` : n === 0 ? 'hôm nay' : 'đã qua'; };
  const wait = '<p class="loading">Đang tải…</p>';
  const fail = e => `<div class="card empty"><h2>Chưa mở được</h2><p>${esc(e.message)}</p><button class="btn" type="button" onclick="location.reload()">Tải lại trang</button></div>`;

  const row = l => {
    const s = stLabel(l), d = ST.dateOf(l.id);
    return `<li><a class="lrow" href="${href(l)}">${badge(l.tr, code(l), s.c)}<span class="lr-t"><b>${l.t}</b><small>${d ? `${D.DOW[D.dow(d)]} ${D.dm(d)} · ` : ''}${kindOf(l)}${s.x ? ` · ${s.x}` : ''}</small></span></a></li>`;
  };
  const ticket = l => `<article class="ticket" style="--c:${TRACKS[l.tr].color}">${badge(l.tr, code(l), 'big')}<div class="tk"><p class="tk-k">${TRACKS[l.tr].name} · ${kindOf(l)} · ${l.m} phút</p><h3>${l.t}</h3>${l.g ? `<p class="tk-g">${l.g}</p>` : ''}</div><div class="tk-a"><a class="btn" href="${href(l)}">${cta(l)}</a>${stLabel(l).x ? `<small>${stLabel(l).x}</small>` : ''}</div></article>`;

  /* ---------- Bản đồ tuyến ---------- */
  function routeMap() {
    const a = '2026-12-28', b = '2027-10-01', W = D.diff(a, b), x = d => Math.max(0, Math.min(100, D.diff(a, d) / W * 100));
    const months = []; for (let y = 2027, m = 1; m <= 9; m++) months.push([`${y}-0${m}-01`, `T${m}`]);
    const t = D.today(), inside = t >= a && t < b;
    const lanes = TIDS.map(id => {
      const T = TRACKS[id], sc = Object.values(ST.schedule(id)).filter(Boolean).sort(), s = sc[0], ex = ST.examOf(id), n = doneCount(id);
      const stops = T.phases.slice(1).map(p => `<i class="stop" style="left:${x(p.from)}%" title="${p.n}: từ ${D.dm(p.from)}"></i>`).join('');
      const w = x(ex) - x(s), dn = w * n / total(id);
      return `<a class="lane" href="#/lo-trinh/${id}" style="--c:${T.color}"><span class="ln-n">${badge(id)}<b>${T.name.replace(' (PSM I)', '')}</b></span><span class="rail"><span class="track" style="left:${x(s)}%;width:${w}%"></span><span class="run" style="left:${x(s)}%;width:${dn}%"></span><i class="stop first" style="left:${x(s)}%"></i>${stops}<span class="term" style="left:${x(ex)}%"><b>Thi ${D.dm(ex)}</b></span></span></a>`;
    }).join('');
    return `<div class="map"><div class="axis" aria-hidden="true">${months.map(([d, n]) => `<span style="left:${x(d)}%">${n}</span>`).join('')}</div><div class="lanes">${lanes}${inside ? `<div class="nowline" aria-hidden="true"><i style="left:${x(t)}%"><b>Hôm nay</b></i></div>` : ''}</div></div>`;
  }

  const todos = () => TIDS.flatMap(t => TRACKS[t].todos.map(x => ({ ...x, tr: t })));
  const mockTodos = () => TIDS.flatMap(t => ST.MOCKS[t].filter(l => l.ready && !ST.isDone(l.id)).map(l => ({ id: l.id, d: l.mock.d, tr: t, mock: l })));
  const todoItem = (x, showTr) => {
    if (x.mock) return `<li class="todo mk"><b class="${x.d < D.today() ? 'late' : ''}">${TRACKS[x.tr].name} · ${x.d < D.today() ? 'Quá hạn' : 'Ngày'} ${D.dm(x.d)}</b><a href="${href(x.mock)}">${x.mock.t}</a> <span class="muted">${x.mock.m} phút</span></li>`;
    const on = !!ST.s.todo[x.id], late = !on && x.d < D.today();
    return `<li class="todo ${on ? 'on' : ''}"><label><input type="checkbox" data-todo="${x.id}" ${on ? 'checked' : ''}><span><b class="${late ? 'late' : ''}">${showTr ? TRACKS[x.tr].name + ' · ' : ''}${late ? 'Quá hạn ' : 'Trước '}${D.dm(x.d)}</b>${x.x}${x.ls ? `<span class="files">${x.ls.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}</span>` : ''}${x.u ? ` <a href="${x.u}" ${x.u[0] === '#' ? '' : 'target="_blank" rel="noopener"'}>${x.ul}</a>` : ''}</span></label></li>`;
  };

  /* ---------- Hôm nay ---------- */
  function home() {
    const t = D.today(), L = ST.on(t), late = ST.overdue(), due = ST.dueCards(), wrong = ST.wrongList().filter(q => ST.s.ans[q].d <= t);
    const mins = L.filter(l => !ST.isDone(l.id)).reduce((a, l) => a + l.m, 0), all = L.length && L.every(l => ST.isDone(l.id));
    const start = '2026-12-28', before = t < start;
    let top;
    if (before) {
      top = `<div class="card start"><h2>Lịch học bắt đầu Thứ Hai 28/12/2026</h2><p>Ngày đầu có bài từ vựng N1, khoảng 15 phút. Muốn vào nhịp sớm thì học trước cũng được, kết quả vẫn được ghi lại.</p><p class="acts"><a class="btn" href="#/bai/n1-01-1">Học trước bài đầu tiên</a><a class="btn ghost" href="#/lo-trinh">Xem 4 lộ trình</a></p></div>`;
    } else if (!L.length) {
      const nx = TIDS.flatMap(id => ST.LINE[id].filter(l => ST.dateOf(l.id) > t).slice(0, 1)).sort((a, b) => ST.dateOf(a.id).localeCompare(ST.dateOf(b.id)))[0];
      top = `<div class="card start"><h2>Hôm nay không có bài mới</h2><p>${nx ? `Bài kế tiếp là ${TRACKS[nx.tr].name}, ${D.name(ST.dateOf(nx.id))} ${D.dm(ST.dateOf(nx.id))}.` : 'Bạn đã đi hết lịch học.'} Ngày trống hợp để ôn thẻ nhớ và sửa câu sai.</p><p class="acts"><a class="btn" href="#/on-tap">Mở phần ôn tập</a></p></div>`;
    } else top = L.map(ticket).join('');
    const soon = [...mockTodos().filter(x => x.d <= D.add(t, 7)), ...todos().filter(x => !ST.s.todo[x.id] && x.d <= D.add(before ? start : t, 21)).sort((a, b) => a.d.localeCompare(b.d))].slice(0, 4);
    const weak = weakest(3), kho = ['n1', 'toeic'].map(k => [k, khoPace(k)]).filter(([k, p]) => p.left && p.today < p.day && t >= p.from);

    main.innerHTML = `
      <header class="ph"><h1>${D.name(t)} ${D.dm(t)}</h1><p>${before ? `Còn ${D.diff(t, start)} ngày nữa là khởi hành.` : !L.length ? 'Ngày nghỉ của lịch.' : all ? 'Bạn đã làm xong các bài hôm nay.' : `${L.length} bài, còn khoảng ${mins} phút.`}</p></header>
      <section class="today">${top}</section>
      <section><div class="sh"><h2>Bản đồ 4 tuyến</h2><p>Phần tô đậm là số bài bạn đã làm xong.</p></div>${routeMap()}</section>
      <div class="cols">
        <section class="card"><h2>Ôn lại hôm nay</h2>
          ${due.length || wrong.length || kho.length ? `<ul class="plain">${kho.map(([k, p]) => `<li><a href="#/kho/${k}">${p.day - p.today} từ mới ${TRACKS[k].name}</a> <span class="muted">trong kho từ</span></li>`).join('')}${due.length ? `<li><a href="#/the">${due.length} thẻ nhớ đến hạn</a></li>` : ''}${wrong.length ? `<li><a href="#/luyen/sai">${wrong.length} câu sai cần làm lại</a></li>` : ''}</ul>` : '<p class="muted">Chưa có gì đến hạn. Thẻ nhớ và câu sai sẽ tự xuất hiện sau khi bạn làm bài.</p>'}
          ${weak.length ? `<h3>Dạng đang yếu</h3><ul class="plain">${weak.map(w => `<li><a href="#/luyen/${w.tag}">${TAGS[w.tag].n}</a> <span class="muted">đúng ${w.p}% trong ${w.n} câu</span></li>`).join('')}</ul>` : ''}
        </section>
        <section class="card"><h2>Việc cần làm</h2>${soon.length ? `<ul class="todos">${soon.map(x => todoItem(x, true)).join('')}</ul>` : '<p class="muted">Không có việc nào trong 3 tuần tới.</p>'}</section>
      </div>
      ${late.length ? `<section><div class="sh"><h2>Bài còn nợ (${late.length})</h2><p>Làm bù khi rảnh, hoặc bỏ qua để danh sách gọn lại.</p></div><ul class="lrows">${late.slice(0, 4).map(row).join('')}</ul>${late.length > 4 ? '<p class="acts"><a class="btn ghost" href="#/no">Xem tất cả bài nợ</a></p>' : ''}</section>` : ''}
      <section><div class="sh"><h2>Mục tiêu</h2></div><div class="goals">${TIDS.map(goalCard).join('')}</div></section>`;
  }
  function goalCard(id) {
    const T = TRACKS[id], n = doneCount(id), ex = ST.examOf(id);
    return `<a class="goal" href="#/lo-trinh/${id}" style="--c:${T.color}">${badge(id)}<h3>${T.goal}</h3><p>${D.dmy(ex)}, ${left(ex)}</p><span class="meter" role="img" aria-label="Đã xong ${n} trên ${total(id)} ${unit(id)}"><i style="width:${n / total(id) * 100}%"></i></span><small>${n}/${total(id)} ${unit(id)} · ${ST.ready(id).filter(x => x.ok).length}/${T.ready.c.length} điều kiện thi</small></a>`;
  }
  function weakest(k) {
    return Object.keys(TAGS).map(tag => ({ tag, ...ST.recent([tag]) })).filter(x => x.enough && x.p < 70).sort((a, b) => a.p - b.p).slice(0, k);
  }
  function debts() {
    const late = ST.overdue();
    main.innerHTML = `<nav class="crumb"><a href="#/">Hôm nay</a></nav><header class="ph"><h1>Bài còn nợ</h1><p>${late.length ? `${late.length} bài đã qua ngày mà chưa làm xong.` : 'Bạn không nợ bài nào.'}</p></header>${late.length ? `<ul class="lrows">${late.map(row).join('')}</ul><p class="acts"><button class="btn ghost" type="button" id="skipall">Bỏ qua tất cả bài nợ</button></p><p class="muted">Bài bỏ qua không được tính là đã học. Bạn vẫn mở lại được bất cứ lúc nào.</p>` : ''}`;
    const b = $('#skipall'); if (b) b.onclick = () => { if (!confirm(`Bỏ qua ${late.length} bài còn nợ?`)) return; late.forEach(l => { (ST.s.les[l.id] || (ST.s.les[l.id] = {})).sk = D.today(); }); ST.save(); debts(); };
  }

  /* ---------- Lộ trình ---------- */
  function tracks() {
    main.innerHTML = `<header class="ph"><h1>Bốn lộ trình</h1><p>N1 và PMP được ưu tiên: mỗi ngày thường có hai phần, khoảng 30–35 phút, trừ những ngày có đề thi thử. Scrum chỉ học một buổi mỗi tuần theo bộ câu hỏi; PMP thi trước N1 ba tuần.</p></header>${routeMap()}
      <div class="tl">${TIDS.map(id => { const T = TRACKS[id], n = doneCount(id), ex = ST.examOf(id); return `<article class="card tcard" style="--c:${T.color}"><header>${badge(id, null, 'big')}<div><h2>${T.goal}</h2><p>${T.target}</p></div></header><ol class="ph3">${T.phases.map(p => `<li><b>${p.n}</b><small>${D.dm(p.from)} – ${D.dm(p.to)}</small></li>`).join('')}</ol><footer><span>Thi ${D.dmy(ex)}, ${left(ex)} · ${n}/${total(id)} ${unit(id)}</span><a class="btn" href="#/lo-trinh/${id}">Xem chi tiết</a></footer></article>`; }).join('')}</div>
      <section class="card"><h2>Lịch trong tuần</h2><div class="scroll"><table class="wk"><thead><tr><th scope="col">Giai đoạn</th>${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>
      ${[['28/12 – 21/3', ['NS', 'NP', 'NN', 'NP', 'NP', 'NP', 'NN']], ['22/3 – 11/6', ['NP', 'NT', 'NP', 'NT', 'NP', 'NP', 'NN']], ['12/6 – 30/6', ['N', 'N', 'N', 'N', 'N', 'N', 'N']], ['5/7 – 25/9', ['T', 'T', 'T', 'T', '', 'T', '']]].map(([n, ds]) => `<tr><th scope="row">${n}</th>${ds.map(s => `<td>${[...s].map(c => { const id = TIDS.find(t => TRACKS[t].code === c); return `<span class="chip" style="--c:${TRACKS[id].color}" title="${TRACKS[id].name}">${c}</span>`; }).join('') || '<span class="muted">nghỉ</span>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="muted">N: JLPT N1 · P: PMP · S: Scrum · T: TOEIC. Hai chữ N là ngày có thêm bài đọc dài hoặc bài nghe dài. Phần luyện thêm không phải tuần nào cũng có, xem ngày cụ thể trong <a href="#/lich">Lịch</a>. Có thể đổi ngày học của PMP, Scrum, TOEIC trong <a href="#/cai-dat">Cài đặt</a>.</p></section>`;
  }
  /* ---------- Phần nào đã đủ, được thi chưa ---------- */
  const COV = { ok: 'Đủ', them: 'Cần thêm', ngoai: 'Phải học ngoài' };
  function coverBox(T) {
    return `<section class="card cover"><h2>Phần nào đã đủ, phần nào phải học thêm</h2><ul>${T.cover.map(([n, k, a, b]) => `<li class="${k}"><p><b>${n}</b><span class="tagc">${COV[k]}</span></p><p class="muted">Trên trang: ${a}</p><p>${k === 'ok' ? '' : '<b>Làm thêm:</b> '}${b}</p></li>`).join('')}</ul></section>`;
  }
  function readyBox(id) {
    const T = TRACKS[id], R = ST.ready(id), k = R.filter(x => x.ok).length, all = k === R.length;
    return `<section class="card ready" id="ready" style="--c:${T.color}"><h2>Được thi chưa?</h2><p class="verdict ${all ? 'yes' : ''}"><b>${all ? 'Đủ điều kiện, giữ lịch thi.' : `Chưa nên thi: đạt ${k}/${R.length} điều kiện.`}</b></p><p>${T.ready.p}</p><ul class="gates">${R.map((x, i) => `<li class="gate ${x.ok ? 'pass' : 'wait'}"><span>${x.c.over ? x.c.x.replace('#', x.need) : x.c.x}</span><small>${x.ok ? 'đạt, ' : ''}${x.now}</small>${x.c.id ? `<form class="rf" data-i="${i}"><label for="rf${i}">Ghi điểm</label><input id="rf${i}" name="d" type="number" inputmode="numeric" min="0" max="${x.c.max}" step="1" required placeholder="0–${x.c.max}"><button class="btn ghost" type="submit">Lưu</button></form>${x.all.length ? `<p class="rl muted">${x.all.slice(-5).map(([d, v]) => `${D.dm(d)}: ${v}`).join(' · ')} <button type="button" class="lnk" data-undo="${x.c.id}">Xóa lần cuối</button></p>` : ''}` : ''}</li>`).join('')}</ul><h3>Tới ngày mà chưa đạt thì sao?</h3><p>${T.ready.late}</p></section>`;
  }
  function wireReady(id) {
    const box = $('#ready'), C = TRACKS[id].ready.c, redraw = () => { box.outerHTML = readyBox(id); wireReady(id); };
    box.querySelectorAll('.rf').forEach(f => f.onsubmit = e => { e.preventDefault(); const c = C[+f.dataset.i], v = Math.round(+f.d.value); if (f.d.value === '' || !(v >= 0 && v <= c.max)) return; (Array.isArray(ST.s.ngoai[c.id]) ? ST.s.ngoai[c.id] : (ST.s.ngoai[c.id] = [])).push([D.today(), v]); ST.save(); redraw(); toast('Đã lưu điểm.'); });
    box.querySelectorAll('[data-undo]').forEach(b => b.onclick = () => { ST.s.ngoai[b.dataset.undo].pop(); ST.save(); redraw(); });
  }
  /* ---------- Lịch giải đề và quy đổi điểm ---------- */
  const PAPERS = [['Đề chính thức 2012', 45, 24, 36], ['Đề chính thức 2018', 45, 25, 37], ['Đề khác', 45, 25, 30]], PARTS = ['Từ vựng, ngữ pháp', 'Đọc hiểu', 'Nghe hiểu'];
  function planBox(id) {
    const T = TRACKS[id], td = Object.fromEntries(T.todos.map(x => [x.id, x]));
    const isDone = k => td[k] ? !!ST.s.todo[k] : ST.isDone(k), n = T.plan.filter(isDone).length;
    return `<section class="plan" id="plan" style="--c:${T.color}"><div class="sh"><h2>Lịch giải đề</h2><p>Đã làm ${n}/${T.plan.length} đề. Chữa xong đề này mới làm đề sau.</p></div>
      <ol class="papers">${T.plan.map(k => td[k] ? `<ul class="todos">${todoItem({ ...td[k], tr: id })}</ul>` : `<ul class="lrows">${row(LES[k])}</ul>`).map(h => `<li>${h}</li>`).join('')}</ol>
      <p class="muted">Đề, lời thoại và đáp án chính thức mở thẳng từ jlpt.jp. Băng nghe thì chưa tải được khi kiểm tra ngày 30/12/2026, vì <a href="https://www.jlpt.jp/samples/sampleindex.html" target="_blank" rel="noopener">trang đề mẫu</a> đang bảo trì. Nếu tới ngày làm vẫn chưa có băng, cứ làm phần đọc viết trước, phần nghe làm sau.</p>
      <div class="cols"><section class="card"><h3>Mỗi đề đi qua bốn bước</h3><ol class="steps"><li><b>Làm trọn, có bấm giờ.</b> Không tra từ, không dừng giữa chừng.</li><li><b>Chữa trong hai ngày sau.</b> Ghi lý do cho từng câu sai: thiếu từ, hiểu sai câu, mắc bẫy, hay hết giờ. Câu đoán mà đúng cũng tính là sai.</li><li><b>Vá hai dạng yếu nhất</b> cho đến đề kế tiếp, bằng phần Luyện theo dạng câu. Lưu từ mới vào thẻ nhớ.</li><li><b>Làm lại câu sai</b> đến khi hết sổ, rồi mới mở đề mới.</li></ol></section>
      <section class="card"><h3>Quy đổi ra thang 180</h3><form class="conv" id="conv"><label>Đề <select name="p">${PAPERS.map((p, i) => `<option value="${i}">${p[0]}</option>`).join('')}</select></label>${PARTS.map((n, i) => `<div class="cv"><span>${n}</span><input name="k${i}" type="number" inputmode="numeric" min="0" max="99" required aria-label="${n}: số câu đúng"><i>/</i><input name="n${i}" type="number" inputmode="numeric" min="1" max="99" value="${PAPERS[0][i + 1]}" required aria-label="${n}: tổng số câu"></div>`).join('')}<button class="btn" type="submit">Tính và lưu điểm</button></form><p id="cvout" role="status"></p><p class="muted">Nhập số câu đúng. Đây là ước tính theo tỷ lệ câu đúng; điểm thật được quy đổi theo độ khó nên có thể lệch.</p></section></div></section>`;
  }
  function wirePlan(id) {
    const f = $('#conv'); if (!f) return;
    f.p.onchange = () => [0, 1, 2].forEach(i => { f['n' + i].value = PAPERS[+f.p.value][i + 1]; });
    f.onsubmit = e => {
      e.preventDefault(); const k = [0, 1, 2].map(i => [+f['k' + i].value, +f['n' + i].value]), out = $('#cvout');
      if (k.some(([a, b]) => a > b)) { out.textContent = 'Số câu đúng không thể lớn hơn tổng số câu.'; return; }
      const s = k.map(([a, b]) => Math.round(a / b * 60)), sum = s.reduce((a, b) => a + b, 0), lo = Math.min(...s);
      [['n1-tong', sum], ['n1-thap', lo]].forEach(([c, v]) => (Array.isArray(ST.s.ngoai[c]) ? ST.s.ngoai[c] : (ST.s.ngoai[c] = [])).push([D.today(), v])); ST.save();
      out.innerHTML = `<b>Ước tính ${sum}/180</b> (${PARTS.map((n, i) => `${n.toLowerCase()} ${s[i]}`).join(', ')}). ${lo < 19 ? 'Có phần dưới 19 điểm: với kết quả này là trượt dù tổng cao, nên ưu tiên phần đó trước. ' : ''}${sum < 70 ? 'Nên nhắm kỳ 12/2027, còn kỳ 7/2027 để lấy kinh nghiệm.' : sum < 100 ? 'Chưa đủ điểm đỗ, vẫn còn cơ hội cho kỳ 7/2027 nếu mỗi đề sau đều tăng.' : sum < 125 ? 'Đã trong vùng đỗ nhưng chưa có điểm dư.' : 'Có điểm dư, giữ nhịp này.'} Đã lưu vào mục Được thi chưa.`;
      $('#ready').outerHTML = readyBox(id); wireReady(id);
    };
  }
  function gateLine(tid, phase, g) {
    const a = ST.gate(tid, phase, g);
    const st = !a.enough ? ['wait', g.mock ? 'chưa làm' : 'chưa đủ dữ liệu'] : a.p >= g.min ? ['pass', `hiện ${a.p}%, đạt`] : ['fail', `hiện ${a.p}%, chưa đạt`];
    return `<li class="gate ${st[0]}"><span>${g.x}</span><small>${st[1]}</small></li>`;
  }
  function track(id) {
    const T = TRACKS[id]; if (!T) return notFound();
    const ex = ST.examOf(id), nx = ST.nextOf(id), n = doneCount(id), t = D.today();
    let k = 0;
    const chs = T.chapters.map((c, ci) => {
      const ls = ORDER[id].slice(k, k += c.n), a = ST.dateOf(ls[0].id), b = ST.dateOf(ls[ls.length - 1].id), dn = ls.filter(l => ST.isDone(l.id)).length;
      return { c, ci, ls, a, b, dn, now: !!a && t >= a && t <= b };
    });
    const cur = chs.find(x => x.now) || chs.find(x => x.dn < x.ls.length) || chs[0];
    main.innerHTML = `<nav class="crumb"><a href="#/lo-trinh">Lộ trình</a></nav>
      <header class="thead" style="--c:${T.color}">${badge(id, null, 'big')}<div><h1>${T.goal}</h1><p>${T.target}</p></div></header>
      <div class="tsum" style="--c:${T.color}"><div><small>Ngày thi</small><b>${D.dmy(ex)}</b><span>${left(ex)}</span></div><div><small>Đã làm xong</small><b>${n}/${total(id)} ${unit(id)}</b><span class="meter" role="img" aria-label="${n} trên ${total(id)} ${unit(id)}"><i style="width:${n / total(id) * 100}%"></i></span></div>${nx ? `<div class="grow"><small>Bài tiếp theo</small><b>${nx.t}</b><a class="btn" href="${href(nx)}">${cta(nx)}</a></div>` : ''}</div>
      <p class="muted">${ex === T.exam ? T.examNote : 'Ngày thi do bạn tự đặt trong Cài đặt.'}</p>
      ${T.ref ? setBox(id) : ''}
      ${T.plan ? planBox(id) : ''}
      ${T.odds ? `<section class="card odds"><h2>Học theo lộ trình này thì đỗ được không?</h2><p>${T.odds.p}</p><div class="scroll"><table><thead><tr><th scope="col">Bạn đang ở mức</th><th scope="col">Chỉ học trên trang</th><th scope="col">Làm đủ cả phần bên dưới</th></tr></thead><tbody>${T.odds.r.map(([a, b, c]) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`).join('')}</tbody></table></div><h3>Việc quyết định kết quả</h3><ul class="dots">${T.odds.d.map(x => `<li>${x}</li>`).join('')}</ul><p class="muted">Các mức này là nhận định riêng khi rà soát khóa học ngày 30/12/2026, không phải thống kê từ người học thật. Không khóa học nào bảo đảm chắc chắn đỗ.</p></section>` : ''}
      ${coverBox(T)}
      ${readyBox(id)}
      ${T.rhythm ? `<section><h2>Nhịp trong tuần</h2><ol class="rhythm" style="--c:${T.color}">${T.rhythm.map(([d, x]) => `<li><small>${d}</small><b>${x}</b></li>`).join('')}</ol></section>` : ''}
      <section><h2>Các chặng và điều kiện qua chặng</h2><div class="phs">${T.phases.map((p, i) => `<article class="card phc" style="--c:${T.color}"><p class="ph-d">Chặng ${i + 1} · ${D.dm(p.from)} – ${D.dm(p.to)}</p><h3>${p.n}</h3><p>${p.goal}</p><ul class="gates">${p.gates.map(g => gateLine(id, i, g)).join('')}</ul></article>`).join('')}</div><p class="muted">Tỷ lệ chỉ tính câu của đúng chặng đó, ở lần trả lời đầu tiên. Làm lại đến khi thuộc không làm tăng con số này.</p></section>
      ${T.ref ? '' : setBox(id)}
      ${T.plan ? '' : mockBox(id)}
      <section><h2>${T.ref ? 'Bài giảng để tra khi làm sai' : `Bài học theo ${T.weekly ? 'tuần' : 'chủ đề'}`}</h2>${T.ref ? `<p class="muted">${T.ref}</p>` : ''}<p class="acts"><a class="btn ghost" href="#/so-tay/${id}">Đọc sổ tay tóm tắt ý chính</a></p><div class="line" style="--c:${T.color}">${chs.map(x => `<details class="chap ${x.dn === x.ls.length ? 'full' : ''}" ${x === cur ? 'open' : ''}><summary><i class="dot"></i><span><b>${T.weekly ? `Tuần ${x.ci + 1}: ` : ''}${x.c.t}</b><small>${x.a ? `${D.dm(x.a)} – ${D.dm(x.b)} · ` : ''}${x.dn}/${x.ls.length} bài${x.now ? ' · đang ở đây' : ''}</small></span></summary><ul class="lrows">${x.ls.map(row).join('')}</ul></details>`).join('')}<p class="endst"><i class="dot sq"></i><b>Thi ${D.dmy(ex)}</b></p></div></section>
      <div class="cols"><section class="card"><h2>Việc cần làm ngoài bài học</h2><ul class="todos">${T.todos.filter(x => !(T.plan || []).includes(x.id)).map(x => todoItem({ ...x, tr: id })).join('')}</ul></section>
      <section class="card"><h2>Kỳ thi gồm những gì</h2><dl class="facts">${T.facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section></div>
      <section class="src"><h2>Nguồn và lưu ý</h2><p>${T.note}</p><ul>${T.sources.map(([a, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${a}</a></li>`).join('')}</ul></section>`;
    wireReady(id); wirePlan(id);
  }

  /* ---------- Bộ luyện thêm ---------- */
  function setBox(id) {
    const T = TRACKS[id], ls = ST.SETS[id].filter(l => l.ready); if (!ls.length) return '';
    const n = ls.reduce((a, l) => a + l.q.length, 0), gs = [...new Set(ls.map(l => l.set.g || ''))];
    return `<section id="sets"><div class="sh"><h2>${T.setsName} (${n} câu)</h2><p>${T.setsNote}</p></div>${gs.map(g => `${g ? `<h3>${g}</h3>` : ''}<ul class="lrows">${ls.filter(l => (l.set.g || '') === g).map(row).join('')}</ul>`).join('')}</section>`;
  }

  /* ---------- Đề thi thử ---------- */
  function mockBox(id) {
    const ms = ST.MOCKS[id].filter(l => l.ready); if (!ms.length) return '';
    return `<section><div class="sh"><h2>Đề thi thử trên trang</h2><p>Toàn câu mới, không lấy lại câu trong bài học. Kết quả lần làm đầu tiên mới phản ánh đúng sức mình, nên hãy làm liền một mạch đúng ngày.</p></div><ul class="lrows">${ms.map(row).join('')}</ul></section>`;
  }

  /* ---------- Kho từ ---------- */
  const KHO = {}; window.K = (id, a) => { KHO[id] = a; };
  const khoLoad = id => KHO[id] ? Promise.resolve(KHO[id]) : QZ.loadFile('kho/' + id).then(() => KHO[id]);
  /* Số từ mỗi ngày để xong trước ngày thi hai tuần */
  function khoPace(id) {
    const n = ST.deckSize(id), seen = ST.deckSeen(id), got = ST.deckToday(id), t = D.today(), T = TRACKS[id], from = T.start || T.seg[0][0], a = t > from ? t : from;
    const days = Math.max(1, D.diff(a, ST.examOf(id)) - 14), left = n - seen;
    return { n, seen, left, today: got, from, day: Math.min(30, Math.max(5, Math.ceil((left + got) / days))) };
  }
  const khoRow = (id, r) => id === 'n1'
    ? { w: r[0], y: r[1], m: r[2], h: r[3], ex: r[4], ev: r[5], lang: 'ja-JP', sub: `<span lang="ja">${r[1]}</span>` }
    : { w: r[0], y: r[1], m: r[3], h: r[2], ex: r[4], ev: r[5], lang: 'en-US', sub: `<span>/${r[1]}/</span>` };
  async function kho(id) {
    if (!ST.deckSize(id)) return notFound();
    main.innerHTML = wait; const all = await khoLoad(id); if (location.hash !== `#/kho/${id}`) return;
    const p = khoPace(id), need = p.today < p.day ? p.day - p.today : Math.min(10, p.day), now = all.slice(p.seen, p.seen + need), lg = id === 'n1' ? 'ja' : 'en';
    main.innerHTML = `<nav class="crumb"><a href="#/on-tap">Ôn tập</a></nav><header class="ph"><h1>Kho từ ${TRACKS[id].name}</h1><p>Đã học ${p.seen}/${p.n} từ. Mỗi ngày ${p.day} từ thì xong trước ngày thi hai tuần.</p></header>
      <span class="meter" role="img" aria-label="Đã học ${p.seen} trên ${p.n} từ" style="--c:${TRACKS[id].color}"><i style="width:${p.seen / p.n * 100}%"></i></span>
      ${now.length ? `<section><div class="sh"><h2>${p.today < p.day ? `${now.length} từ mới hôm nay` : 'Đã đủ từ mới hôm nay, học thêm nếu còn sức'}</h2><p>Đọc to từng từ và câu ví dụ. Từ nào đã chắc thì đánh dấu Đã biết để thẻ lâu mới quay lại.</p></div><div class="words">${now.map((r, i) => { const x = khoRow(id, r); return `<article class="word"><div class="w-a"><b lang="${lg}">${x.w}</b>${x.y && x.y !== x.w ? x.sub : ''}${QZ.spk(x.w, x.lang)}</div><div class="w-b"><p class="w-vi">${x.m}${x.h ? ` <i>${x.h}</i>` : ''}</p><p lang="${lg}" class="w-ex">${x.ex} ${QZ.spk(x.ex, x.lang)}</p><p class="w-ev">${x.ev}</p><label class="known"><input type="checkbox" data-i="${p.seen + i}">Đã biết</label></div></article>`; }).join('')}</div><p class="acts"><button class="btn" type="button" id="take">Đưa ${now.length} từ này vào thẻ nhớ</button></p></section>` : '<p class="card muted">Bạn đã học hết kho từ. Các thẻ sẽ tiếp tục quay lại để ôn.</p>'}`;
    const b = $('#take'); if (b) b.onclick = () => { main.querySelectorAll('.known input').forEach(c => ST.deckAdd(id, +c.dataset.i, c.checked)); toast('Đã lưu. Thẻ mới đến hạn ôn từ ngày mai.'); scrollTo(0, 0); kho(id); };
  }

  /* ---------- Từ đã lưu khi tra ---------- */
  function savedWords() {
    const ks = Object.keys(ST.s.saved).sort((a, b) => ST.s.saved[b].t.localeCompare(ST.s.saved[a].t));
    main.innerHTML = `<nav class="crumb"><a href="#/on-tap">Ôn tập</a></nav><header class="ph"><h1>Từ đã lưu</h1><p>${ks.length ? `${ks.length} từ bạn lưu khi tra. Chúng cũng nằm trong bộ thẻ nhớ.` : 'Chưa có từ nào. Chạm vào một từ trong bài rồi bấm Lưu vào thẻ nhớ.'}</p></header>${ks.length ? `<ul class="saved">${ks.map(k => { const v = ST.s.saved[k], ja = k.startsWith('ja:'); return `<li><span><b lang="${ja ? 'ja' : 'en'}">${esc(v.w)}</b> <small>${esc(v.y || '')}</small>${QZ.spk(v.w, ja ? 'ja-JP' : 'en-US')}</span><span>${esc(v.m)}</span><button type="button" class="btn ghost" data-k="${esc(k)}" aria-label="Bỏ từ ${esc(v.w)}">Bỏ</button></li>`; }).join('')}</ul>` : ''}`;
    main.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { ST.dropWord(b.dataset.k); savedWords(); });
  }

  /* ---------- Sổ tay tóm tắt ---------- */
  async function digest(id) {
    const T = TRACKS[id];
    if (!T) { main.innerHTML = `<header class="ph"><h1>Sổ tay tóm tắt</h1><p>Ý chính của từng bài, gom theo tuần hoặc chủ đề. Dùng để đọc lướt trước giờ học và những ngày sát kỳ thi.</p></header><ul class="lrows">${TIDS.map(t => `<li><a class="lrow" href="#/so-tay/${t}">${badge(t)}<span class="lr-t"><b>${TRACKS[t].name}</b><small>${TRACKS[t].count} bài</small></span></a></li>`).join('')}</ul>`; return; }
    main.innerHTML = wait;
    await Promise.all([...new Set(ORDER[id].map(l => l.f))].map(f => QZ.load(ORDER[id].find(l => l.f === f).id)));
    if (location.hash !== `#/so-tay/${id}`) return;
    let k = 0, nx = ORDER[id].find(l => !ST.isDone(l.id));
    main.innerHTML = `<nav class="crumb"><a href="#/so-tay">Sổ tay</a><a href="#/lo-trinh/${id}">${T.name}</a></nav><header class="ph"><h1>Sổ tay ${T.name}</h1><p>Bấm vào tên bài để mở phần giảng kỹ và câu hỏi.</p></header>
      <div class="digest" style="--c:${T.color}">${T.chapters.map((c, ci) => { const ls = ORDER[id].slice(k, k += c.n), on = nx ? ls.includes(nx) : !ci; return `<details class="card" ${on ? 'open' : ''}><summary>${T.weekly ? `Tuần ${ci + 1}: ` : ''}${c.t}</summary>${ls.map(l => { const s = QZ.more(l.id).s; return s ? `<section><h3><a href="${href(l)}">${l.t}</a></h3><ul>${s.map(x => `<li>${x}</li>`).join('')}</ul></section>` : ''; }).join('')}</details>`; }).join('')}</div>`;
  }

  /* ---------- Lịch tháng ---------- */
  let calM = null, calD = null;
  function calendar() {
    const t = D.today(); if (!calM) calM = (t < '2026-12-28' ? '2026-12-28' : t).slice(0, 7);
    if (!calD || calD.slice(0, 7) !== calM) calD = t.slice(0, 7) === calM ? t : `${calM}-01`;
    const first = `${calM}-01`, st = D.add(first, 1 - D.dow(first)), exams = {};
    TIDS.forEach(id => { (exams[ST.examOf(id)] = exams[ST.examOf(id)] || []).push(id); });
    let cells = '';
    for (let i = 0; i < 42; i++) {
      const d = D.add(st, i); if (i % 7 === 0 && i > 27 && d.slice(0, 7) > calM) break;
      const out = d.slice(0, 7) !== calM, ls = out ? [] : ST.on(d), ex = out ? [] : exams[d] || [];
      cells += `<button type="button" class="cell ${out ? 'out' : ''} ${d === t ? 'now' : ''} ${d === calD ? 'sel' : ''}" data-d="${d}" ${out ? 'disabled' : ''} aria-label="${D.name(d)} ${D.dm(d)}: ${ls.length} bài${ex.length ? ', ngày thi ' + ex.map(e => TRACKS[e].name).join(', ') : ''}"><span>${+d.slice(8)}</span><span class="cc">${ex.map(e => `<i class="chip ex" style="--c:${TRACKS[e].color}">Thi</i>`).join('')}${ls.map(l => `<i class="chip ${ST.isDone(l.id) ? '' : 'hol'}" style="--c:${TRACKS[l.tr].color}">${TRACKS[l.tr].code}</i>`).join('')}</span></button>`;
    }
    const ls = ST.on(calD), ex = exams[calD] || [], [y, m] = calM.split('-').map(Number);
    main.innerHTML = `<header class="ph calh"><h1>Tháng ${m}/${y}</h1><p><button class="btn ghost" type="button" data-m="-1" aria-label="Tháng trước">←</button><button class="btn ghost" type="button" data-m="0">Hôm nay</button><button class="btn ghost" type="button" data-m="1" aria-label="Tháng sau">→</button></p></header>
      <div class="cal"><div class="cdow" aria-hidden="true">${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(x => `<span>${x}</span>`).join('')}</div><div class="cgrid">${cells}</div></div>
      <p class="legend">${TIDS.map(id => `<span><i class="chip" style="--c:${TRACKS[id].color}">${TRACKS[id].code}</i>${TRACKS[id].name}</span>`).join('')}<span><i class="chip hol" style="--c:var(--mut)">·</i>chưa làm</span></p>
      <section><h2>${D.name(calD)} ${D.dm(calD)}</h2>${ex.map(e => `<p class="card">Ngày thi ${TRACKS[e].name}</p>`).join('')}${ls.length ? `<ul class="lrows">${ls.map(row).join('')}</ul>` : ex.length ? '' : '<p class="muted">Không có bài.</p>'}</section>`;
    main.onclick = e => {
      const c = e.target.closest('[data-d]'), b = e.target.closest('[data-m]');
      if (c) { calD = c.dataset.d; calendar(); const x = $(`[data-d="${calD}"]`); x && x.focus({ preventScroll: true }); }
      if (b) { const k = +b.dataset.m; if (!k) { calM = null; calD = null; } else { const dt = new Date(y, m - 1 + k, 1, 12); calM = D.iso(dt).slice(0, 7); } calendar(); }
    };
  }

  /* ---------- Ôn tập ---------- */
  function review() {
    const due = ST.dueCards(), total = Object.keys(ST.s.cards).length, wrong = ST.wrongList(), now = wrong.filter(q => ST.s.ans[q].d <= D.today());
    const has = id => Object.keys(TAGS).filter(t => TAGS[t].t === id && (ORDER[id].some(l => l.q.includes(t) && (ST.isDone(l.id) || (ST.dateOf(l.id) || '9') <= D.today())) || ST.SETS[id].some(l => l.q.includes(t) && ST.isDone(l.id))));
    main.innerHTML = `<header class="ph"><h1>Ôn tập</h1><p>Câu sai quay lại sau 1, 3 rồi 7 ngày. Đúng ba lần liền thì ra khỏi sổ.</p><p class="acts"><a class="btn ghost" href="#/so-tay">Mở sổ tay tóm tắt</a></p></header>
      <div class="cols"><section class="card"><h2>Thẻ nhớ</h2><p>${total ? `${due.length} thẻ đến hạn trong tổng số ${total} thẻ.` : 'Làm xong một bài có từ mới, thẻ của bài đó sẽ vào đây từ hôm sau.'}</p>${due.length ? '<a class="btn" href="#/the">Ôn thẻ</a>' : ''}</section>
      <section class="card"><h2>Sổ câu sai</h2><p>${wrong.length ? `${wrong.length} câu trong sổ, ${now.length} câu đến hạn làm lại.` : 'Chưa có câu sai nào được ghi.'}</p>${wrong.length ? '<a class="btn" href="#/luyen/sai">Làm lại câu sai</a>' : ''}</section></div>
      <div class="cols"><section class="card"><h2>Kho từ</h2><p>Từ vựng ngoài bài học, mỗi ngày một ít.</p><ul class="plain">${['n1', 'toeic'].filter(k => ST.deckSize(k)).map(k => { const p = khoPace(k); return `<li><a href="#/kho/${k}">${TRACKS[k].name}</a> <span class="muted">${p.seen}/${p.n} từ, mỗi ngày ${p.day} từ</span></li>`; }).join('')}</ul></section>
      <section class="card"><h2>Từ đã lưu</h2><p>${Object.keys(ST.s.saved).length ? `${Object.keys(ST.s.saved).length} từ bạn lưu khi tra.` : 'Trong bài học, chạm vào từ tiếng Nhật hoặc tiếng Anh để xem nghĩa rồi lưu lại.'}</p><a class="btn ghost" href="#/tu-da-luu">Mở danh sách</a></section></div>
      <section><h2>Luyện theo dạng câu</h2><p class="muted">Mỗi lượt 6 câu, lấy từ những bài đã đến lịch.</p>${TIDS.map(id => { const ts = has(id); return ts.length ? `<h3 class="tgh">${badge(id)}${TRACKS[id].name}</h3><ul class="tags">${ts.map(t => { const a = ST.recent([t]); return `<li><a href="#/luyen/${t}"><b>${TAGS[t].n}</b><small>${TAGS[t].d}</small><span>${a.enough ? `${a.p}%` : a.n ? `${a.n} câu` : 'chưa làm'}</span></a></li>`; }).join('')}</ul>` : ''; }).join('') || '<p class="card muted">Các dạng câu sẽ mở dần theo lịch học, bắt đầu từ 28/12.</p>'}</section>`;
  }

  async function practice(tag) {
    const isW = tag === 'sai'; if (!isW && !TAGS[tag]) return notFound();
    main.innerHTML = wait;
    let ids;
    if (isW) { const w = ST.wrongList(), t = D.today(); ids = w.sort((a, b) => ST.s.ans[a].d.localeCompare(ST.s.ans[b].d)).filter((q, i, a) => ST.s.ans[q].d <= t || a.every(x => ST.s.ans[x].d > t)).slice(0, 8); }
    else ids = ST.pick({ tr: TAGS[tag].t, n: 6, tags: [tag], seed: tag + Date.now() });
    const items = await QZ.fetchItems(ids);
    const name = isW ? 'Làm lại câu sai' : TAGS[tag].n;
    main.innerHTML = `<nav class="crumb"><a href="#/on-tap">Ôn tập</a></nav><header class="ph"><h1>${name}</h1><p>${isW ? 'Các câu đến hạn, câu cũ nhất trước.' : TAGS[tag].d}</p></header>${items.length ? '<div id="qs"></div><div id="res"></div>' : '<p class="card muted">Chưa có câu nào phù hợp để luyện. Hãy làm thêm bài mới rồi quay lại.</p>'}`;
    if (!items.length) return;
    let n = 0, k = 0;
    const Q = QZ.mount($('#qs'), items, { mode: 'learn', onAnswer(it, sel, peek) {
      const ok = sel.length === it.c.length && it.c.every(x => sel.includes(x)); n++; if (ok) k++;
      if (!peek) ST.record(it.id, ok, it.tag);
      if (n === items.length) $('#res').innerHTML = `<div class="card result"><h2>Đúng ${k}/${n} câu</h2><p class="acts"><button class="btn" type="button" id="more">Luyện tiếp</button><a class="btn ghost" href="#/on-tap">Về phần ôn tập</a></p></div>`, $('#more').onclick = () => { scrollTo(0, 0); practice(tag); };
    } });
  }

  /* Dựng thẻ từ mã thẻ: thẻ của bài, của kho từ, hoặc từ tự lưu */
  async function cardOf(k) {
    const j = k.indexOf('#'), a = k.slice(0, j), b = k.slice(j + 1);
    if (a === 'tu') { const v = ST.s.saved[b], ja = b.startsWith('ja:'); return v && { from: 'Từ đã lưu', color: 'var(--btn)', c: { f: esc(v.w), lang: ja ? 'ja-JP' : 'en-US', say: v.w, b: `${v.y ? `<p class="c-y" ${ja ? 'lang="ja"' : ''}>${esc(v.y)}</p>` : ''}<p class="c-m">${esc(v.m)}${v.h ? ` <i>${esc(v.h)}</i>` : ''}</p>` } }; }
    if (a.startsWith('kho-')) { const id = a.slice(4), r = (await khoLoad(id))[+b]; if (!r) return null; const x = khoRow(id, r), lg = id === 'n1' ? 'ja' : 'en'; return { from: `Kho từ ${TRACKS[id].name}`, color: TRACKS[id].color, c: { f: x.w, lang: x.lang, say: x.w, b: `<p class="c-y">${x.sub}</p><p class="c-m">${x.m}${x.h ? ` <i>${x.h}</i>` : ''}</p><p lang="${lg}">${x.ex}</p><p class="c-s">${x.ev}</p>` } }; }
    const c = QZ.cardsOf(await QZ.load(a))[+b]; return c && { from: LES[a].t, color: TRACKS[LES[a].tr].color, c };
  }
  async function cards() {
    main.innerHTML = wait;
    let ids = ST.dueCards().slice(0, 15);
    const deck = [];
    for (const k of ids) { try { const c = await cardOf(k); if (c) deck.push({ k, ...c }); } catch (e) { /* bỏ qua */ } }
    let i = 0, ok = 0;
    const head = '<nav class="crumb"><a href="#/on-tap">Ôn tập</a></nav>';
    const show = open => {
      if (i >= deck.length) { const more = ST.dueCards().length; main.innerHTML = `${head}<div class="card result"><h1>${deck.length ? `Nhớ ${ok}/${deck.length} thẻ` : 'Không có thẻ nào đến hạn'}</h1><p>${deck.length ? 'Thẻ chưa nhớ sẽ quay lại vào ngày mai.' : 'Thẻ mới vào bộ sau khi bạn làm xong một bài có từ mới.'}</p><p class="acts">${more ? '<button class="btn" type="button" id="more">Ôn tiếp 15 thẻ</button>' : ''}<a class="btn ghost" href="#/">Về hôm nay</a></p></div>`; const m = $('#more'); if (m) m.onclick = cards; return; }
      const { c, k, from, color } = deck[i], ja = c.lang === 'ja-JP';
      main.innerHTML = `${head}<div class="fc"><p class="muted">Thẻ ${i + 1}/${deck.length} · ${from}</p><div class="fcard" style="--c:${color}"><p class="fc-f" lang="${ja ? 'ja' : 'en'}">${c.f} ${QZ.spk(c.say, c.lang)}</p>${open ? `<div class="fc-b">${c.b}</div>` : ''}</div><p class="acts">${open ? '<button class="btn ghost" type="button" data-r="0">Chưa nhớ</button><button class="btn" type="button" data-r="1">Nhớ</button>' : '<button class="btn" type="button" data-r="x">Lật thẻ</button>'}</p></div>`;
      main.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { if (b.dataset.r === 'x') return show(true); const y = b.dataset.r === '1'; ST.rateCard(k, y); if (y) ok++; i++; show(false); });
      const f = $(open ? '[data-r="1"]' : '[data-r="x"]'); f && f.focus({ preventScroll: true });
    };
    show(false);
  }

  /* ---------- Tiến độ ---------- */
  function progress() {
    const t = D.today(), all = Object.keys(TAGS), w1 = ST.acc(all, D.add(t, -6), t), w0 = ST.acc(all, D.add(t, -13), D.add(t, -7));
    const days = Object.keys(ST.s.day).length, tot = ST.acc(all);
    main.innerHTML = `<header class="ph"><h1>Tiến độ</h1><p>Chỉ tính từ câu bạn đã trả lời. Dạng nào dưới 5 câu thì chưa kết luận.</p></header>
      <div class="tiles"><div class="card"><small>7 ngày qua</small><b>${w1.n} câu</b><span>${w1.n ? `đúng ${w1.p}%` : 'chưa làm câu nào'}</span></div><div class="card"><small>7 ngày trước đó</small><b>${w0.n} câu</b><span>${w0.n ? `đúng ${w0.p}%` : 'không có dữ liệu'}</span></div><div class="card"><small>Từ đầu đến nay</small><b>${tot.n} câu</b><span>${days} ngày có học</span></div></div>
      ${TIDS.map(id => { const T = TRACKS[id], n = doneCount(id), gs = [...new Set(all.filter(x => TAGS[x].t === id).map(x => TAGS[x].g))];
        return `<section class="card prog" style="--c:${T.color}"><header>${badge(id)}<h2>${T.name}</h2><span>${n}/${total(id)} ${unit(id)}</span></header>${gs.map(g => { const ts = all.filter(x => TAGS[x].t === id && TAGS[x].g === g), a = ST.recent(ts); return `<details><summary><span>${g}</span>${bar(a)}</summary><ul class="bars">${ts.map(x => `<li><span title="${TAGS[x].d}">${TAGS[x].n}</span>${bar(ST.recent([x]))}</li>`).join('')}</ul></details>`; }).join('')}</section>`; }).join('')}
      <section class="card"><h2>Sao lưu</h2><p>Tiến độ chỉ lưu trong trình duyệt của máy này. Muốn học tiếp ở máy khác, tải file ở đây rồi nhập ở máy kia trong Cài đặt.</p><p class="acts"><button class="btn" type="button" id="exp">Tải file sao lưu</button><a class="btn ghost" href="#/cai-dat">Mở Cài đặt</a></p></section>`;
    $('#exp').onclick = saveFile;
  }
  const bar = a => a.enough ? `<span class="bar" role="img" aria-label="Đúng ${a.p}% trong ${a.n} câu" title="Đúng ${a.k}/${a.n} câu"><i style="width:${a.p}%"></i></span><b>${a.p}%</b>` : `<span class="bar nil" title="${a.n} câu"></span><b class="muted">${a.n ? a.n + ' câu' : '–'}</b>`;
  function saveFile() {
    const u = URL.createObjectURL(new Blob([ST.exportText()], { type: 'application/json' })), a = document.createElement('a');
    a.href = u; a.download = `dung-tuyen-${D.today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000);
  }

  /* ---------- Cài đặt ---------- */
  function settings() {
    const c = ST.s.cfg, dn = ['', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
    const v = l => SAY.has(l) ? 'đã có' : 'chưa thấy trên máy này';
    const showV = () => { const e = $('#vs'); if (e) e.textContent = `Giọng tiếng Nhật: ${v('ja-JP')}. Giọng tiếng Anh: ${v('en-US')}.`; };
    main.innerHTML = `<header class="ph"><h1>Cài đặt</h1></header>
      ${ST.memoryOnly ? '<p class="card warn">Trình duyệt đang chặn lưu dữ liệu (có thể do chế độ ẩn danh). Tiến độ sẽ mất khi đóng trang.</p>' : ''}
      <section class="card"><h2>Giao diện và giọng đọc</h2><div class="form"><label>Nền <select id="th">${[['auto', 'Theo máy'], ['light', 'Sáng'], ['dark', 'Tối']].map(([a, b]) => `<option value="${a}" ${c.theme === a ? 'selected' : ''}>${b}</option>`).join('')}</select></label><label>Tốc độ đọc <select id="rt">${[0.8, 0.9, 1, 1.1, 1.2].map(x => `<option ${c.rate === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label><p><button type="button" class="btn ghost" data-t="ja">Thử tiếng Nhật</button> <button type="button" class="btn ghost" data-t="en">Thử tiếng Anh</button></p></div>
      <p class="muted"><span id="vs"></span> Trên Windows, Edge có sẵn giọng Nhật tự nhiên qua mạng; hoặc cài trong Cài đặt → Thời gian và ngôn ngữ → Giọng nói. iPhone và Android thường có sẵn.</p></section>
      ${['scrum', 'pmp', 'toeic'].map(id => { const T = TRACKS[id], k = c.tr[id], days = k ? k.days : [...new Set(T.seg.flatMap(s => s[2]))].sort(), from = k ? k.from : (T.seg[0][0] > D.today() ? T.seg[0][0] : D.today());
        return `<section class="card" style="--c:${T.color}"><h2 class="tgh">${badge(id)}Lịch ${T.name}</h2><p class="muted">${k ? 'Bạn đang dùng lịch riêng.' : `Đang dùng lịch đề xuất: ${T.seg.map(s => `${D.dm(s[0])} – ${D.dm(s[1])} (${s[2].map(x => dn[x]).join(', ')})`).join('; ')}.`} Chia lại lịch chỉ áp dụng cho bài chưa làm xong.</p><form class="form" data-tr="${id}"><label>Học từ ngày <input type="date" name="from" value="${from}" required></label><label>Ngày thi <input type="date" name="exam" value="${ST.examOf(id)}" required></label><fieldset><legend>Ngày học trong tuần</legend>${[1, 2, 3, 4, 5, 6, 7].map(x => `<label class="ck"><input type="checkbox" name="d" value="${x}" ${days.includes(x) ? 'checked' : ''}>${dn[x]}</label>`).join('')}</fieldset>${id === 'toeic' ? `<label>Điểm mục tiêu <select name="goal">${[600, 650, 700, 730, 800, 860, 900].map(x => `<option ${c.toeic === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>` : ''}<p class="acts"><button class="btn" type="submit">Chia lại lịch</button>${k ? '<button class="btn ghost" type="button" data-reset>Dùng lại lịch đề xuất</button>' : ''}</p></form></section>`; }).join('')}
      <section class="card"><h2>Sao lưu và chuyển máy</h2><p>Tiến độ nằm trong trình duyệt của máy này. Trên iPhone nên dùng Chia sẻ → Thêm vào MH chính, vì Safari có thể xóa dữ liệu trang lâu không mở.</p><p class="acts"><button class="btn" type="button" id="exp">Tải file sao lưu</button><label class="btn ghost">Nhập từ file<input type="file" id="imp" accept="application/json,.json" class="sr"></label></p><p class="acts"><button class="btn danger" type="button" id="wipe">Xóa toàn bộ tiến độ</button></p></section>`;
    showV(); addEventListener('voices', showV);
    $('#th').onchange = e => { c.theme = e.target.value; ST.save(); theme(); };
    $('#rt').onchange = e => { c.rate = +e.target.value; ST.save(); };
    main.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const ja = b.dataset.t === 'ja', r = SAY.play(ja ? [['F', 'おはようございます。'], ['M', '今日も一緒に頑張りましょう。']] : [['F', 'Good morning.'], ['M', 'Let us get started with today’s lesson.']], ja ? 'ja-JP' : 'en-US', c.rate); if (r !== 'ok') toast('Thiết bị chưa có giọng đọc này.'); });
    main.querySelectorAll('form[data-tr]').forEach(f => {
      f.onsubmit = e => {
        e.preventDefault(); const id = f.dataset.tr, fd = new FormData(f), from = fd.get('from'), exam = fd.get('exam'), days = fd.getAll('d').map(Number);
        if (exam <= from) return toast('Ngày thi phải sau ngày bắt đầu học.');
        const r = ST.replan(id, from, exam, days); if (!r.ok) return toast(r.msg);
        if (id === 'toeic') { c.toeic = +fd.get('goal'); applyGoal(); ST.save(); }
        settings(); toast(r.per > 1 ? `Đã chia lại. ${r.rest} bài trong ${r.days} ngày học, nên có ngày phải học ${Math.ceil(r.per)} bài.` : `Đã chia lại ${r.rest} bài vào ${r.days} ngày học.`);
      };
      const rs = f.querySelector('[data-reset]'); if (rs) rs.onclick = () => { ST.resetPlan(f.dataset.tr); settings(); toast('Đã quay về lịch đề xuất.'); };
    });
    $('#exp').onclick = saveFile;
    $('#imp').onchange = async e => { const f = e.target.files[0]; if (!f) return; const ok = confirm('Nhập file này sẽ thay toàn bộ tiến độ trên máy hiện tại. Tiếp tục?') && ST.importText(await f.text()); if (ok) { applyGoal(); theme(); settings(); toast('Đã nhập tiến độ.'); } else { e.target.value = ''; toast('Chưa nhập. File không đúng định dạng hoặc bạn đã hủy.'); } };
    $('#wipe').onclick = () => { if (confirm('Xóa toàn bộ câu trả lời, thẻ nhớ, từ đã lưu và lịch riêng trên máy này? Không khôi phục được nếu chưa sao lưu.')) { ST.wipe(); settings(); toast('Đã xóa tiến độ.'); } };
  }
  function applyGoal() { const T = TRACKS.toeic, g = ST.s.cfg.toeic || 730, d = ST.examOf('toeic'); T.goal = `Đạt ${g}+ TOEIC tháng ${+d.slice(5, 7)}/${d.slice(0, 4)}`; T.target = `Mục tiêu ${g} trên 990 điểm. Đổi điểm mục tiêu và ngày thi trong Cài đặt.`; }

  /* ---------- Bài học ---------- */
  async function lesson(id) {
    const l = LES[id]; if (!l) return notFound();
    const T = TRACKS[l.tr], d = ST.dateOf(id), mates = l.mock ? [] : l.set ? ST.SETS[l.tr] : ORDER[l.tr], prev = mates[l.i - 1], next = mates[l.i + 1];
    const sign = `<header class="sign" style="--c:${T.color}">${badge(l.tr, code(l), 'big')}<h1>${l.t}</h1><p>${T.name} · ${kindOf(l)}${d ? ` · ${D.name(d)} ${D.dm(d)}` : ''} · khoảng ${l.m} phút</p><nav aria-label="Bài liền kề" ${l.mock ? 'class="bare"' : ''}>${prev ? `<a href="${href(prev)}"><span>←</span><small>${prev.t}</small></a>` : '<span></span>'}${next ? `<a href="${href(next)}"><small>${next.t}</small><span>→</span></a>` : '<span></span>'}</nav></header>`;
    main.innerHTML = `<nav class="crumb"><a href="#/lo-trinh">Lộ trình</a><a href="#/lo-trinh/${l.tr}">${T.name}</a></nav>${sign}<div id="body">${wait}</div>`;
    let C; try { C = await QZ.load(id); } catch (e) { $('#body').innerHTML = l.ready ? fail(e) : '<p class="card muted">Nội dung bài này đang được soạn.</p>'; return; }
    if (location.hash !== `#/bai/${id}`) return;

    const E = ST.s.les[id] || (ST.s.les[id] = {}); E.a = E.a || {};
    const test = l.mode === 'test', own = QZ.build(id, C), rvN = l.set ? 0 : C.rv != null ? C.rv : l.mode === 'lesson' ? (l.tr === 'n1' ? 3 : 2) : 0;
    if (!E.rv || (!E.f && !Object.keys(E.a).length)) {           // chọn câu ôn một lần rồi giữ nguyên
      E.rv = l.mode === 'lesson' ? ST.pick({ tr: l.tr, n: rvN, before: l.i, seen: true, seed: id })
        : ST.pick({ tr: l.tr, n: (C.pick || 0), before: l.i, week: l, seed: id });
    }
    const extra = await QZ.fetchItems(E.rv);
    E.rv = extra.map(x => x.id);
    if (location.hash !== `#/bai/${id}`) return;
    const know = QZ.blocks(C.k, T.lang), mixed = l.mode !== 'lesson', items = mixed ? [...own, ...extra] : own;
    const late = test || !!(QZ.more(id).v || []).length;
    const body = $('#body'), hold = test && items.length > 0 && !E.f && !E.ms && !Object.keys(E.a).length;   // chưa bấm Bắt đầu
    body.innerHTML = `
      <section class="goalbox"><h2>Mục tiêu</h2><ul>${(C.g || []).map(x => `<li>${x}</li>`).join('')}</ul></section>
      ${know ? `<section class="know"><h2>${mixed ? 'Trước khi làm' : 'Kiến thức'}</h2>${know}</section>` : ''}
      ${late ? '' : QZ.deepBox(id) + QZ.sumBox(id)}
      ${mixed && l.mode === 'review' ? weekReport(l) : ''}
      ${hold ? `<section class="card" id="go"><h2>Sẵn sàng?</h2><p>${items.length} câu${C.lim ? `, gợi ý ${C.lim} phút` : ''}. Đồng hồ chỉ chạy sau khi bạn bấm Bắt đầu.</p><p class="acts"><button class="btn" type="button">Bắt đầu làm bài</button></p></section>` : ''}
      ${items.length ? `<section id="qsec" ${hold ? 'hidden' : ''}><h2>${test ? 'Đề luyện' : l.mode === 'review' ? 'Kiểm tra' : 'Câu hỏi luyện tập'}</h2>${test && !E.f ? `<p class="muted">${items.length} câu${C.lim ? `, gợi ý ${C.lim} phút` : ''}. Đáp án và giải thích hiện sau khi nộp bài.</p>` : ''}<div id="qs"></div></section>` : '<p class="card muted">Bài này lấy câu hỏi từ các bài bạn đã học. Hãy làm ít nhất một bài trước đó rồi quay lại.</p>'}
      ${!mixed && !l.set && l.i > 0 ? `<section><h2>Ôn lại kiến thức cũ</h2>${extra.length ? '<div id="rv"></div>' : '<p class="muted">Chưa có câu cũ nào đến lúc ôn. Phần này lấy từ những câu bạn đã trả lời ở các ngày trước.</p>'}</section>` : ''}
      <div id="res"></div>
      ${late ? `<div id="after">${test || !QZ.more(id).x || E.f ? '' : '<p class="muted">Phần Giảng kỹ và Ý chính của bài này hiện ra khi bạn trả lời hết câu hỏi, để không lộ đáp án.</p>'}</div>` : ''}
      ${test && items.length && !E.f ? `<div class="subbar" ${hold ? 'hidden' : ''}><span id="clock"></span><span id="leftn"></span><button class="btn" type="button" id="submit">Nộp bài</button></div>` : ''}`;

    const allItems = mixed ? items : [...own, ...extra], groups = [];
    const onAnswer = (it, sel, peek) => {
      if (sel.length) E.a[it.id] = it.multi ? sel : sel[0]; else delete E.a[it.id];
      delete E.sk;
      if (!test) { const ok = sel.length === it.c.length && it.c.every(x => sel.includes(x)); if (!peek) ST.record(it.id, ok, it.tag); else ST.save(); if (allItems.every(x => E.a[x.id] != null)) finish(true); }
      else { ST.save(); const n = groups[0].left(); $('#leftn').textContent = n ? `Còn ${n} câu` : 'Đã trả lời hết'; }
    };
    if (items.length) groups.push(QZ.mount($('#qs'), items, { mode: test ? 'test' : 'learn', saved: E.a, shown: !!E.f, onAnswer }));
    if (!mixed && extra.length) groups.push(QZ.mount($('#rv'), extra, { mode: 'learn', saved: E.a, start: own.length, onAnswer }));

    function finish(fresh) {
      let k = 0, n = 0; const byTag = {};
      groups.forEach((G, gi) => (gi ? extra : items).forEach(it => { if (G.peeked[it.id]) return; n++; const ok = G.isOk(it); if (ok) k++; const b = byTag[it.tag] || (byTag[it.tag] = [0, 0]); b[0]++; if (ok) b[1]++; if (fresh && test) ST.record(it.id, !!ok, it.tag); }));
      if (fresh) { E.f = Date.now(); E.k = k; E.n = n; (E.h = E.h || []).push([D.today(), k, n]); ST.addCards(id); ST.save(); if (test) groups[0].reveal(); }
      stopClock(); const sb = $('.subbar'); if (sb) sb.remove();
      const low = Object.entries(byTag).filter(([, v]) => v[1] < v[0]).sort((a, b) => a[1][1] / a[1][0] - b[1][1] / b[1][0]).slice(0, 3);
      const p = E.n ? E.k / E.n : 1, nx = ST.on(D.today()).find(x => x.id !== id && !ST.isDone(x.id) && x.ready) || (next && next.ready ? next : null);
      $('#res').innerHTML = `<section class="card result" style="--c:${T.color}"><h2>${E.n ? `Đúng ${E.k}/${E.n} câu` : 'Đã xong bài'}</h2><p>${!E.n ? '' : p >= 0.8 ? 'Nắm khá chắc phần này.' : p >= 0.6 ? 'Đã hiểu phần chính. Đọc lại giải thích của các câu sai trước khi sang bài sau.' : 'Nên xem lại phần kiến thức rồi làm lại bài vào ngày mai.'}${low.length ? ` Câu sai rơi vào: ${low.map(([t]) => TAGS[t].n).join(', ')}.` : ''}${E.n && E.k < E.n ? ' Những câu này đã vào sổ câu sai và sẽ quay lại sau 1 ngày.' : ''}${l.c ? ` ${l.c} thẻ nhớ của bài sẽ đến hạn từ ngày mai.` : ''}</p>${l.mock && E.n ? mockReport(l, C, E, byTag) : ''}${l.set && l.set.xem && p < 0.85 ? `<p>Đọc lại trước khi làm bộ sau: ${l.set.xem.map(x => `<a href="${href(LES[x])}">${LES[x].t}</a>`).join(', ')}.</p>` : ''}${E.h && E.h.length > 1 ? `<p class="muted">Các lần làm: ${E.h.slice(-5).map(([a, b, c]) => `${D.dm(a)}: ${b}/${c}`).join(' · ')}</p>` : ''}<p class="acts">${nx ? `<a class="btn" href="${href(nx)}">Tiếp: ${nx.t}</a>` : '<a class="btn" href="#/">Về hôm nay</a>'}<button class="btn ghost" type="button" id="redo">Làm lại bài</button></p></section>`;
      $('#redo').onclick = () => { E.a = {}; delete E.f; delete E.k; delete E.n; delete E.rv; delete E.ms; ST.save(); scrollTo(0, 0); lesson(id); };
      if (late) $('#after').innerHTML = QZ.sumBox(id) + QZ.deepBox(id);          // đề và bài có đoạn văn, bài nghe: hiện sau khi làm xong
      if (fresh) $('#res').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    }

    if (E.f) finish(false);
    else if (test && items.length) {
      const lim = (C.lim || 0) * 60, clk = $('#clock'), n0 = groups[0].left();
      $('#leftn').textContent = n0 ? `Còn ${n0} câu` : 'Đã trả lời hết';
      const tick = () => { if (document.hidden) return; E.ms = (E.ms || 0) + 1; const r = lim ? lim - E.ms : E.ms, a = Math.abs(r); clk.textContent = `${r < 0 ? 'Quá giờ ' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`; clk.classList.toggle('late', r < 0); if (E.ms % 10 === 0) ST.save(); };
      const begin = () => { tick(); timer = setInterval(tick, 1000); };
      if (hold) $('#go button').onclick = () => { $('#go').remove(); $('#qsec').hidden = false; $('.subbar').hidden = false; begin(); ST.save(); $('#qsec').scrollIntoView({ block: 'start' }); const h = $('#qsec h2'); h.tabIndex = -1; h.focus({ preventScroll: true }); };
      else begin();
      $('#submit').onclick = () => { const n = groups[0].left(); if (n && !confirm(`Còn ${n} câu chưa trả lời. Vẫn nộp bài?`)) { const f = groups[0].firstLeft(); f && f.scrollIntoView({ block: 'center' }); return; } finish(true); };
    }
    if (!E.f && D.today() > d && !Object.keys(E.a).length) body.insertAdjacentHTML('beforeend', '<p class="acts"><button class="btn ghost" type="button" id="skip">Bỏ qua bài này</button></p>');
    const sk = $('#skip'); if (sk) sk.onclick = () => { E.sk = D.today(); ST.save(); toast('Đã bỏ qua. Bài này không được tính là đã học.'); location.hash = '#/'; };
  }
  /* Đề thi thử: so với mức cần đạt và xem hụt ở phần nào */
  function mockReport(l, C, E, byTag) {
    const g = {}; Object.entries(byTag).forEach(([t, [n, k]]) => { const x = g[TAGS[t].g] || (g[TAGS[t].g] = [0, 0]); x[0] += n; x[1] += k; });
    const p = Math.round(E.k / E.n * 100), min = l.mock.min, used = Math.round((E.ms || 0) / 60), over = C.lim && used > C.lim;
    const weak = Object.entries(byTag).filter(([, [n, k]]) => k / n < 0.6).sort((a, b) => a[1][1] / a[1][0] - b[1][1] / b[1][0]).slice(0, 3);
    return `<p><b>${p >= min ? `Đạt ${p}%, qua mức cần có là ${min}%.` : `Đạt ${p}%, còn thiếu ${min - p} điểm phần trăm so với mức cần có là ${min}%.`}</b> Thời gian làm: ${used} phút${C.lim ? ` trên ${C.lim} phút${over ? ', quá giờ nên kết quả này cao hơn sức thật' : ''}` : ''}.</p><ul class="bars" style="--c:${TRACKS[l.tr].color}">${Object.entries(g).map(([n, [a, k]]) => `<li><span>${n} (${k}/${a})</span>${bar({ n: a, k, p: Math.round(k / a * 100), enough: true })}</li>`).join('')}</ul>${weak.length ? `<p>Vá trước đề sau: ${weak.map(([t, [n, k]]) => `<a href="#/luyen/${t}">${TAGS[t].n}</a> (${k}/${n})`).join(', ')}.</p>` : ''}`;
  }
  function weekReport(l) {
    if (l.tr !== 'n1') return '';
    const d = ST.dateOf(l.id), from = D.add(d, -6), gs = ['Từ vựng', 'Ngữ pháp', 'Đọc hiểu', 'Nghe hiểu'].map(g => [g, ST.acc(Object.keys(TAGS).filter(t => TAGS[t].t === 'n1' && TAGS[t].g === g), from, d)]);
    const tot = gs.reduce((a, [, x]) => a + x.n, 0); if (!tot) return '<p class="card muted">Tuần này chưa có câu trả lời N1 nào nên chưa có nhận xét. Bài kiểm tra dưới đây lấy câu từ các bài trong tuần.</p>';
    const weak = Object.keys(TAGS).filter(t => TAGS[t].t === 'n1').map(t => [t, ST.acc([t], from, d)]).filter(([, a]) => a.n >= 2 && a.p < 70).sort((a, b) => a[1].p - b[1].p).slice(0, 3);
    return `<section class="card prog" style="--c:var(--n1)"><h2>Kết quả tuần này</h2><ul class="bars">${gs.map(([g, a]) => `<li><span>${g}</span>${bar(a)}</li>`).join('')}</ul><p>${weak.length ? `Tuần tới phần ôn sẽ ưu tiên ${weak.map(([t]) => `<a href="#/luyen/${t}">${TAGS[t].n}</a>`).join(', ')}.` : 'Chưa thấy dạng nào yếu rõ rệt trong tuần.'}</p></section>`;
  }

  /* ---------- Điều hướng ---------- */
  function notFound() { main.innerHTML = '<div class="card empty"><h1>Không có trang này</h1><p>Đường dẫn có thể đã cũ.</p><a class="btn" href="#/">Về hôm nay</a></div>'; }
  function stopClock() { clearInterval(timer); timer = null; }
  const TITLES = { '': 'Hôm nay', 'lo-trinh': 'Lộ trình', lich: 'Lịch', 'on-tap': 'Ôn tập', 'tien-do': 'Tiến độ', 'cai-dat': 'Cài đặt', bai: 'Bài học', the: 'Thẻ nhớ', luyen: 'Luyện tập', 'so-tay': 'Sổ tay tóm tắt', kho: 'Kho từ', 'tu-da-luu': 'Từ đã lưu', no: 'Bài còn nợ' };
  let first = true;
  async function route() {
    stopClock(); SAY.stop(); main.onclick = null;
    const [, a = '', b] = location.hash.split('/');
    document.querySelectorAll('[data-nav]').forEach(x => { const on = x.dataset.nav === (a === 'bai' ? 'lo-trinh' : a === 'the' || a === 'luyen' || a === 'so-tay' || a === 'kho' || a === 'tu-da-luu' ? 'on-tap' : a === 'no' ? '' : a); x.toggleAttribute('data-on', on); if (on) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
    scrollTo(0, 0);
    const v = { '': home, 'lo-trinh': () => b ? track(b) : tracks(), lich: calendar, 'on-tap': review, 'tien-do': progress, 'cai-dat': settings, bai: () => lesson(b), the: cards, 'so-tay': () => digest(b), luyen: () => practice(b), kho: () => kho(b), 'tu-da-luu': savedWords, no: debts }[a] || notFound;
    try { await v(); } catch (e) { console.error(e); main.innerHTML = fail(e); }
    const h = main.querySelector('h1'); document.title = `${a === 'bai' && LES[b] ? LES[b].t : a === 'lo-trinh' && TRACKS[b] ? TRACKS[b].name : TITLES[a] || 'Không có trang này'} · Đúng Tuyến`;
    if (h && !first) { h.tabIndex = -1; h.focus({ preventScroll: true }); } first = false;
  }
  function theme() { const t = ST.s.cfg.theme; if (t === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t; }
  document.addEventListener('change', e => { const x = e.target.dataset && e.target.dataset.todo; if (!x) return; if (e.target.checked) ST.s.todo[x] = D.today(); else delete ST.s.todo[x]; ST.save(); { const rb = $('#ready'); if (rb) { const tr = location.hash.split('/')[2]; if (TRACKS[tr]) { rb.outerHTML = readyBox(tr); wireReady(tr); } } } e.target.closest('.todo').classList.toggle('on', e.target.checked); });
  addEventListener('hashchange', route);
  let seen = D.today(); document.addEventListener('visibilitychange', () => { if (!document.hidden && seen !== D.today()) { seen = D.today(); if (!location.hash.startsWith('#/bai')) route(); } });
  theme(); applyGoal(); route();
})();
