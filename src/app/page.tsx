import Greeting from "@/components/Greeting";
import Reveal from "@/components/Reveal";
import SelectedWork from "@/components/home/SelectedWork";
import { publicFileExists } from "@/components/Fragment";

const stats = [
  { value: "+104%", label: "YoY subscriptions · Nylas" },
  { value: "6 of 8", label: "New sectors adopted · SeeTree" },
  { value: "6 years", label: "Sole designer, end to end" },
];

/*
  Tools shown above "Prototyping in code". Logos load from public/logos/<slug>.svg (or .png).
  Until a file is there, its square shows a labeled placeholder; dropping the file in needs no code change.
*/
const tools = [
  { slug: "claude", name: "Claude" },
  { slug: "cursor", name: "Cursor" },
  { slug: "figma", name: "Figma" },
];

function ToolLogo({ slug, name }: { slug: string; name: string }) {
  const src = [`/logos/${slug}.svg`, `/logos/${slug}.png`].find(publicFileExists);
  return (
    <li className="tool-logo" title={name}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={name} />
      ) : (
        <span role="img" aria-label={`Missing logo: ${name}`} data-missing-asset={`/logos/${slug}.svg`} className="tool-logo-missing">
          {name}
        </span>
      )}
    </li>
  );
}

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

      {/* 4. Craft */}
      <Reveal as="section" className="container-site" style={{ marginTop: "clamp(96px, 14vw, 176px)" }}>
        <h2 className="t-eyebrow" style={{ marginBottom: "clamp(24px, 4vw, 40px)" }}>Craft</h2>
        <div className="field" data-tint="neutral" style={{ padding: "clamp(24px, 4vw, 48px)" }}>
          <ul aria-label="Tools" className="tool-logos">
            {tools.map((t) => (
              <ToolLogo key={t.slug} {...t} />
            ))}
          </ul>
          <h3 className="t-lead" style={{ fontFamily: "var(--font-sans)", margin: "0 0 12px" }}>Prototyping in code</h3>
          <p className="t-body" style={{ maxWidth: "68ch", margin: 0 }}>
            I pressure-test specs with Claude before Figma, build working prototypes with Claude and Cursor, then bring them back into Figma for polish and accessibility passes.
          </p>
        </div>
      </Reveal>
    </main>
  );
}
