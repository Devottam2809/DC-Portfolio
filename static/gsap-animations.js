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

