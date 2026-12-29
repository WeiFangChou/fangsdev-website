import RevealObserver from "./components/reveal-observer";

export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="route"><RevealObserver />{children}</div>;
}
