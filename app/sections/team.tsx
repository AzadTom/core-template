import { team } from "../content/landing";
import { Reveal } from "../components/animation";
import { Picture } from "../components/picture";
import {
  container,
  gutters,
  heading,
  sectionGap,
  sectionSpace,
} from "../components/styles";

const portraitPosition = [
  "object-[47.6%_30.3%]",
  "",
  "object-[48.7%_31.9%]",
  "",
];

export function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className={`bg-deep ${gutters} ${sectionSpace}`}
    >
      <div className={`${container} ${sectionGap} flex flex-col items-center`}>
        <div className="grid max-w-[600px] justify-items-center gap-4 text-center">
          <Reveal>
            <h2
              id="team-title"
              className={`${heading} max-w-[270px] text-balance tablet:max-w-none`}
            >
              The People Behind the Work
            </h2>
          </Reveal>
          <p className="text-balance">
            Every result you see in our transformations came from the hands of
            the same people you&apos;ll meet on your first visit. We don&apos;t
            hand cases off. The clinician who plans your treatment is the one
            who delivers it.
          </p>
        </div>
        <ul className="grid w-full grid-cols-2 gap-x-3 gap-y-7 tablet:gap-x-5 tablet:gap-y-[30px] laptop:grid-cols-4 laptop:gap-x-6">
          {team.map(({ name, role, image }, index) => (
            <li key={name}>
              <Reveal
                distance={0}
                scale={1.1}
                delay={index * 0.055}
                className="overflow-hidden rounded-[4px]"
              >
                <Picture
                  photo={image}
                  className={`h-[250px] w-full tablet:h-[450px] tablet:object-center ${portraitPosition[index]}`}
                />
              </Reveal>
              <h3 className="mt-3.5 font-medium text-lime tablet:mt-4">
                {name}
              </h3>
              <p className="mt-1.5 max-w-[14ch] tablet:max-w-none">{role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
