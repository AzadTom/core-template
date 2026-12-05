export function projectMotion({ gsap, splitText }) {
  const createFeaturedSectionInteractivity = () => {
      const splitHeader = document.querySelector('.featured-projects_title');

      if (!splitHeader || typeof splitText === "undefined" || typeof gsap === "undefined") {
          return;
      }

      const header = splitText(splitHeader, {
          types:'chars,words'
      })

      const featuredProjectTimeline = gsap.timeline({
          scrollTrigger: {
              trigger: ".featured-projects",
              start: "top center", // Start animation when the top of the element is 50% in viewport
              toggleActions: "play none none none", // Play animation when in view
          },
      });

      featuredProjectTimeline.from(header.chars,{
          opacity: 0,
          transformOrigin: 'bottom',
          y: 30,
          stagger: 0.03,
          duration: 1,

      })
          .add(() => {
          const slides = document.querySelectorAll('.featured-projects_slides .featured-projects_slide');

          if (slides.length < 1) {
              console.warn('No slides found.');
              return;
          }

          slides.forEach((slide, index) => {
              gsap.fromTo(slide, { opacity: 0, x: 400 }, {
                  opacity: 1,
                  x: 0,
                  duration: 1,
                  delay: index * 0.05,
              });
          })


      }, "<")
  }

  createFeaturedSectionInteractivity()
}
