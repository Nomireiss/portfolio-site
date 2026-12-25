import { CaseMain, CaseHeader, Section, Wide, P, Bullets, Bullet, SideNote, MoreWork } from "@/components/case";
import { Frag, FragFigure, Evidence } from "@/components/Fragment";
import LoopVideo from "@/components/LoopVideo";

const T = "seetree" as const;

export default function SeeTreePage() {
  return (
    <CaseMain>
      <CaseHeader
        eyebrow="Case Study · AgriTech / GIS · 2022–2024"
        title={<>One system, eight industries:<br />designing SeeTree&rsquo;s multi-sector platform.</>}
        meta={[
          { label: "Company", value: "SeeTree" },
          { label: "Role", value: "Sole Product Designer (end-to-end)" },
          { label: "Scope", value: "Mobile field app + Manager dashboard" },
          { label: "Year", value: "2022–2024" },
        ]}
      >
        <p className="t-lead" style={{ marginTop: 32, maxWidth: "68ch" }}>
          The challenge: Build a single product that works for citrus growers in California, oil palm operations in Indonesia, coffee plantations in Brazil, and forestry companies across multiple continents, without forking the codebase or fragmenting the brand.
        </p>
      </CaseHeader>

      {/* Current hero, kept */}
      <Wide>
        <Evidence tint={T} file="web/seetree-hero.png" bare alt="SeeTree Platform Hero Shot" eager />
      </Wide>

      {/* The problem */}
      <Section
        title="The problem."
        aside={
          <LoopVideo
            src="/work/web/seetree-forests.mp4"
            poster="/work/web/seetree-forests-poster.webp"
            label="Aerial footage of a forested valley, crop rows, an orchard and an oil palm plantation"
            className="aspect-video lg:aspect-[5/7]"
          />
        }
      >
        <P>
          SeeTree gives farmers individual tree-level intelligence: drone imagery, sensor data, ground observations, and ML-driven health analysis, all stitched into a per-tree &ldquo;medical file.&rdquo; The technology was powerful. The product experience was struggling to keep up with the company&rsquo;s growth.
        </P>
        <P>
          By the time I joined, SeeTree&rsquo;s customer base had expanded well beyond its original citrus-grower roots. Each new vertical (nuts, coffee, oil palm, forestry) brought different workflows, different user populations, different reporting requirements, and different field conditions. The product was being asked to serve all of them, but the design wasn&rsquo;t built for that kind of range. Components had drifted, mobile and desktop didn&rsquo;t share a system, and onboarding a new sector meant rebuilding rather than configuring.
        </P>
        <P strong>
          This is the classic agritech scaling problem: you have one technology platform, but the product needs to feel native in radically different industries.
        </P>
      </Section>

      {/* My role */}
      <Section
        title="My role."
        aside={
          <SideNote label="Scope">
            Sole designer. Owned both mobile and desktop surfaces, the component library, persona definition, information architecture, and sector-specific configurations across eight verticals.
          </SideNote>
        }
      >
        <P>
          I was SeeTree&rsquo;s sole product designer, owning the end-to-end product experience across both the mobile field app and the manager-facing web dashboard. I partnered with the Product team on prioritization and research, and worked closely with engineering on implementation and the design system that underpinned both surfaces.
        </P>
      </Section>

      {/* 01 */}
      <Section eyebrow="01" title={<>Designing for two<br />very different users.</>}>
        <P>The mobile app and the desktop dashboard serve almost opposite jobs.</P>
        <P>
          The field app is used by scouts and field workers, often in remote orchards or plantations, often in bright sunlight, often with gloved hands or while moving. They need to capture observations quickly, work offline, and trust that what they record will sync. Design constraints: high contrast, large tap targets, minimal cognitive load, offline-first.
        </P>
        <P>
          The manager dashboard is used by agronomists and farm managers from an office, making strategic decisions across thousands of hectares. They need density, GIS visualization, historical trends, and the ability to drill from a regional view down to a single tree. Design constraints: information richness without overwhelm, fast filtering, clear data hierarchy.
        </P>
        <P strong>
          I designed both as part of one system (shared design language, shared component primitives, shared brand) but tuned for each environment&rsquo;s reality.
        </P>
      </Section>

      <Wide>
        <Evidence tint={T} file="web/seetree-forestry-mobile-desktop.png" bare alt="Forestry, Mobile and Desktop" maxWidth="1000px" />
      </Wide>

      {/* 02 */}
      <Section eyebrow="02" title={<>The research<br />process.</>}>
        <P>
          Working with the Product team, I synthesized insights from user research sessions conducted with field scouts and agronomists across multiple regions and sectors. Sessions were typically PM-led (SeeTree has long-standing on-the-ground relationships with customers) and I worked from the recordings, transcripts, and synthesis to build empathy maps and define personas.
        </P>
        <P>
          I defined three core user personas across the management hierarchy and field workforce, each grounded in real user feedback rather than assumption. Those personas anchored every component decision that followed: who&rsquo;s using this, in what context, with what constraints.
        </P>
      </Section>

      <Wide>
        <Evidence tint={T} file="web/seetree-personas.png" bare alt="SeeTree Personas" maxWidth="1000px" />
      </Wide>

      {/* 03 */}
      <Section
        eyebrow="03"
        title={<>The system that scaled<br />to eight sectors.</>}
        aside={
          <SideNote label="What I owned">
            <Bullets>
              <Bullet label="The full mobile and desktop design language." />
              <Bullet label="The component library and token system." />
              <Bullet label="Persona definition and research synthesis">(in partnership with Product).</Bullet>
              <Bullet label="The information architecture">for both surfaces.</Bullet>
              <Bullet label="Sector-specific configurations">across eight agricultural sectors including citrus, nuts, coffee, oil palm, and forestry.</Bullet>
            </Bullets>
          </SideNote>
        }
      >
        <P>
          The hardest part of the work was building one component library that could serve eight materially different agricultural industries. A citrus grower thinks in trees and groves. An oil palm operation thinks in blocks and bunches. A forestry company thinks in stands and timber volume. The data, the vocabulary, and the workflows are all different, but the underlying primitives (a map, a list, a tree-level detail view, a mission, a report) can be shared if the system is designed for configurability from the start.
        </P>
        <P>
          I built a token-driven design system with components designed to be composed and configured rather than forked. New sectors could be supported by recombining existing primitives and configuring sector-specific vocabulary, without designing from scratch each time.
        </P>
        <P strong>
          This is the work I&rsquo;m most proud of from SeeTree: a system that absorbed the company&rsquo;s expansion without fragmenting.
        </P>
      </Section>

      <Wide>
        {/* Same system, two sectors: side by side rather than stacked */}
        <FragFigure tint={T} columns="1fr 1fr">
          <Frag file="web/seetree-fruit-farms.png" bare alt="Fruit Farms" />
          <Frag file="web/seetree-oil-palms.png" bare alt="Oil Palms" />
        </FragFigure>
      </Wide>

      {/* 04 */}
      <Section eyebrow="04" title={<>The field-to-office<br />data loop.</>}>
        <P>
          A central design problem at SeeTree was the handoff between field and office. A scout flagging a stressed tree on their phone needs that observation to surface in the manager&rsquo;s dashboard immediately, in context, with the right metadata. A manager assigning a mission to scout a section of grove needs that mission to appear on the right scouts&rsquo; devices, routed correctly, with offline fallbacks.
        </P>
        <P>
          I designed the patterns that close this loop (mission assignment, field capture, sync states, status surfacing in the dashboard) and worked with engineering on the sync logic that makes them feel reliable in practice.
        </P>
      </Section>

      <Wide>
        <FragFigure tint={T}>
          <Frag file="web/seetree-forestry-2.png" bare alt="Tree Medical File Detail View" />
          <Frag file="web/seetree-forest-4.png" bare alt="MapConnect GIS Redesign" />
        </FragFigure>
      </Wide>

      {/* Reflection */}
      <Section eyebrow="Reflection" title={<>Designing<br />for range.</>}>
        <P>
          Most product design work happens inside a single industry&rsquo;s mental model. SeeTree gave me an unusual challenge: design one product that feels native across eight industries with genuinely different vocabularies and workflows, while operating as the sole designer in the company.
        </P>
        <P>
          What I took from it: the difference between &ldquo;designing a feature&rdquo; and &ldquo;designing a system&rdquo; becomes existential when you can&rsquo;t fork. Every component had to earn its place not just in one workflow but in five. Every naming decision had to survive translation across industries. Every screen had to be built for configurability from day one.
        </P>
        <P strong>It&rsquo;s the project that taught me to design for range.</P>
      </Section>

      <Wide>
        <Evidence tint={T} file="web/seetree-widgets.png" bare alt="Impact: Field-to-Office Data Loop" maxWidth="1000px" />
      </Wide>

      <MoreWork
        items={[
          { title: "Nylas", subtitle: "Platform Design · 2024–present", href: "/work/nylas" },
          { title: "MyTzedakah", subtitle: "FinTech / Philanthropy · 2020–2022", href: "/work/mytzedakah" },
        ]}
      />
    </CaseMain>
  );
}
