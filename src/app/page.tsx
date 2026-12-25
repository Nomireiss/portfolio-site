import Reveal from "@/components/Reveal";
import HeroBlob from "@/components/home/HeroBlob";
import SelectedWork from "@/components/home/SelectedWork";

const stats = [
  { value: "+104%", label: "YoY subscriptions · Nylas" },
  { value: "6 of 8", label: "New sectors adopted · SeeTree" },
  { value: "6 years", label: "Sole designer, end to end" },
];

export default function Home() {
  return (
    // Clip sideways only, so a dragged blob can't widen the page but can still pass over the stats
    <main style={{ overflowX: "clip" }}>
      {/* 1. Hero */}
      <Reveal as="header" className="container-site" style={{ paddingTop: "clamp(32px, 4vw, 56px)", paddingBottom: "clamp(32px, 4vw, 56px)" }}>
        <div className="hero-grid">
          <div>
            <h1 className="t-display md:max-w-[16ch]" style={{ margin: "0 0 28px" }}>
              Designing experiences
            </h1>
            <p className="t-lead" style={{ maxWidth: "40ch" }}>
              Senior Product Designer working with product teams to untangle complex problems and land on solutions that feel considered.
            </p>
          </div>
          <HeroBlob className="hero-blob" />
        </div>
      </Reveal>

      {/* 2. Stat strip */}
      <Reveal as="section" className="container-site above-blob" style={{ marginBottom: "clamp(48px, 4.5vw, 64px)" }}>
        <h2 className="sr-only">At a glance</h2>
        <dl
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ borderTop: "1px solid var(--hairline)", borderBottom: "1px solid var(--hairline)" }}
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse justify-end md:pr-6 ${i > 0 ? "border-t md:border-t-0 md:border-l md:pl-10 lg:pl-14" : ""}`}
              style={{ paddingTop: "clamp(28px, 3.5vw, 48px)", paddingBottom: "clamp(28px, 3.5vw, 48px)", borderColor: "var(--hairline)" }}
            >
              <dt className="t-eyebrow" style={{ marginTop: 14 }}>{s.label}</dt>
              <dd className="t-num" style={{ margin: 0 }}>{s.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {/* 3. Selected work */}
      <SelectedWork />
    </main>
  );
}
