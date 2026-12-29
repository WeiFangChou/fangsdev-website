"use client";

import { type FormEvent, useState } from "react";
import styles from "./contact.module.css";

const address = "fang@fangs.dev";

function Arrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 16 16 4M4 4h12v12" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export default function ContactForm() {
  const [drafted, setDrafted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `[Fangs Dev Project Inquiry] ${data.get("projectType")} — ${data.get("name")}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${data.get("name")}`,
        `Email: ${data.get("email")}`,
        `Company: ${data.get("company") || "Not provided"}`,
        `Project type: ${data.get("projectType")}`,
        "",
        "Project details:",
        data.get("message"),
      ].join("\r\n"),
    );

    setDrafted(true);
    window.location.href = `mailto:${address}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <section id="contact" aria-labelledby="contact-title" className={styles.dark}>
        <div className={`shell section-space ${styles.grid}`}>
          <div className={styles.intro}>
            <p className="kicker">05 / Contact</p>
            <h2 id="contact-title">Let’s build<br />together<span>.</span></h2>
            <a href={`mailto:${address}`}>{address} <Arrow /></a>
          </div>

          <form
            className={styles.form}
            action={`mailto:${address}`}
            method="post"
            encType="text/plain"
            onSubmit={handleSubmit}
            onChange={() => setDrafted(false)}
          >
            <label>
              Your name
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              Email address
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Company <span>(optional)</span>
              <input name="company" autoComplete="organization" />
            </label>
            <label>
              Project type
              <select name="projectType" defaultValue="" required>
                <option value="" disabled>Select a service</option>
                <option>Website development</option>
                <option>App development</option>
                <option>Website + App</option>
                <option>Product design</option>
                <option>Systems development</option>
                <option>Other collaboration</option>
              </select>
            </label>
            <label className={styles.wide}>
              Project details
              <textarea
                name="message"
                rows={3}
                placeholder="What would you like to build?"
                required
              />
            </label>
            <div className={`${styles.wide} ${styles.submit}`}>
              <button type="submit">Create email <Arrow /></button>
              <p aria-live="polite">
                {drafted
                  ? `Send the draft in your email app. If it didn’t open, write to ${address}.`
                  : "Your email app will open so you can review and send your inquiry."}
              </p>
            </div>
          </form>
        </div>
      </section>
      <footer className={styles.dark}>
        <div className={`shell ${styles.footer}`}>
          <div className={styles.links}>
            <small>© {new Date().getFullYear()} Fangs Dev LLC</small>
            <nav aria-label="Footer">
              <a href="#work">Work</a>
              <a href="#services">Services</a>
              <a href="#process">Process</a>
              <a href="#about">About</a>
            </nav>
            <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
          </div>
          <div className={styles.wordmark} aria-hidden="true">Fangs Dev<span>.</span></div>
        </div>
      </footer>
    </>
  );
}
