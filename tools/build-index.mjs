/* Kiểm tra toàn bộ nội dung bài và tạo data/index.js.
   Chạy: node tools/build-index.mjs          (lỗi nào cũng dừng, không ghi file)
         node tools/build-index.mjs --stats  (in thêm thống kê) */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), data = join(root, 'data');
const box = { window: {} }; vm.createContext(box);
vm.runInContext(readFileSync(join(data, 'tracks.js'), 'utf8'), box);
const { TRACKS, TAGS } = box.window, errs = [], warns = [], les = {}, hash = createHash('sha1');
const seenWord = new Map(), seenGram = new Map(), seenQ = new Map(), pad = n => String(n).padStart(2, '0');
const cssVars = new Set([...readFileSync(join(root, 'css/style.css'), 'utf8').matchAll(/(--[a-z0-9-]+)\s*:/g)].map(m => m[1]));
const BLOCKS = new Set(['p','h','ul','ol','tip','trap','table','flow','cmp','grid2','fig','read','ex','words','gram','terms']);

const text = s => String(s).replace(/<[^>]+>/g, '').trim();
function tagsOk(s, where) {                                      // thẻ HTML mở và đóng phải khớp
  const st = []; for (const m of String(s).matchAll(/<(\/?)([a-z][a-z0-9]*)[^>]*?(\/?)>/gi)) {
    const t = m[2].toLowerCase(); if (m[3] || ['br', 'hr', 'img', 'path', 'line', 'rect', 'circle', 'polyline'].includes(t) && !m[1]) continue;
    if (!m[1]) st.push(t); else if (st.pop() !== t) return errs.push(`${where}: thẻ </${t}> không khớp`);
  }
  if (st.length) errs.push(`${where}: chưa đóng thẻ <${st.join('>, <')}>`);
}

function question(id, i, a, g, tr) {
  const w = `${id}.${i}`, tag = a[0];
  if (!TAGS[tag] || TAGS[tag].t !== tr) return errs.push(`${w}: dạng câu "${tag}" không thuộc ${tr}`), tag;
  a.forEach(x => typeof x === 'string' && tagsOk(x, w));
  if (tag === 'star') {
    const [, pre, p, post, si, e] = a;
    if (typeof pre !== 'string' || typeof post !== 'string' || !Array.isArray(p) || p.length !== 4 || new Set(p).size !== 4 || !(si >= 0 && si < 4)) errs.push(`${w}: câu ★ sai cấu trúc`);
    if (!e) errs.push(`${w}: thiếu giải thích`);
    return tag;
  }
  const [, q, o, e, x] = a;
  if (!q || !text(q)) errs.push(`${w}: thiếu câu hỏi`);
  if (!e || text(e).length < 12) errs.push(`${w}: thiếu giải thích`);
  if (typeof o === 'string') { if (!'ĐSTF'.includes(o) || o.length !== 1) errs.push(`${w}: đáp án đúng/sai không hợp lệ`); }
  else {
    const want = { n1: tag === 'quick' ? [3] : [4], toeic: tag === 'p2' ? [3] : [4], pmp: [4, 5, 6], scrum: [3, 4, 5, 6] }[tr];
    if (!Array.isArray(o) || !want.includes(o.length)) errs.push(`${w}: có ${o && o.length} lựa chọn, cần ${want.join('/')}`);
    else { o.forEach(z => tagsOk(z, w)); if (new Set(o.map(z => text(z).toLowerCase())).size !== o.length) errs.push(`${w}: lựa chọn trùng nhau`); }
    const m = (x && x.m) || 1; if (Array.isArray(o) && m >= o.length) errs.push(`${w}: số đáp án đúng không hợp lệ`);
    if (Array.isArray(o) && m === 1 && tr !== 'n1' && o.every(z => text(z).length > 25)) { const L = o.map(z => text(z).length), mx = Math.max(...L.slice(1)); if (L[0] > mx * 1.45) warns.push(`${w}: đáp án đúng dài hơn hẳn các lựa chọn khác (${L.join(', ')})`); }
  }
  const key = text(q) + (g ? g.k0 : '') + (Array.isArray(o) ? text(o[0]) : o);
  if (seenQ.has(key)) errs.push(`${w}: trùng câu ${seenQ.get(key)}`); else seenQ.set(key, w);
  return tag;
}

function lesson(id, o, f) {
  const st = id.match(/^([a-z0-9]+)-x\d\d$/), mk = id.match(/^([a-z0-9]+)-t\d$/), m = mk || st || id.match(/^([a-z0-9]+)-(\d\d)(?:-(\d))?$/), T = m && TRACKS[m[1]];
  if (!T) return errs.push(`${id}: mã bài không hợp lệ`);
  if (les[id]) errs.push(`${id}: bị khai báo hai lần`);
  if (mk && !(T.mocks || []).some(x => x.id === id)) errs.push(`${id}: đề thi thử chưa khai báo trong tracks.js`);
  if (mk && (o.mode !== 'test' || !o.lim || o.pick)) errs.push(`${id}: đề thi thử phải có mode test, lim và không có pick`);
  if (st && !(T.sets || []).some(x => x.id === id)) errs.push(`${id}: bộ luyện chưa khai báo trong tracks.js`);
  if (st && o.mode) errs.push(`${id}: bộ luyện không đặt mode`);
  const no = mk || st ? 1 : T.weekly ? (+m[2] - 1) * 7 + +m[3] : +m[2]; if (!(no >= 1 && no <= T.count)) errs.push(`${id}: nằm ngoài ${T.count} bài của lộ trình`);
  if (!o.t) errs.push(`${id}: thiếu tiêu đề`); if (!Array.isArray(o.g) || !o.g.length) errs.push(`${id}: thiếu mục tiêu`);
  const mode = o.mode || 'lesson'; if (!['lesson', 'test', 'review'].includes(mode)) errs.push(`${id}: mode lạ`);
  let cards = 0;
  for (const b of o.k || []) {
    if (!BLOCKS.has(b[0])) { errs.push(`${id}: khối "${b[0]}" lạ`); continue; }
    tagsOk(JSON.stringify(b).replace(/\\"/g, '"'), `${id} [${b[0]}]`);
    if (b[0] === 'words') b[1].forEach(r => { cards++; if (r.length !== 6 || r.some((z, i) => i !== 3 && !z)) errs.push(`${id}: từ "${r[0]}" thiếu cột`); if (seenWord.has(r[0])) errs.push(`${id}: từ "${r[0]}" đã có ở ${seenWord.get(r[0])}`); seenWord.set(r[0], id); });
    if (b[0] === 'gram') b[1].forEach(r => { cards++; if (r.length < 6 || r.length % 2) errs.push(`${id}: ngữ pháp "${r[0]}" thiếu cột`); if (seenGram.has(r[0])) errs.push(`${id}: ngữ pháp "${r[0]}" đã có ở ${seenGram.get(r[0])}`); seenGram.set(r[0], id); });
    if (b[0] === 'terms') b[1].forEach(r => { cards++; if (r.length < 2 || !r[1]) errs.push(`${id}: thuật ngữ "${r[0]}" thiếu nghĩa`); });
    if (b[0] === 'table') b[2].forEach(r => { if (r.length !== b[1].length) errs.push(`${id}: bảng lệch số cột ở dòng "${text(r[0])}"`); });
  }
  const q = []; let i = 0;
  for (const x of o.q || []) {
    if (Array.isArray(x)) q.push(question(id, i++, x, null, m[1]));
    else {
      if (!x.p && !x.s) errs.push(`${id}: nhóm câu thiếu đoạn văn hoặc lời thoại`);
      x.k0 = (x.p || x.s || '').slice(0, 30); if (x.p) tagsOk(x.p, `${id} đoạn văn`);
      if (x.s) x.s.trim().split(/\n+/).forEach(l => { if (!/^[FMN]\d?[:：]/.test(l.trim())) errs.push(`${id}: lời thoại thiếu người nói: "${l.trim().slice(0, 24)}"`); });
      if (x.w) x.w.forEach(r => { if (r.length !== 3 || !r[0] || !r[2]) errs.push(`${id}: từ khó "${r[0]}" thiếu cột`); });
      if (st && !x.v) errs.push(`${id}: đoạn thiếu bản dịch`);
      if (x.v) { tagsOk(x.v, `${id} bản dịch`); const who = z => z.trim().split(/\n+/).map(l => (l.trim().match(/^([FMN]\d?)[:：]/) || [])[1]).join(); if (x.s && who(x.s) !== who(x.v)) errs.push(`${id}: bản dịch lệch lượt nói (${who(x.s)} / ${who(x.v)})`); }
      for (const y of x.q) q.push(question(id, i++, y, x, m[1]));
    }
  }
  if (mode === 'lesson' && !q.length) errs.push(`${id}: bài học không có câu hỏi`);
  if (mode !== 'lesson' && !q.length && !o.pick) errs.push(`${id}: bài kiểm tra không có câu nào`);
  les[id] = { t: o.t, g: o.g && o.g[0], f, q }; if (o.m) les[id].m = o.m; if (cards) les[id].c = cards; if (mode !== 'lesson') les[id].mode = mode;
}

for (const tr of Object.keys(TRACKS)) for (const file of readdirSync(join(data, tr)).filter(x => x.endsWith('.js')).sort()) {
  const src = readFileSync(join(data, tr, file), 'utf8'), f = `${tr}/${file.slice(0, -3)}`; hash.update(src);
  for (const [, v] of src.matchAll(/var\((--[a-z0-9-]+)/g)) if (!cssVars.has(v)) errs.push(`${f}: hình dùng biến màu ${v} không có trong style.css`);
  if (/<text[^>]* fill="/.test(src)) errs.push(`${f}: chữ trong hình phải tô bằng style="fill:…", thuộc tính fill bị CSS ghi đè`);
  try { vm.runInNewContext(src, { L: (id, o) => lesson(id, o, f) }, { filename: f }); } catch (e) { errs.push(`${f}: ${e.message}`); }
}

/* Bộ luyện thêm: data/them/<tuyến>*.js */
if (existsSync(join(data, 'them'))) for (const file of readdirSync(join(data, 'them')).filter(x => x.endsWith('.js')).sort()) {
  const src = readFileSync(join(data, 'them', file), 'utf8'), f = 'them/' + file.slice(0, -3); hash.update(src);
  try { vm.runInNewContext(src, { L: (id, o) => lesson(id, o, f) }, { filename: f }); } catch (e) { errs.push(`${f}: ${e.message}`); }
}
for (const T of Object.values(TRACKS)) for (const s of T.sets || []) {
  if (!les[s.id]) errs.push(`${s.id}: có trong tracks.js nhưng chưa soạn`);
  if (!T.ref && !/^\d{4}-\d\d-\d\d$/.test(s.d || '')) errs.push(`${s.id}: bộ luyện thiếu ngày`);
  for (const x of s.xem || []) if (!les[x]) errs.push(`${s.id}: dẫn tới bài không có ${x}`);
}

/* Đề thi thử, kho từ, từ điển */
const decks = {}, inDeck = {};
for (const tr of Object.keys(TRACKS)) {
  let p = join(data, 'mock', tr + '.js');
  if (existsSync(p)) { const src = readFileSync(p, 'utf8'); hash.update(src); try { vm.runInNewContext(src, { L: (id, o) => lesson(id, o, 'mock/' + tr) }, { filename: 'mock/' + tr }); } catch (e) { errs.push(`mock/${tr}: ${e.message}`); } }
  for (const m of TRACKS[tr].mocks || []) if (!les[m.id]) errs.push(`${m.id}: có trong tracks.js nhưng chưa có đề`);
  p = join(data, 'kho', tr + '.js'); if (!existsSync(p)) continue;
  const src = readFileSync(p, 'utf8'); hash.update(src);
  vm.runInNewContext(src, { K: (id, a) => {
    decks[id] = a.length; const seen = new Set();
    a.forEach((r, i) => { const hv = id === 'n1' ? 3 : -1; if (r.length !== 6 || r.some((z, j) => j !== hv && !z)) errs.push(`kho ${id} #${i}: "${r[0]}" thiếu cột`); if (seen.has(r[0])) errs.push(`kho ${id} #${i}: "${r[0]}" trùng`); seen.add(r[0]); if (id === 'n1' && seenWord.has(r[0])) errs.push(`kho ${id} #${i}: "${r[0]}" đã có ở bài ${seenWord.get(r[0])}`); });
  } }, { filename: 'kho/' + tr });
}
for (const f of ['ja', 'en']) {
  const p = join(data, 'dict', f + '.js'); if (!existsSync(p)) { errs.push(`thiếu data/dict/${f}.js`); continue; }
  const src = readFileSync(p, 'utf8'); hash.update(src);
  vm.runInNewContext(src, { W: (lang, o) => { const w = new Set(); o.e.split('\n').forEach(l => { const c = l.split('|'); if (c.length < 4 || !c[0] || !c[2]) errs.push(`dict ${lang}: dòng "${l}" thiếu cột`); w.add(c[0]); }); if (o.s) o.s.split('\n').forEach(l => { const [a, b] = l.split('|'); if (!a || !w.has(b)) errs.push(`dict ${lang}: dạng "${a}" trỏ tới từ không có "${b}"`); }); inDeck[lang] = w.size; } }, { filename: 'dict/' + f });
}

/* Phần giảng thêm: s = ý chính, x = giảng kỹ, v = bản dịch từng nhóm câu */
const more = {}, groups = {};
for (const tr of Object.keys(TRACKS)) for (const file of readdirSync(join(data, tr)).filter(x => x.endsWith('.js')).sort()) {
  const f = `${tr}/${file.slice(0, -3)}`;
  vm.runInNewContext(readFileSync(join(data, tr, file), 'utf8'), { L: (id, o) => { groups[id] = (o.q || []).filter(x => !Array.isArray(x)); } });
  const p = join(data, 'more', tr, file); if (!existsSync(p)) continue;
  const src = readFileSync(p, 'utf8'); hash.update(src);
  try { vm.runInNewContext(src, { M: (id, o) => {
    if (!les[id] || les[id].f !== f) return errs.push(`more/${f}: ${id} không thuộc file này`);
    if (more[id]) errs.push(`more ${id}: khai báo hai lần`); more[id] = o; les[id].x = 1;
    for (const k of Object.keys(o)) if (!['s', 'x', 'v'].includes(k)) errs.push(`more ${id}: mục "${k}" lạ`);
    if (!Array.isArray(o.s) || o.s.length < 2) errs.push(`more ${id}: thiếu ý chính`);
    [...(o.s || []), ...(o.x || []).flat(), ...(o.v || []).filter(z => z !== null)].forEach(z => typeof z !== 'string' || !text(z) ? errs.push(`more ${id}: có mục trống`) : tagsOk(z, `more ${id}`));
    (o.x || []).forEach(z => { if (!Array.isArray(z) || z.length < 2) errs.push(`more ${id}: đoạn giảng "${z}" thiếu nội dung`); });
    if ((o.v || []).length !== groups[id].length) errs.push(`more ${id}: có ${(o.v || []).length} bản dịch, bài có ${groups[id].length} đoạn`);
    (o.v || []).forEach((v, i) => { const s = groups[id][i] && groups[id][i].s; if (s && v) { const w = z => z.trim().split(/\n+/).map(l => (l.trim().match(/^([FMN]\d?)[:：]/) || [])[1]).join(); if (w(s) !== w(v)) errs.push(`more ${id}: bản dịch ${i + 1} lệch lượt nói (${w(s)} / ${w(v)})`); } });
  } }, { filename: 'more/' + f }); } catch (e) { errs.push(`more/${f}: ${e.message}`); }
}
{
  const no = Object.keys(les).filter(id => !more[id] && !/-[tx]\d+$/.test(id)), nx = Object.keys(les).filter(id => more[id] && (les[id].mode || 'lesson') === 'lesson' && !more[id].x);
  if (no.length) console.log(`Chưa có phần giảng thêm: ${no.length} bài (${no.slice(0, 5).join(', ')}…)`);
  if (nx.length) console.log(`Bài học chưa có mục Giảng kỹ: ${nx.join(', ')}`);
}

const missing = [];
for (const T of Object.values(TRACKS)) {
  for (const c of T.ready.c) if (c.mock ? !les[c.mock] : c.deck ? !decks[c.deck] : c.todo ? !T.todos.some(x => x.id === c.todo) : !(c.id && c.max && c.n && (c.min || c.over))) errs.push(`${T.id}: điều kiện thi "${c.x}" không hợp lệ`);
  for (const k of T.plan || []) if (!T.todos.some(x => x.id === k) && !(T.mocks || []).some(x => x.id === k)) errs.push(`${T.id}: lịch giải đề có mã lạ "${k}"`);
  if (T.cover.some(r => r.length !== 4 || !['ok', 'them', 'ngoai'].includes(r[1]))) errs.push(`${T.id}: bảng phần đã đủ sai cấu trúc`);
  const slots = T.chapters.reduce((a, c) => a + c.n, 0); if (slots !== T.count) errs.push(`${T.id}: các chương có ${slots} bài, khai báo ${T.count}`);
  if (T.seg) { let n = 0; for (const [a, b, ds] of T.seg) for (let d = new Date(a + 'T12:00Z'); d <= new Date(b + 'T12:00Z'); d.setUTCDate(d.getUTCDate() + 1)) if (ds.includes(d.getUTCDay() || 7)) n++; const need = T.ref ? T.sets.length : T.count; if (n !== need) errs.push(`${T.id}: lịch có ${n} ngày học, cần ${need}`); }
  for (const p of T.phases) for (const g of p.gates) for (const x of g.sets || []) if (!les[x]) errs.push(`${T.id}: điều kiện "${g.x}" có bộ lạ ${x}`);
  for (let i = 0; i < T.count; i++) { const id = T.weekly ? `${T.id}-${pad(Math.floor(i / 7) + 1)}-${i % 7 + 1}` : `${T.id}-${pad(i + 1)}`; if (!les[id]) missing.push(id); }
}
warns.forEach(w => console.log('Lưu ý  ' + w));
if (missing.length) console.log(`Chưa soạn ${missing.length} bài: ${missing.slice(0, 6).join(', ')}${missing.length > 6 ? '…' : ''}`);
if (process.argv.includes('--stats')) for (const T of Object.values(TRACKS)) {
  const ls = Object.entries(les).filter(([id]) => id.startsWith(T.id + '-') && !/-[tx]\d+$/.test(id)), c = {}; ls.forEach(([, l]) => l.q.forEach(t => { c[t] = (c[t] || 0) + 1; }));
  console.log(`${T.name}: ${ls.length}/${T.count} bài, ${Object.values(c).reduce((a, b) => a + b, 0)} câu, ${ls.reduce((a, [, l]) => a + (l.c || 0), 0)} thẻ | ${Object.entries(c).map(([k, v]) => `${k} ${v}`).join(', ')}`);
}
if (errs.length) { errs.forEach(e => console.error('LỖI    ' + e)); console.error(`${errs.length} lỗi, chưa ghi data/index.js`); process.exit(1); }
const sorted = Object.fromEntries(Object.entries(les).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(join(data, 'index.js'), `/* Tạo tự động bởi tools/build-index.mjs, không sửa tay. */\nwindow.INDEX = ${JSON.stringify({ v: hash.digest('hex').slice(0, 8), decks, les: sorted })};\n`);
console.log(`Xong: ${Object.keys(les).length} bài, ${seenQ.size} câu hỏi, ${seenWord.size} từ, ${seenGram.size} mẫu ngữ pháp. Kho từ: ${Object.entries(decks).map(([k, v]) => `${k} ${v}`).join(', ') || 'chưa có'}. Từ điển: ${Object.entries(inDeck).map(([k, v]) => `${k} ${v}`).join(', ')}.`);
