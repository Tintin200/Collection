// Animations : apparition au défilement, dessins qui se tracent, balles et voiture en mouvement.
// Rien ne bouge si le système demande de réduire les animations.
const still = matchMedia('(prefers-reduced-motion: reduce)');
const EASE = 'cubic-bezier(.2,.7,.2,1)';
let observer, frame;

function animate(root) {
  observer?.disconnect();
  cancelAnimationFrame(frame);
  if (still.matches) return;

  const trace = svgBox => svgBox.querySelectorAll('g > :not(.run, .ball)').forEach(shape => {
    shape.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1800, easing: EASE, fill: 'forwards' });
  });
  const count = badge => {
    const total = +badge.textContent, start = performance.now();
    const step = now => {
      const t = Math.max(0, Math.min(1, (now - start) / 1200));
      badge.textContent = Math.round(total * t);
      if (t < 1) requestAnimationFrame(step);
    };
    badge.textContent = 0;
    requestAnimationFrame(step);
  };

  observer = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach(({ target }, k) => {
      observer.unobserve(target);
      target.classList.remove('wait');
      target.animate([{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }],
        { duration: 800, delay: Math.min(k, 8) * 90, easing: EASE, fill: 'backwards' });
      if (target.matches('.orbit')) {
        trace(target);
        count(target.querySelector('b'));
      }
    });
  }, { threshold: .15 });

  for (const node of root.querySelectorAll('.card, .tile, .layer > *, .stagger li, .kicker, .head > :not(hr), .match > :not(.gallery), .gallery > .shot')) {
    node.classList.add('wait');
    observer.observe(node);
  }
  for (const shape of root.querySelectorAll('.orbit g > :not(.run, .ball)')) {
    shape.setAttribute('pathLength', 1);
    Object.assign(shape.style, { strokeDasharray: '1 1', strokeDashoffset: 1 });
  }

  root.querySelector('.wordmark')?.animate([{ opacity: 0, translate: '0 60%' }, { opacity: 1, translate: '0 0' }],
    { duration: 1100, easing: EASE, fill: 'backwards' });
  // La mosaïque flotte doucement, chaque vignette à son rythme.
  root.querySelectorAll('.scatter .shot').forEach((node, k) => node.animate(
    [{ translate: '0 -7px' }, { translate: '0 7px' }],
    { duration: 2600 + k * 270, direction: 'alternate', iterations: Infinity, easing: 'ease-in-out' }));

  const runners = [...root.querySelectorAll('.orbit svg')].map(svg => ({ path: svg.querySelector('.run'), ball: svg.querySelector('.ball') }));
  const hero = root.querySelector('.hero');
  if (!runners.length && !hero) return;
  const tick = now => {
    for (const { path, ball } of runners) {
      const point = path.getPointAtLength((now / 7000 % 1) * path.getTotalLength());
      ball.setAttribute('cx', point.x);
      ball.setAttribute('cy', point.y);
    }
    // Parallaxe : le grand titre descend moins vite que la page.
    if (hero) hero.querySelector('.wordmark').style.transform = `translateY(${Math.min(scrollY, innerHeight) * .25}px)`;
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
}
