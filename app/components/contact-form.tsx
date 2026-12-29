"use client";

import type { FormEvent } from "react";
import { inbox, limits, projectTypes } from "../contact/fields";
import { useDelivery } from "../contact/use-delivery";
import styles from "./contact.module.css";

function Arrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 16 16 4M4 4h12v12" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export default function ContactForm() {
  const delivery = useDelivery("dark");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (key: string) => String(data.get(key) ?? "");
    void delivery.send({
      name: field("name"), email: field("email"), company: field("company"),
      projectType: field("projectType"), message: field("message"),
    });
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className={styles.dark}>
      <div className={`shell section-space ${styles.grid}`}>
        <div className={styles.intro}>
          <p className="kicker">05 / Contact</p>
          <h2 id="contact-title">Let’s build<br />together<span>.</span></h2>
          <a href={`mailto:${inbox}`}>{inbox} <Arrow /></a>
        </div>

        {delivery.sent ? (
          <div className="contact-success" role="status">
            <h3>Thank you for your inquiry.</h3>
            <p>Your message has been submitted.</p>
            <button type="button" onClick={delivery.reset}>Send another inquiry ↗</button>
          </div>
        ) : (
          <form className={styles.form} action="/api/contact" method="post" onSubmit={handleSubmit} aria-busy={delivery.pending}>
            <label>
              Your name
              <input name="name" maxLength={limits.name} disabled={delivery.pending} autoComplete="name" required />
            </label>
            <label>
              Email address
              <input name="email" maxLength={limits.email} disabled={delivery.pending} type="email" autoComplete="email" required />
            </label>
            <label>
              Company <span>(optional)</span>
              <input name="company" maxLength={limits.company} disabled={delivery.pending} autoComplete="organization" />
            </label>
            <label>
              Project type
              <select disabled={delivery.pending} name="projectType" defaultValue="" required>
                <option value="" disabled>Select a service</option>
                {projectTypes.map(type => <option key={type}>{type}</option>)}
              </select>
            </label>
            <label className={styles.wide}>
              Project details
              <textarea
                name="message" maxLength={limits.message} disabled={delivery.pending}
                rows={3}
                placeholder="What would you like to build?"
                required
              />
            </label>
            <div className={styles.wide}>{delivery.verification}</div>
            <div className={`${styles.wide} ${styles.submit}`}>
              <button type="submit" disabled={delivery.disabled}>Send inquiry <Arrow /></button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
