/* Đọc thành tiếng bằng giọng có sẵn của thiết bị (Web Speech API). */
window.SAY = (function () {
  'use strict';
  const synth = window.speechSynthesis;
  let voices = [], live = [], onEnd = null;
  const refresh = () => { voices = synth ? synth.getVoices() : []; dispatchEvent(new Event('voices')); };
  if (synth) { refresh(); synth.addEventListener && synth.addEventListener('voiceschanged', refresh); }

  const FEMALE = /nanami|haruka|ayumi|sayaka|kyoko|o-ren|mizuki|aoi|mayu|shiori|zira|jenny|aria|samantha|michelle|ava|emma|susan|karen|moira|tessa|libby|sonia|maisie|hazel|natasha|clara|catherine|linda|heather|female|google 日本語|google us english/i;
  const MALE = /keita|ichiro|otoya|hattori|daichi|naoki|masaru|david|mark|guy|daniel|alex|fred|ryan|andrew|brian|christopher|eric|roger|thomas|george|william|liam|james|richard|sean|male/i;
  const isMale = v => MALE.test(v.name) && !/female/i.test(v.name);

  const list = lang => voices.filter(v => v.lang.replace('_', '-').toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()))
    .sort((a, b) => (b.lang === lang) - (a.lang === lang) || /natural|online|neural|enhanced|premium/i.test(b.name) - /natural|online|neural|enhanced|premium/i.test(a.name));

  function voiceFor(lang, who) {
    const vs = list(lang); if (!vs.length) return { v: null, pitch: 1 };
    const male = who[0] === 'M', f = vs.find(v => !isMale(v) && FEMALE.test(v.name)) || vs.find(v => !isMale(v)) || vs[0], m = vs.find(isMale);
    if (male) return m ? { v: m, pitch: who === 'M2' ? 0.8 : 1 } : { v: f, pitch: who === 'M2' ? 0.55 : 0.7 };
    if (who[0] === 'F') return { v: f, pitch: who === 'F2' ? 1.35 : 1.1 };
    return { v: f, pitch: 0.95 };
  }
  const strip = t => t.replace(/<[^>]+>/g, '').replace(/[＿_]{2,}/g, '、').replace(/[（(]注?\d*[）)]/g, '');
  const parts = t => (strip(t).match(/[^。！？.!?]+[。！？.!?」』"]*/g) || [strip(t)]).map(x => x.trim()).filter(Boolean);

  function stop() { live = []; if (synth) synth.cancel(); if (onEnd) { const f = onEnd; onEnd = null; f(); } }

  /* lines: [['F','…'], ['M','…']] */
  function play(lines, lang, rate, done) {
    if (!synth) return 'unsupported';
    stop(); onEnd = done || null;
    for (const [who, text] of lines) {
      const { v, pitch } = voiceFor(lang, who);
      for (const p of parts(text)) {
        const u = new SpeechSynthesisUtterance(p);
        u.lang = lang; if (v) u.voice = v; u.pitch = pitch; u.rate = rate || 1; live.push(u);
      }
    }
    if (!live.length) { stop(); return 'empty'; }
    const mine = live;
    live[live.length - 1].onend = () => { if (live === mine) stop(); };
    live.forEach(u => { u.onerror = e => { if (live === mine && e.error !== 'interrupted' && e.error !== 'canceled') stop(); }; synth.speak(u); });
    return voices.length && !list(lang).length ? 'novoice' : 'ok';
  }
  addEventListener('hashchange', stop); addEventListener('pagehide', stop);
  return { play, stop, has: lang => !!list(lang).length, supported: !!synth, get busy() { return live.length > 0; } };
})();
