"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { logo } from "../content/landing";
import { contact, menuLinks } from "../content/navigation";
import { easeOut, usePrefersReducedMotion } from "../components/animation";
import { ButtonLink, buttonClasses } from "../components/button";
import { Picture } from "../components/picture";
import { SocialIcons } from "../components/social-icons";
import { container, focus, gutters } from "../components/styles";

export function Header() {
  const [open, setOpen] = useState(false);
  const reduce = usePrefersReducedMotion();
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
      if (event.key !== "Tab") return;
      const links =
        header.current?.querySelectorAll<HTMLElement>("a[href], button");
      if (!links?.length) return;
      const first = links[0];
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <header ref={header} className="fixed inset-x-0 top-0 z-50">
      <div className={`relative z-10 ${gutters}`}>
        <div
          className={`${container} flex h-[60px] items-center justify-between tablet:h-[65px]`}
        >
          <a href="/" className={focus} aria-label="Enamel home">
            <img
              {...logo}
              className="h-[34px] w-[106px] object-contain tablet:w-[110px] laptop:w-[115px] wide:w-[120px]"
            />
          </a>
          <div className="flex items-center gap-1 tablet:gap-2">
            <ButtonLink
              href={contact}
              tone="secondary"
              className="h-[42px] w-[135px] text-base/5!"
            >
              Book A Call
            </ButtonLink>
            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-menu"
              className={`${buttonClasses()} h-[42px] cursor-pointer max-tablet:w-[42px] max-tablet:px-0 tablet:min-w-[89px]`}
            >
              <span className="hidden tablet:inline">
                {open ? "Close" : "Menu"}
              </span>
              <svg
                className="size-6 shrink-0 tablet:hidden"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  d={open ? "m5 5 14 14M19 5 5 19" : "M2 7h20M2 12h20M2 17h20"}
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div id="site-menu" inert={!open}>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: reduce ? 0 : 0.35, ease: easeOut }}
              className={`fixed inset-0 overflow-y-auto bg-deep pt-[105px] pb-10 max-tablet:px-6 tablet:flex tablet:items-center tablet:pt-24 ${gutters}`}
            >
              <div
                className={`${container} flex items-end justify-between gap-12`}
              >
                <Picture
                  photo={{
                    src: "/enamel/menu-family.jpeg",
                    alt: "A smiling family",
                  }}
                  className="hidden h-[400px] w-[32.4%] object-[50%_36%] brightness-[.72] tablet:block"
                />
                <nav
                  aria-label="Main navigation"
                  className="w-full tablet:w-[40%]"
                >
                  <ul>
                    {menuLinks.map(({ label, href }) => (
                      <li key={label}>
                        <a
                          href={href}
                          onClick={() => setOpen(false)}
                          className={`flex min-h-[51px] items-center justify-between border-b border-cream/40 text-base font-medium hover:text-lime ${focus}`}
                        >
                          {label}
                          <svg
                            viewBox="0 0 24 24"
                            className="mr-1 size-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden="true"
                          >
                            <path d="M5 19 19 5M6 5h13v13" />
                          </svg>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-7 mb-4 text-[13px] font-medium tablet:mt-9">
                    Follow Us
                  </p>
                  <SocialIcons menu />
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
