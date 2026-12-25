import { createInkField, type InkField } from "./inkField";

const OPEN_TIME = 1.5, CLOSE_TIME = 1.0; // seconds
const IDLE = 7000; // ms without pointer movement before it drains away on its own

/**
 * Opens and closes the full-page ink. The canvas is fixed behind the page content (z-index -1) and only
 * exists once it has been opened. While open, <html class="ink-open"> turns the page text white.
 * It closes on scroll, click, Escape, the mouse leaving the window, or after a while without movement.
 */
export function createInkBloom(blob: HTMLElement, onClosing: () => void) {
  const root = document.documentElement;
  let canvas: HTMLCanvasElement | null = null, field: InkField | null = null, failed = false;
  let state: "closed" | "opening" | "closing" = "closed";
  let progress = 0, last = 0, raf = 0, clock = 0, openedAt = 0, movedAt = 0, openScroll = 0, exitTimer = 0;
  let px = -1, py = -1, pt = 0;

  const size = () => {
    const scale = Math.min(window.devicePixelRatio || 1, 1.25);
    field?.resize(window.innerWidth * scale, window.innerHeight * scale);
  };
  const origin = () => {
    const box = blob.getBoundingClientRect(), w = window.innerWidth, h = window.innerHeight;
    return { x: (box.left + box.width / 2) / w, y: 1 - (box.top + box.height * 0.46) / h, r: (box.width * 0.3) / h };
  };
  const prepare = () => {
    if (field || failed) return !failed;
    canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none";
    field = createInkField(canvas);
    if (!field) { failed = true; canvas = null; return false; }
    document.body.appendChild(canvas);
    size();
    return true;
  };

  const frame = (now: number) => {
    // A frame's timestamp can be slightly older than the event that started the loop, hence the floor
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    clock += dt;
    progress += state === "opening" ? dt / OPEN_TIME : -dt / CLOSE_TIME;
    progress = Math.min(1, progress);
    if (progress <= 0) return finish();
    if (state === "opening" && now - movedAt > IDLE) close();

    // Two slow invisible hands keep it alive between pointer moves
    for (const [i, s] of [[0, 1], [1, -1]]) {
      const a = clock * 0.55 * s + i * 2.4;
      const x = 0.5 + 0.36 * Math.sin(a), y = 0.5 + 0.34 * Math.sin(a * 1.37 + i);
      field!.stir(x, y, x, y, 0.012 * Math.cos(a) * s, 0.012 * Math.cos(a * 1.37 + i) * s, 0, 0.06);
    }
    const o = origin(), aspect = window.innerWidth / window.innerHeight;
    const far = Math.hypot(Math.max(o.x, 1 - o.x) * aspect, Math.max(o.y, 1 - o.y)) + 0.7;
    const eased = progress * progress * (3 - 2 * progress);
    const reach = o.r * Math.min(progress * 8, 1) + far * Math.pow(eased, 1.4);
    // Text turns white only once the colour is behind the headline's far end
    const head = document.querySelector("h1")?.getBoundingClientRect();
    if (state === "opening" && head) {
      const dx = (o.x - head.left / window.innerWidth) * aspect, dy = o.y - 1 + (head.top + head.height / 2) / window.innerHeight;
      if (reach > Math.hypot(dx, dy) + 0.1) root.classList.add("ink-open");
    }
    field!.frame(dt, o.x, o.y, reach);
    raf = requestAnimationFrame(frame);
  };

  const onMove = (e: PointerEvent) => {
    const x = e.clientX / window.innerWidth, y = 1 - e.clientY / window.innerHeight, now = performance.now();
    movedAt = now;
    window.clearTimeout(exitTimer);
    if (px >= 0 && now - pt < 200) {
      const dt = Math.max((now - pt) / 1000, 0.008), aspect = window.innerWidth / window.innerHeight;
      let vx = ((x - px) * aspect) / dt, vy = (y - py) / dt;
      const speed = Math.hypot(vx, vy), cap = Math.min(1, 2.6 / Math.max(speed, 0.001));
      vx *= cap * 0.13; vy *= cap * 0.13;
      field?.stir(px, py, x, y, vx, vy, Math.min(speed, 1) * Math.min(dt, 0.05) * 1.4);
    }
    px = x; py = y; pt = now;
  };
  const onClick = () => { if (performance.now() - openedAt > 400) close(); };
  const onScroll = () => { if (Math.abs(window.scrollY - openScroll) > 24) close(); };
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
  // A short grace period, because the pointer can brush past the window edge while stirring
  const onExit = (e: PointerEvent) => {
    window.clearTimeout(exitTimer);
    if (e.pointerType === "mouse") exitTimer = window.setTimeout(close, 900);
  };
  const listen = (on: boolean) => {
    const f = on ? "addEventListener" : "removeEventListener";
    window[f]("pointermove", onMove as EventListener, { passive: true });
    window[f]("click", onClick);
    window[f]("scroll", onScroll, { passive: true });
    window[f]("keydown", onKey as EventListener);
    window[f]("resize", size);
    root[f]("pointerleave", onExit as EventListener);
  };

  function open() {
    if (state !== "closed" || !prepare()) return;
    state = "opening";
    progress = 0.001;
    px = -1;
    openedAt = movedAt = last = performance.now();
    openScroll = window.scrollY;
    field!.reset();
    // The blob opens up: soft pushes outwards from its centre, over a glow of light
    const o = origin(), aspect = window.innerWidth / window.innerHeight;
    field!.stir(o.x, o.y, o.x, o.y, 0, 0, 0.5, o.r * o.r * 0.5);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + Math.random() * 0.8, c = Math.cos(a), k = Math.sin(a), len = o.r * 0.8;
      field!.stir(o.x, o.y, o.x + (c * len) / aspect, o.y + k * len, c * 0.4, k * 0.4, 0, 0.02);
    }
    listen(true);
    blob.style.opacity = "0";
    raf = requestAnimationFrame(frame);
  }
  function close() {
    if (state !== "opening") return;
    state = "closing";
    root.classList.remove("ink-open");
    window.setTimeout(() => { blob.style.opacity = ""; }, CLOSE_TIME * 550);
    onClosing();
  }
  function finish() {
    cancelAnimationFrame(raf);
    state = "closed";
    progress = 0;
    listen(false);
    window.clearTimeout(exitTimer);
    field?.clear();
    root.classList.remove("ink-open");
    blob.style.opacity = "";
  }

  return {
    open,
    close,
    isOpen: () => state !== "closed",
    destroy() {
      finish();
      field?.destroy();
      canvas?.remove();
    },
  };
}
