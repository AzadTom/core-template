export function approachMotion({ gsap, splitText }) {
  const createApproachAnimations = () => {
      const splitHeader = document.querySelector('.approach_title');
      const description = document.querySelector('.approach_description');
      const badge = document.querySelector('.approach_badge');

      if (!splitHeader || typeof splitText === 'undefined' || typeof gsap === 'undefined') {
          return;
      }

      const header = splitText(splitHeader, {
          types:'chars,words'
      })

      const approach = gsap.timeline({
          scrollTrigger: {
              trigger: ".approach",
              start: "top 90%", // Start animation when the top of the element is 80% in viewport
              toggleActions: "play none none none", // Play animation when in view, reverse when out
          }})

      approach
          .from(header.chars, {
          opacity: 0,
          transformOrigin: 'bottom',
          y: 30,
          stagger: 0.01,
      })
          .from(badge, {
              opacity: 0,
              transformOrigin: 'bottom',
              y: 30,
              stagger: 0.03,
              duration: 1,
          }, "<")
          .from(description, {
              opacity: 0,
              transformOrigin: 'bottom',
              y: 30,
              stagger: 0.03,
              duration: 1,
          },  "-=50%")
  }

  createApproachAnimations()
}
