"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Work", href: "/#work", match: "/work" },
  { label: "About", href: "/about", match: "/about" },
  { label: "Contact", href: "/contact", match: "/contact" },
];


export default function Navigation() {
  const pathname = usePathname() ?? "/";

  return (
    <header>
      <div className="container-site flex items-center justify-between" style={{ height: 72 }}>
        <Link href="/" className="link-quiet" style={{ color: "var(--text)", fontWeight: 600, fontSize: "clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)", letterSpacing: "-0.02em", lineHeight: 1.2, whiteSpace: "nowrap" }}>
          Nomi Reiss
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center" style={{ gap: "clamp(16px, 3vw, 32px)", fontSize: "0.875rem" }}>
            {links.map(({ label, href, match }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="link-quiet"
                  aria-current={pathname.startsWith(match) ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
