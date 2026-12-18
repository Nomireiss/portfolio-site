import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Frag, type Tint } from "@/components/Fragment";

type Layer = {
  file: string;
  alt: string;
  dark?: boolean;
  /** Transparent cut-out: placed bare, no mount */
  bare?: boolean;
  /** Position inside the 5:4 field, in percentages. Height = width * 5 / (4 * image ratio) so crops are not cut. */
  box: { top: string; left: string; width: string; height: string };
};

type Project = {
  name: string;
  oneLiner: string;
  href: string;
  tint: Tint;
  /** Max 3 fragments per composition. Omit when a single cover image fills the field. */
  layers?: [Layer, Layer, Layer];
  /** A finished composite (its own background) that fills the field edge to edge. */
  cover?: { file: string; alt: string };
  outcomes: string[];
};

const projects: Project[] = [
  {
    name: "Nylas",
    oneLiner: "Developer infrastructure",
    href: "/work/nylas",
    tint: "nylas",
    layers: [
      // lead: code panel on the dark panel
      { file: "nylas-explorer-code-panel.png", alt: "Nylas API Explorer code panel", dark: true, box: { top: "22%", left: "6%", width: "58%", height: "44.2%" } },
      // overlapping results table
      { file: "nylas-explorer-results-table.png", alt: "Nylas API Explorer results table", box: { top: "52%", left: "40%", width: "54%", height: "32.4%" } },
      // small pill
      { file: "nylas-overview-grants-pill.png", alt: "Nylas dashboard overview grants pill", box: { top: "8%", left: "28%", width: "40%", height: "7.1%" } },
    ],
    outcomes: [
      "Subscriptions up 104% year over year.",
      "1,104 new developer signups.",
      "~3x faster activation, ~25% lower churn.",
    ],
  },
  {
    name: "SeeTree",
    oneLiner: "Agricultural IoT",
    href: "/work/seetree",
    tint: "seetree",
    layers: [
      { file: "seetree-map-missions.png", alt: "SeeTree map with active missions", box: { top: "10%", left: "6%", width: "52%", height: "71%" } },
      { file: "seetree-bindweeds-widget.png", alt: "SeeTree bindweeds widget", box: { top: "8%", left: "66%", width: "22%", height: "60.4%" } },
      { file: "seetree-field-activity.png", alt: "SeeTree field activity panel", box: { top: "62%", left: "42%", width: "26%", height: "29.7%" } },
    ],
    outcomes: [
      "Adopted across six of eight new sectors.",
      "One system serving scouts in the field and managers at HQ.",
      "New sector onboarding became configuration, not rebuilding.",
    ],
  },
  {
    name: "MyTzedakah",
    oneLiner: "Consumer fintech",
    href: "/work/mytzedakah",
    tint: "mytz",
    // Same mockups as the live site thumbnail, on the cream field instead of its gradient
    cover: { file: "web/mytz-myfund.png", alt: "MyTzedakah fund view on desktop and mobile" },
    outcomes: [
      "Shipped a consumer fundraising app and a B2B white-label platform.",
      "One brand system flexing across co-branded partners.",
      "Sole designer from brand identity to product.",
    ],
  },
];

const layerClass = ["layer-a", "layer-b", "layer-c"];
// Stacking: lead in the middle, overlap on top, strip behind the overlap but above the field
const layerZ = [1, 3, 2];

function Composition({ project }: { project: Project }) {
  return (
    <Link href={project.href} tabIndex={-1} aria-hidden="true" className="block">
      <div className="field comp" data-tint={project.tint}>
        {project.cover && <Frag file={project.cover.file} alt={project.cover.alt} bare fill className="comp-cover" />}
        {project.layers?.map((layer, i) => (
          <div
            key={layer.file}
            className={`layer ${layerClass[i]}`}
            style={{ ...layer.box, zIndex: layerZ[i] }}
          >
            <Frag file={layer.file} alt={layer.alt} dark={layer.dark} bare={layer.bare} className={layer.bare ? "frag-cutout" : undefined} fill />
          </div>
        ))}
      </div>
    </Link>
  );
}

export default function SelectedWork() {
  return (
    <div id="work" className="container-site" style={{ scrollMarginTop: 24 }}>
      <h2 className="t-eyebrow" style={{ marginBottom: "clamp(32px, 5vw, 56px)" }}>
        Selected work
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "clamp(80px, 12vw, 160px)" }}>
        {projects.map((p) => (
          <Reveal key={p.name} as="section" className="grid grid-cols-1 lg:grid-cols-12 items-center" style={{ gap: "clamp(28px, 4vw, 64px)" }}>
            <div className="lg:col-span-7">
              <Composition project={p} />
            </div>
            <div className="lg:col-span-5">
              <p className="t-eyebrow" style={{ marginBottom: 12 }}>{p.oneLiner}</p>
              <h3 className="t-h2" style={{ marginBottom: 28 }}>{p.name}</h3>
              <ol aria-label={`${p.name} outcomes`} style={{ listStyle: "none", padding: 0, margin: "0 0 32px", borderTop: "1px solid var(--hairline)" }}>
                {p.outcomes.map((o, i) => (
                  <li
                    key={o}
                    className="t-body"
                    style={{ display: "grid", gridTemplateColumns: "2rem 1fr", padding: "14px 0", borderBottom: "1px solid var(--hairline)" }}
                  >
                    <span aria-hidden="true" style={{ fontVariantNumeric: "tabular-nums" }}>{i + 1}.</span>
                    <span>{o}</span>
                  </li>
                ))}
              </ol>
              <Link href={p.href} className="link" style={{ fontWeight: 500 }}>
                Read case study<span className="sr-only">: {p.name}</span>
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
