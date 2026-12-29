/* Tra từ ngay trên trang: chạm vào từ tiếng Nhật / tiếng Anh, hoặc gõ vào ô tìm.
   Dữ liệu: data/dict/ja.js, data/dict/en.js (chỉ tải khi tra lần đầu). Định dạng: xem README.md */
(function () {
  'use strict';
  const { esc, spk } = QZ, RAW = {}, DIC = {}, KEEP = 14;
  window.W = (lang, o) => { RAW[lang] = o; };

  /* ---------- Dữ liệu ---------- */
  function parse(lang) {
    const o = RAW[lang], map = new Map(), list = [];
    for (const l of o.e.split('\n')) { const [w, y, m, h, x] = l.split('|'), e = { w, y, m, h, x, lang }; if (map.has(w)) continue; map.set(w, e); list.push(e); }
    const sur = new Map(); if (o.s) for (const l of o.s.split('\n')) { const [a, b] = l.split('|'); sur.set(a, b); }
    return { map, list, sur };
  }
  const need = lang => DIC[lang] ? Promise.resolve(DIC[lang]) : QZ.loadFile('dict/' + lang).then(() => (DIC[lang] = parse(lang)));

  /* Đưa từ tiếng Anh về dạng gốc: studies → study, planned → plan */
  const EN_RULES = [[/ies$/, 'y'], [/(s|x|z|ch|sh)es$/, '$1'], [/([^s])s$/, '$1'], [/ied$/, 'y'], [/([a-z])\1ed$/, '$1'], [/ed$/, 'e'], [/ed$/, ''], [/([a-z])\1ing$/, '$1'], [/ing$/, 'e'], [/ing$/, ''], [/iest$/, 'y'], [/ier$/, 'y'], [/est$/, ''], [/er$/, ''], [/ily$/, 'y'], [/ly$/, '']];
  function findEn(raw) {
    const d = DIC.en, w = raw.toLowerCase().replace(/[’]/g, "'").replace(/'(s|re|ll|ve|d|m)$/, '');
    if (d.map.has(w)) return d.map.get(w);
    for (const [r, x] of EN_RULES) if (r.test(w)) { const b = w.replace(r, x); if (b.length > 1 && d.map.has(b)) return d.map.get(b); }
    return null;
  }
  const findJa = s => { const d = DIC.ja; return d.map.get(s) || d.map.get(d.sur.get(s)) || null; };

  /* Tìm trong ô nhập: chữ Nhật, cách đọc, từ tiếng Anh, hoặc nghĩa tiếng Việt */
  const bare = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const kata = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));
  function search(q) {
    const isJa = /[\u3040-\u30ff\u3400-\u9fff々]/.test(q), out = [], low = q.toLowerCase(), viet = /[À-ỹĐđ]/.test(q);
    const push = (e, r) => { if (e && !out.some(x => x.e === e)) out.push({ e, r }); };
    if (isJa) {
      push(findJa(q), 0); const k = kata(q);
      if (!out.length && KANJI.test(q)) for (let n = q.length - 1; n && !out.length; n--) push(findJa(q.slice(0, n)), 5);   // 食い違って → 食い違う
      for (const e of DIC.ja.list) { const y = kata(e.y); if (e.w === q || y === k) push(e, 1); else if (e.w.startsWith(q) || y.startsWith(k)) push(e, 2); else if (e.w.includes(q)) push(e, 3); if (out.length > 60) break; }
    } else {
      if (!viet) { push(findEn(q), 0); for (const e of DIC.en.list) if (e.w.startsWith(low)) push(e, 2); }
      const f = viet ? s => s.toLowerCase() : bare, t = f(q);
      if (t.length > 1) for (const d of [DIC.en, DIC.ja]) for (const e of d.list) { const ms = f(e.m).split(/[;,(] ?/).map(x => x.trim()); if (ms.includes(t)) push(e, viet ? 1 : 3); else if (ms.some(x => x.startsWith(t + ' '))) push(e, 4); }
    }
    return out.sort((a, b) => a.r - b.r || a.e.w.length - b.e.w.length).slice(0, 12).map(x => x.e);
  }

  /* ---------- Tìm từ dưới ngón tay ---------- */
  function caret(x, y) {
    if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); return p && { n: p.offsetNode, o: p.offset }; }
    if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); return r && { n: r.startContainer, o: r.startOffset }; }
    return null;
  }
  /* Gộp chữ của cả câu lại, vì từ có thể bị cắt đôi bởi thẻ <u>, <b> */
  function around(node, off) {
    const box = node.parentElement.closest('p,li,td,th,dd,dt,h3,h4,figcaption,.tx,.qq,[lang]') || node.parentElement;
    const tw = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), seg = []; let text = '', at = -1;
    for (let n; (n = tw.nextNode());) { if (n === node) at = text.length + off; seg.push([n, text.length]); text += n.data; }
    const pos = i => { let s = seg[0]; for (const x of seg) if (x[1] <= i) s = x; return [s[0], i - s[1]]; };
    return { text, at, range(a, b) { const r = document.createRange(), [n1, o1] = pos(a), [n2, o2] = pos(b - 1); r.setStart(n1, o1); r.setEnd(n2, Math.min(o2 + 1, n2.data.length)); return r; } };
  }
  const hits = (r, x, y) => [...r.getClientRects()].some(c => x >= c.left - 3 && x <= c.right + 3 && y >= c.top - 4 && y <= c.bottom + 4);
  const JA = /[\u3040-\u30ff\u3400-\u9fff々ー]/, KANJI = /[\u3400-\u9fff々]/;

  /* Từ dài nhất trong từ điển có chứa ký tự được chạm */
  function wordJa(c, i) {
    let best = null;
    for (let a = Math.max(0, i - KEEP); a <= i; a++) for (let b = Math.min(c.text.length, a + KEEP); b > i; b--) {
      if (best && b - a <= best.b - best.a) break;
      const e = findJa(c.text.slice(a, b)); if (e) { best = { a, b, e }; break; }
    }
    if (best) return best;
    if (!KANJI.test(c.text[i])) return null;                         // chỉ là trợ từ hoặc đuôi từ
    let a = i, b = i + 1; while (a > 0 && KANJI.test(c.text[a - 1])) a--; while (b < c.text.length && KANJI.test(c.text[b])) b++;
    return { a, b, e: null };
  }
  function wordEn(c, i) {
    const ok = /[A-Za-z'’-]/; if (!ok.test(c.text[i] || '')) return null;
    let a = i, b = i + 1; while (a > 0 && ok.test(c.text[a - 1])) a--; while (b < c.text.length && ok.test(c.text[b])) b++;
    while (a < b && !/[A-Za-z]/.test(c.text[a])) a++; while (b > a && !/[A-Za-z]/.test(c.text[b - 1])) b--;
    if (b - a < 1) return null;
    const w = c.text.slice(a, b); let e = findEn(w);
    if (!e && w.includes('-')) { let p = a; for (const part of w.split('-')) { if (i >= p && i < p + part.length) { e = findEn(part); return { a: p, b: p + part.length, e }; } p += part.length + 1; } }
    return { a, b, e };
  }

  /* ---------- Hộp tra từ ---------- */
  const el = document.createElement('section');
  el.id = 'dict'; el.hidden = true; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Tra từ');
  el.innerHTML = `<form class="d-top" role="search"><input type="search" id="dq" placeholder="Từ Nhật, Anh hoặc nghĩa Việt" aria-label="Từ cần tra" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" class="d-x" aria-label="Đóng tra từ">✕</button></form><div class="d-res" aria-live="polite"></div><label class="d-tg"><input type="checkbox" id="dtap"><span>Tra cả chữ trên nút lựa chọn (tạm khóa việc chọn đáp án)</span></label>`;
  document.body.append(el);
  const inp = el.querySelector('#dq'), res = el.querySelector('.d-res'), tap = el.querySelector('#dtap'), btn = document.querySelector('#dictbtn');
  let back = null, cur = [];

  const mark = r => { if (window.Highlight && CSS.highlights) { if (r) CSS.highlights.set('tra', new Highlight(r)); else CSS.highlights.delete('tra'); } };
  function open(focus) { if (el.hidden) back = document.activeElement; el.hidden = false; btn.setAttribute('aria-expanded', 'true'); if (focus) { inp.focus(); inp.select(); } }
  function close() { if (el.hidden) return; el.hidden = true; tap.checked = false; document.body.classList.remove('d-tap'); btn.setAttribute('aria-expanded', 'false'); mark(null); if (back && back.isConnected) back.focus({ preventScroll: true }); back = null; }

  const keyOf = e => `${e.lang}:${e.w}`;
  const entry = (e, i) => {
    const ja = e.lang === 'ja', on = !!ST.s.saved[keyOf(e)];
    return `<article class="d-e"><p class="d-w"><b lang="${e.lang}">${esc(e.w)}</b>${e.y && e.y !== e.w ? `<span ${ja ? 'lang="ja"' : ''}>${ja ? esc(e.y) : `/${esc(e.y)}/`}</span>` : ''}${spk(e.w, ja ? 'ja-JP' : 'en-US')}</p><p class="d-m">${esc(e.m)}</p>${e.h || e.x ? `<p class="d-h">${ja ? (e.h ? `Hán Việt: ${esc(e.h)}` : '') : esc(e.h || '')}</p>` : ''}<button type="button" class="btn ghost d-s" data-i="${i}" aria-pressed="${on}">${on ? 'Đã lưu, bấm để bỏ' : 'Lưu vào thẻ nhớ'}</button></article>`;
  };
  const links = (w, ja) => { const u = encodeURIComponent(w); return `<p class="d-l">Tra thêm: ${(ja ? [['Mazii', `https://mazii.net/vi-VN/search/word/javi/${u}`], ['Jisho', `https://jisho.org/search/${u}`]] : [['Cambridge', `https://dictionary.cambridge.org/dictionary/english/${u}`]]).concat([['Google Dịch', `https://translate.google.com/?sl=${ja ? 'ja' : 'en'}&tl=vi&text=${u}`]]).map(([n, h]) => `<a href="${h}" target="_blank" rel="noopener">${n}</a>`).join(' · ')}</p>`; };
  /* Không có trong từ điển: tự ghi nghĩa rồi vẫn lưu được */
  const own = (w, ja) => `<p class="d-m">Chưa có “<span ${ja ? 'lang="ja"' : 'lang="en"'}>${esc(w)}</span>” trong từ điển của trang.</p>${links(w, ja)}<form class="d-own" data-w="${esc(w)}" data-lang="${ja ? 'ja' : 'en'}"><label>Tự ghi nghĩa để lưu vào thẻ nhớ <input name="m" required maxlength="120" autocomplete="off"></label><button class="btn ghost" type="submit">Lưu</button></form>`;

  function show(list, w, ja) {
    cur = list; res.innerHTML = list.length ? list.map(entry).join('') + links(w, ja) : own(w, ja); res.scrollTop = 0;
  }
  const msg = t => { cur = []; res.innerHTML = `<p class="muted">${t}</p>`; };
  const failMsg = () => msg('Chưa tải được từ điển. Kiểm tra mạng rồi thử lại.');

  let seq = 0;
  async function run(q) {
    q = q.trim(); const my = ++seq; mark(null);
    if (!q) return msg('Gõ từ cần tra, hoặc đóng hộp này rồi chạm vào từ bất kỳ trong đoạn văn, câu ví dụ, lời thoại.');
    try { await Promise.all([need('ja'), need('en')]); } catch (e) { return failMsg(); }
    if (my === seq) show(search(q), q, JA.test(q));
  }

  /* Đang thi thì không tra; câu hỏi về chính từ đó thì trả lời xong mới tra */
  const VOCAB = new Set(['kanji', 'context', 'para', 'usage', 'p5vocab']);
  function blocked(t) {
    const sb = document.querySelector('.subbar');
    if (sb && !sb.hidden && t.closest('#qsec')) return 'Đang làm đề có bấm giờ. Nộp bài xong bạn tra được mọi từ trong đề.';
    const q = t.closest('.q'); if (q && !q.classList.contains('done') && VOCAB.has(q.dataset.tag)) return 'Câu này đang hỏi về từ vựng. Trả lời xong rồi hãy tra để kết quả đúng với sức mình.';
    return '';
  }
  async function pickAt(x, y, t) {
    const p = caret(x, y); if (!p || !p.n || p.n.nodeType !== 3) return false;
    const c = around(p.n, p.o); let i = c.at, hit = false;
    for (const j of [c.at, c.at - 1]) if (j >= 0 && j < c.text.length && hits(c.range(j, j + 1), x, y)) { i = j; hit = true; break; }
    if (!hit) return false;                                            // chạm vào khoảng trống
    const ch = c.text[i], ja = JA.test(ch); if (!ja && !/[A-Za-z]/.test(ch)) return false;
    if (!ja && !t.closest('[lang="en"]')) return false;                // chữ La-tinh nằm trong câu tiếng Việt
    const why = blocked(t); if (why) { toast(why); return true; }
    const lang = ja ? 'ja' : 'en', my = ++seq;
    if (!DIC[lang]) { open(); msg('Đang tải từ điển…'); }
    try { await need(lang); } catch (e) { open(); failMsg(); return true; }
    if (my !== seq) return true;
    const w = ja ? wordJa(c, i) : wordEn(c, i); if (!w) { if (!el.hidden) msg('Đây là trợ từ hoặc đuôi từ. Hãy chạm vào phần chính của từ.'); return true; }
    const s = c.text.slice(w.a, w.b); open(); inp.value = s; show(w.e ? [w.e] : [], s, ja); mark(c.range(w.a, w.b)); lift(c.range(w.a, w.b));
    return true;
  }
  /* Hộp nằm đáy màn hình: nếu che mất từ vừa chạm thì cuộn lên */
  function lift(r) { const a = r.getBoundingClientRect(), b = el.getBoundingClientRect(); if (a.bottom > b.top - 8 && a.right > b.left) scrollBy({ top: a.bottom - b.top + 40, behavior: 'instant' }); }

  document.addEventListener('click', e => {
    const t = e.target; if (!(t instanceof Element) || el.contains(t) || t.closest('#dictbtn')) return;
    const act = t.closest('a,button,summary,input,label,select');
    if (act) { if (tap.checked && act.classList.contains('opt')) { e.preventDefault(); e.stopPropagation(); pickAt(e.clientX, e.clientY, t); } return; }
    if (!t.closest('main') || String(getSelection()).length) return;
    pickAt(e.clientX, e.clientY, t);
  }, true);
  /* Bôi đen một cụm hoặc bấm đúp: dùng được cả với chữ trong câu tiếng Việt */
  document.addEventListener('mouseup', e => {
    if (!(e.target instanceof Element) || !e.target.closest('main') || e.target.closest('input,select')) return;
    setTimeout(async () => {
      const s = String(getSelection()).trim(); if (!s || s.length > 30 || /\n/.test(s) || !(JA.test(s) || /^[A-Za-z][A-Za-z' -]*$/.test(s))) return;
      const why = blocked(e.target); if (why) return toast(why);
      const ja = JA.test(s), my = ++seq; try { await need(ja ? 'ja' : 'en'); } catch (x) { return; }
      if (my !== seq) return;
      const f = ja ? findJa(s) : findEn(s); if (!f && !e.target.closest('[lang="ja"],[lang="en"]')) return;   // bôi đen chữ Việt thì thôi
      open(); inp.value = s; mark(null); show(f ? [f] : [], s, ja);
    }, 0);
  });

  btn.onclick = () => { if (el.hidden) { open(true); run(inp.value); } else close(); };
  el.querySelector('.d-x').onclick = close;
  let tm; inp.oninput = () => { clearTimeout(tm); tm = setTimeout(() => run(inp.value), 160); };
  el.querySelector('.d-top').onsubmit = e => { e.preventDefault(); clearTimeout(tm); run(inp.value); };
  tap.onchange = () => { document.body.classList.toggle('d-tap', tap.checked); if (tap.checked) toast('Đang ở chế độ tra từ: chạm vào lựa chọn sẽ tra nghĩa, không chọn đáp án.'); };
  res.addEventListener('click', e => {
    const b = e.target.closest('.d-s'); if (!b) return; const x = cur[+b.dataset.i], k = keyOf(x);
    if (ST.s.saved[k]) { ST.dropWord(k); b.textContent = 'Lưu vào thẻ nhớ'; b.setAttribute('aria-pressed', 'false'); }
    else { ST.saveWord(k, { w: x.w, y: x.y, m: x.m, h: x.lang === 'ja' ? x.h : '' }); b.textContent = 'Đã lưu, bấm để bỏ'; b.setAttribute('aria-pressed', 'true'); }
    dispatchEvent(new Event('tuluu'));
  });
  res.addEventListener('submit', e => { const f = e.target.closest('.d-own'); if (!f) return; e.preventDefault(); const m = f.m.value.trim(); if (!m) return; ST.saveWord(`${f.dataset.lang}:${f.dataset.w}`, { w: f.dataset.w, y: '', m, h: '' }); msg('Đã lưu. Thẻ này đến hạn ôn từ ngày mai.'); dispatchEvent(new Event('tuluu')); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !el.hidden) return close();
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName)) { e.preventDefault(); open(true); run(inp.value); }
  });
  addEventListener('hashchange', close);

  window.TRA = { need, findJa, findEn, search };
})();
