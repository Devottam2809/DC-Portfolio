/* ========================================================================
   Portfolio hero: scrambled-text reveal (runs once on page load)
   - Scrambles the hero headline from random characters into
     "I build things for the web and the machine."
   - Hero title only; every other section untouched.
   ======================================================================== */

(function () {
  // Guard: bail out gracefully if GSAP failed to load from CDN
  if (typeof window.gsap === 'undefined') {
    console.warn('[gsap-hero] GSAP not loaded; hero scramble skipped.');
    return;
  }

  var gsap = window.gsap;
  var TextPlugin = window.TextPlugin;

  // Guard: bail out if TextPlugin didn't load
  if (!TextPlugin) {
    console.warn('[gsap-hero] TextPlugin not loaded; hero scramble skipped.');
    return;
  }

  gsap.registerPlugin(TextPlugin);

  // Target the hero headline inside the hero section (first <section> of <main>)
  var heroTitle = document.querySelector('main > section:first-child h1');
  if (!heroTitle) {
    console.warn('[gsap-hero] Hero title not found; scramble skipped.');
    return;
  }

  var targetText = 'I build things for the web and the machine.';

  // Remember the original HTML (with accent spans) so the markup intent is kept.
  heroTitle.setAttribute('data-original-html', heroTitle.innerHTML);

  console.log('[gsap-hero] Starting scramble animation on hero title.');

  gsap.to(heroTitle, {
    scrambleText: {
      text: targetText,
      chars: 'upperCase',
      revealDelay: 0.1,
      speed: 0.3,
    },
    duration: 2,
    ease: 'power2.out',
    onComplete: function () {
      console.log('[gsap-hero] Scramble animation complete.');
    },
  });
})();
