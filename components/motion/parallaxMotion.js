export function parallaxMotion({ gsap, ScrollTrigger }) {
  const initParallaxEffect = () => {
      if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
          return;
      }

      if (!window.matchMedia("(min-width: 1024px)").matches) {
          return;
      }

      const sections = gsap.utils.toArray(".parallax-section");

      if (!sections.length) {
          return;
      }

      sections.forEach((section, i) => {
          let isLast = i === sections.length - 1;

          // A card shorter than the window pins by its top, a taller one by its bottom. Decided again on every refresh:
          // measured once at DOMContentLoaded, a card still waiting for its font or images could get the wrong one and
          // keep it, and the reader saw it pinned with its heading cut off until a reload.
          ScrollTrigger.create({
              trigger: section,
              start: () => (section.offsetHeight < window.innerHeight ? "top top" : "bottom bottom"),
              pin: !isLast,
              pinSpacing: isLast,
              anticipatePin: 1,
              invalidateOnRefresh: true
          });
      });

      // Heights change once the web font arrives (text set in the fallback font wraps differently); ScrollTrigger
      // refreshes by itself on window load, but not on the font.
      if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => ScrollTrigger.refresh());
      }

      gsap.to('.team-section__content', {
          yPercent: -100,
          ease: 'none',
          scrollTrigger: {
              trigger: '.blog-posts',
              start: 'top bottom',
              scrub: true
          }
      });
  }


  initParallaxEffect();
}
