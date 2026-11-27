/* The one page, apart from the survey form (js/survey-form.js): backdrop, the trailer, section
   reveals and the lit trace. Shared helpers come from js/survey.js. */
(function () {
  const S = window.SURVEY;
  const $ = (s, el = document) => el.querySelector(s);
  S.backdrop();

  /* ---------- trailer: our poster and play button, then the video ---------- */
  const player = $('#player');
  const play = S.trailer(player);
  $('#watch').addEventListener('click', () => { player.scrollIntoView({ behavior: 'smooth', block: 'center' }); play(); });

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

})();
