"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative gradient blob for the hero, drawn live in WebGL.
 * The outline is a circle bent by slow waves and noise. Its edge is firmer at the top and dissolves
 * towards the bottom, with violet, magenta, rose and coral drifting inside. It morphs continuously.
 * Hover: it leans towards the pointer and turns blue and green. Drag: it follows on a long,
 * soft leash, stretches with speed and springs home on release. Click or tap: it squishes.
 * Under reduced motion it draws one still frame and ignores the pointer.
 */
const VERT = `
attribute vec2 pos;
varying vec2 vPos;
void main() { vPos = pos; gl_Position = vec4(pos, 0.0, 1.0); }`;

// The canvas is larger than the layout box so a stretched blob never meets its edge
const OVERSCAN = 1.5;
const SPACE = 1.04 * OVERSCAN;

const FRAG = `
precision highp float;
varying vec2 vPos;
uniform float t;
uniform vec2 m;      // pointer, in blob space
uniform float hover; // 0 to 1
uniform vec2 pull;   // drag velocity: direction and amount of stretch
uniform float poke;  // squish from a click
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*f*(f*(f*6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y) * 2.0 - 1.0;
}
void main() {
  // Bend space so the outline and the colours flow together
  vec2 q = vPos * ${SPACE.toFixed(3)};
  float s = length(pull);
  if (s > 0.001) {
    vec2 d = pull / s;
    float along = dot(q, d);
    q = d * along / (1.0 + s) + (q - d * along) * (1.0 + 0.6 * s);
  }
  float lm = length(m);
  q += 0.11 * vec2(noise(q * 1.5 + vec2(t * 0.22, 3.0)), noise(q * 1.5 + vec2(7.0, -t * 0.19)));
  float th = atan(q.y, q.x);
  float R = 0.75 + 0.055 * sin(2.0 * th + 0.45 * t + 0.6) + 0.038 * sin(3.0 * th - 0.50 * t + 1.0);
  float toward = max(dot(q, m) / max(length(q) * lm, 0.001), 0.0);
  R += 0.17 * hover * min(lm, 1.0) * toward * toward * toward - 0.09 * poke;
  float depth = R - length(q);

  float low = smoothstep(0.45, -0.75, q.y + 0.25 * q.x);
  float alpha = smoothstep(0.0, mix(0.24, 0.72, low), depth);

  vec3 coral   = vec3(1.00, 0.36, 0.34);
  vec3 rose    = vec3(1.00, 0.06, 0.45);
  vec3 magenta = vec3(0.98, 0.04, 0.72);
  vec3 violet  = vec3(0.78, 0.00, 1.00);
  vec3 blush   = vec3(1.00, 0.62, 0.84);
  vec3 col = mix(coral, rose, smoothstep(0.04, 0.24, depth));
  col = mix(col, magenta, smoothstep(0.18, 0.44, depth));
  vec2 c1 = vec2(-0.24 + 0.16 * sin(t * 0.40), -0.02 + 0.16 * cos(t * 0.33));
  vec2 d1 = (q - c1) * vec2(1.35, 0.9);
  col = mix(col, violet, exp(-dot(d1, d1) / 0.13));
  vec2 c2 = vec2(0.40 + 0.10 * cos(t * 0.37), 0.06 + 0.20 * sin(t * 0.45));
  vec2 d2 = q - c2;
  col = mix(col, coral, 0.75 * exp(-dot(d2, d2) / 0.07));
  // Hover palette: green rim, teal body, blue core, mint glow. It floods outwards from the pointer
  // until nothing of the pink is left.
  vec2 dm = q - m;
  float wash = smoothstep(0.0, 0.55, hover * 1.95 - length(dm) * 0.65);
  vec3 alt = mix(vec3(0.16, 0.88, 0.48), vec3(0.00, 0.74, 0.78), smoothstep(0.04, 0.40, depth));
  alt = mix(alt, vec3(0.08, 0.28, 1.00), exp(-dot(d1, d1) / 0.22));
  alt = mix(alt, vec3(0.45, 0.98, 0.55), 0.80 * exp(-dot(dm, dm) / 0.09));
  col = mix(col, alt, wash);
  blush = mix(blush, vec3(0.70, 0.95, 1.00), wash);
  // One translucent fold: a soft crease on its left, fading out to the right
  float f = q.x - 0.06 + 0.20 * sin(q.y * 2.4 + t * 0.45);
  float fold = smoothstep(-0.05, 0.10, f) * exp(-max(f, 0.0) * 3.2) * smoothstep(0.32, -0.40, q.y);
  col = mix(col, blush, 0.80 * fold);

  // Fine grain hides 8-bit banding in the long fades
  alpha = clamp(alpha + (hash(gl_FragCoord.xy) - 0.5) / 160.0 * step(0.004, alpha), 0.0, 1.0);
  gl_FragColor = vec4(col * alpha, alpha);
}`;

export default function HeroBlob({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const hitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { alpha: true, premultipliedAlpha: true });
    const body = bodyRef.current, hit = hitRef.current;
    if (!canvas || !gl || !body || !hit) return;

    const program = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("HeroBlob:", gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uni = (name: string) => gl.getUniformLocation(program, name);
    const tLoc = uni("t"), mLoc = uni("m"), hoverLoc = uni("hover"), pullLoc = uni("pull"), pokeLoc = uni("poke");

    // Pointer state. Positions are CSS px from the blob's home; goals are what the smoothed values chase.
    let over = false, dragging = false, startX = 0, startY = 0;
    let hover = 0, mx = 0, my = 0, goalMx = 0, goalMy = 0;
    let x = 0, y = 0, vx = 0, vy = 0, goalX = 0, goalY = 0;
    let sx = 0, sy = 0, poke = 0, vPoke = 0;

    let time = 0, last = 0, raf = 0, visible = false;
    const draw = () => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(tLoc, time);
      gl.uniform2f(mLoc, mx, my);
      gl.uniform1f(hoverLoc, hover);
      gl.uniform2f(pullLoc, sx, sy);
      gl.uniform1f(pokeLoc, poke);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const step = (dt: number) => {
      const ease = 1 - Math.exp(-dt * 7);
      hover += ((over || dragging ? 1 : 0) - hover) * (1 - Math.exp(-dt * 4));
      mx += (goalMx - mx) * ease;
      my += (goalMy - my) * ease;
      // Tight spring while held, loose and wobbly once released. Small sub-steps keep it stable.
      const k = dragging ? 260 : 90, c = dragging ? 26 : 7.5;
      for (let i = 0; i < 4; i++) {
        const h = dt / 4;
        vx += ((goalX - x) * k - vx * c) * h;
        vy += ((goalY - y) * k - vy * c) * h;
        x += vx * h;
        y += vy * h;
        vPoke += (-poke * 170 - vPoke * 9) * h;
        poke += vPoke * h;
      }
      // Stretch follows speed, capped so it stays a blob
      const speed = Math.hypot(vx, vy), amount = Math.min(speed / 2600, 0.32);
      sx += ((speed ? (vx / speed) * amount : 0) - sx) * ease;
      sy += ((speed ? (-vy / speed) * amount : 0) - sy) * ease;
      body.style.transform = Math.abs(x) + Math.abs(y) + speed < 0.05 ? "" : `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    };
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      time += dt;
      last = now;
      step(dt);
      draw();
      // Off screen it may stop, but only once it is back home and not being held
      if (visible || dragging || body.style.transform) raf = requestAnimationFrame(frame);
    };
    const update = () => {
      if (!visible && !motion.matches) return;
      cancelAnimationFrame(raf);
      if (!motion.matches) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else draw();
    };

    const aim = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      goalMx = (((e.clientX - box.left) / box.width) * 2 - 1) * SPACE;
      goalMy = (1 - ((e.clientY - box.top) / box.height) * 2) * SPACE;
      const len = Math.hypot(goalMx, goalMy);
      if (len > 1) { goalMx /= len; goalMy /= len; }
    };
    const onEnter = (e: PointerEvent) => {
      if (motion.matches) return;
      aim(e);
      // Start the glow at the pointer instead of sweeping in from the last exit
      if (hover < 0.05) { mx = goalMx; my = goalMy; }
      over = true;
    };
    const onLeave = () => { over = false; };
    const onDown = (e: PointerEvent) => {
      if (motion.matches || e.button !== 0) return;
      aim(e);
      dragging = true;
      startX = e.clientX - x;
      startY = e.clientY - y;
      goalX = x;
      goalY = y;
      vPoke += 9;
      hit.setPointerCapture(e.pointerId);
      hit.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (motion.matches) return;
      aim(e);
      if (!dragging) return;
      // A soft leash: the further it is pulled, the more it resists
      const dx = e.clientX - startX, dy = e.clientY - startY;
      const reach = Math.max(window.innerWidth, window.innerHeight) * 1.3;
      const give = reach / (reach + Math.hypot(dx, dy) * 0.5);
      goalX = dx * give;
      goalY = dy * give;
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      goalX = goalY = 0;
      if (e.pointerType !== "mouse") over = false;
      hit.style.cursor = "";
    };
    hit.addEventListener("pointerenter", onEnter);
    hit.addEventListener("pointerleave", onLeave);
    hit.addEventListener("pointerdown", onDown);
    hit.addEventListener("pointermove", onMove);
    hit.addEventListener("pointerup", onUp);
    hit.addEventListener("pointercancel", onUp);

    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    io.observe(body.parentElement!); // the layout box, which stays put while the blob is dragged
    motion.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      motion.removeEventListener("change", update);
      hit.removeEventListener("pointerenter", onEnter);
      hit.removeEventListener("pointerleave", onLeave);
      hit.removeEventListener("pointerdown", onDown);
      hit.removeEventListener("pointermove", onMove);
      hit.removeEventListener("pointerup", onUp);
      hit.removeEventListener("pointercancel", onUp);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  // The canvas is out of flow so its buffer size can never feed back into the layout
  return (
    <div aria-hidden="true" className={className} style={{ position: "relative" }}>
      <div ref={bodyRef} style={{ position: "absolute", inset: `${-50 * (OVERSCAN - 1)}%` }}>
        <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />
        {/* Round hit area, so the empty corners around the blob stay inert */}
        <div ref={hitRef} className="hero-blob-hit" />
      </div>
    </div>
  );
}
