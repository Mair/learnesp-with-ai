/* The survey on the one page (index.html, #survey): builds the questions from the shared data in
   js/survey.js, keeps the step rail and the topic tally up to date, sends the answers, then shows
   the thank-you in place of the form. Moved here from the old survey page (survey/index.html). */
(() => {
  const S = window.SURVEY;
  const $ = (s, el = document) => el.querySelector(s);
  const form = $('#form');
  const state = { ratings: {}, topPick: null, formats: {} };

  /* experience */
  $('#exp').innerHTML = S.experience.map((e) => `
    <label><input type="radio" name="experience" value="${e.id}"><div class="g">${e.glyph}</div><b>${e.label}</b><span>${e.hint}</span></label>`).join('');

  /* boards + extras */
  $('#boards').innerHTML = S.boards.map((b) => `<label class="chip"><input type="checkbox" name="boards" value="${b}">${b}</label>`).join('');
  $('#extras').innerHTML = S.extras.map((b) => `<label class="chip"><input type="checkbox" name="extras" value="${b}">${b}</label>`).join('');

  /* modules */
  const levels = [['skip', 'skip', 'var(--muted)'], ['nice', 'nice', 'var(--cyan)'], ['must', 'must', 'var(--amber)']];
  $('#mods').innerHTML = S.modules.map((m) => `
    <article class="mod" data-id="${m.id}" style="--accent:${S.colour[m.accent]}">
      <div class="thumb">
        <img src="${m.img}" alt="" loading="lazy">
        ${m.clip ? `<video muted loop playsinline preload="none" src="${m.clip}"></video><span class="live">clip</span>` : ''}
        <span class="n">${String(m.n).padStart(2, '0')}</span>
      </div>
      <button type="button" class="star" aria-pressed="false" aria-label="Make ${m.title} my top pick">★</button>
      <div class="txt">
        <h3>${m.title}</h3>
        <p>${m.blurb}</p>
        <div class="tops">${m.topics.map((t) => `<span>${t}</span>`).join('')}</div>
      </div>
      <div class="seg" role="radiogroup" aria-label="${m.title}">
        ${levels.map(([v, l, c]) => `<label style="--c:${c}"><input type="radio" name="r-${m.id}" value="${v}">${l}</label>`).join('')}
      </div>
    </article>`).join('');

  document.querySelectorAll('.mod').forEach((card) => {
    const v = $('video', card);
    if (v) {
      card.addEventListener('mouseenter', () => { v.play().then(() => card.classList.add('playing')).catch(() => {}); });
      card.addEventListener('mouseleave', () => { card.classList.remove('playing'); v.pause(); });
    }
    $('.star', card).addEventListener('click', () => {
      const id = card.dataset.id;
      state.topPick = state.topPick === id ? null : id;
      document.querySelectorAll('.star').forEach((b) => b.setAttribute('aria-pressed', String(b.closest('.mod').dataset.id === state.topPick)));
      if (state.topPick && !state.ratings[id]) { $(`input[name="r-${id}"][value="must"]`, card).click(); }
      update();
    });
  });

  /* lengths */
  $('#lens').innerHTML = S.lengths.map((l) => `
    <label><input type="radio" name="length" value="${l.id}"><div class="track ${l.bar ? '' : 'any'}"><i style="--w:${(l.bar / 3.4) * 100}%"></i></div><span>${l.label}</span></label>`).join('');

  /* formats with 5 LEDs each */
  const words = ['', 'not for me', 'a little', 'useful', 'very useful', 'essential'];
  $('#fmts').innerHTML = S.formats.map((f) => `
    <div class="fmt" data-id="${f.id}">
      <div class="thumb">${f.clip ? `<video src="${f.clip}" poster="${f.img}" muted loop playsinline autoplay></video>` : `<img src="${f.img}" alt="" loading="lazy">`}</div>
      <div class="txt"><h3>${f.title}</h3><p>${f.blurb}</p>
        <div class="leds" role="radiogroup" aria-label="${f.title}">
          ${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-n="${n}" aria-label="${n}: ${words[n]}"></button>`).join('')}
          <output>tap to rate</output>
        </div>
      </div>
    </div>`).join('');
  document.querySelectorAll('.fmt').forEach((f) => {
    const btns = [...f.querySelectorAll('.leds button')];
    const paint = (n) => btns.forEach((b, i) => b.classList.toggle('on', i < n));
    btns.forEach((b) => {
      b.addEventListener('mouseenter', () => paint(+b.dataset.n));
      b.addEventListener('click', () => { state.formats[f.dataset.id] = +b.dataset.n; $('output', f).textContent = words[b.dataset.n]; update(); });
    });
    $('.leds', f).addEventListener('mouseleave', () => paint(state.formats[f.dataset.id] || 0));
  });

  /* gather + progress */
  function gather() {
    const fd = new FormData(form);
    S.modules.forEach((m) => { const v = fd.get('r-' + m.id); if (v) state.ratings[m.id] = v; });
    return {
      experience: fd.get('experience'), boards: fd.getAll('boards'), build: fd.get('build') || '',
      ratings: { ...state.ratings }, topPick: state.topPick,
      extras: fd.getAll('extras'), extraText: fd.get('extraText') || '',
      length: fd.get('length'), formats: { ...state.formats },
      message: fd.get('message') || '', wantsReply: $('#wantsReply').checked,
      email: fd.get('email') || '', name: fd.get('name') || '',
    };
  }
  function update() {
    const a = gather();
    document.querySelectorAll('.mod').forEach((c) => { c.dataset.r = a.ratings[c.dataset.id] || ''; });
    const count = (v) => Object.values(a.ratings).filter((x) => x === v).length;
    const rated = Object.keys(a.ratings).length;
    const top = S.modules.find((m) => m.id === a.topPick);
    $('#tally').innerHTML = `<span>${rated} / ${S.modules.length} rated</span><span class="m"><b>${count('must')}</b> must</span><span class="ni"><b>${count('nice')}</b> nice</span><span><b>${count('skip')}</b> skip</span><span class="st">${top ? '★ ' + top.title : '★ no top pick yet'}</span>`;
    const done = {
      'about-you': !!a.experience,
      topics: rated >= 6 && !!a.topPick,
      missing: a.extras.length > 0 || a.extraText.trim().length > 0,
      format: !!a.length && Object.keys(a.formats).length === S.formats.length,
      'your-say': a.message.trim().length > 0,
      send: false,
    };
    let n = 0;
    document.querySelectorAll('.rail a').forEach((l) => { const d = done[l.dataset.sec]; l.classList.toggle('done', d); n += d ? 1 : 0; });
    $('#railTotal').innerHTML = `<b>${n}</b> of 6 done`;
    askEmail(a);
    return a;
  }

  /* A question needs somewhere to send the answer: ticking "please write back" makes the email
     field required, and says so in both places. */
  const email = $('#email');
  function askEmail(a) {
    const need = a.wantsReply;
    $('#replyHint').classList.toggle('on', need);
    email.required = need;
    email.classList.toggle('needed', need && !a.email.trim());
    email.placeholder = need ? 'you@example.com (so we can answer)' : 'you@example.com (optional)';
    $('#emailAsk').textContent = need
      ? 'You asked for an answer, so we need your email: it is used to reply to you, nothing else.'
      : "Add your email if you're happy for us to ask a follow-up question, or to hear when the course opens. Without it, your answers are anonymous.";
  }
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  /* send → the thank-you, in place of the form */
  const section = $('#survey');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('button[type="submit"]', form);
    const a = update();
    if (a.wantsReply && !email.checkValidity()) {
      $('#sendNote').textContent = 'You asked for an answer: add an email address and we’ll write back.';
      email.focus();
      email.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    btn.disabled = true;
    const ok = await S.submit(a, 'one-page', $('#optin').checked);
    btn.disabled = false;
    if (!ok) return;
    thanks(a, $('#optin').checked && a.email.trim());
    section.classList.add('sent');
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  if (S.endpoint) $('#sendNote').textContent = 'Your answers are sent securely.';

  function thanks(a, listed) {
    const title = (id) => (S.modules.find((m) => m.id === id) || {}).title || id;
    const rows = [];
    const add = (k, v, amber) => { if (v && (!Array.isArray(v) || v.length)) rows.push([k, Array.isArray(v) ? v.join(' · ') : v, amber]); };
    add('experience', (S.experience.find((e) => e.id === a.experience) || {}).label);
    add('boards', a.boards);
    add('top pick', a.topPick && '★ ' + title(a.topPick), true);
    add('must have', Object.entries(a.ratings).filter(([, v]) => v === 'must').map(([k]) => title(k)));
    add('missing', a.extras);
    add('length', (S.lengths.find((l) => l.id === a.length) || {}).label);
    if (Object.keys(a.formats).length) add('formats', S.formats.filter((f) => a.formats[f.id]).map((f) => `${f.short} ${'●'.repeat(a.formats[f.id])}`));
    if (a.message.trim()) add(a.wantsReply ? 'your question' : 'your message', a.message.trim(), a.wantsReply);
    if (a.wantsReply && a.email.trim()) add('reply to', a.email.trim());
    if (listed) add('waitlist', `you’ll hear at ${listed} when the course opens`);
    rows.push(['next', 'pass it on to someone who builds with an ESP32']);
    $('#recap').innerHTML = rows.map(([k, v, amb]) => `<span class="k">${k}</span><span class="a">→</span><span class="v${amb ? ' amber' : ''}">${String(v).replace(/</g, '&lt;')}</span>`).join('');
  }
  $('#share').addEventListener('click', async () => {
    const url = location.origin + '/';
    try { await navigator.clipboard.writeText(url); $('#shareNote').textContent = 'Copied: ' + url; }
    catch { $('#shareNote').textContent = url; }
  });

  update();
})();
