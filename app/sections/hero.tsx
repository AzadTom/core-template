import { hero } from "../content/landing";
import { contact } from "../content/navigation";
import { Reveal } from "../components/animation";
import { ButtonLink } from "../components/button";
import { Picture } from "../components/picture";
import { gutters } from "../components/styles";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className={`relative isolate flex min-h-svh flex-col items-center justify-end overflow-hidden pt-28 pb-10 text-center tablet:pb-[60px] ${gutters}`}
    >
      <Reveal
        immediate
        distance={0}
        scale={1.2}
        fade={false}
        className="absolute inset-0 -z-20"
      >
        <Picture
          photo={hero.image}
          priority
          srcSet={`/enamel/hero-512.webp 512w, /enamel/hero-1024.webp 1024w, ${hero.image.src} 1920w`}
          sizes="100vw"
          className="size-full object-[54%_0%] wide:object-top"
        />
      </Reveal>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,.3)_0%,transparent_35.86%,rgba(0,0,0,.9)_82.41%)] tablet:bg-[linear-gradient(180deg,rgba(0,0,0,.3)_0%,transparent_35.86%,rgba(0,0,0,.85)_81.03%)] laptop:bg-[linear-gradient(180deg,rgba(0,0,0,.3)_0%,transparent_42.07%,rgba(0,0,0,.8)_100%)]"
      />
      <Reveal
        immediate
        delay={0.1}
        className="flex max-w-[690px] flex-col items-center gap-4 tablet:gap-5 wide:max-w-[555px]"
      >
        <h1
          id="hero-title"
          className="max-w-[450px] text-balance text-[37.8px]/[1.2] font-medium text-lime tablet:max-w-none tablet:text-[40.6px]/[1.2] laptop:max-w-[470px] laptop:text-[45.75px]/[1.2] wide:max-w-[530px] wide:text-[50.08px]/[1.2]"
        >
          {hero.title}
        </h1>
        <p className="max-w-[565px] text-balance text-[15.82px]/[1.4] laptop:text-[16.95px]/[1.4] wide:text-[18.08px]/[1.4]">
          {hero.description}
        </p>
        <ButtonLink href={contact} tone="secondary" className="w-[135px]">
          Book A Call
        </ButtonLink>
      </Reveal>
    </section>
  );
}
