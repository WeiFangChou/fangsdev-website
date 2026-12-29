"use client";

import { useSearchParams } from "next/navigation";
import { type FormEvent, useRef, useState } from "react";
import styles from "./inquiry.module.css";

const services = new Map([
  ["web-development", "Website"],
  ["app-development", "Mobile app"],
  ["ui-ux-design", "UI/UX design"],
  ["backend-systems", "Backend systems"],
]);

const steps = [
  {
    title: "What would you like to build?",
    field: "projectType",
    options: ["Website", "Web platform", "Mobile app", "Website + app", "UI/UX design", "Backend systems", "Something else"],
  },
  {
    title: "What’s your budget in USD?",
    field: "budget",
    options: ["Under $5,000", "$5,000 – $15,000", "$15,000 – $50,000", "$50,000+", "Not sure yet"],
  },
  {
    title: "When would you like to launch?",
    field: "timeline",
    options: ["Within a month", "1 – 3 months", "3 – 6 months", "6+ months", "Not sure yet"],
  },
  { title: "Tell us about your project." },
  { title: "How can we reach you?" },
] as const;

export default function Inquiry({ address }: { address: string }) {
  const service = useSearchParams().get("service") ?? "";
  return <ProjectForm key={service} address={address} initialType={services.get(service) ?? ""} />;
}

function ProjectForm({ address, initialType }: { address: string; initialType: string }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({
    projectType: initialType, budget: "", timeline: "", message: "", name: "", email: "", company: "",
  });
  const [draft, setDraft] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const draftField = useRef<HTMLTextAreaElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const current = steps[index];
  const last = index === steps.length - 1;

  function changeStep(next: number) {
    setDraft("");
    setCopyStatus("");
    setIndex(next);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "nearest" });
    });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!last) {
      changeStep(index + 1);
      return;
    }

    const { projectType, budget, timeline, message, name, email, company } = answers;
    const subject = `[Fangs Dev Project Inquiry] ${projectType} — ${name.trim()}`;
    const body = [
      `Name: ${name.trim()}`, `Email: ${email}`, `Company: ${company.trim() || "Not provided"}`,
      "", `Project type: ${projectType}`, `Estimated budget (USD): ${budget}`,
      `Target launch: ${timeline}`, "", "Project details:", message.trim(),
    ].join("\n").replace(/\n/g, "\r\n");
    setDraft(`To: ${address}\nSubject: ${subject}\n\n${body}`);
    setCopyStatus("");
    window.location.href = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus("Draft copied.");
    } catch {
      draftField.current?.focus();
      draftField.current?.select();
      setCopyStatus("Use your device’s Copy command to copy the selected text.");
    }
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <div className={styles.progress}>
        <p className="kicker">Step 0{index + 1} / 05</p>
        {steps.map(({title}, i) => <i key={title} aria-hidden="true" data-active={i <= index} />)}
      </div>
      <h2 ref={heading} id="question" tabIndex={-1}>{current.title}</h2>
      <fieldset key={index} aria-labelledby="question" className={styles.fields}>
        {"options" in current ? current.options.map(option => (
          <label key={option} className={styles.choice}>
            <input type="radio" name={current.field} value={option} required
              checked={answers[current.field] === option}
              onChange={() => setAnswers({ ...answers, [current.field]: option })}
            />
            {option}
          </label>
        )) : last ? (
          <>
            <label>Your name
              <input name="name" autoComplete="name" required pattern=".*\S.*" value={answers.name}
                onChange={e => { setDraft(""); setAnswers({ ...answers, name: e.target.value }); }} />
            </label>
            <label>Email address
              <input name="email" type="email" autoComplete="email" required value={answers.email}
                onChange={e => { setDraft(""); setAnswers({ ...answers, email: e.target.value }); }} />
            </label>
            <label>Company (optional)
              <input name="company" autoComplete="organization" value={answers.company}
                onChange={e => { setDraft(""); setAnswers({ ...answers, company: e.target.value }); }} />
            </label>
          </>
        ) : (
          <label>Project details
            <textarea name="message" value={answers.message} rows={6} required
              placeholder="Who will use it? What should they be able to do?"
              onChange={e => {
                const message = e.target.value;
                e.target.setCustomValidity(message.trim() ? "" : "Please describe your project.");
                setAnswers({ ...answers, message });
              }} />
          </label>
        )}
      </fieldset>
      <div className={styles.actions}>
        {index > 0 && <button type="button" onClick={() => changeStep(index - 1)}>Back</button>}
        <button type="submit" className="pill">
          {last ? "Create email" : "Continue"} <span aria-hidden="true">{last ? "↗" : "→"}</span>
        </button>
      </div>
      {draft && (
        <div className={styles.fallback}>
          <p role="status">Send the draft in your email app. If it didn’t open, copy the draft below.</p>
          <textarea aria-label="Email draft" readOnly ref={draftField} value={draft} rows={5} />
          <button type="button" onClick={copyDraft}>Copy draft</button>
          <p role="status">{copyStatus}</p>
        </div>
      )}
    </form>
  );
}
