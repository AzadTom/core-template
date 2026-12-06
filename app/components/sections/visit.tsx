import { booking, phone, studioPhoto } from "../../content/landing";
import { Reveal } from "../motion";
import { ButtonLink, focus, heading, Label, lead, panelContainer, PhotoImage } from "../ui";

export function Visit() {
  return (
    <section aria-labelledby="visit-title" className={panelContainer}>
      <Reveal distance={32}
        className="grid overflow-hidden rounded-[24px] bg-ink p-3 text-paper tablet:grid-cols-[1fr_300px] tablet:items-center tablet:gap-10 tablet:rounded-[28px] tablet:p-5 tablet:pl-12 desktop:grid-cols-[1fr_440px] desktop:gap-16 desktop:rounded-[36px] desktop:p-6 desktop:pl-[72px]">
        <div className="flex flex-col items-start gap-[22px] px-3 pt-9 pb-8 tablet:gap-6 tablet:px-0 tablet:py-10 desktop:gap-7 desktop:py-14">
          <div className="grid gap-4 tablet:gap-5">
            <Label className="text-soft">Visit us</Label>
            <h2 id="visit-title" className={`max-w-[460px] ${heading}`}>Ready when you are.</h2>
          </div>
          <p className={`max-w-[440px] text-soft ${lead}`}>Send a request in a minute, or call and talk to a real person. New patients are usually seen within the week.</p>
          <div className="flex flex-col items-start gap-5 pt-2 tablet:flex-row tablet:items-center tablet:gap-7">
            <ButtonLink href={booking.href} tone="accent">{booking.label}</ButtonLink>
            <a href={phone.href} className={`text-base/[1.2] font-medium hover:underline ${focus}`}>Call {phone.label}</a>
          </div>
        </div>
        <div className="h-[260px] overflow-hidden rounded-[14px] bg-sand tablet:h-[420px] tablet:rounded-2xl desktop:h-[520px] desktop:rounded-[20px]">
          <PhotoImage photo={studioPhoto} className="object-[50%_88%]" />
        </div>
      </Reveal>
    </section>
  );
}
