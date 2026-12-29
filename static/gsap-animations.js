/* ========================================================================
   Portfolio GSAP animations
   - Hero text reveal (runs once on page load)
   - Scroll-triggered fade/slide-in for About, Projects and Contact
   ======================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Guard: bail out gracefully if GSAP failed to load from CDN
  if (typeof gsap === 'undefined') {
    console.warn('GSAP not loaded; animations skipped.');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // ------------------------------------------------------------------
  // 1. Hero text reveal (runs on page load)
  //    Targets the first <section> inside <main> (the hero section).
  // ------------------------------------------------------------------
  const hero = document.querySelector('main > section:first-child');
  if (hero) {
    const heroEls = hero.querySelectorAll('p, h1, .mt-6 > *');
    gsap.from(heroEls, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
    });
  }

  // ------------------------------------------------------------------
  // 2. Scroll-triggered reveal for About / Projects / Contact
  //    Each element fades + slides up as it enters the viewport.
  // ------------------------------------------------------------------
  const sections = ['#about', '#experience', '#projects', '#contact'];
  sections.forEach((id) => {
    const section = document.querySelector(id);
    if (!section) return;

    const revealEls = section.querySelectorAll(
      'h2, p, article, .mt-6 > *, ul > li, .flex.gap-4, pre'
    );

    gsap.from(revealEls, {
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        once: true,
        toggleActions: 'play none none none',
      },
      y: 40,
      opacity: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: 'power3.out',
    });
  });
});

/* ========================================================================
   3. Footer image section animation (isolated block)
   - Scroll-triggered fade/slide-in of footer content
   - Subtle Ken-Burns zoom/pan on the background image
   - Respects prefers-reduced-motion
   ======================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap === 'undefined') return;

  const footer = document.getElementById('siteFooter');
  if (!footer) return;

  const bg = footer.querySelector('.footer-bg');
  const content = footer.querySelector('.footer-content');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    if (content) content.style.opacity = '0.8';
    return;
  }

  if (content) {
    gsap.from(content, {
      scrollTrigger: {
        trigger: footer,
        start: 'top 90%',
        once: true,
        toggleActions: 'play none none none',
      },
      y: 24,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
    });
  }

  if (bg) {
    gsap.to(bg, {
      scale: 1.06,
      duration: 8,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      transformOrigin: 'center center',
    });
  }
});
