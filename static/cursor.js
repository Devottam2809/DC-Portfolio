/* ========================================================================
   Gaming Crosshair Cursor
   - Clean crosshair following cursor smoothly
   - Theme-adaptive color (light/dark mode)
   - Brief red flash on link click
   ======================================================================== */

(function () {
  // Bail on touch / coarse pointers / reduced motion
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Create crosshair element
  const crosshair = document.createElement('div');
  crosshair.className = 'gaming-crosshair';
  crosshair.setAttribute('role', 'presentation');
  document.body.appendChild(crosshair);

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    crosshair.style.left = mx + 'px';
    crosshair.style.top = my + 'px';
  });

  // Click interaction: briefly turn red on link mousedown
  let clickTimeout = null;
  document.addEventListener('mousedown', (e) => {
    const link = e.target.closest('a');
    if (link) {
      crosshair.classList.add('click-red');
      clearTimeout(clickTimeout);
      clickTimeout = setTimeout(() => {
        crosshair.classList.remove('click-red');
      }, 150);
    }
  });
})();