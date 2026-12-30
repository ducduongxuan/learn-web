/* Ngày tháng, lưu tiến độ (localStorage), lịch học, chọn câu ôn.
   Mọi con số tiến độ đều tính từ câu trả lời thật của người học. */
(function () {
  'use strict';

  /* ---------- Ngày tháng ---------- */
  const pad = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
  const add = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const dow = s => parse(s).getDay() || 7;            // 1 = Thứ 2 … 7 = Chủ nhật
  const diff = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
  const DOW = ['', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
  const dm = s => `${+s.slice(8)}/${+s.slice(5, 7)}`;
  const dmy = s => `${dm(s)}/${s.slice(0, 4)}`;
  const forced = new URLSearchParams(location.search).get('ngay');   // ?ngay=2027-01-05 để xem thử một ngày khác
  const today = () => (/^\d{4}-\d\d-\d\d$/.test(forced || '') ? forced : iso(new Date()));
  window.D = { iso, parse, add, dow, diff, dm, dmy, today, name: s => DOW[dow(s)], DOW };

  /* ---------- Lưu trữ ---------- */
  const KEY = 'dungtuyen:v1';
  const blank = () => ({ v: 1, ans: {}, les: {}, cards: {}, day: {}, todo: {}, saved: {}, ngoai: {}, cfg: { theme: 'auto', tr: {}, rate: 1, toeic: 730 } });
  let S = blank(), memoryOnly = false;

  function clean(o) {
    const b = blank();
    if (!o || typeof o !== 'object' || o.v !== 1) return null;
    for (const k of ['ans', 'les', 'cards', 'day', 'todo', 'saved', 'ngoai']) if (o[k] && typeof o[k] === 'object' && !Array.isArray(o[k])) b[k] = o[k];
    if (o.cfg && typeof o.cfg === 'object') Object.assign(b.cfg, o.cfg);
    if (!b.cfg.tr || typeof b.cfg.tr !== 'object') b.cfg.tr = {};
    return b;
  }
  function load() {
    try { const raw = localStorage.getItem(KEY); S = (raw && clean(JSON.parse(raw))) || blank(); }
    catch (e) { S = blank(); memoryOnly = true; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); memoryOnly = false; }
    catch (e) { memoryOnly = true; }
  }
  load();
  addEventListener('storage', e => { if (e.key === KEY) load(); });

  /* ---------- Danh mục bài: ghép chỉ mục với số ô của từng tuyến ---------- */
  const LES = {}, ORDER = {};
  const n1id = i => `n1-${pad(Math.floor(i / 7) + 1)}-${i % 7 + 1}`;
  for (const T of Object.values(TRACKS)) {
    ORDER[T.id] = [];
    let c = 0, left = T.chapters[0].n;
    for (let i = 0; i < T.count; i++) {
      while (left === 0) { c++; left = T.chapters[c].n; }
      left--;
      const id = T.weekly ? n1id(i) : `${T.id}-${pad(i + 1)}`;
      const meta = (window.INDEX && INDEX.les[id]) || null;
      LES[id] = { id, tr: T.id, i, ch: c, no: i + 1, t: meta ? meta.t : 'Đang soạn', g: meta ? meta.g : '', m: (meta && meta.m) || T.mins,
        f: meta && meta.f, q: meta ? meta.q : [], c: meta ? meta.c || 0 : 0, mode: meta ? meta.mode || 'lesson' : 'lesson', ready: !!meta, x: !!(meta && meta.x) };
      ORDER[T.id].push(LES[id]);
    }
  }
  /* Đề thi thử: nằm ngoài lịch, không trộn vào phần ôn tập (để lần làm đầu luôn là câu mới) */
  const MOCKS = {};
  for (const T of Object.values(TRACKS)) MOCKS[T.id] = (T.mocks || []).map((m, i) => {
    const meta = window.INDEX && INDEX.les[m.id];
    return (LES[m.id] = { id: m.id, tr: T.id, i: T.count, no: 'T' + (i + 1), mock: m, t: meta ? meta.t : 'Đang soạn', g: meta ? meta.g : '', m: (meta && meta.m) || 60, f: meta && meta.f, q: meta ? meta.q : [], c: 0, mode: 'test', ready: !!meta, x: false });
  });
  /* Bộ luyện thêm: câu mới, hiện đáp án ngay. Tuyến có ref thì bộ luyện là đường chính, bài học thành phần tra cứu không có ngày */
  const SETS = {}, LINE = {};
  for (const T of Object.values(TRACKS)) {
    SETS[T.id] = (T.sets || []).map((m, i) => {
      const meta = window.INDEX && INDEX.les[m.id];
      return (LES[m.id] = { id: m.id, tr: T.id, i, no: T.ref ? i + 1 : 'L' + (i + 1), set: m, t: meta ? meta.t : 'Đang soạn', g: meta ? meta.g : '', m: (meta && meta.m) || T.mins, f: meta && meta.f, q: meta ? meta.q : [], c: 0, mode: 'lesson', ready: !!meta, x: false });
    });
    LINE[T.id] = T.ref ? SETS[T.id] : ORDER[T.id];
  }
  const dated = tid => TRACKS[tid].ref ? [] : SETS[tid];            // bộ luyện có ngày cố định
  const tagOf = qid => { const p = qid.lastIndexOf('.'), l = LES[qid.slice(0, p)]; return l && l.q[+qid.slice(p + 1)]; };

  /* ---------- Lịch ---------- */
  function slots(segs) {
    const out = [];
    for (const [a, b, days] of segs) for (let d = a; d <= b; d = add(d, 1)) if (days.includes(dow(d))) out.push(d);
    return out;
  }
  let schedCache = {};
  function schedule(tid) {
    if (schedCache[tid]) return schedCache[tid];
    const T = TRACKS[tid], L = LINE[tid], c = S.cfg.tr[tid], out = {};
    if (T.weekly) L.forEach((l, i) => { out[l.id] = add(T.start, i); });
    else if (!c) { const s = slots(T.seg); L.forEach((l, i) => { out[l.id] = s[i]; }); }
    else {
      const s = slots([[c.from, add(c.exam, -1), c.days]]), skip = (c.skip || []).filter(id => L.some(l => l.id === id));
      const rest = L.filter(l => !skip.includes(l.id));
      rest.forEach((l, i) => { out[l.id] = s[Math.floor(i * s.length / rest.length)]; });
      skip.forEach(id => { const f = S.les[id] && S.les[id].f; out[id] = f ? iso(new Date(f)) : c.from; });
    }
    return (schedCache[tid] = out);
  }
  const dateOf = id => { const l = LES[id]; return l.mock ? l.mock.d : l.set && l.set.d ? l.set.d : schedule(l.tr)[id] || null; };   // null: bài tra cứu
  const examOf = tid => (S.cfg.tr[tid] && S.cfg.tr[tid].exam) || TRACKS[tid].exam;
  const on = d => Object.keys(TRACKS).flatMap(t => [...LINE[t].filter(l => schedule(t)[l.id] === d), ...dated(t).filter(l => l.ready && l.set.d === d), ...MOCKS[t].filter(l => l.ready && l.mock.d === d)]);

  /* Chia lại lịch: chỉ chia các bài chưa làm xong, giữ nguyên bài đã xong. */
  function replan(tid, from, exam, days) {
    const s = slots([[from, add(exam, -1), days]]);
    if (!s.length) return { ok: false, msg: 'Khoảng thời gian này không có ngày học nào. Hãy chọn thêm ngày trong tuần hoặc lùi ngày thi.' };
    const skip = LINE[tid].filter(l => S.les[l.id] && S.les[l.id].f).map(l => l.id);
    S.cfg.tr[tid] = { from, exam, days, skip }; schedCache = {}; save();
    const rest = LINE[tid].length - skip.length, per = rest / s.length;
    return { ok: true, per, rest, days: s.length };
  }
  function resetPlan(tid) { delete S.cfg.tr[tid]; schedCache = {}; save(); }

  /* ---------- Trạng thái bài ---------- */
  function status(id) {
    const e = S.les[id], l = LES[id];
    if (e && e.f) return { s: 'done', k: e.k, n: e.n, weak: e.n > 0 && e.k / e.n < 0.6 };
    if (e && e.sk) return { s: 'skip' };
    const a = e && e.a ? Object.keys(e.a).length : 0;
    if (a) return { s: 'doing', a, n: l.q.length + ((e.rv && e.rv.length) || 0) };
    return { s: 'new' };
  }
  const isDone = id => !!(S.les[id] && S.les[id].f);
  const overdue = () => Object.keys(TRACKS).flatMap(t => [...LINE[t], ...dated(t)].filter(l => l.ready && dateOf(l.id) < today() && !isDone(l.id) && !(S.les[l.id] && S.les[l.id].sk)))
    .sort((a, b) => dateOf(b.id).localeCompare(dateOf(a.id)));
  const nextOf = tid => LINE[tid].find(l => l.ready && !isDone(l.id) && !(S.les[l.id] && S.les[l.id].sk));

  /* ---------- Ghi câu trả lời ---------- */
  function record(qid, ok, tag) {
    const t = today(), a = S.ans[qid] || (S.ans[qid] = { n: 0, k: 0, f: ok ? 1 : 0 });   // f: kết quả lần trả lời đầu tiên
    a.n++; if (ok) a.k++; a.t = t; a.l = ok ? 1 : 0;
    if (!ok) { a.w = 1; a.s = 0; a.d = add(t, 1); }
    else if (a.w) { a.s = (a.s || 0) + 1; if (a.s >= 3) { delete a.w; delete a.d; delete a.s; } else a.d = add(t, a.s === 1 ? 3 : 7); }
    const day = S.day[t] || (S.day[t] = {}), g = day[tag] || (day[tag] = [0, 0]);
    g[0]++; if (ok) g[1]++;
    save();
  }

  /* Tỷ lệ đúng theo dạng câu trong khoảng ngày; dưới 5 câu coi là chưa đủ dữ liệu. */
  function acc(tags, from, to) {
    let n = 0, k = 0;
    for (const d in S.day) {
      if ((from && d < from) || (to && d > to)) continue;
      for (const t of tags) if (S.day[d][t]) { n += S.day[d][t][0]; k += S.day[d][t][1]; }
    }
    return { n, k, p: n ? Math.round(k / n * 100) : 0, enough: n >= 5 };
  }
  const recent = tags => acc(tags, add(today(), -45));
  /* Điều kiện qua chặng: chỉ lấy câu của đúng chặng đó, tính lần trả lời đầu tiên (làm lại đến khi thuộc không tính).
     g: { tags, min } hoặc { mock: mã đề, min } */
  function gate(tid, phase, g) {
    if (g.mock) { const h = S.les[g.mock] && S.les[g.mock].h, a = h && h[0]; return a && a[2] ? { n: a[2], k: a[1], p: Math.round(a[1] / a[2] * 100), enough: true } : { n: 0, k: 0, p: 0, enough: false }; }
    let n = 0, k = 0;
    for (const l of g.sets ? g.sets.map(x => LES[x]) : ORDER[tid].filter(x => TRACKS[tid].chapters[x.ch].p === phase)) l.q.forEach((tag, i) => {
      const a = (!g.tags || g.tags.includes(tag)) && S.ans[`${l.id}.${i}`]; if (!a) return;
      n++; k += a.f != null ? a.f : a.n ? a.k / a.n : 0;                  // dữ liệu cũ chưa ghi lần đầu thì lấy tỷ lệ
    });
    return { n, k, p: n ? Math.round(k / n * 100) : 0, enough: n >= 5 };
  }

  /* ---------- Chọn câu để ôn ---------- */
  function rng(seed) { let h = 2166136261; for (const c of seed) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; }; }

  /* o: { tr, n, before: số thứ tự bài, seen: chỉ câu đã từng trả lời, tags, week, seed, wrong } */
  function pick(o) {
    const r = rng(o.seed || 'x'), t = today(), weak = {}, list = [];
    const w = tag => (tag in weak ? weak[tag] : (weak[tag] = (() => { const a = recent([tag]); return a.enough ? 1 - a.k / a.n : 0.35; })()));
    for (const l of o.before == null ? [...ORDER[o.tr], ...SETS[o.tr]] : ORDER[o.tr]) {
      if (!l.ready || (o.before != null && l.i >= o.before)) continue;
      if (o.before == null && (l.set || !dateOf(l.id)) && !isDone(l.id)) continue;      // bộ luyện và bài tra cứu: chỉ lấy khi đã làm xong
      if (o.before == null && !isDone(l.id) && !(S.les[l.id] && S.les[l.id].a) && dateOf(l.id) > t) continue;   // không lấy câu của bài chưa đến
      l.q.forEach((tag, i) => {
        if (o.tags && !o.tags.includes(tag)) return;
        const id = `${l.id}.${i}`, a = S.ans[id];
        if (o.seen && !a) return;
        if (o.wrong && !(a && a.w)) return;
        let s = r() * 10;
        if (a && a.w) s += a.d <= t ? 100 : 40;
        else if (a) { const gap = diff(a.t, t); if (gap < (o.seen ? 1 : 3) && !o.week) return; s += Math.min(gap, 30) / 3; }
        else s += 12;
        s += w(tag) * 45;
        if (o.week && l.ch === o.week.ch) s += 25;
        list.push({ id, tag, s });
      });
    }
    list.sort((a, b) => b.s - a.s);
    const cap = Math.max(2, Math.ceil(o.n * 0.4)), cnt = {}, out = [], extra = [];
    for (const x of list) {
      if (out.length >= o.n) break;
      if (!o.tags && (cnt[x.tag] || 0) >= cap) { extra.push(x); continue; }
      cnt[x.tag] = (cnt[x.tag] || 0) + 1; out.push(x);
    }
    while (out.length < o.n && extra.length) out.push(extra.shift());
    return out.map(x => x.id);
  }
  const wrongList = tid => Object.keys(S.ans).filter(q => S.ans[q].w && LES[q.slice(0, q.lastIndexOf('.'))] && (!tid || LES[q.slice(0, q.lastIndexOf('.'))].tr === tid));

  /* ---------- Thẻ nhớ ---------- */
  const BOX = [1, 3, 7, 14, 30, 60];
  function addCards(id) { const t = add(today(), 1); for (let i = 0; i < LES[id].c; i++) { const k = `${id}#${i}`; if (!S.cards[k]) S.cards[k] = { b: 0, d: t }; } }
  /* Mã thẻ: "n1-01-1#0" thẻ của bài · "kho-n1#12" từ trong kho từ · "tu#ja:言葉" từ người học tự lưu */
  function cardTrack(k) {
    const i = k.indexOf('#'), a = k.slice(0, i), b = k.slice(i + 1);
    if (a === 'tu') return S.saved[b] ? (b.startsWith('ja:') ? 'n1' : 'en') : null;
    if (a.startsWith('kho-')) { const d = INDEX.decks && INDEX.decks[a.slice(4)]; return d && +b < d ? a.slice(4) : null; }
    const l = LES[a]; return l && l.ready && +b < l.c ? l.tr : null;
  }
  const dueCards = tid => Object.keys(S.cards).filter(k => { const t = cardTrack(k); return t && S.cards[k].d <= today() && (!tid || t === tid); })
    .sort((a, b) => S.cards[a].d.localeCompare(S.cards[b].d) || a.localeCompare(b));
  function rateCard(k, ok) { const c = S.cards[k]; if (!c) return; c.b = ok ? Math.min(c.b + 1, BOX.length - 1) : 0; c.d = add(today(), ok ? BOX[c.b] : 1); save(); }

  /* Kho từ: học lần lượt theo thứ tự, mỗi từ một thẻ */
  const deckSize = t => (INDEX.decks && INDEX.decks[t]) || 0;
  const deckSeen = t => { let n = 0; while (n < deckSize(t) && S.cards[`kho-${t}#${n}`]) n++; return n; };
  const deckToday = t => Object.keys(S.cards).filter(k => k.startsWith(`kho-${t}#`) && S.cards[k].n === today()).length;   // số từ mới đã nhận hôm nay
  function deckAdd(t, i, known) { const k = `kho-${t}#${i}`; if (S.cards[k]) return; S.cards[k] = known ? { b: 4, d: add(today(), BOX[4]), n: today() } : { b: 0, d: add(today(), 1), n: today() }; save(); }

  /* Từ tự lưu khi tra: key "ja:言葉" hoặc "en:word", v: { w, y, m, h } */
  function saveWord(key, v) { S.saved[key] = Object.assign({ t: today() }, v); if (!S.cards['tu#' + key]) S.cards['tu#' + key] = { b: 0, d: add(today(), 1) }; save(); }
  function dropWord(key) { delete S.saved[key]; delete S.cards['tu#' + key]; save(); }

  /* ---------- Sao lưu ---------- */
  const exportText = () => JSON.stringify(S);
  function importText(txt) {
    let o; try { o = clean(JSON.parse(txt)); } catch (e) { o = null; }
    if (!o) return false;
    S = o; schedCache = {}; save(); return true;
  }
  function wipe() { const cfg = S.cfg; S = blank(); S.cfg.theme = cfg.theme; schedCache = {}; save(); }

  /* Được thi chưa: từng điều kiện vào phòng thi, tính từ đề trên trang và điểm tự ghi của đề bên ngoài */
  function ready(tid) {
    return TRACKS[tid].ready.c.map(c => {
      if (c.mock) { const a = gate(tid, 0, c); return { c, ok: a.enough && a.p >= c.min, now: a.enough ? `lần đầu ${a.p}%` : 'chưa làm' }; }
      if (c.deck) { const n = deckSize(c.deck), p = n ? Math.floor(deckSeen(c.deck) / n * 100) : 0; return { c, ok: p >= c.min, now: `hiện ${p}%` }; }
      if (c.todo) { const on = !!S.todo[c.todo]; return { c, ok: on, now: on ? 'đã xong' : 'chưa đánh dấu xong' }; }
      const all = (Array.isArray(S.ngoai[c.id]) ? S.ngoai[c.id] : []).filter(x => Array.isArray(x) && Number.isFinite(x[1])), last = all.slice(-c.n), need = c.over ? (S.cfg.toeic || 730) + c.over : c.min;
      const avg = last.length ? Math.round(last.reduce((a, x) => a + x[1], 0) / last.length) : 0, met = last.length === c.n && (c.avg ? avg >= need : last.every(x => x[1] >= need));
      return { c, all, need, ok: met, now: !last.length ? `chưa ghi điểm (cần ${c.n} lần)` : last.length < c.n ? `mới có ${last.length}/${c.n} lần` : c.avg ? `trung bình ${avg}` : `gần nhất: ${last.map(x => x[1]).join(', ')}` };
    });
  }

  window.ST = { get s() { return S; }, get memoryOnly() { return memoryOnly; }, save, LES, ORDER, tagOf, schedule, dateOf, examOf, on, replan, resetPlan,
    status, isDone, overdue, nextOf, record, acc, recent, pick, wrongList, addCards, dueCards, rateCard, exportText, importText, wipe, rng,
    MOCKS, SETS, LINE, ready, gate, cardTrack, deckSize, deckSeen, deckToday, deckAdd, saveWord, dropWord };
})();
