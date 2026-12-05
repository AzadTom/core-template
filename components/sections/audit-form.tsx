"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatedButton } from "@/components/ui/animated-button";

const buttonClass = "animated-button btn-default-black no-underline inline-flex w-fit relative";

export function ContactDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<"project" | "audit">("project");

  useEffect(() => {
    function open(event: MouseEvent) {
      if (!(event.target instanceof Element) || !event.target.closest(".btn_contact-widget")) return;
      setMode("project");
      dialog.current?.showModal();
    }
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);

  function sendDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = mode === "audit" ? `Free site audit: ${fields.get("Audit type")}` : "Project consultation";
    const body = Array.from(fields, ([name, value]) => `${name}: ${value}`).join("\r\n");
    window.location.href = `mailto:info@alvacommerce.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <dialog ref={dialog} className="landing-dialog" aria-labelledby="landing-dialog-title">
      <button type="button" className="landing-dialog-close" aria-label="Close" onClick={() => dialog.current?.close()}>×</button>
      <div className="landing-dialog-tabs" aria-label="Inquiry type">
        <button type="button" aria-pressed={mode === "project"} onClick={() => setMode("project")}>Start a project</button>
        <button type="button" aria-pressed={mode === "audit"} onClick={() => setMode("audit")}>Get a free audit</button>
      </div>
      <h2 id="landing-dialog-title">{mode === "audit" ? "Get Free Audit!" : "Connect with us!"}</h2>
      <form onSubmit={sendDraft}>
        <label>Name<input name="Name" autoComplete="name" required /></label>
        <label>Corporate email<input name="Email" type="email" autoComplete="email" required /></label>
        {mode === "audit" && <>
          <label>Audit type
            <select name="Audit type" defaultValue="" required>
              <option value="" disabled>Select Audit Type</option>
              <option>UX</option><option>Basic Magento</option><option>Page Speed</option>
            </select>
          </label>
          <label>Website URL<input name="Website" type="url" autoComplete="url" required /></label>
        </>}
        <label>Comments<textarea name="Comments" rows={3} /></label>
        <AnimatedButton type="submit" className={buttonClass} wrapped>Open email draft</AnimatedButton>
      </form>
    </dialog>
  );
}
