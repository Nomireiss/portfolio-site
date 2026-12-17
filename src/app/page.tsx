import Greeting from "@/components/Greeting";
import Reveal from "@/components/Reveal";
import SelectedWork from "@/components/home/SelectedWork";
import { Frag } from "@/components/Fragment";

const stats = [
  { value: "+104%", label: "YoY subscriptions · Nylas" },
  { value: "6 of 8", label: "New sectors adopted · SeeTree" },
  { value: "6 years", label: "Sole designer, end to end" },
];

/*
  Craft: painting-detail images. None exist in the repo yet, so these resolve to labeled placeholders.
  Drop files at these paths in public/work/ and they will appear with no code change.
*/
const paintings = [
  { file: "painting-detail-1.jpg", alt: "Oil painting, detail" },
  { file: "painting-detail-2.jpg", alt: "Oil painting, detail" },
  { file: "painting-detail-3.jpg", alt: "Oil painting, detail" },
];

export default function Home() {
  return (
    <main>
      {/* 1. Hero */}
      <Reveal as="header" className="container-site" style={{ paddingTop: "clamp(56px, 10vw, 144px)", paddingBottom: "clamp(56px, 8vw, 112px)" }}>
        <Greeting className="t-eyebrow" />
        <h1 className="t-display md:max-w-[16ch]" style={{ margin: "20px 0 28px" }}>
          I design the moments where products prove themselves.
        </h1>
        <p className="t-lead" style={{ maxWidth: "40ch" }}>
          Senior Product Designer working with product teams to untangle complex problems and land on solutions that feel considered.
        </p>
      </Reveal>

      {/* 2. Stat strip */}
      <Reveal as="section" className="container-site" style={{ marginBottom: "clamp(80px, 12vw, 160px)" }}>
        <h2 className="sr-only">At a glance</h2>
        <dl
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ borderTop: "1px solid var(--hairline)", borderBottom: "1px solid var(--hairline)" }}
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse justify-end ${i > 0 ? "border-t md:border-t-0 md:border-l md:pl-8 lg:pl-12" : ""}`}
              style={{ padding: "clamp(24px, 3vw, 36px) 0", paddingLeft: i > 0 ? undefined : 0, borderColor: "var(--hairline)" }}
            >
              <dt className="t-eyebrow" style={{ marginTop: 12 }}>{s.label}</dt>
              <dd className="t-num" style={{ margin: 0 }}>{s.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {/* 3. Selected work */}
      <SelectedWork />

      {/* 4. Craft */}
      <Reveal as="section" className="container-site" style={{ marginTop: "clamp(96px, 14vw, 176px)" }}>
        <h2 className="t-eyebrow" style={{ marginBottom: "clamp(24px, 4vw, 40px)" }}>Craft</h2>
        <ul className="grid grid-cols-2 lg:grid-cols-4" style={{ gap: "clamp(12px, 2vw, 24px)", listStyle: "none", padding: 0, margin: 0 }}>
          {paintings.map((p) => (
            <li key={p.file}>
              <figure style={{ margin: 0 }}>
                <div className="field" data-tint="neutral" style={{ aspectRatio: "4 / 5" }}>
                  <Frag file={p.file} alt={p.alt} fill style={{ height: "100%", objectFit: "cover", boxShadow: "none" }} />
                </div>
                <figcaption className="t-small" style={{ marginTop: 10 }}>Oil on canvas (detail), painted by me</figcaption>
              </figure>
            </li>
          ))}
          <li className="col-span-2 lg:col-span-1">
            <div
              className="field"
              data-tint="neutral"
              style={{ padding: "clamp(20px, 2.5vw, 28px)", height: "100%", minHeight: 220, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}
            >
              <h3 className="t-lead" style={{ fontFamily: "var(--font-sans)", margin: "0 0 12px" }}>Prototyping in code</h3>
              <p className="t-body">
                I pressure-test specs with Claude before Figma, build working prototypes with Claude and Cursor, then bring them back into Figma for polish and accessibility passes.
              </p>
            </div>
          </li>
        </ul>
      </Reveal>
    </main>
  );
}
