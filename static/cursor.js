/* ========================================================================
   Custom cursor hover animation
   - Smooth-following dot + ring
   - Particle trail on move
   - Magnetic expand + color shift on link/button hover
   - Ripple + burst on click
   - Subtle pulse on scroll
   ======================================================================== */

(function () {
  // Bail on touch / coarse pointers / reduced motion
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  const rippleLayer = document.createElement('div');
  rippleLayer.className = 'cursor-ripple-layer';
  document.body.appendChild(dot);
  document.body.appendChild(ring);
  document.body.appendChild(rippleLayer);

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my;
  let lastTrail = 0;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    spawnTrail(mx, my);
  });

  // Smooth ring follow
  function loop() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    requestAnimationFrame(loop);
  }
  loop();

  // Trail particles (throttled)
  function spawnTrail(x, y) {
    const now = performance.now();
    if (now - lastTrail < 28) return;
    lastTrail = now;
    const t = document.createElement('span');
    t.className = 'cursor-trail';
    const size = 4 + Math.random() * 4;
    t.style.width = size + 'px';
    t.style.height = size + 'px';
    t.style.left = x + 'px';
    t.style.top = y + 'px';
    t.style.background = `hsl(${200 + Math.random() * 60}, 90%, 65%)`;
    document.body.appendChild(t);
    t.addEventListener('animationend', () => t.remove());
  }

  // Hover state on interactive elements
  const hoverables = 'a, button, [role="button"], input, textarea, .project-card';
  function setHover(on) {
    ring.classList.toggle('cursor-hover', on);
    dot.classList.toggle('cursor-hover', on);
  }
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverables)) setHover(true);
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverables)) setHover(false);
  });

  // Click effect
  document.addEventListener('mousedown', (e) => {
    ring.classList.add('cursor-click');
    // ripple
    const r = document.createElement('span');
    r.className = 'cursor-ripple';
    r.style.left = e.clientX + 'px';
    r.style.top = e.clientY + 'px';
    r.style.setProperty('--lx', e.clientX + 'px');
    r.style.setProperty('--ly', e.clientY + 'px');
    rippleLayer.appendChild(r);
    r.addEventListener('animationend', () => r.remove());
    // burst particles
    for (let i = 0; i < 10; i++) {
      const p = document.createElement('span');
      p.className = 'cursor-burst';
      const angle = (Math.PI * 2 * i) / 10;
      const dist = 30 + Math.random() * 25;
      p.style.left = e.clientX + 'px';
      p.style.top = e.clientY + 'px';
      p.style.setProperty('--lx', e.clientX + 'px');
      p.style.setProperty('--ly', e.clientY + 'px');
      p.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
      p.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
      p.style.background = `hsl(${260 + Math.random() * 80}, 90%, 65%)`;
      rippleLayer.appendChild(p);
      p.addEventListener('animationend', () => p.remove());
    }
  });
  document.addEventListener('mouseup', () => ring.classList.remove('cursor-click'));

  // Special effect when clicking a link: expand ring + color flash
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    ring.classList.add('cursor-link-click');
    setTimeout(() => ring.classList.remove('cursor-link-click'), 450);
  });

  // Scroll pulse
  let scrollTimer = null;
  window.addEventListener('scroll', () => {
    ring.classList.add('cursor-scrolling');
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => ring.classList.remove('cursor-scrolling'), 150);
  }, { passive: true });
})();