"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative gradient blob for the hero, drawn live in WebGL.
 * The outline is a circle bent by slow waves and noise. Its edge is firmer at the top and dissolves
 * towards the bottom, with violet, magenta, rose and coral drifting inside. It morphs continuously;
 * under reduced motion it draws one still frame.
 */
const VERT = `
attribute vec2 pos;
varying vec2 vPos;
void main() { vPos = pos; gl_Position = vec4(pos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
varying vec2 vPos;
uniform float t;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*f*(f*(f*6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y) * 2.0 - 1.0;
}
void main() {
  // Bend space so the outline and the colours flow together
  vec2 q = vPos * 1.04;
  q += 0.11 * vec2(noise(q * 1.5 + vec2(t * 0.22, 3.0)), noise(q * 1.5 + vec2(7.0, -t * 0.19)));
  float th = atan(q.y, q.x);
  float R = 0.75 + 0.055 * sin(2.0 * th + 0.45 * t + 0.6) + 0.038 * sin(3.0 * th - 0.50 * t + 1.0);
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

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { alpha: true, premultipliedAlpha: true });
    if (!canvas || !gl) return;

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
    const tLoc = gl.getUniformLocation(program, "t");

    let time = 0, last = 0, raf = 0, visible = false;
    const draw = () => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(tLoc, time);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const frame = (now: number) => {
      time += Math.min((now - last) / 1000, 0.05);
      last = now;
      draw();
      raf = requestAnimationFrame(frame);
    };
    // Animate only while on screen
    const update = () => {
      cancelAnimationFrame(raf);
      if (visible && !motion.matches) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else draw();
    };

    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    io.observe(canvas);
    motion.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      motion.removeEventListener("change", update);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  // The canvas is out of flow so its buffer size can never feed back into the layout
  return (
    <div aria-hidden="true" className={className} style={{ position: "relative" }}>
      <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
    </div>
  );
}
