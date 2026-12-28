// Shows/hides the homepage bio. The slide itself is CSS (.bio-reveal in home.css).
(() => {
  const button = document.querySelector('.about-toggle');
  const reveal = document.getElementById('bio-reveal');
  if (!button || !reveal) return;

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
