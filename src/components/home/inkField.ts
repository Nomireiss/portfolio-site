/**
 * Full-screen glow, moved by a small fluid simulation in WebGL2: the hero blob's colours as soft drifting light.
 * One texture holds the flow. Another holds two values per pixel: a broad colour pattern and the light the
 * pointer leaves behind. Both are carried by the flow and kept at low resolution, then blurred, so nothing
 * ever gets a hard edge. The picture is revealed through a soft circle that grows out of a given point.
 */
const VERT = `#version 300 es
in vec2 pos; out vec2 uv;
void main() { uv = pos * 0.5 + 0.5; gl_Position = vec4(pos, 0.0, 1.0); }`;

const HEAD = `#version 300 es
precision highp float; precision highp sampler2D;
in vec2 uv; out vec4 o;
uniform sampler2D a, b; uniform vec2 px; uniform float aspect, dt, t;
`;

const NOISE = `
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f*f*(3.0 - 2.0*f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
}
`;

const PASS = {
  // Adds a brush stroke from p0 to p1
  splat: `uniform vec2 p0, p1, value; uniform float radius;
    void main() {
      vec2 s = vec2(aspect, 1.0), p = uv * s, d = (p1 - p0) * s, r = p - p0 * s;
      r -= d * clamp(dot(r, d) / max(dot(d, d), 1e-6), 0.0, 1.0);
      o = vec4(clamp(texture(a, uv).xy + exp(-dot(r, r) / radius) * value, -6.0, 6.0), 0.0, 1.0);
    }`,
  divergence: `void main() {
      vec2 c = texture(a, uv).xy;
      float l = uv.x < px.x ? -c.x : texture(a, uv - vec2(px.x, 0)).x;
      float r = uv.x > 1.0 - px.x ? -c.x : texture(a, uv + vec2(px.x, 0)).x;
      float d = uv.y < px.y ? -c.y : texture(a, uv - vec2(0, px.y)).y;
      float u = uv.y > 1.0 - px.y ? -c.y : texture(a, uv + vec2(0, px.y)).y;
      o = vec4(0.5 * (r - l + u - d), 0, 0, 1);
    }`,
  pressure: `void main() {
      float s = texture(a, uv - vec2(px.x, 0)).x + texture(a, uv + vec2(px.x, 0)).x
              + texture(a, uv - vec2(0, px.y)).x + texture(a, uv + vec2(0, px.y)).x;
      o = vec4((s - texture(b, uv).x) * 0.25, 0, 0, 1);
    }`,
  project: `void main() {
      vec2 g = vec2(texture(b, uv + vec2(px.x, 0)).x - texture(b, uv - vec2(px.x, 0)).x,
                    texture(b, uv + vec2(0, px.y)).x - texture(b, uv - vec2(0, px.y)).x);
      o = vec4(texture(a, uv).xy - g, 0, 1);
    }`,
  moveFlow: `void main() {
      vec2 v = texture(a, uv).xy;
      o = vec4(texture(a, uv - dt * v / vec2(aspect, 1.0)).xy / (1.0 + 0.9 * dt), 0, 1);
    }`,
  // heal = 1 writes the pattern outright (used when opening)
  moveInk: `${NOISE} uniform float heal;
    float pool(vec2 p, vec2 c, float size) { p -= c; return exp(-dot(p, p) / size); }
    void main() {
      vec2 c = texture(a, uv - dt * texture(b, uv).xy / vec2(aspect, 1.0)).xy;
      // Pools of colour like the ones inside the blob: up is violet, down is coral, rose and magenta between.
      // Every colour is always on the page, and only slow noise bends the pools, so it never looks marbled.
      vec2 p = uv + 0.16 * (vec2(noise(uv * 2.0 + vec2(0.0, 0.16 * t)), noise(uv * 2.0 + vec2(5.2, -0.13 * t))) - 0.5);
      float v = 0.44;
      v += 0.62 * pool(p, vec2(0.60 + 0.10 * sin(t * 0.31), 0.50 + 0.14 * cos(t * 0.26)), 0.075);
      v += 0.42 * pool(p, vec2(0.10 + 0.08 * cos(t * 0.23), 0.16 + 0.12 * sin(t * 0.29)), 0.070);
      v -= 0.52 * pool(p, vec2(0.93 + 0.06 * cos(t * 0.27), 0.74 + 0.16 * sin(t * 0.22)), 0.060);
      v -= 0.44 * pool(p, vec2(0.36 + 0.12 * sin(t * 0.21), 0.98 + 0.06 * cos(t * 0.33)), 0.050);
      v -= 0.40 * pool(p, vec2(0.72 + 0.12 * cos(t * 0.19), 0.02 + 0.08 * sin(t * 0.25)), 0.045);
      v = clamp(v, 0.0, 1.0);
      o = vec4(mix(c.x, v, heal), min(c.y / (1.0 + 2.2 * dt), 1.0) * (1.0 - step(1.0, heal)), 0, 1);
    }`,
  show: `${NOISE} uniform vec2 origin; uniform float reach;
    void main() {
      // Wide blur, in screen heights so it looks the same on every screen
      vec2 s = texture(a, uv).xy * 0.12;
      for (int i = 0; i < 16; i++) {
        float n = float(i), g = 2.39996 * n;
        s += texture(a, uv + 0.075 * sqrt((n + 0.5) / 16.0) * vec2(cos(g) / aspect, sin(g))).xy * 0.055;
      }
      // The blob's palette, a little deeper so white text stays readable
      vec3 coral = vec3(0.92, 0.22, 0.29), rose = vec3(0.89, 0.04, 0.42), magenta = vec3(0.82, 0.03, 0.64);
      vec3 violet = vec3(0.61, 0.02, 0.94);
      vec3 col = mix(coral, rose, smoothstep(0.05, 0.38, s.x));
      col = mix(col, magenta, smoothstep(0.32, 0.66, s.x));
      col = mix(col, violet, smoothstep(0.60, 0.95, s.x));
      // One broad veil of light, like the fold in the blob
      float f = uv.x - 0.70 + 0.10 * sin(uv.y * 3.0 + t * 0.35);
      float veil = smoothstep(-0.16, 0.10, f) * exp(-max(f, 0.0) * 5.0) * smoothstep(0.10, 0.45, uv.y) * smoothstep(0.98, 0.60, uv.y);
      col = mix(col, vec3(1.0, 0.50, 0.82), 0.26 * veil);
      // Halo of light around the pointer
      col = mix(col, vec3(0.96, 0.15, 0.70), 0.60 * smoothstep(0.0, 0.8, s.y));
      // Fine grain hides banding in the long fades
      col += (hash(gl_FragCoord.xy * 0.71) - 0.5) / 90.0;

      vec2 q = (uv - origin) * vec2(aspect, 1.0);
      float dist = length(q) + 0.22 * (noise(q * 1.8 + 0.5 * t) - 0.5) * min(reach * 3.0, 1.0);
      float alpha = smoothstep(reach, reach - min(0.55, reach * 0.8) - 1e-4, dist);
      o = vec4(col * alpha, alpha);
    }`,
};

type Target = { tex: WebGLTexture; fbo: WebGLFramebuffer };
type Buffer2 = { w: number; h: number; read: Target; write: Target };
export type InkField = {
  resize(width: number, height: number): void;
  reset(): void;
  /** Positions run 0 to 1 with y up. Velocity is in screen heights per second. */
  stir(x0: number, y0: number, x1: number, y1: number, vx: number, vy: number, ink: number, radius?: number): void;
  frame(dt: number, originX: number, originY: number, reach: number): void;
  clear(): void;
  destroy(): void;
};

/** Returns null when the browser can't run it. */
export function createInkField(canvas: HTMLCanvasElement): InkField | null {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
  if (!gl || (!gl.getExtension("EXT_color_buffer_float") && !gl.getExtension("EXT_color_buffer_half_float"))) return null;

  const compile = (type: number, src: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    return shader;
  };
  const vert = compile(gl.VERTEX_SHADER, VERT);
  const programs = {} as Record<keyof typeof PASS, { program: WebGLProgram; at: (name: string) => WebGLUniformLocation | null }>;
  for (const name of Object.keys(PASS) as (keyof typeof PASS)[]) {
    const program = gl.createProgram()!;
    gl.attachShader(program, vert);
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, HEAD + PASS[name]));
    gl.bindAttribLocation(program, 0, "pos");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("inkField:", name, gl.getProgramInfoLog(program));
      return null;
    }
    const cache = new Map<string, WebGLUniformLocation | null>();
    programs[name] = {
      program,
      at: (u) => {
        if (!cache.has(u)) cache.set(u, gl.getUniformLocation(program, u));
        return cache.get(u)!;
      },
    };
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const target = (w: number, h: number): Target => {
    const tex = gl.createTexture()!, fbo = gl.createFramebuffer()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, w, h, 0, gl.RG, gl.HALF_FLOAT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fbo };
  };
  const pair = (w: number, h: number): Buffer2 => ({ w, h, read: target(w, h), write: target(w, h) });
  const free = (buf: Buffer2) => {
    for (const s of [buf.read, buf.write]) { gl.deleteTexture(s.tex); gl.deleteFramebuffer(s.fbo); }
  };

  let flow: Buffer2 | null = null, ink: Buffer2, div: Buffer2, pressure: Buffer2;
  let aspect = 1, time = Math.random() * 100;

  const begin = (name: keyof typeof PASS, a: Buffer2, b?: Buffer2, dt = 0) => {
    const { program, at } = programs[name];
    gl.useProgram(program);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, a.read.tex);
    gl.uniform1i(at("a"), 0);
    if (b) {
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, b.read.tex);
      gl.uniform1i(at("b"), 1);
    }
    gl.uniform2f(at("px"), 1 / a.w, 1 / a.h);
    gl.uniform1f(at("aspect"), aspect);
    gl.uniform1f(at("dt"), dt);
    gl.uniform1f(at("t"), time);
    return at;
  };
  const into = (buf: Buffer2) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, buf.write.fbo);
    gl.viewport(0, 0, buf.w, buf.h);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    [buf.read, buf.write] = [buf.write, buf.read];
  };
  const moveInk = (dt: number, heal: number) => {
    const at = begin("moveInk", ink, flow!, dt);
    gl.uniform1f(at("heal"), heal);
    into(ink);
  };
  const splat = (buf: Buffer2, x0: number, y0: number, x1: number, y1: number, vx: number, vy: number, radius: number) => {
    const at = begin("splat", buf);
    gl.uniform2f(at("p0"), x0, y0);
    gl.uniform2f(at("p1"), x1, y1);
    gl.uniform2f(at("value"), vx, vy);
    gl.uniform1f(at("radius"), radius);
    into(buf);
  };

  const field: InkField = {
    resize(width, height) {
      canvas.width = Math.max(2, Math.round(width));
      canvas.height = Math.max(2, Math.round(height));
      if (flow) [flow, ink, div, pressure].forEach(free);
      aspect = canvas.width / canvas.height;
      // Size by the shorter side so phones get the same detail and no more work
      const size = (short: number): [number, number] =>
        aspect > 1 ? [Math.round(short * Math.min(aspect, 2.6)), short] : [short, Math.round(short / Math.max(aspect, 0.38))];
      const [fw, fh] = size(96), [iw, ih] = size(180);
      flow = pair(fw, fh); div = pair(fw, fh); pressure = pair(fw, fh); ink = pair(iw, ih);
      moveInk(0, 1);
    },
    reset() {
      for (const buf of [flow!, pressure]) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, buf.read.fbo);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
      moveInk(0, 1);
    },
    stir(x0, y0, x1, y1, vx, vy, amount, radius = 0.035) {
      splat(flow!, x0, y0, x1, y1, vx, vy, radius);
      if (amount > 0) splat(ink, x0, y0, x1, y1, 0, amount, radius);
    },
    frame(dt, originX, originY, reach) {
      time += dt;
      begin("divergence", flow!); into(div);
      for (let i = 0; i < 14; i++) { begin("pressure", pressure, div); into(pressure); }
      begin("project", flow!, pressure); into(flow!);
      begin("moveFlow", flow!, undefined, dt); into(flow!);
      moveInk(dt, Math.min(dt * 0.8, 0.5));
      const at = begin("show", ink);
      gl.uniform2f(at("origin"), originX, originY);
      gl.uniform1f(at("reach"), reach);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    clear() {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
    },
    destroy() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
  return field;
}
