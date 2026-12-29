import Link from "next/link";

export const metadata = { title: "Page not found — Fangs Dev" };

export default function NotFound() {
  return (
    <section className="shell page-intro">
      <p className="kicker">404 / Page not found</p>
      <h1 className="page-title">Nothing here<b>.</b></h1>
      <p className="lead">This page may have moved or the link may be incorrect.</p>
      <div className="actions more">
        <Link className="pill" href="/">Go home ↗</Link>
        <Link className="text-link" href="/work">View work ↗</Link>
      </div>
    </section>
  );
}
