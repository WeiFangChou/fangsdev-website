"use client";

import { useSearchParams } from "next/navigation";
import { type FormEvent, useRef, useState } from "react";
import { budgets, inbox, inquiryText, limits, projectTypes, timelines } from "./fields";
import { useDelivery } from "./use-delivery";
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
    options: projectTypes,
  },
  {
    title: "What’s your budget in USD?",
    field: "budget",
    options: budgets,
  },
  {
    title: "When would you like to launch?",
    field: "timeline",
    options: timelines,
  },
  { title: "Tell us about your project." },
  { title: "How can we reach you?" },
] as const;

export default function Inquiry() {
  const service = useSearchParams().get("service") ?? "";
  return <ProjectForm key={service} initialType={services.get(service) ?? ""} />;
}

function ProjectForm({ initialType }: { initialType: string }) {
  const delivery = useDelivery("light");
  const [index, setIndex] = useState(0);
  const initialAnswers = {
    projectType: initialType, budget: "", timeline: "", message: "", name: "", email: "", company: "",
  };
  const [answers, setAnswers] = useState(initialAnswers);
  const draft = `To: ${inbox}\n\n${inquiryText(answers)}`;
  const [copyStatus, setCopyStatus] = useState("");
  const draftField = useRef<HTMLTextAreaElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const current = steps[index];
  const last = index === steps.length - 1;

  function changeStep(next: number) {
    delivery.reset();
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

    void delivery.send(answers);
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

  if (delivery.sent) {
    return (
      <div className="contact-success" role="status">
        <h2>Thank you for your inquiry.</h2>
        <p>Your message has been submitted.</p>
        <button type="button" onClick={() => { setAnswers(initialAnswers); changeStep(0); }}>Start another inquiry ↗</button>
      </div>
    );
  }

  return (
    <form className={styles.form} method="post" action="/api/contact" onSubmit={submit}
      onChange={() => setCopyStatus("")} aria-busy={delivery.pending}>
      <div className={styles.progress}>
        <p className="kicker">Step 0{index + 1} / 05</p>
        {steps.map(({title}, i) => <i key={title} aria-hidden="true" data-active={i <= index} />)}
      </div>
      <h2 ref={heading} id="question" tabIndex={-1}>{current.title}</h2>
      <fieldset disabled={delivery.pending} key={index} aria-labelledby="question" className={styles.fields}>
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
              <input name="name" maxLength={limits.name} autoComplete="name" required pattern=".*\S.*" value={answers.name}
                onChange={e => { setAnswers({ ...answers, name: e.target.value }); }} />
            </label>
            <label>Email address
              <input name="email" maxLength={limits.email} type="email" autoComplete="email" required value={answers.email}
                onChange={e => { setAnswers({ ...answers, email: e.target.value }); }} />
            </label>
            <label>Company (optional)
              <input name="company" maxLength={limits.company} autoComplete="organization" value={answers.company}
                onChange={e => { setAnswers({ ...answers, company: e.target.value }); }} />
            </label>
          </>
        ) : (
          <label>Project details
            <textarea name="message" maxLength={limits.message} value={answers.message} rows={6} required
              placeholder="Who will use it? What should they be able to do?"
              onChange={e => {
                const message = e.target.value;
                e.target.setCustomValidity(message.trim() ? "" : "Please describe your project.");
                setAnswers({ ...answers, message });
              }} />
          </label>
        )}
      </fieldset>
      {last && delivery.verification}
      <div className={styles.actions}>
        {index > 0 && <button type="button" disabled={delivery.pending} onClick={() => changeStep(index - 1)}>Back</button>}
        <button type="submit" disabled={last && delivery.disabled} className="pill">
          {last ? "Send inquiry" : "Continue"} <span aria-hidden="true">{last ? "↗" : "→"}</span>
        </button>
      </div>
      {last && delivery.showFallback && (
        <div className={styles.fallback}>
          <p role="status">Copy your project details to send them from your email app.</p>
          <textarea aria-label="Email draft" readOnly ref={draftField} value={draft} rows={5} />
          <button type="button" onClick={copyDraft}>Copy draft</button>
          <p role="status">{copyStatus}</p>
        </div>
      )}
    </form>
  );
}
