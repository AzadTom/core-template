import { treatments, type Treatment } from "../../content/landing";
import { Reveal } from "../motion";
import { container, destination, focus, PhotoImage, sectionSpace, SectionIntro } from "../ui";

function TreatmentRow({ item }: { item: Treatment }) {
  return (
    <a href={destination(item.href)}
      className={`group grid grid-cols-[60px_minmax(0,1fr)] items-center gap-x-4 border-t border-rule py-[15.5px] transition-colors hover:bg-sand/50 motion-reduce:transition-none tablet:grid-cols-[72px_minmax(0,1fr)] tablet:gap-x-6 tablet:py-[22.5px] desktop:min-h-28 desktop:grid-cols-[72px_minmax(0,1fr)_34%_minmax(220px,25.67%)] desktop:py-[19.5px] ${focus}`}>
      <span className="row-span-3 block size-[60px] overflow-hidden rounded-2xl bg-sand tablet:size-[72px] tablet:rounded-[18px] desktop:row-span-1">
        <PhotoImage photo={item.photo} className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" />
      </span>
      <h3 className="text-[20px]/[1.25] font-medium tracking-[-.02em] tablet:text-[26px]/[1.18] desktop:text-[30px]">{item.label}</h3>
      <p className="hidden text-base/6 text-copy tablet:mt-4 tablet:block desktop:mt-0">{item.detail}</p>
      <div className="mt-0.5 flex items-center gap-3 text-sm tablet:mt-2.5 tablet:gap-4 desktop:mt-0 desktop:justify-end desktop:gap-6 desktop:text-right">
        <span className="leading-[1.2] font-medium desktop:w-[110px]">from {item.price}</span>
        <span className="leading-[1.45] text-muted desktop:w-[110px]">{item.time}</span>
      </div>
    </a>
  );
}

export function Treatments() {
  return (
    <section aria-labelledby="treatments-title" className={`${container} ${sectionSpace}`}>
      <SectionIntro id="treatments-title" label="Treatments"
        title="Everything a smile needs, and nothing it doesn’t."
        description="Priced before we start and explained in plain English."
        action={{ label: "See all treatments", href: "/treatments" }} />
      <Reveal distance={4} className="mt-8 tablet:mt-11 desktop:mt-14">
        {treatments.map((item) => <TreatmentRow item={item} key={item.href} />)}
      </Reveal>
    </section>
  );
}
