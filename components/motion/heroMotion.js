export function heroMotion({ gsap, splitText }) {
  const splitHeader = document.querySelector(".hero-section_header");
  const description = document.querySelector(".hero-section_description");
  const button = document.querySelector(".hero-section_button");
  const badges = document.querySelectorAll(".hero-section_badges .badge"); // Make sure this selector matches your HTML

  if (!splitHeader || typeof splitText === "undefined" || typeof gsap === "undefined") {
    const preloader = document.querySelector(".preloader");
    if (preloader) preloader.style.display = "none";
  } else {

  const DEFAULT_OPTIONS = {
    opacity: 0,
    transformOrigin: "bottom",
  };

  const headerOptions = {
    ...DEFAULT_OPTIONS,
    y: 30,
    stagger: 0.03,
    duration: 1,
  };

  const descriptionOptions = {
    ...DEFAULT_OPTIONS,
    duration: 1,
  };

  const buttonOptions = {
    ...DEFAULT_OPTIONS,
    y: 30,
    stagger: 0.01,
    duration: 1,
  };

  const header = splitText(splitHeader, {
    types: "chars,words",
  });

  const startHeroAnimations = () => {
    const tl = gsap.timeline();

      const img = document.querySelector(".preloader img")

      if(img) {
          tl.to(
              img,
              {
                  y: 0,
                  opacity: 1
              },
              0
          );

          tl.to(
              ".preloader",
              {
                  duration: 1,
                  delay: 1,
                  opacity: 0,
                  display: "none",
                  height: 0,
                  stagger: {
                      amount: 0.1,
                  },
                  ease: "power3.inOut",

              },
              0
          );
      }

    tl.from(header.chars, headerOptions, "<")
      .from(button, buttonOptions, "<")
      .from(description, descriptionOptions, "-=50%")
      .add(() => {
        if (badges.length === 0) {
          console.warn("No badges found. Check your selector.");
          return;
        }

        badges.forEach((badge, index) => {
          gsap.to(badge, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.2,
            ease: "power2.out",
          });
        });
      }, "<");
  };

  startHeroAnimations();
  }
}
