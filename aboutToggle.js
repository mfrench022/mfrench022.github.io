// Shows/hides the about bio (homepage + project pages). The slide itself is CSS
// (.bio-reveal in style.css); this toggles the state and keeps --bio-height
// in sync with the bio's real height.
(() => {
  const button = document.querySelector('.about-toggle');
  const reveal = document.getElementById('bio-reveal');
  const clip = reveal && reveal.querySelector('.bio-reveal-clip');
  const bio = reveal && reveal.querySelector('.hero-bio');
  if (!button || !reveal || !clip || !bio) return;

  // CSS can't transition to height: auto (or overshoot it), so measure the
  // bio and hand CSS a pixel value. Re-measure whenever the bio resizes
  // (viewport changes, fonts/images loading).
  const setHeight = () => {
    reveal.style.setProperty('--bio-height', `${bio.offsetHeight}px`);
  };

  new ResizeObserver(() => {
    if (!reveal.classList.contains('is-open')) return setHeight();

    // While open, snap to the new height instead of jiggling.
    clip.classList.add('no-transition');
    setHeight();
    clip.offsetHeight; // apply the new height before transitions come back
    clip.classList.remove('no-transition');
  }).observe(bio);

  setHeight();

  button.addEventListener('click', () => {
    const open = reveal.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(open));

    // If the nav is stuck at the top of a scrolled page, the reveal would
    // happen off-screen — scroll up so it's visible.
    if (open && window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
})();
