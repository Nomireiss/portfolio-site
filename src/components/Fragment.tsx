import fs from "node:fs";
import path from "node:path";

export type Tint = "nylas" | "seetree" | "mytz" | "neutral";

/**
 * Resolves a file under public/. Fragments live in public/work/.
 * Checked at build/render time so a dropped-in file replaces its placeholder with no code change.
 */
export function publicFileExists(src: string) {
  const rel = decodeURIComponent(src.replace(/^\//, ""));
  return fs.existsSync(path.join(process.cwd(), "public", rel));
}

type FragProps = {
  /** File name inside public/work/, or an absolute public path starting with "/" */
  file: string;
  alt: string;
  /** Aspect ratio used for the placeholder (and to frame the image in compositions) */
  ratio?: string;
  dark?: boolean;
  className?: string;
  style?: React.CSSProperties;
  /** Fill the parent box (compositions) instead of natural height */
  fill?: boolean;
  eager?: boolean;
  /** No mount (no border, radius, shadow). For transparent cut-outs and artwork that fills its own field. */
  bare?: boolean;
};

/**
 * Every fragment sits in the one shared mount (.mount): 12px radius, overflow hidden,
 * 1px border, one shadow, no padding. The image fills it edge to edge.
 */
export function Frag({ file, alt, ratio = "16 / 10", dark, className = "", style, fill, eager, bare }: FragProps) {
  const src = file.startsWith("/") ? file : `/work/${file}`;
  const exists = publicFileExists(src);
  const name = src.split("/").pop();

  if (!exists) {
    return (
      <div
        role="img"
        aria-label={`Missing image: ${name}`}
        data-missing-asset={src}
        className={`placeholder ${bare ? "" : "mount"} ${dark ? "is-dark" : ""} ${className}`}
        style={{ aspectRatio: fill ? undefined : ratio, height: fill ? "100%" : undefined, ...style }}
      >
        <span className="ph-kicker">Missing asset</span>
        <span className="ph-name">{name}</span>
      </div>
    );
  }

  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={encodeURI(src)}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={`frag ${bare ? className : ""}`}
      style={style}
    />
  );

  if (bare) return img;
  return <div className={`mount ${className}`}>{img}</div>;
}

/** One field, 1 to 3 fragments. Fragments never bleed past the content column. */
export function FragFigure({
  tint,
  children,
  caption,
  columns,
}: {
  tint: Tint;
  children: React.ReactNode;
  caption?: string;
  columns?: string;
}) {
  return (
    <figure style={{ margin: "clamp(40px, 6vw, 72px) 0" }}>
      <div className="field figure-frag" data-tint={tint}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: columns ?? "1fr",
            gap: "clamp(16px, 3vw, 32px)",
            alignItems: "start",
          }}
          className="frag-grid"
        >
          {children}
        </div>
      </div>
      {caption && (
        <figcaption className="t-small" style={{ marginTop: 12 }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Full-width evidence: the tinted field bleeds to the viewport edges; the image stays framed inside. */
/** bare: for transparent-background mockups, which sit on the field with no mount. */
export function Evidence({ tint, file, alt, caption, maxWidth, eager, bare }: { tint: Tint; file: string; alt: string; caption?: string; maxWidth?: string; eager?: boolean; bare?: boolean }) {
  return (
    <figure style={{ margin: "clamp(48px, 7vw, 96px) 0" }}>
      <div className="field figure-bleed" data-tint={tint}>
        <div className="inner" style={maxWidth ? { maxWidth } : undefined}>
          <Frag file={file} alt={alt} eager={eager} bare={bare} />
        </div>
      </div>
      {caption && (
        <figcaption className="t-small" style={{ marginTop: 12 }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
