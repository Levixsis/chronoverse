// Search over search-data.js (built by build-site.ps1). Every word has to be in the section; headings count more than text.
(() => {
  const q = document.getElementById('q'), box = document.getElementById('hits');
  if (!q || !window.WIKI) return;
  const rows = WIKI.map(r => ({ ...r, top: (r.t + ' ' + r.h).toLowerCase(), low: r.x.toLowerCase() }));
  const SKIP = new Set('a an the is are am was do does did can could i im my me you your we it its to of in on for and or with than how what why where when which who there this that if be because their they get have has best good much many'.split(' '));
  const ALIAS = { dmg: 'damage', bp: 'power', def: 'defence', defense: 'defence', multi: 'form', multiplier: 'form', lag: 'lagging', laggy: 'lagging' };
  let at = -1;

  const plain = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const mark = (s, words) => {
    const rx = new RegExp('(?<![a-z0-9])(' + words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'ig');
    return s.split(rx).map((part, i) => i % 2 ? '<mark>' + plain(part) + '</mark>' : plain(part)).join('');
  };

  // the start of a word counts, the middle of one doesn't: "stall" isn't "install"
  const begins = (s, w) => {
    for (let i = s.indexOf(w); i >= 0; i = s.indexOf(w, i + 1)) if (i === 0 || !/[a-z0-9]/.test(s[i - 1])) return i;
    return -1;
  };

  function find(text) {
    const all = text.toLowerCase().replace(/[?!.,"]/g, ' ').split(/\s+/).filter(Boolean);
    // people type whole questions: drop the filler, and let "humans" find "human"
    const kept = all.filter(w => !SKIP.has(w)).map(w => ALIAS[w] || w).map(w => w.length > 4 && /[^s]s$/.test(w) ? w.slice(0, -1) : w);
    const words = kept.length ? kept : all;
    if (!words.length) return [];
    const need = words.length > 3 ? words.length - 1 : words.length;    // one odd word in a long question may miss
    return rows.map(r => {
      let score = 0, got = 0;
      for (const w of words) {
        const head = begins(r.top, w), body = begins(r.low, w);
        if (head < 0 && body < 0) continue;
        got++;
        score += head >= 0 ? 10 + (r.h.toLowerCase().startsWith(w) || r.t.toLowerCase().startsWith(w) ? 6 : 0) : 0;
        if (body >= 0) score += 2;
      }
      if (got < need) return null;
      score += got * 4;
      if (r.p === 'changelog') score -= 14;    // the guide about a thing beats the post that announced it
      if (!r.h) score += 2;
      return { r, score, words };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 8);
  }

  function show() {
    const hits = find(q.value.trim());
    at = -1;
    box.hidden = !q.value.trim();
    box.innerHTML = hits.length ? hits.map(({ r, words }) => {
      const i = Math.max(0, Math.min(...words.map(w => begins(r.low, w)).filter(n => n >= 0).concat(r.low.length)) - 40);
      const cut = r.x.slice(i === r.low.length - 40 ? 0 : i, i + 130);
      return `<a href="${r.p}.html${r.a ? '#' + r.a : ''}"><b>${mark(r.h || r.t, words)}</b><i>${plain(r.h ? r.t : 'Guide')}</i><span>${mark(cut, words)}</span></a>`;
    }).join('') : '<p>Nothing found. Try one word, like "zenkai" or "stall".</p>';
  }

  q.addEventListener('input', show);
  q.addEventListener('focus', () => { if (q.value.trim()) show(); });
  q.addEventListener('keydown', e => {
    const links = [...box.querySelectorAll('a')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!links.length) return;
      e.preventDefault();
      at = (at + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
      links.forEach((a, i) => a.classList.toggle('on', i === at));
      links[at].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && links.length) {
      links[Math.max(0, at)].click();
      box.hidden = true;
    } else if (e.key === 'Escape') { box.hidden = true; q.blur(); }
  });
  box.addEventListener('click', e => { if (e.target.closest('a')) box.hidden = true; });
  document.addEventListener('click', e => { if (!e.target.closest('.find')) box.hidden = true; });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); }
  });
})();

// On a phone the list of sections starts closed, on a wide screen it follows along
(() => {
  const toc = document.querySelector('.toc');
  if (!toc) return;
  if (matchMedia('(max-width:1179px)').matches) toc.querySelector('details').open = false;
  const links = new Map([...toc.querySelectorAll('a')].map(a => [a.hash.slice(1), a]));
  const heads = [...document.querySelectorAll('main h2[id]')];
  const spot = () => {
    let now = heads[0];
    for (const h of heads) if (h.getBoundingClientRect().top < 140) now = h;
    links.forEach((a, id) => id === now.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', spot, { passive: true });
  spot();
})();
