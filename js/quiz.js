/* Tải nội dung bài, vẽ khối kiến thức, vẽ và chấm câu hỏi. Định dạng nội dung: xem README.md */
(function () {
  'use strict';
  const { LES } = ST;

  /* ---------- Tải nội dung theo nhu cầu ---------- */
  const DATA = {}, MORE = {}, files = {};
  window.L = (id, o) => { DATA[id] = o; };
  window.M = (id, o) => { MORE[id] = o; };                    // phần giảng thêm: data/more/<tuyến>/*.js
  function loadFile(f) {
    return files[f] || (files[f] = new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = `data/${f}.js?v=${INDEX.v}`; s.onload = ok;
      s.onerror = () => { delete files[f]; s.remove(); no(new Error('Không tải được nội dung bài. Kiểm tra mạng rồi thử lại.')); };
      document.head.append(s);
    }));
  }
  const loadMore = id => MORE[id] || !LES[id].x ? Promise.resolve() : loadFile('more/' + LES[id].f).catch(() => {});   // thiếu phần giảng thêm thì bài vẫn mở được
  const load = async id => { await Promise.all([DATA[id] || loadFile(LES[id].f), loadMore(id)]); if (!DATA[id]) throw new Error('Bài này chưa có nội dung.'); return DATA[id]; };
  const more = id => MORE[id] || {};
  const sumBox = id => { const s = more(id).s; return s ? `<section class="card sum"><h2>Ý chính cần nhớ</h2><ul>${s.map(x => `<li>${x}</li>`).join('')}</ul></section>` : ''; };
  const deepBox = id => { const x = more(id).x; return x ? `<section class="deep"><h2>Giảng kỹ</h2>${x.map(([h, ...ps]) => `<h3>${h}</h3>${ps.map(p => `<p>${p}</p>`).join('')}`).join('')}</section>` : ''; };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const attr = s => esc(String(s).replace(/<[^>]+>/g, ''));
  const spk = (text, lang) => `<button class="spk" type="button" data-say="${attr(text)}" data-lang="${lang}" aria-label="Nghe: ${attr(text).slice(0, 40)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg></button>`;
  const paras = t => t.trim().startsWith('<') ? t : t.trim().split(/\n+/).map(x => `<p>${x.trim()}</p>`).join('');

  /* ---------- Khối kiến thức ---------- */
  function blocks(k, lang) {
    let card = 0;
    return (k || []).map(b => {
      const [ty, a, c] = b;
      switch (ty) {
        case 'p': return `<p>${a}</p>`;
        case 'h': return `<h3>${a}</h3>`;
        case 'ul': case 'ol': return `<${ty}>${a.map(x => `<li>${x}</li>`).join('')}</${ty}>`;
        case 'tip': return `<div class="note tip"><b>Mẹo làm bài</b><p>${a}</p></div>`;
        case 'trap': return `<div class="note trap"><b>Bẫy thường gặp</b><p>${a}</p></div>`;
        case 'table': return `<div class="scroll"><table><thead><tr>${a.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${c.map(r => `<tr>${r.map((x, i) => i ? `<td>${x}</td>` : `<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
        case 'flow': return `<ol class="flow">${a.map(x => `<li>${x}</li>`).join('')}</ol>`;
        case 'cmp': return `<div class="cmp">${b.slice(1).map(([t, xs]) => `<section><h4>${t}</h4><ul>${xs.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}</div>`;
        case 'grid2': return `<figure class="grid2"><div class="gy"><span>${a.y}</span></div><div class="gc">${a.c.map(([t, d]) => `<div><b>${t}</b><span>${d}</span></div>`).join('')}</div><div class="gx">${a.x}</div></figure>`;
        case 'fig': return `<figure class="fig">${a}${c ? `<figcaption>${c}</figcaption>` : ''}</figure>`;
        case 'read': return `<div class="passage" lang="${lang.slice(0, 2)}">${paras(a)}</div>`;
        case 'ex': return `<ul class="exs">${a.map(([s, v]) => `<li><span lang="${lang.slice(0, 2)}">${s}</span>${spk(s, lang)}<small>${v}</small></li>`).join('')}</ul>`;
        case 'words': return `<div class="words">${a.map(([w, y, vi, hv, ex, ev]) => { card++; return `<article class="word"><div class="w-a"><b lang="ja">${w}</b><span lang="ja">${y}</span>${spk(w, 'ja-JP')}</div><div class="w-b"><p class="w-vi">${vi}${hv ? ` <i>${hv}</i>` : ''}</p><p lang="ja" class="w-ex">${ex} ${spk(ex, 'ja-JP')}</p><p class="w-ev">${ev}</p></div></article>`; }).join('')}</div>`;
        case 'gram': return `<div class="grams">${a.map(([p, m, cn, nu, ...exs]) => { card++; let h = ''; for (let i = 0; i < exs.length; i += 2) h += `<li><span lang="ja">${exs[i]}</span>${spk(exs[i], 'ja-JP')}<small>${exs[i + 1]}</small></li>`; return `<article class="gram"><h4 lang="ja">${p}</h4><p class="g-m">${m}</p><p class="g-c"><span>Nối</span> <span lang="ja">${cn}</span></p>${nu ? `<p class="g-n">${nu}</p>` : ''}<ul class="exs">${h}</ul></article>`; }).join('')}</div>`;
        case 'terms': return `<dl class="terms">${a.map(([t, vi, d]) => { card++; return `<div><dt>${t} ${spk(t, 'en-US')}</dt><dd><b>${vi}</b>${d ? ` ${d}` : ''}</dd></div>`; }).join('')}</dl>`;
        default: return '';
      }
    }).join('');
  }
  /* Thẻ nhớ lấy từ các khối words / gram / terms theo đúng thứ tự xuất hiện */
  function cardsOf(C) {
    const out = [];
    for (const [ty, a] of C.k || []) {
      if (ty === 'words') a.forEach(([w, y, vi, hv, ex, ev]) => out.push({ f: w, lang: 'ja-JP', say: w, b: `<p class="c-y" lang="ja">${y}</p><p class="c-m">${vi}${hv ? ` <i>${hv}</i>` : ''}</p><p lang="ja">${ex}</p><p class="c-s">${ev}</p>` }));
      if (ty === 'gram') a.forEach(([p, m, cn, nu, ex, ev]) => out.push({ f: p, lang: 'ja-JP', say: ex, b: `<p class="c-m">${m}</p><p class="c-s" lang="ja">${cn}</p><p lang="ja">${ex}</p><p class="c-s">${ev}</p>` }));
      if (ty === 'terms') a.forEach(([t, vi, d]) => out.push({ f: t, lang: 'en-US', say: t, b: `<p class="c-m">${vi}</p>${d ? `<p>${d}</p>` : ''}` }));
    }
    return out;
  }

  /* ---------- Chuẩn hóa câu hỏi ---------- */
  const SPOKEN = new Set(['quick', 'p1', 'p2']);
  function mk(lid, i, a, g) {
    const tag = a[0], id = `${lid}.${i}`, T = TRACKS[LES[lid].tr];
    if (tag === 'star') {
      const [, pre, p, post, si, e] = a, bl = p.map((_, k) => k === si ? '<span class="bk star">★</span>' : '<span class="bk"></span>').join('');
      return { id, tag, T, g, q: `${pre}${bl}${post}`, o: p, c: [si], e: `<span lang="ja">${pre}${p.map((x, k) => k === si ? `<u><b>${x}</b></u>` : `<u>${x}</u>`).join(' ')}${post}</span><br>${e || ''}` };
    }
    const [, q, o, e, x] = a, m = (x && x.m) || 1;
    if (typeof o === 'string') { const en = o === 'T' || o === 'F'; return { id, tag, T, g, q, o: en ? ['True', 'False'] : ['Đúng', 'Sai'], c: [o === 'T' || o === 'Đ' ? 0 : 1], fix: true, e }; }
    return { id, tag, T, g, q, o, c: Array.from({ length: m }, (_, k) => k), multi: m > 1 || !!(x && x.all), all: !!(x && x.all), e, sp: SPOKEN.has(tag) || !!(g && g.sp) };
  }
  function build(lid, C) {
    const out = [], v = more(lid).v || []; let i = 0, gi = 0;
    for (const x of C.q || []) {
      if (Array.isArray(x)) out.push(mk(lid, i++, x, null));
      else { const g = Object.assign({ key: `${lid}~${i}`, v: v[gi++] }, x); for (const y of x.q) out.push(mk(lid, i++, y, g)); }
    }
    return out;
  }
  /* Lấy câu theo mã (từ nhiều bài khác nhau), gom câu cùng đoạn văn lại gần nhau */
  async function fetchItems(ids) {
    const got = [];
    for (const id of ids) {
      const lid = id.slice(0, id.lastIndexOf('.'));
      try { const it = build(lid, await load(lid))[+id.slice(id.lastIndexOf('.') + 1)]; if (it) got.push(it); } catch (e) { /* bỏ qua câu không tải được */ }
    }
    const out = [];
    for (const it of got) { if (out.includes(it)) continue; out.push(it); if (it.g) got.filter(x => x !== it && x.g && x.g.key === it.g.key).forEach(x => { if (!out.includes(x)) out.push(x); }); }
    return out;
  }

  const num = s => { const t = String(s).replace(/[,$%€£¥\s[\]]|USD|ngày|tuần/g, ''); return /^-?\d+(\.\d+)?$/.test(t) ? parseFloat(t) : NaN; };
  function order(it) {
    const ix = it.o.map((_, i) => i);
    if (it.fix) return ix;
    if (it.o.every(x => !isNaN(num(x)))) return ix.sort((a, b) => num(it.o[a]) - num(it.o[b]));
    const r = ST.rng(it.id); r(); r();
    for (let i = ix.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ix[i], ix[j]] = [ix[j], ix[i]]; }
    return ix;
  }
  const label = (it, k) => it.T.id === 'n1' ? String(k + 1) : 'ABCDEFG'[k];
  const isOk = (it, sel) => sel && sel.length === it.c.length && it.c.every(x => sel.includes(x));

  /* Lời thoại: "F:… \n M:…" */
  const script = s => s.trim().split(/\n+/).map(l => { const m = l.trim().match(/^([FMN]\d?)[:：]\s*(.*)$/); return m ? [m[1], m[2]] : ['N', l.trim()]; });
  const WHO = { ja: { F: '女', M: '男', N: '―' }, en: { F: 'Woman', M: 'Man', N: 'Narrator' } };
  const transcript = (lines, lang) => { const w = WHO[lang.slice(0, 2)] || WHO.en; return `<div class="script" lang="${lang.slice(0, 2)}">${lines.map(([a, t]) => `<p><b>${w[a[0]]}${a[1] || ''}</b> ${t}</p>`).join('')}</div>`; };
  const player = (key, peek) => `<div class="player" data-player="${key}"><button type="button" class="btn play" data-act="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5L8 5.5Z"/></svg><span>Nghe</span></button><button type="button" class="btn ghost" data-act="slow">Nghe chậm</button>${peek ? '<button type="button" class="btn ghost" data-act="peek">Hiện lời thoại</button>' : ''}<p class="pnote" role="status"></p></div>`;

  /* ---------- Bộ câu hỏi ----------
     o: { mode: 'learn' | 'test', saved: {qid: [..]}, shown: bool, onAnswer(it, sel, peeked), start: số câu bắt đầu } */
  function mount(root, items, o) {
    const sel = {}, peeked = {}, ord = {}, by = {};
    items.forEach(it => { by[it.id] = it; ord[it.id] = order(it); if (o.saved && o.saved[it.id] != null) sel[it.id] = [].concat(o.saved[it.id]); });
    let reveal = !!o.shown, last = null, n = o.start || 0;
    const ja = it => it.T.id === 'n1';
    const lgOf = (it, s) => ja(it) ? 'lang="ja"' : /[À-ỹĐđ]/.test(s.replace(/<[^>]+>/g, '')) ? '' : 'lang="en"';     // câu tiếng Anh thì đánh dấu để tra từ và trình đọc màn hình đọc đúng
    const done = it => o.mode === 'learn' ? !!sel[it.id] : reveal;

    root.innerHTML = items.map(it => {
      let ctx = '';
      if (it.g && it.g.key !== last) {
        const g = it.g, lg = it.T.lang;
        ctx = `<div class="ctx" data-g="${g.key}">${g.h ? `<p class="ctx-h">${g.h}</p>` : ''}${g.p ? `<div class="passage" lang="${lg.slice(0, 2)}">${paras(g.p)}</div>` : ''}${g.s ? player('g:' + g.key, true) + '<div class="tr" hidden></div>' : ''}${g.v || g.w ? '<div class="vi" hidden></div>' : ''}</div>`;
      }
      last = it.g ? it.g.key : null; n++;
      const tg = TAGS[it.tag] || {};
      return `${ctx}<article class="q" data-tag="${it.tag}" id="q-${it.id}" data-q="${it.id}"><header><b>Câu ${n}</b><span>${tg.n || ''}${tg.d && ja(it) ? ` · ${tg.d}` : ''}</span></header><div class="qq" ${lgOf(it, it.q)}></div>${it.multi ? `<p class="hint">${it.all ? 'Chọn tất cả đáp án đúng.' : `Chọn ${it.c.length} đáp án.`}</p>` : ''}<div class="opts" role="group" aria-label="Lựa chọn câu ${n}"></div><div class="fb" aria-live="polite"></div></article>`;
    }).join('');

    /* TOEIC có giọng Mỹ, Anh, Úc, Canada: đổi giọng theo bài nếu thiết bị có, không có thì dùng giọng Mỹ */
    const voice = (it, key) => it.T.id === 'toeic' ? ['en-US', 'en-GB', 'en-AU', 'en-US', 'en-CA', 'en-GB'][Math.floor(ST.rng('giong' + key)() * 6)] : it.T.lang;
    const lines = it => {
      const ls = [], g = it.g;
      if (it.sp && !g) { const a = it.tag === 'quick' || it.tag === 'p2'; const w = ST.rng(it.id)() > 0.5 ? ['F', 'M'] : ['M', 'F']; if (a) ls.push([w[0], it.q]); ord[it.id].forEach((k, i) => ls.push([w[1], `${it.T.id === 'n1' ? i + 1 : 'ABCD'[i]}。 ${it.o[k]}`])); }
      return ls;
    };
    const groupLines = g => {
      const its = items.filter(x => x.g && x.g.key === g.key), ls = [];
      if (g.n) ls.push(['N', g.n]);
      ls.push(...script(g.s));
      if (g.sp) its.forEach(it => { ls.push(['N', it.q]); ord[it.id].forEach((k, i) => ls.push(['N', `${i + 1}。 ${it.o[k]}`])); });
      else if (g.n && its.length === 1) ls.push(['N', its[0].q]);
      return ls;
    };

    function draw(it) {
      const el = root.querySelector(`[data-q="${it.id}"]`), d = done(it), s = sel[it.id] || [], ok = isOk(it, s);
      const hide = !!(it.sp && !d && !peeked[it.id]);
      const showQ = !hide || it.tag === 'p1';
      el.querySelector('.qq').innerHTML = showQ ? it.q : (it.g ? '<span class="muted">Câu hỏi và lựa chọn nằm trong bài nghe.</span>' : '<span class="muted">Nghe câu nói rồi chọn câu đáp phù hợp.</span>');
      if (it.sp && !it.g && !el.querySelector('.player')) el.querySelector('.qq').insertAdjacentHTML('afterend', player('q:' + it.id, true));
      el.querySelector('.opts').innerHTML = ord[it.id].map((k, i) => {
        const c = it.c.includes(k), m = s.includes(k);
        const cls = d ? (c ? 'ok' : m ? 'no' : 'off') : m ? 'on' : '';
        return `<${d ? 'div' : 'button type="button"'} class="opt ${cls}" data-k="${k}" ${d ? '' : `aria-pressed="${m}"`}><span class="mk">${d && c ? '✓' : d && m ? '✕' : label(it, i)}</span><span class="tx" ${lgOf(it, String(it.o[k]))}>${hide ? '' : it.o[k]}</span>${d && (c || m) ? `<span class="sr">${c ? 'Đáp án đúng' : 'Bạn đã chọn'}</span>` : ''}</${d ? 'div' : 'button'}>`;
      }).join('');
      el.classList.toggle('hide-tx', hide);
      const fb = el.querySelector('.fb');
      el.classList.toggle('done', d);
      if (d) {
        const right = it.c.map(x => ord[it.id].indexOf(x)).sort().map(x => label(it, x)).join(', ');
        fb.innerHTML = `<div class="exp ${ok ? 'good' : 'bad'}"><b>${ok ? 'Đúng' : s.length ? `Chưa đúng. Đáp án: ${right}` : `Chưa trả lời. Đáp án: ${right}`}</b><div>${it.e}</div>${peeked[it.id] ? '<p class="muted">Bạn đã xem chữ trước khi trả lời nên câu này không tính vào kết quả nghe.</p>' : ''}</div>`;
      } else if (it.multi && o.mode === 'learn') fb.innerHTML = `<button type="button" class="btn" data-act="check" ${(it.all ? s.length : s.length === it.c.length) ? '' : 'disabled'}>Kiểm tra</button>`;
      else fb.innerHTML = '';
      if (d && it.g && it.g.s) { const box = root.querySelector(`[data-g="${it.g.key}"] .tr`); if (box && box.hidden && items.filter(x => x.g && x.g.key === it.g.key).every(done)) { box.hidden = false; box.innerHTML = transcript(script(it.g.s), it.T.lang); } }
      if (d && it.g && (it.g.v || it.g.w)) { const box = root.querySelector(`[data-g="${it.g.key}"] .vi`); if (box && box.hidden && items.filter(x => x.g && x.g.key === it.g.key).every(done)) { box.hidden = false; box.innerHTML = (it.g.v ? `<details><summary>Bản dịch tiếng Việt</summary>${script(it.g.v).map(([a, t]) => `<p>${it.g.s && a !== 'N' ? `<b>${{ F: 'Nữ', M: 'Nam' }[a[0]] || ''}${a[1] ? ' ' + a[1] : ''}:</b> ` : ''}${t}</p>`).join('')}</details>` : '') + (it.g.w ? `<details><summary>Từ khó trong bài (${it.g.w.length})</summary><ul class="gl">${it.g.w.map(([w, y, m]) => `<li><b lang="${it.T.lang.slice(0, 2)}">${w}</b>${y ? ` <span lang="${it.T.lang.slice(0, 2)}">${y}</span>` : ''} ${m}</li>`).join('')}</ul></details>` : ''); } }
    }
    items.forEach(draw);

    const pending = {};
    root.onclick = e => {
      const b = e.target.closest('button'); if (!b || !root.contains(b)) return;
      const pl = b.closest('.player');
      if (pl) {
        const [kind, key] = [pl.dataset.player[0], pl.dataset.player.slice(2)], note = pl.querySelector('.pnote');
        const it = kind === 'q' ? by[key] : items.find(x => x.g && x.g.key === key);
        if (b.dataset.act === 'peek') {
          const its = kind === 'q' ? [it] : items.filter(x => x.g && x.g.key === key);
          its.forEach(x => { if (!done(x)) peeked[x.id] = true; draw(x); });
          if (kind === 'g') { const box = pl.parentElement.querySelector('.tr'); box.hidden = false; box.innerHTML = transcript(script(it.g.s), it.T.lang); }
          b.remove(); return;
        }
        if (pl.classList.contains('playing')) { SAY.stop(); return; }
        const rate = (b.dataset.act === 'slow' ? 0.75 : 1) * (ST.s.cfg.rate || 1), play = pl.querySelector('.play span');
        const r = SAY.play(kind === 'q' ? lines(it) : groupLines(it.g), voice(it, key), rate, () => { pl.classList.remove('playing'); play.textContent = 'Nghe lại'; });
        if (r === 'ok' || r === 'novoice') { pl.classList.add('playing'); play.textContent = 'Dừng'; }
        const lg = it.T.lang === 'ja-JP' ? 'tiếng Nhật' : 'tiếng Anh';
        note.textContent = r === 'novoice' ? `Thiết bị chưa có giọng ${lg}. Xem cách cài ở mục Cài đặt, hoặc bấm "Hiện lời thoại" để luyện bằng chữ.` : r === 'unsupported' ? 'Trình duyệt này không đọc được thành tiếng. Hãy bấm "Hiện lời thoại".' : '';
        return;
      }
      const art = b.closest('.q'); if (!art) return;
      const it = by[art.dataset.q]; if (done(it)) return;
      if (b.classList.contains('opt')) {
        const k = +b.dataset.k;
        if (it.multi) { let s = pending[it.id] || (o.mode === 'test' ? sel[it.id] || [] : []); s = s.includes(k) ? s.filter(x => x !== k) : it.all ? [...s, k] : [...s, k].slice(-it.c.length); pending[it.id] = s; if (o.mode === 'test') { sel[it.id] = s; if (!s.length) delete sel[it.id]; o.onAnswer(it, s); draw(it); } else drawPending(it, s); }
        else { sel[it.id] = [k]; o.onAnswer(it, [k], peeked[it.id]); draw(it); }
        const again = art.querySelector(`.opt[data-k="${k}"]`); if (again && again.tagName === 'BUTTON') again.focus({ preventScroll: true });
      } else if (b.dataset.act === 'check') { sel[it.id] = pending[it.id]; o.onAnswer(it, sel[it.id], peeked[it.id]); draw(it); }
    };
    /* câu nhiều đáp án ở chế độ học: mới chọn, chưa bấm Kiểm tra */
    function drawPending(it, s) {
      const el = root.querySelector(`[data-q="${it.id}"]`);
      el.querySelectorAll('.opt').forEach(b => { const on = s.includes(+b.dataset.k); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      el.querySelector('[data-act="check"]').disabled = it.all ? !s.length : s.length !== it.c.length;
    }

    return {
      sel, isOk: it => isOk(it, sel[it.id]), peeked,
      left: () => items.filter(it => !sel[it.id]).length,
      firstLeft: () => { const it = items.find(x => !sel[x.id]); return it && root.querySelector(`[data-q="${it.id}"]`); },
      reveal() { reveal = true; items.forEach(draw); }
    };
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('.spk'); if (!b) return;
    e.preventDefault();
    if (b.classList.contains('playing')) { SAY.stop(); return; }
    const r = SAY.play([['F', b.dataset.say]], b.dataset.lang, ST.s.cfg.rate || 1, () => b.classList.remove('playing'));
    if (r === 'ok' || r === 'novoice') b.classList.add('playing');
    if (r === 'novoice' && window.toast) toast(`Thiết bị chưa có giọng đọc ${b.dataset.lang === 'ja-JP' ? 'tiếng Nhật' : 'tiếng Anh'}. Xem cách cài trong Cài đặt.`);
  });

  window.QZ = { loadFile, load, more, sumBox, deepBox, blocks, cardsOf, build, fetchItems, mount, esc, spk };
})();
