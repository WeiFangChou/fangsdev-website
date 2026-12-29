"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { inbox, turnstileAction, type ContactFields } from "./fields";

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();
const narrowScreen = "(max-width: 350px)";

function subscribe(notify: () => void) {
  const query = matchMedia(narrowScreen);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

export function useDelivery(theme: "light" | "dark") {
  const compact = useSyncExternalStore(subscribe, () => matchMedia(narrowScreen).matches, () => false);
  const widget = useRef<TurnstileInstance>(undefined);
  const busy = useRef(false);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<"idle" | "pending" | "sent" | "failed">("idle");
  const [issue, setIssue] = useState("");
  const [blocked, setBlocked] = useState(false);

  function reset() {
    setStatus("idle");
    setIssue("");
    setToken("");
    setBlocked(false);
  }

  function unavailable() {
    setToken("");
    setBlocked(true);
  }

  async function send(fields: ContactFields) {
    if (busy.current || !token || status === "sent" || !widget.current) return;
    busy.current = true;
    setStatus("pending");
    setIssue("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, token }),
        signal: AbortSignal.timeout(45000),
      });
      const result = await response.json();
      if (response.ok && result.ok === true) {
        setStatus("sent");
        return;
      }
      if (result.error === "verification") {
        setIssue("The verification expired or failed. Please verify again and retry.");
      } else if (result.error === "invalid") {
        setIssue("Please check your name, email address and project details.");
      } else {
        setIssue("We couldn’t send your inquiry. Please retry or email us directly.");
      }
    } catch {
      setIssue("We couldn’t confirm your submission. Please check your connection or email us directly.");
    } finally {
      busy.current = false;
      setToken("");
    }
    setStatus("failed");
    widget.current?.reset();
  }

  const pending = status === "pending";
  const sent = status === "sent";
  const error = !siteKey ? "Online submission is unavailable." :
    blocked ? "Verification is unavailable. Please refresh or email us directly." : issue;

  const verification = (
    <div className="contact-verification">
      {siteKey && !sent && (
        <Turnstile
          ref={widget}
          siteKey={siteKey}
          options={{ action: turnstileAction, theme, size: compact ? "compact" : "flexible", responseField: false }}
          scriptOptions={{ onError: unavailable }}
          onError={unavailable}
          onUnsupported={unavailable}
          onSuccess={value => { setToken(value); setBlocked(false); }}
          onExpire={() => setToken("")}
          onTimeout={() => setToken("")}
        />
      )}
      <div role="status">
        {pending ? "Sending your inquiry…" : error ? (
          <>{error} <a href={`mailto:${inbox}`}>{inbox}</a></>
        ) : !token && !sent ? "Complete the verification to send your inquiry." : null}
      </div>
    </div>
  );

  return {
    verification, send, reset, pending, sent,
    disabled: !token || blocked || pending || sent,
    showFallback: !siteKey || blocked || status === "failed",
  };
}
