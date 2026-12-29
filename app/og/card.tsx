import { ImageResponse } from "next/og";
import type { PublicPage } from "../public-pages";

const ink = "#101513";
const green = "#00d084";

function Artwork({ path }: { path: string }) {
  const mobile = /android|ios-|app-development|fitness|pulse|ridge|offline-first/.test(path);
  const layers = /saas|forma|pricing|backend|dispatch|workflow-automation/.test(path);
  const radius = mobile ? 114 : layers ? 8 : 58;
  const width = mobile ? 228 : 296;
  const height = layers ? 155 : mobile ? 342 : 296;

  return (
    <svg width="560" height="580" viewBox="0 0 560 580" style={{ position: "absolute", right: 2, top: 25 }}>
      {Array.from({ length: 16 }, (_, i) => (
        <rect
          key={i} x={280 - width / 2} y={290 - height / 2}
          width={width} height={height} rx={radius}
          transform={layers
            ? `translate(0 ${(7.5 - i) * 16}) rotate(-18 280 290) skewX(12) translate(-62 0)`
            : `rotate(${-32 + i * 4} 280 290) translate(${(i - 7.5) * 10} 0)`}
          stroke={i === 15 ? ink : "#00764f"} strokeWidth={i === 15 ? 4 : 2}
          fill={green} fillOpacity={i === 15 ? 1 : 0.06}
        />
      ))}
    </svg>
  );
}

export function renderCard({ path, section, title }: PublicPage) {
  const headline = title.length > 78 ? title.slice(0, 75).trimEnd() + "…" : title;
  const size = headline.length > 45 ? 53 : headline.length > 26 ? 68 : 83;
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", background: "#f7f9f7", color: ink,
      display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "62px 70px",
    }}>
      <div style={{ display: "flex", alignItems: "center", fontSize: 42, letterSpacing: -2, fontWeight: 700 }}>
        <svg width="46" height="46" viewBox="0 0 36 36" style={{ marginRight: 14 }}>
          <path fill={ink} d="M8 2h28l-2 8H6zm-3 12h23l-2 8H12L9 34H0z"/>
        </svg>
        Fangs Dev
      </div>
      <div style={{ display: "flex", flexDirection: "column", width: 630 }}>
        <div style={{ display: "flex", fontSize: 20, color: "#006843", textTransform: "uppercase", letterSpacing: 2, marginBottom: 22 }}>
          {section}
        </div>
        <div style={{ display: "flex", lineHeight: 1.06, fontSize: size, fontWeight: 700, letterSpacing: -size * .052, wordBreak: "break-word" }}>
          {headline}
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 26, color: "#425149" }}>fangs.dev</div>
      <Artwork path={path} />
    </div>,
    { width: 1200, height: 630 },
  );
}
