"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { booking, navigation } from "../../content/landing";
import { ButtonLink, destination, focus, Logo } from "../ui";
import { Disclosure } from "../motion";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 2);
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1200px)");
    update();
    window.addEventListener("scroll", update, { passive: true });
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("scroll", update);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 h-[73px] desktop:h-[89px] ${scrolled ? "shadow-[0_3px_12px_#17151212]" : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menu.current?.focus();
        }
      }}
    >
      <div className="border-b border-rule/35 bg-paper px-5 desktop:px-10">
        <nav aria-label="Main navigation" className="mx-auto max-w-[1200px]">
          <div className="flex h-[72px] items-center justify-between desktop:grid desktop:h-[88px] desktop:grid-cols-[1fr_auto_1fr]">
            <Logo />
            <div className="hidden items-center gap-[34px] desktop:flex">
              {navigation.map(({ href, label }) => (
                <a key={href} href={destination(href)} className={`py-2 text-sm/[1.2] font-medium hover:text-rust ${focus}`}>{label}</a>
              ))}
            </div>
            <div className="hidden justify-end desktop:flex">
              <ButtonLink href={booking.href}>{booking.label}</ButtonLink>
            </div>
            <button ref={menu} type="button" aria-label="Menu" aria-controls="mobile-navigation" aria-expanded={open}
              onClick={() => setOpen(!open)}
              className={`relative grid size-11 cursor-pointer place-items-center rounded-full bg-sand desktop:hidden ${focus}`}>
              <motion.span aria-hidden="true" className="absolute h-[2px] w-[18px] rounded-full bg-ink"
                initial={false} animate={{ y: open ? 0 : -3, rotate: open ? 45 : 0 }} transition={{ duration: reduced ? 0 : 0.2 }} />
              <motion.span aria-hidden="true" className="absolute h-[2px] w-[18px] rounded-full bg-ink"
                initial={false} animate={{ y: open ? 0 : 3, rotate: open ? -45 : 0 }} transition={{ duration: reduced ? 0 : 0.2 }} />
            </button>
          </div>
          <div className="desktop:hidden">
            <Disclosure open={open} id="mobile-navigation">
              <div className="max-h-[calc(100dvh-73px)] overflow-y-auto">
                <ul className="grid gap-0.5 border-b border-rule pt-2 pb-6">
                  {navigation.map(({ href, label }) => (
                    <li key={href}>
                      <a href={destination(href)} onClick={() => setOpen(false)}
                        className={`block border-b border-rule py-3.5 text-[24px]/[1.18] font-medium tracking-[-.02em] hover:text-rust ${focus}`}>{label}</a>
                    </li>
                  ))}
                </ul>
                <div className="pt-6 pb-7"><ButtonLink className="w-full" href={booking.href}>{booking.label}</ButtonLink></div>
              </div>
            </Disclosure>
          </div>
        </nav>
      </div>
    </header>
  );
}
