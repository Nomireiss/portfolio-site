import Link from "next/link";
import Reveal from "@/components/Reveal";

/* Shared case-study template. Same type scale as the homepage. */

export function CaseMain({ children }: { children: React.ReactNode }) {
  return <main className="container-site">{children}</main>;
}

export function CaseHeader({
  eyebrow,
  title,
  meta,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  meta: { label: string; value: string }[];
  children?: React.ReactNode;
}) {
  return (
    <Reveal as="header" style={{ paddingTop: "clamp(40px, 7vw, 96px)" }}>
      <p className="t-small" style={{ marginBottom: "clamp(32px, 5vw, 56px)" }}>
        <Link href="/#work" className="link-quiet">All work</Link>
      </p>
      <p className="t-eyebrow" style={{ marginBottom: 20 }}>{eyebrow}</p>
      <h1 className="t-h1" style={{ maxWidth: "22ch", marginBottom: "clamp(40px, 5vw, 64px)" }}>{title}</h1>
      <dl
        className="grid grid-cols-2 md:grid-cols-4"
        style={{ borderTop: "1px solid var(--hairline)", borderBottom: "1px solid var(--hairline)", padding: "24px 0", rowGap: 20 }}
      >
        {meta.map(({ label, value }) => (
          <div key={label} style={{ paddingRight: 24 }}>
            <dt className="t-eyebrow" style={{ marginBottom: 6 }}>{label}</dt>
            <dd className="t-body" style={{ margin: 0, fontWeight: 500, lineHeight: 1.5 }}>{value}</dd>
          </div>
        ))}
      </dl>
      {children}
    </Reveal>
  );
}

export function Impact({ label = "Headline impact", children }: { label?: string; children: React.ReactNode }) {
  return (
    <div style={{ marginTop: 32, maxWidth: "68ch" }}>
      <p className="t-eyebrow" style={{ marginBottom: 8 }}>{label}</p>
      <p className="t-lead">{children}</p>
    </div>
  );
}

/**
 * A prose section. From 900px the heading sits on the left and the text on the right, in the same columns as
 * the drawing sections. With an aside, heading and text stay together on the left and the aside goes right.
 */
export function Section({
  eyebrow,
  title,
  children,
  aside,
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  children: React.ReactNode;
  aside?: React.ReactNode;
}) {
  const kicker = eyebrow && <p className="t-eyebrow" style={{ marginBottom: 14 }}>{eyebrow}</p>;

  if (aside) {
    return (
      <Reveal as="section" style={{ marginTop: "clamp(72px, 10vw, 128px)" }}>
        <div className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: "clamp(32px, 5vw, 72px)" }}>
          <div className="lg:col-span-8" style={{ maxWidth: "68ch" }}>
            {kicker}
            {title && <h2 className="t-h2" style={{ marginBottom: 28 }}>{title}</h2>}
            {children}
          </div>
          <aside className="lg:col-span-4 lg:sticky lg:top-8" style={{ alignSelf: "start" }}>
            {aside}
          </aside>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal as="section" style={{ marginTop: "clamp(72px, 10vw, 128px)" }}>
      {kicker}
      <div
        className={title ? "grid min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]" : undefined}
        style={{ columnGap: "clamp(40px, 5vw, 80px)", rowGap: 28 }}
      >
        {title && <h2 className="t-h2">{title}</h2>}
        {/* The small offset lines the first line of text up with the heading's */}
        <div className={title ? "min-[900px]:pt-2" : undefined}>{children}</div>
      </div>
    </Reveal>
  );
}

/** Figures that belong to a section but sit at full content width. */
export function Wide({ children }: { children: React.ReactNode }) {
  return <Reveal as="div">{children}</Reveal>;
}

export function P({ children, strong }: { children: React.ReactNode; strong?: boolean }) {
  return (
    <p className="t-body" style={{ marginBottom: 24, fontWeight: strong ? 500 : 400 }}>
      {children}
    </p>
  );
}

export function Bullets({ children }: { children: React.ReactNode }) {
  return <ul className="bullets t-body">{children}</ul>;
}

export function Bullet({ label, children }: { label: string; children?: React.ReactNode }) {
  return (
    <li>
      <strong style={{ fontWeight: 600 }}>{label}</strong> {children}
    </li>
  );
}

export function SideNote({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ borderTop: "1px solid var(--hairline)", paddingTop: 20 }}>
      <p className="t-eyebrow" style={{ marginBottom: 12 }}>{label}</p>
      <div className="t-body">{children}</div>
    </div>
  );
}

export function MoreWork({ items }: { items: { title: string; subtitle: string; href: string }[] }) {
  return (
    <Reveal as="section" style={{ marginTop: "clamp(96px, 12vw, 160px)" }}>
      <h2 className="t-eyebrow" style={{ marginBottom: 20 }}>More work</h2>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, borderTop: "1px solid var(--hairline)" }}>
        {items.map((it) => (
          <li key={it.title} style={{ borderBottom: "1px solid var(--hairline)" }}>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between" style={{ padding: "20px 0", gap: 4 }}>
              <Link href={it.href} className="link t-h2" style={{ fontFamily: "var(--font-sans)" }}>
                {it.title}
              </Link>
              <span className="t-small">{it.subtitle}</span>
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
