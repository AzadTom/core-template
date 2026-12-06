import { team, type TeamMember } from "../../content/landing";
import { Reveal } from "../motion";
import { container, destination, focus, PhotoImage, sectionSpace, SectionIntro } from "../ui";

function TeamCard({ member }: { member: TeamMember }) {
  return (
    <a href={destination(member.href)} className={`group block rounded-[20px] ${focus}`}>
      <div className="aspect-[3/4] overflow-hidden rounded-[20px] bg-sand tablet:rounded-[28px]">
        <PhotoImage photo={member.photo} className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]" />
      </div>
      <h3 className="mt-4 text-[17px]/[1.25] font-medium tracking-[-.015em] group-hover:text-rust tablet:text-[21px] desktop:text-[22px]">{member.label}</h3>
      <p className="mt-1 text-base/6 text-copy tablet:mt-3">{member.role}</p>
    </a>
  );
}

export function Team() {
  return (
    <section aria-labelledby="team-title" className={`${container} ${sectionSpace}`}>
      <SectionIntro id="team-title" label="The team" title="The same kind faces at every visit."
        description="Dentists and hygienists who take their time and remember your name."
        action={{ label: "Meet the team", href: "/about" }} />
      <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-7 tablet:mt-11 tablet:gap-x-6 tablet:gap-y-10 desktop:mt-14 desktop:grid-cols-4">
        {team.map((member, index) => (
          <Reveal key={member.href} delay={index * 0.06} distance={4}><TeamCard member={member} /></Reveal>
        ))}
      </div>
    </section>
  );
}
