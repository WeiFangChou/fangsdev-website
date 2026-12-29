import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/manrope";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import Navigation from "./components/navigation";
import styles from "./components/contact.module.css";
import { services } from "./services/catalog";
import { origin } from "./site";
import { editorialLinks } from "./editorial";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  applicationName: "Fangs Dev",
  robots: process.env.VERCEL_ENV === "preview"
    ? { index: false, follow: false }
    : { googleBot: { "max-image-preview": "large" } },
  authors: [{ name: "Fangs Dev LLC", url: origin }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" data-scroll-behavior="smooth">
      <body id="top">
        <a className="skip" href="#main">Skip to content</a>
        <Navigation services={services.map(({ name, slug }) => ({ name, slug }))} />
        <main id="main">{children}</main>
        <footer className={styles.dark}>
          <div className={`shell ${styles.footer}`}>
            <div className={styles.links}>
              <small>© {new Date().getFullYear()} Fangs Dev LLC</small>
              <nav aria-label="Footer">
                <Link href="/work">Work</Link>
                <Link href="/services">Services</Link>
                <Link href="/solutions">Solutions</Link>
                <Link href="/studio">Studio</Link>
                <Link href="/playground">Playground</Link>
                <Link href="/pricing">Pricing</Link>
                <Link href="/faq">FAQ</Link>
                <Link href="/contact">Contact</Link>
                {editorialLinks.map(({path, title}) => <Link key={path} href={path}>{title}</Link>)}
              </nav>
              <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
            </div>
            <div className={styles.wordmark} aria-hidden="true">Fangs Dev<span>.</span></div>
          </div>
        </footer>
      </body>
    </html>
  );
}
