export function industryMotion({ gsap, splitText, ScrollTrigger, signal }) {
  const industrySection = document.querySelector(".industry-section");
  const splitIndustrySectionHeader = document.querySelector(
    ".industry-section_header"
  );
  const industrySectionLink = document.querySelector(".industry-section_link");

  if (
    !industrySection ||
    !splitIndustrySectionHeader ||
    typeof splitText === "undefined" ||
    typeof gsap === "undefined" ||
    typeof ScrollTrigger === "undefined"
  ) {
    console.warn("Industry section animation dependencies are not available.");
  } else {

  const industrySectionHeader = splitText(splitIndustrySectionHeader, {
    types: "chars,words",
  });

  gsap.set(".home-2 .content", {
    background: "white",
  });

  gsap.to(".home-2 .content", {
    background: "black",
    immediateRender: false,
    scrollTrigger: {
      trigger: ".industry-section",
      start: "top bottom",
      toggleActions: "play none none reverse",
    },
  });

  gsap.to(".home-2 .content", {
    background: "#F1F1F1",
    immediateRender: false,
    scrollTrigger: {
      trigger: ".featured-projects, .service-section",
      start: "center center",
      toggleActions: "play none none reverse",
    },
  });

  const industrySectionTimeline = gsap
    .timeline({
      scrollTrigger: {
        trigger: ".industry-section",
        start: "top bottom",
        end: "+-500",
        scrub: 1,
      },
    })
    .fromTo(
      industrySectionHeader.chars,
      {
        y: 50,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        stagger: 0.01,
      },
      "<"
    )
    .fromTo(
      industrySectionLink,
      {
        delay: 0.5,
        y: 10,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
      },
      "-=50%"
    );

  const throttle = (func, limit) => {
    let inThrottle;
    return function () {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  };

  let winsize = { width: window.innerWidth, height: window.innerHeight };

  class StackMotionEffect {
    constructor(stackEl) {
      // Check if the provided element is valid.
      if (!stackEl || !(stackEl instanceof HTMLElement)) {
        throw new Error("Invalid element provided.");
      }

      this.wrapElement = stackEl;
      this.contentElement = this.wrapElement.querySelector(".industry-content");
      this.imageElements = [
        this.contentElement.querySelectorAll(".industry-card"),
      ];
      this.imagesTotal = this.imageElements.length;

      // Set up the effect for the provided element.
      this.initializeEffect(stackEl);
    }

    // Sets up the initial effect on the provided element.
    initializeEffect(element) {
      // Scroll effect.
      this.scroll();

      const throttledResize = throttle(() => {
        winsize = { width: window.innerWidth, height: window.innerHeight };
        this.scroll();
      }, 100);
      window.addEventListener("resize", throttledResize, { signal });
    }

    scroll() {
      this.contentElement.style.transform = 'rotate3d(1, 0, 0, 20deg) rotate3d(0, 1, 0, 43deg) rotate3d(0, 0, 1, 275deg)';

      if (this.tl) {
        this.tl.kill();
      }

      this.tl = gsap
        .timeline({
          defaults: {
            ease: "sine.inOut",
          },
          scrollTrigger: {
            trigger: this.wrapElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        })
        .fromTo(this.imageElements, {
          // Animates from a starting z position based on the window size.
          z: (pos) => -3.1 * winsize.width - pos * 0.08 * winsize.width,
        }, {
          // Animates to an ending z position, creating a 3D effect as elements scroll.
          z: (pos) => 2.1 * winsize.width + (this.imagesTotal - pos - 1) * 0.08 * winsize.width,
        }, 0)


        .fromTo(this.imageElements, {
          rotationZ: 260,
          rotationY: 0,
        }, {
          rotationY: -50,
          rotationZ: 0,
          // Stagger effect for individual elements to animate sequentially.
          stagger: 0.010,
        }, 0)
    }
  }

  document.querySelectorAll("[data-stack-2]").forEach((stackEl) => {
    new StackMotionEffect(stackEl);
  });
  }
}
