"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const MONA = "var(--font-sans)";
const INTER = "var(--font-sans)";

function Divider() {
  return <div className="my-10 md:my-[72px]" style={{ borderTop: "1px solid var(--hairline)" }} />;
}

export default function AboutPage() {
  const pad = "clamp(1rem, 6.94vw, 80px)";

  return (
    <>

      <main style={{ backgroundColor: "var(--ground)", minHeight: "100vh" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", paddingLeft: pad, paddingRight: pad }}>

          {/* Back */}
          <div className="pt-8 pb-8 md:pt-10 md:pb-14">
            <Link
              href="/"
              style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontFamily: INTER, fontSize: "0.85rem", fontWeight: 500, color: "#6E6A64", textDecoration: "none" }}
              onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = "#1C1C1C")}
              onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = "#6E6A64")}
            >
              <ArrowLeft size={15} /> Home
            </Link>
          </div>

          {/* ── PAGE HEADER ──────────────────────────────────── */}
          <h1 style={{
            fontFamily: MONA,
            fontWeight: 800,
            fontSize: "clamp(2rem, 4vw, 3.6rem)",
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            color: "#1C1C1C",
            margin: "0 0 48px",
          }}>
            About Me<span style={{ color: "#1C1C1C" }}>.</span>
          </h1>

          {/* ── BIO ────────────────────────────────────────── */}
          <section className="pb-12 md:pb-16">
            <div className="grid grid-cols-1 md:[grid-template-columns:3fr_2fr] items-start" style={{ gap: "clamp(2rem, 4vw, 64px)" }}>
              {/* Left — bio text */}
              <div className="order-2 md:order-1" style={{ maxWidth: "580px" }}>
                <p style={{ fontFamily: INTER, fontSize: "1.05rem", lineHeight: 1.8, color: "#1C1C1C", margin: "0 0 20px", textWrap: "pretty" as const }}>
                  My professional life began in high-end kitchens (Le Cordon Bleu, Nobu, a stage at Eleven Madison Park), working as a pastry chef on teams that were structured as brigades, everyone with their rank, role and unique set of skills working collaboratively across the team to maintain the highest level of quality and attention to detail. There was no such thing as an individual working on their own, so collaboration and open communication were key. In many ways the art of pastry is similar to product design, in that it involves precision, whether it&rsquo;s grams of salt or pixels, craft, and a focus on creating an enjoyable and memorable user (or customer) experience.
                </p>
                <p style={{ fontFamily: INTER, fontSize: "1.05rem", lineHeight: 1.8, color: "#1C1C1C", margin: "0 0 20px", textWrap: "pretty" as const }}>
                  My post-secondary BFA in Painting and Drawing gave me a foundational understanding of colour theory, composition, balance, and finding comfort, and even inspiration, in ambiguity. There is nothing more inspiring to me than a blank canvas, filled with opportunity and the chance to work through a concept.
                </p>
                <p style={{ fontFamily: INTER, fontSize: "1.05rem", lineHeight: 1.8, color: "#1C1C1C", margin: "0 0 20px", textWrap: "pretty" as const }}>
                  As a product designer, I&rsquo;ve been the sole designer at three companies, across consumer fintech, agricultural IoT, and SaaS developer infrastructure. My background in pastry and my Fine Arts training have both shaped how I show up in those roles.
                </p>
                <p style={{ fontFamily: INTER, fontSize: "1.05rem", lineHeight: 1.8, color: "#1C1C1C", margin: "0 0 40px", textWrap: "pretty" as const }}>
                  I&rsquo;m a Toronto native, always on the hunt for the best coffee. When I have a sliver of free time, I love to paint. When I don&rsquo;t, I just daydream about what I would paint if I did.
                </p>

                {/* Prototyping in code (moved from the homepage) */}
                <h2 style={{ fontFamily: INTER, fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.3, color: "#1C1C1C", margin: "0 0 12px" }}>
                  Prototyping in code
                </h2>
                <p style={{ fontFamily: INTER, fontSize: "1.05rem", lineHeight: 1.8, color: "#1C1C1C", margin: "0 0 40px", textWrap: "pretty" as const }}>
                  I pressure-test specs with Claude before Figma, build working prototypes with Claude and Cursor, then bring them back into Figma for polish and accessibility passes.
                </p>

                {/* CTA */}
                <a
                  href="/contact"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    height: "48px",
                    padding: "0 28px",
                    backgroundColor: "#1C1C1C",
                    borderRadius: "9999px",
                    fontFamily: INTER,
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    color: "var(--ground)",
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#1C1C1C"; e.currentTarget.style.transform = "scale(1.05)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "#1C1C1C"; e.currentTarget.style.transform = "scale(1)"; }}
                >
                  Get in touch
                </a>
              </div>

              {/* Right — profile image */}
              <div className="order-1 md:order-2 md:sticky md:top-[120px]">
                <div style={{
                  width: "100%",
                  maxWidth: "320px",
                  aspectRatio: "4 / 5",
                  borderRadius: "4px",
                  overflow: "hidden",
                  border: "1px solid rgba(28,28,28,0.07)",
                  boxShadow: "0 10px 30px rgba(28,28,28,0.08)",
                }}>
                  <img
                    src="/portrait-bw.png"
                    alt="Nomi Reiss"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
