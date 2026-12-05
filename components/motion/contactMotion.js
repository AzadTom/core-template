export function contactMotion({ gsap, horizontalLoop }) {
  const setStartWorkWithUs = () => {
      const container = document.querySelector('.start-work-with-us');
      const slider = document.querySelector('.start-work-with-us_slider');

      if (!container) return;

      // GSAP animation with ScrollTrigger
      gsap.fromTo(
          slider,
          { opacity: 0, xPercent: 50 }, // Start: hidden, moved from right
          {
              opacity: 1,
              xPercent: 0,
              duration: 5,
              ease: "power4.out",
              scrollTrigger: {
                  trigger: container,
                  start: "top 80%", // When the top of the element hits 80% of the viewport
                  once: true, // Only trigger once
                  onEnter: () => {
                      // Start horizontal loop after animation
                      horizontalLoop(slider.children, {
                          repeat: -1,
                          speed: 2
                      });
                  }
              }
          }
      );
  };

  setStartWorkWithUs();
}
