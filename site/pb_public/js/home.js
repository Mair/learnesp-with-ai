/* The homepage: backdrop, the trailer, the module tiles, the lit trace, and the waitlist form.
   Module data comes from the survey's shared list (survey/js/survey.js), so the homepage and the
   survey always show the same plan. */
(function () {
  const S = window.SURVEY;
  const $ = (s, el = document) => el.querySelector(s);
  S.backdrop();

  /* ---------- trailer: our play button first, the browser's controls once it plays ---------- */
  const player = $('#player');
  const trailer = $('#trailer');
  const play = () => { trailer.controls = true; trailer.play(); };
  $('.play', player).addEventListener('click', play);
  $('#watch').addEventListener('click', () => { player.scrollIntoView({ behavior: 'smooth', block: 'center' }); play(); });
  trailer.addEventListener('play', () => player.classList.add('started'));

  /* ---------- the plan so far: Setup, then the survey's modules, then "your idea?" ---------- */
  const asset = (p) => '/assets/' + p.replace(/^(\.\.\/)?assets\//, '');
  const tiles = [{ n: 0, title: 'Setup', blurb: 'Install the tools and run your first project.', img: 'assets/thumb/vscode-hello.jpg' }, ...S.modules];
  $('#mods').innerHTML =
    tiles.map((m) => `<div class="mod"><img src="${asset(m.img)}" alt="" loading="lazy"><div class="t"><div class="n">${String(m.n).padStart(2, '0')}</div><b>${m.title}</b><span>${m.blurb}</span></div></div>`).join('') +
    `<a class="mod you" href="/survey/"><div><div class="plus">+</div><b>Your idea?</b><span>Take the survey</span></div></a>`;

  /* ---------- sections: reveal, light their pin, and grow the trace down to the current one ---------- */
  S.reveals();
  const lit = $('#lit');
  const main = $('main');
  const secs = [...document.querySelectorAll('section.sec')];
  const onScroll = () => {
    const mid = window.innerHeight * 0.55;
    let reach = 0;
    for (const s of secs) {
      const r = s.getBoundingClientRect();
      if (r.top < mid) { s.classList.add('on'); reach = r.top - main.getBoundingClientRect().top + 30; }
    }
    lit.style.setProperty('--lit', `${Math.max(0, reach)}px`);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- waitlist → PocketBase (collection "subscribers", pb_hooks/forms.pb.js) ---------- */
  const form = $('#joinForm');
  const status = $('#status');
  const box = $('#joinBox');
  const say = (msg, err) => { status.textContent = msg; status.classList.toggle('err', !!err); };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return say('Please check the email address.', true);
    const btn = $('button', form);
    btn.disabled = true;
    say('Joining…');
    try {
      const res = await fetch('/api/collections/subscribers/records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, source: 'home', website: form.website.value }),
      });
      if (res.ok) { box.classList.add('ok'); return; }
      say(res.status === 429 ? 'Too many tries: please wait a minute.' : res.status === 400 ? 'Please check the email address.' : 'Something went wrong. Please try again.', true);
    } catch {
      say('Couldn’t reach the server. Please try again.', true);
    } finally {
      btn.disabled = false;
    }
  });
})();
