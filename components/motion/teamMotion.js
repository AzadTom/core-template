export function teamMotion({ gsap, splitText }) {
  const splitTeamSectionHeader = document.querySelector('.team-section_header');
  const teamSectionLink = document.querySelector('.team-section_link');
  const teamSection = document.querySelector('.team-section');
  const teamImages = document.querySelectorAll('.team-section_images');

  if (
      teamSection &&
      splitTeamSectionHeader &&
      typeof splitText !== "undefined" &&
      typeof gsap !== "undefined"
  ) {

  const teamSectionHeader = splitText(splitTeamSectionHeader, {
      types:'chars,words'
  })

  const teamSectionTimeline = gsap.timeline({
      scrollTrigger: {
          trigger: teamSection,
          start: "top 80%", // Start animation when the top of the element is 80% in viewport
          toggleActions: "play none none none", // Play animation when in view, reverse when out
      },
  })

  const slides = document.querySelectorAll('.team-section_image');



  const teamSectionSlidesTimeline = gsap.timeline({
      scrollTrigger: {
          trigger: teamSection,
          start: "center 80%", // Start animation when the top of the element is 80% in viewport
          toggleActions: "play none none none", // Play animation when in view, reverse when out
      },
  })

  teamSectionTimeline
      .from(teamSectionHeader.chars, {
          y: 50,
          stagger: 0.01,
          opacity: 0
      }, "<")
      .from(teamSectionLink, {
          y: 10,
          opacity: 0
      }, '-=50%')

  teamSectionSlidesTimeline.fromTo(slides,{
      opacity: 0,
      x: 400,
      duration: 1,
      stagger: 0.01,
  }, {
      opacity: 1,
      x: 0,
  }, '<')
  }
}
