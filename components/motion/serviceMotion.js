export function serviceMotion({ gsap, splitText }) {
  const createScroll = () => {
    const cards = Array.from(
      document.querySelectorAll(".service-card_container")
    );

    cards.forEach((card) => {
      const title = card.querySelector(".service-card_title");
      const description = card.querySelector(".service-card_description");
      const buttons = card.querySelector(".service-card_buttons");
      const badge = card.querySelector(".service-card_badge");

      const splitTitle = splitText(title, {
        types: "chars,words",
      });

      const serviceCardTimeline2 = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top center",
          end: "center center",
          scrub: true,
        },
      });
      serviceCardTimeline2
        .from(badge, {
          opacity: 0,
          // y: 15,
          duration: 1,
          ease: "power2.out",
        })
        .from(buttons, {
          opacity: 0,
          y: 10,
        })
        .from(splitTitle.chars, {
          stagger: 0.1,
          y: 30,
          opacity: 0,
          duration: 1,
        })
        .from(description, {
          opacity: 0,
          y: 20,
          duration: 1,
          ease: "power2.out",
        });

      const serviceCardTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          scrub: true,
        },
      });

      serviceCardTimeline.to(card, {
        yPercent: 15,
        duration: 1,
      });
      serviceCardTimeline.to(
        card,
        {
          scale: 0.95,
          rotationX: -5,
        },
        "+=0.1"
      );

      serviceCardTimeline.to(
        card,
        {
          yPercent: 0,
          duration: 1,

          rotationX: 0,
        },
        "+=0.5"
      );

      serviceCardTimeline.to(
        card,
        {
          yPercent: -5,
          duration: 2,
        },
        "+=1"
      );
    });
  };



  createScroll();
}
