"use client";

import { useState } from "react";
import { Check, Copy, EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import { site } from "@/lib/site";
import { useT } from "./LangProvider";

const field =
  "mt-2 w-full rounded-2xl border border-ink2/40 bg-bg px-4 py-3 text-ink placeholder:text-ink2 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

export function Contact() {
  const t = useT();
  const c = t.contact;
  const [topicIdx, setTopicIdx] = useState(0);
  const topic = c.topics[topicIdx];
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim().length < 10) {
      setError(c.error);
      return;
    }
    setError("");
    const subject = encodeURIComponent(`${topic}${name ? ` (${name})` : ""}`);
    const body = encodeURIComponent(`${message}${name ? `\n\n${name}` : ""}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  return (
    <section id="contacto" className="scroll-mt-20 bg-accent text-accent-ink">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 md:py-32 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <h2 className="font-display text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
            {c.heading}
          </h2>
          <p className="mt-6 max-w-[38ch] text-xl opacity-90">
            {c.sub}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent-ink px-6 py-3.5 font-medium text-accent transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <EnvelopeSimple size={20} />
              {site.email}
            </a>
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center gap-2 rounded-full border border-current/50 px-5 py-3.5 font-medium transition-colors hover:bg-accent-ink/10"
              aria-live="polite"
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
              {copied ? c.copied : c.copy}
            </button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <li>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
                <GithubLogo size={22} />
                GitHub
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
                <LinkedinLogo size={22} />
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <form
          onSubmit={submit}
          noValidate
          className="rounded-[var(--r-surface)] bg-surface p-6 text-ink sm:p-8"
          style={{ boxShadow: "var(--shadow)" }}
        >
          <fieldset>
            <legend className="font-medium">{c.legend}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {c.topics.map((label, i) => (
                <label key={label} className="cursor-pointer">
                  <input
                    type="radio"
                    name="topic"
                    value={label}
                    checked={topicIdx === i}
                    onChange={() => setTopicIdx(i)}
                    className="peer sr-only"
                  />
                  <span className="inline-block rounded-full border border-ink2/40 px-4 py-2 text-[15px] transition-colors peer-checked:border-accent peer-checked:bg-accent peer-checked:text-accent-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                    {label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-6">
            <label htmlFor="name" className="font-medium">
              {c.nameLabel}
            </label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              placeholder={c.namePh}
              className={field}
            />
          </div>

          <div className="mt-5">
            <label htmlFor="message" className="font-medium">
              {c.msgLabel}
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              aria-invalid={!!error}
              aria-describedby="message-help"
              placeholder={c.msgPh}
              className={`${field} resize-y`}
            />
            <p id="message-help" role={error ? "alert" : undefined} className={`mt-2 text-sm ${error ? "text-[#b3261e] dark:text-[#ff8a80]" : "text-ink2"}`}>
              {error || c.help}
            </p>
          </div>

          <button
            type="submit"
            className="mt-6 rounded-full bg-accent px-7 py-3.5 font-medium text-accent-ink transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
          >
            {c.send}
          </button>
        </form>
      </div>
    </section>
  );
}
