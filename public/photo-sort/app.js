// Photo sorting form (2026-12-21). One card per Instagram post. Answers live in localStorage until sent.
(() => {
  const KEY = 'lashedink-photo-sort-v1';
  const $ = (id) => document.getElementById(id);
  const el = (tag, props = {}, ...kids) => {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids.filter(Boolean));
    return n;
  };
  let data, saved = {}, view = 'check';
  const cards = new Map();
  let storageOk = true;

  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { saved = {}; }
  const store = () => {
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { storageOk = false; }
  };

  // The answer for a post: Tati's saved one over the starting one.
  // svc: service id or "other". also: second service id or "". split: per-photo services when a post mixes them.
  const answer = (p) => ({ svc: p.svc, other: '', also: p.also || '', skip: false, split: p.split ? p.split.map((svc) => ({ svc, other: '' })) : null, ok: false, ...saved[p.id] });
  const update = (p, patch) => { saved[p.id] = { ...answer(p), ...patch }; store(); progress(); };
  const isGuess = (p) => p.basis === 'guess';
  const isPhoto = (p) => p.group !== 'Not a service photo';
  const needsCheck = (p) => isGuess(p) && isPhoto(p);
  const label = (id) => (data.services.find((s) => s.id === id) || {}).label || '';
  const parts = (p, a) => (a.split ? a.split : [{ svc: a.svc, other: a.other }]);
  const missingOther = (p) => parts(p, answer(p)).some((x) => x.svc === 'other' && !x.other.trim());

  function options(select, value, { none } = {}) {
    if (none) select.append(new Option(none, ''));
    const groups = [...new Set(data.services.map((s) => s.group))];
    for (const g of groups) {
      const og = el('optgroup', { label: g });
      data.services.filter((s) => s.group === g).forEach((s) => og.append(new Option(s.label, s.id)));
      select.append(og);
    }
    if (!none) select.append(new Option('Other (type it)', 'other'));
    select.value = value;
  }

  // One service dropdown with its "Other" box.
  function picker(id, text, value, onChange) {
    const wrap = el('div');
    const sel = el('select', { id });
    options(sel, value.svc);
    const box = el('input', { type: 'text', value: value.other || '', placeholder: 'Type the service', maxLength: 120 });
    box.setAttribute('aria-label', `${text}: type the service`);
    box.style.marginTop = '8px';
    box.hidden = value.svc !== 'other';
    const err = el('p', { className: 'err', id: `${id}-err`, textContent: 'Type the service, or pick one from the list.', hidden: true });
    box.setAttribute('aria-describedby', err.id);
    const clear = () => { box.classList.remove('bad'); box.removeAttribute('aria-invalid'); err.hidden = true; };
    sel.addEventListener('change', () => {
      box.hidden = sel.value !== 'other';
      clear();
      onChange({ svc: sel.value, other: box.value });
      if (!box.hidden) box.focus();
    });
    box.addEventListener('input', () => { clear(); onChange({ svc: 'other', other: box.value }); });
    wrap.append(el('label', { htmlFor: id, textContent: text }), sel, box, err);
    wrap.flag = () => {
      if (sel.value !== 'other' || box.value.trim()) return;
      box.classList.add('bad'); box.setAttribute('aria-invalid', 'true'); err.hidden = false;
      return box;
    };
    return wrap;
  }

  function card(p) {
    const li = el('li', { className: 'card', id: `p${p.n}` });
    let shown = 0;
    const alt = (i) => `Instagram post ${p.n}${p.media.length > 1 ? `, photo ${i + 1} of ${p.media.length}` : ''}`;
    const img = el('img', { src: p.media[0].thumb, alt: alt(0), loading: 'lazy', decoding: 'async', width: 640, height: 640 });
    const main = el('button', { type: 'button', className: 'pic' }, img);
    main.setAttribute('aria-label', `See ${alt(0)} larger`);
    main.addEventListener('click', () => { $('zoomImg').src = p.media[shown].thumb; $('zoomImg').alt = alt(shown); $('zoom').showModal(); });
    li.append(main);
    if (p.media.length > 1) {
      const strip = el('div', { className: 'slides' });
      p.media.forEach((m, i) => {
        const b = el('button', { type: 'button', className: 'pic' }, el('img', { src: m.thumb, alt: '', loading: 'lazy', width: 72, height: 72 }));
        b.setAttribute('aria-label', `Show ${alt(i)}`);
        b.setAttribute('aria-pressed', String(i === 0));
        b.addEventListener('click', () => {
          shown = i; img.src = m.thumb; img.alt = alt(i);
          main.setAttribute('aria-label', `See ${alt(i)} larger`);
          [...strip.children].forEach((c, k) => c.setAttribute('aria-pressed', String(k === i)));
        });
        strip.append(b);
      });
      li.append(strip);
    }
    const basis = { caption: 'From your caption', hashtag: 'From your hashtag', guess: isPhoto(p) ? 'Our guess' : 'Not a service photo' }[p.basis];
    const post = el('a', { href: `https://www.instagram.com/p/${p.id}/`, target: '_blank', rel: 'noopener', textContent: `Post ${p.n}, ${p.when}` });
    li.append(el('p', { className: 'meta' }, el('span', { className: 'basis', textContent: basis }), post));
    if (p.caption) li.append(el('details', { className: 'cap' }, el('summary', { textContent: p.caption })));

    const fields = el('div', { className: 'fields' });
    li.append(fields);
    const ok = el('button', { type: 'button', className: 'btn line ok' });
    const paint = () => {
      const a = answer(p);
      li.classList.toggle('off', a.skip);
      ok.textContent = a.ok ? 'Checked' : 'Looks right';
      ok.setAttribute('aria-pressed', String(a.ok));
    };
    const draw = () => {
      const a = answer(p);
      fields.replaceChildren();
      const pickers = [];
      if (a.split) {
        a.split.forEach((v, i) => pickers.push(picker(`s${p.n}-${i}`, `Photo ${i + 1}`, v, (nv) => {
          const split = answer(p).split.map((x, k) => (k === i ? nv : x));
          update(p, { split, ok: split.every((x) => x.svc !== 'other' || x.other.trim()) }); paint();
        })));
      } else {
        pickers.push(picker(`s${p.n}`, 'Service', a, (nv) => { update(p, { ...nv, ok: nv.svc !== 'other' || !!nv.other.trim() }); paint(); }));
        const also = el('select', { id: `a${p.n}` });
        options(also, a.also, { none: 'Nothing else' });
        also.addEventListener('change', () => { update(p, { also: also.value, ok: true }); paint(); });
        pickers.push(el('div', {}, el('label', { htmlFor: also.id, textContent: 'Also in this photo' }), also));
      }
      fields.append(...pickers);
      if (p.media.length > 1) {
        const box = el('input', { type: 'checkbox', checked: !!a.split });
        box.addEventListener('change', () => {
          const cur = answer(p);
          update(p, { split: box.checked ? p.media.map(() => ({ svc: cur.svc, other: cur.other })) : null });
          draw(); paint();
          fields.querySelector('input[type=checkbox]').focus();
        });
        fields.append(el('label', { className: 'check' }, box, `These ${p.media.length} photos are different services`));
      }
      const skip = el('input', { type: 'checkbox', checked: a.skip });
      skip.addEventListener('change', () => { update(p, { skip: skip.checked, ok: true }); paint(); });
      fields.append(el('label', { className: 'check' }, skip, "Don't use this on the site"));
      if (needsCheck(p)) fields.append(ok);
      li.flag = () => pickers.map((x) => x.flag && x.flag()).find(Boolean);
    };
    ok.addEventListener('click', () => {
      const a = answer(p);
      if (!a.ok) { const bad = li.flag(); if (bad) return bad.focus(); }
      update(p, { ok: !a.ok }); paint();
    });
    draw(); paint();
    return li;
  }

  const left = () => data.posts.filter((p) => needsCheck(p) && !answer(p).ok);
  function progress() {
    const total = data.posts.filter(needsCheck).length;
    const n = left().length;
    $('count').textContent = n ? `${total - n} of ${total} guesses checked` : `All ${total} guesses checked`;
    $('fill').style.transform = `scaleX(${(total - n) / total})`;
    $('left').textContent = n
      ? `${n} ${n === 1 ? 'guess is' : 'guesses are'} left to check. You can send what you have now and finish later.`
      : "You've checked every guess. Press Send and we'll sort the photos to match.";
    $('showLeft').hidden = !n;
  }

  const VIEWS = {
    check: ['Our guesses', needsCheck],
    left: ['Guesses left to check', (p) => needsCheck(p) && !answer(p).ok],
    named: ['Named in your captions', (p) => !isGuess(p)],
    Lashes: ['All lashes', (p) => group(p) === 'Lashes'],
    Brows: ['All brows', (p) => group(p) === 'Brows'],
    Lips: ['All lips', (p) => group(p) === 'Lips'],
    all: ['Every photo', () => true],
    promo: ['Not service photos', (p) => p.group === 'Not a service photo'],
  };
  const group = (p) => (data.services.find((s) => s.id === answer(p).svc) || {}).group;
  function show(v) {
    view = v;
    $('view').value = v;
    const list = data.posts.filter(VIEWS[v][1]);
    $('grid').replaceChildren(...list.map((p) => { if (!cards.has(p.id)) cards.set(p.id, card(p)); return cards.get(p.id); }));
    $('empty').hidden = list.length > 0;
    $('empty').textContent = v === 'left' ? 'Every guess is checked. You can send your answers below.' : 'No photos here.';
  }

  function rows() {
    return data.posts.flatMap((p) => {
      const a = answer(p);
      return p.media.map((m, i) => {
        const x = a.split ? a.split[i] : a;
        const start = p.split ? p.split[i] : p.svc;
        const same = x.svc === start && (a.split || a.also === (p.also || ''));
        return {
          file: m.file, post: p.n, link: `https://www.instagram.com/p/${p.id}/`,
          group: x.svc === 'other' ? 'Other' : data.services.find((s) => s.id === x.svc).group,
          service: x.svc === 'other' ? x.other.trim() : label(x.svc),
          also: a.split ? '' : label(a.also),
          use_on_site: a.skip ? 'no' : 'yes',
          status: !same ? 'changed by Tati' : a.ok ? 'confirmed by Tati' : { caption: 'named in caption', hashtag: 'named in hashtag', guess: isPhoto(p) ? 'guess, not checked' : 'not a service photo' }[p.basis],
          started_as: label(start),
        };
      });
    });
  }
  // Text that starts like a formula gets a leading ' so a spreadsheet shows it as text.
  const cell = (v) => { let s = String(v); if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; return `"${s.replace(/"/g, '""')}"`; };
  const csv = () => { const r = rows(); return '\ufeff' + [Object.keys(r[0]), ...r.map((o) => Object.values(o))].map((l) => l.map(cell).join(',')).join('\r\n'); };

  function firstProblem() {
    const p = data.posts.find((q) => missingOther(q));
    if (!p) return false;
    if (!VIEWS[view][1](p)) show('all');
    $('msg').textContent = `Post ${p.n} is set to Other but has no service typed in.`;
    const c = cards.get(p.id);
    c.scrollIntoView({ block: 'center' });
    const bad = c.flag(); if (bad) bad.focus();
    return true;
  }

  async function send(e) {
    e.preventDefault();
    $('msg').textContent = '';
    if (firstProblem()) return;
    const r = rows();
    const count = (s) => r.filter((x) => x.status === s).length;
    const body = new FormData();
    body.append('form-name', 'photo-sort');
    body.append('bot-field', $('bot').value);
    body.append('summary', `${r.length} photos: ${count('changed by Tati')} changed, ${count('confirmed by Tati')} confirmed, ${count('guess, not checked')} guesses not checked, ${r.filter((x) => x.use_on_site === 'no').length} not for the site`);
    body.append('notes', $('notes').value);
    body.append('changes', r.filter((x) => x.status === 'changed by Tati' || x.use_on_site === 'no').map((x) => `${x.file}: ${x.started_as} -> ${x.service}${x.also ? ` + ${x.also}` : ''}${x.use_on_site === 'no' ? ' (not for the site)' : ''}`).join('\n'));
    body.append('answers', new Blob([csv()], { type: 'text/csv' }), 'photo-answers.csv');
    const btn = $('submit');
    btn.disabled = true; btn.textContent = 'Sending';
    let sent = false;
    try { sent = (await fetch('/__forms.html', { method: 'POST', body })).ok; } catch {}
    btn.disabled = false; btn.textContent = 'Send answers';
    if (!sent) {
      $('msg').textContent = `That didn't send. ${storageOk ? 'Your answers are still saved here, so try again in a minute. ' : ''}If it keeps failing, save a copy below and text it to Dustin.`;
      return;
    }
    $('send').hidden = true; $('left').hidden = true; $('showLeft').hidden = true; $('done').hidden = false; $('done').focus();
  }

  function saveCopy() {
    if (firstProblem()) return;
    const a = el('a', { href: URL.createObjectURL(new Blob([csv()], { type: 'text/csv' })), download: 'photo-answers.csv' });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }

  fetch('/photo-sort/photos.json').then((r) => { if (!r.ok) throw 0; return r.json(); }).then((d) => {
    data = d;
    Object.entries(VIEWS).forEach(([k, [t, f]]) => $('view').append(new Option(k === 'left' ? t : `${t} (${d.posts.filter(f).length})`, k)));
    $('view').addEventListener('change', () => { show($('view').value); window.scrollTo({ top: $('bar').offsetTop }); });
    $('notes').value = saved._notes || '';
    $('notes').addEventListener('input', () => { saved._notes = $('notes').value; store(); });
    $('showLeft').addEventListener('click', () => { show('left'); window.scrollTo({ top: $('bar').offsetTop }); });
    $('send').addEventListener('submit', send);
    $('save').addEventListener('click', saveCopy);
    $('again').addEventListener('click', () => { $('done').hidden = true; $('send').hidden = false; $('left').hidden = false; progress(); $('view').focus(); });
    $('zoomClose').addEventListener('click', () => $('zoom').close());
    $('zoom').addEventListener('click', (e) => { if (e.target === $('zoom')) $('zoom').close(); });
    progress(); show('check');
  }).catch(() => { $('count').textContent = "The photos didn't load. Refresh the page to try again."; });
})();
