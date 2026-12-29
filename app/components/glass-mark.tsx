"use client";

import Image from "next/image";
import type { Vector2 } from "three";
import { type RefObject, useEffect, useRef } from "react";

// Local-space lighting keeps the studio reflections independent of page assets.
const vertexShader = `
  varying vec3 point;
  varying vec3 eye;
  varying vec3 surface;
  void main() {
    point = position;
    eye = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz;
    surface = normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;

const fragmentShader = `
  varying vec3 point;
  varying vec3 eye;
  varying vec3 surface;

  float band(float t, float width, float blur) {
    return 1. - smoothstep(width, width + blur, abs(t));
  }

  // Distance to the outline. The inner edge is visible through the front facet.
  float outline(vec2 p) {
    p.x -= .25 * p.y;
    if (p.y > .37) return min(.77 - abs(p.x), .245 - abs(p.y - .68));
    float outside = min(.65 - abs(p.x + .12), .596 - abs(p.y + .334));
    return min(outside, max(-.23 - p.x, .19 + p.y));
  }

  void main() {
    vec3 v = normalize(eye - point);
    vec3 n = normalize(surface);
    vec3 r = reflect(-v, n);
    float f = pow(1. - max(dot(n, v), 0.), 3.);
    float edge = outline(point.xy);
    vec3 through = refract(-v, n, .69);
    float back = outline(point.xy + through.xy * .46);
    float u = r.x + .6 * r.y + .28 * point.x + .19 * point.y;
    float t = point.x - .65 * point.y + 1.55 * (v.x - .38);

    vec3 dark = vec3(.004,.23,.17);
    vec3 green = vec3(.01,.84,.55);
    vec3 mint = vec3(.72,1.,.89);
    vec3 glass = mix(green, mint, .16 + .65 * smoothstep(-.5,.5,t));
    glass = mix(glass, dark, .67 * band(t + .67,.0,.72));
    glass = mix(glass, mint, .59 * band(t + 1.2,.04,.42));
    glass = mix(glass, mint, .5 * band(t - .28,.02,.18));
    glass = mix(glass, green, .75 * smoothstep(.4,.9,t));

    // Refracted back bevel and internal reflections.
    glass = mix(glass, green, .55 * (1. - smoothstep(.0,.064,back)));
    glass *= 1. - .24 * band(back - .033,.0,.04);
    glass += vec3(.38,.53,.42) * band(back - .053,.0,.006);
    glass += vec3(.36,.75,.52) * band(back + .021,.0,.018);
    glass += vec3(.25,.35,.27) * band(t + .925,.013,.115);
    glass += vec3(.28,.41,.33) * band(t - .07,.0,.055);
    glass += vec3(.22,.28,.24) * band(t - .13,.0,.011);
    glass *= .58 + .42 * smoothstep(.032,.083,edge);
    glass += .39 * band(edge - .042,.001,.006);

    vec3 side = mix(dark, green, .17 + .8 * band(point.z + .08,.0,.25));
    side *= .74 + .26 * cos(point.x * 6. - point.y * 5. + point.z * 4.);
    side += vec3(.27,.85,.6) * band(abs(point.z) - .16,.0,.026);
    side += vec3(.34,.47,.38) * band(point.z + .12,.002,.009);
    side += vec3(.23,.43,.3) * band(u + .3,.03,.35);
    vec3 color = mix(side, glass, smoothstep(.72,1.,n.z));

    // Strip lights and specular glints on the polished rim.
    float shine = band(u - .82,.06,.13) + band(u + .96,.03,.08)
                + .72 * band(r.y + .42,.012,.08) + .81 * band(r.y - .9,.02,.1);
    color += shine * (.21 + .21 * (1. - n.z)) + f * .42;
    color += .85 * band(u + .55,.002,.022) * band(point.y - .62,.12,.48);
    gl_FragColor = vec4(color, 1.);
  }
`;

type Rotation = { x: number; y: number };

function mount(
  canvas: HTMLCanvasElement,
  backdrop: HTMLDivElement,
  THREE: typeof import("./glass-engine"),
  rotation: RefObject<Rotation | undefined>,
) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(23, 1, 0.1, 20);
  camera.position.z = 6.72;

  function facet(points: [number, number][]) {
    const path = new THREE.Shape();
    const vertices = points.map(([x, y]) => new THREE.Vector2(x, y));
    const inset = (v: Vector2, adjacent: Vector2) =>
      v.clone().lerp(adjacent, .033 / v.distanceTo(adjacent));
    for (const [i, v] of vertices.entries()) {
      const start = inset(v, vertices.at(i - 1)!);
      const end = inset(v, vertices[(i + 1) % vertices.length]);
      if (i === 0) path.moveTo(start.x, start.y);
      else path.lineTo(start.x, start.y);
      path.quadraticCurveTo(v.x, v.y, end.x, end.y);
    }
    path.closePath();
    return path;
  }
  const top = facet([[-.73, .475], [.73, .475], [.73, .885], [-.73, .885]]);
  const base = facet([
    [-.73, -.89], [-.27, -.89], [-.27, -.15], [.49, -.15], [.49, .222], [-.73, .222],
  ]);
  const shape = new THREE.ExtrudeGeometry([top, base], {
    depth: .39, bevelSize: .04, bevelThickness: .04, bevelSegments: 12,
  });
  shape.translate(0, 0, -.195);
  shape.applyMatrix4(new THREE.Matrix4().makeShear(0, 0, .25, 0, 0, 0));
  const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader });
  const mark = new THREE.Mesh(shape, material);
  scene.add(mark);

  let x = 0, y = 0, targetX = 0, targetY = 0;
  let frame = 0, visible = true;
  const started = performance.now();
  const pointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    targetX = event.clientX / window.innerWidth - .5;
    targetY = event.clientY / window.innerHeight - .5;
  };
  const draw = (ms = performance.now()) => {
    cancelAnimationFrame(frame);
    if (!visible || context.isContextLost()) return;
    const t = (ms - started) * .00072;
    const manual = rotation.current;
    if (manual) {
      targetX = (manual.x - .5) * 4.4;
      targetY = (manual.y - .5) * 8;
    }
    x += (targetX - x) * .058;
    y += (targetY - y) * .058;
    mark.rotation.set(-.14 + .036 * Math.sin(t) + y * .114, -.46 + .06 * Math.sin(t * .72) + x * .28, .097);
    mark.position.y = .035 * Math.sin(t);
    renderer.render(scene, camera);
    if (canvas.style.opacity !== "1") {
      canvas.style.opacity = "1";
      backdrop.style.opacity = "0";
    }
    frame = requestAnimationFrame(draw);
  };
  const resize = new ResizeObserver(() => {
    const width = Math.min(1400, Math.round(canvas.clientWidth * devicePixelRatio));
    if (width > 0) {
      renderer.setSize(width, width, false);
      draw();
    }
  });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    draw();
  });
  const lost = () => {
    canvas.style.opacity = "0";
    backdrop.style.opacity = "1";
  };
  const restore = () => draw();
  resize.observe(canvas);
  observer.observe(canvas);
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restore);
  if (!rotation.current) window.addEventListener("pointermove", pointer);
  return () => {
    lost();
    cancelAnimationFrame(frame);
    observer.disconnect();
    resize.disconnect();
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", restore);
    window.removeEventListener("pointermove", pointer);
    shape.dispose();
    material.dispose();
    renderer.dispose();
  };
}

export default function GlassMark({ rotation }: { rotation?: Rotation }) {
  const orientation = useRef(rotation);
  useEffect(() => {
    orientation.current = rotation;
  }, [rotation]);
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let dispose: (() => void) | undefined;
    let active = true;
    const load = async () => {
      try {
        const THREE = await import("./glass-engine");
        if (active && visible && media.matches && ref.current && still.current && !dispose) {
          dispose = mount(ref.current, still.current, THREE, orientation);
        }
      } catch {
        // Keep the static render when WebGL or the optional chunk is unavailable.
      }
    };
    let visible = false;
    let idle: number | undefined;
    const update = () => {
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (!media.matches) {
        dispose?.();
        dispose = undefined;
      } else if (visible && !dispose) {
        if (typeof window.requestIdleCallback === "function") {
          idle = window.requestIdleCallback(load, { timeout: 1500 });
        } else {
          void load();
        }
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(ref.current!);
    media.addEventListener("change", update);
    return () => {
      active = false;
      if (idle !== undefined) window.cancelIdleCallback(idle);
      observer.disconnect();
      media.removeEventListener("change", update);
      dispose?.();
    };
  }, []);

  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <div style={{
        position: "absolute", width: "76%", height: "9%", left: "5%", top: "89%",
        background: "radial-gradient(ellipse, #00885335, #00c67f17 43%, transparent 71%)",
        filter: "blur(6px)",
      }} />
      <div ref={still} style={{
        position: "absolute", inset: 0,
        transform: rotation ? `perspective(900px) rotateX(${(.5-rotation.y)*66}deg) rotateY(${(rotation.x-.5)*80}deg)` : undefined,
      }}>
        <Image
          src="/mark.webp"
          alt=""
          fill
          unoptimized
          loading={rotation ? "lazy" : "eager"}
          fetchPriority={rotation ? "auto" : "high"}
          style={{ objectFit: "contain" }}
        />
      </div>
      <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0 }} />
    </div>
  );
}
