import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/geist-mono";
import "./globals.css";

const title = "Fangs Dev — Web & Mobile App Development";
const description = "Fangs Dev LLC is an independent software studio designing and building websites, web platforms and mobile apps for startups and established teams.";

export const metadata: Metadata = {
  metadataBase: new URL("https://fangs.dev"),
  title,
  description,
  applicationName: "Fangs Dev",
  authors: [{ name: "Fangs Dev LLC", url: "https://fangs.dev" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://fangs.dev",
    siteName: "Fangs Dev",
    title,
    description,
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-US"><body>{children}</body></html>;
}
