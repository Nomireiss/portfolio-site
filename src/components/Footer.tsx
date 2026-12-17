import LocalTime from "@/components/LocalTime";

const contacts = [
  { label: "Email", href: "mailto:nomi.reiss@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nomi-reiss-8a7a69b7", external: true },
  { label: "Read.cv", href: "https://read.cv/nomireiss", external: true },
];

export default function Footer() {
  return (
    <footer id="contact" style={{ borderTop: "1px solid var(--hairline)", marginTop: "clamp(64px, 10vw, 128px)" }}>
      <div
        className="container-site grid grid-cols-1 md:grid-cols-[1fr_auto] items-end"
        style={{ gap: 40, paddingTop: "clamp(48px, 7vw, 88px)", paddingBottom: "clamp(40px, 5vw, 64px)" }}
      >
        <div>
          <p className="t-h2" style={{ maxWidth: "26ch", margin: "0 0 28px" }}>
            If you&rsquo;d like to talk through a role or a project, I&rsquo;m easy to reach.
          </p>
          <ul className="flex flex-wrap t-body" style={{ gap: "8px 28px" }}>
            {contacts.map(({ label, href, external }) => (
              <li key={label}>
                <a
                  className="link"
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="t-small md:text-right" style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <p>
            Toronto &middot; <LocalTime />
          </p>
          <p>Available for opportunities</p>
        </div>
      </div>
    </footer>
  );
}
