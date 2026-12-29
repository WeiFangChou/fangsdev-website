import { pageMetadata } from "@/app/site";
import Experiments from "./experiments";

export const metadata = pageMetadata(
  "/playground",
  "Playground",
  "Shape a field of particles, tint our glass monogram and move a lens through a typographic poster in three interactive browser experiments.",
);

export default function Playground() {
  return (
    <>
      <section className="shell page-intro">
        <p className="kicker">Interaction studies</p>
        <h1 className="page-title">Playground<b>.</b></h1>
        <p className="lead">Three small experiments in light, motion and touch. Try them right here in your browser.</p>
      </section>
      <Experiments />
    </>
  );
}
