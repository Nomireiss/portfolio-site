import { CaseMain, CaseHeader, Impact, Section, Wide, P, Bullets, Bullet, MoreWork } from "@/components/case";
import { Frag, FragFigure, Evidence } from "@/components/Fragment";

const T = "nylas" as const;

export default function NylasPage() {
  return (
    <CaseMain>
      <CaseHeader
        eyebrow="Case Study · Platform Design · 2024–present"
        title={<>Closing the gap between<br />try it and ship it.</>}
        meta={[
          { label: "Company", value: "Nylas" },
          { label: "Role", value: "Principal Product Designer (sole designer + Dashboard PM)" },
          { label: "Stack", value: "shadcn / Tailwind / React" },
          { label: "Year", value: "2024–present" },
        ]}
      >
        <Impact>
          +104% YoY growth in subscriptions created (1,104 in FY25), driven by an end-to-end redesign of the developer journey from Sandbox to Production.
        </Impact>
      </CaseHeader>

      <Wide>
        <Evidence tint={T} file="/Group 10122997.png" alt="Nylas Platform Hero Shot" eager />
      </Wide>

      {/* The problem */}
      <Section title={<>The problem behind<br />the dashboard.</>}>
        <P>
          Nylas sells developer infrastructure for email, calendar, and contacts. The product is powerful, but the path from sign-up to a production-ready integration was costing the company customers, and we could see it in the funnel.
        </P>
        <P>When I started, three things were breaking the developer journey:</P>
        <Bullets>
          <Bullet label="Onboarding had no feedback loop.">
            New users completed setup steps without understanding why those steps mattered or whether they were working. Success was invisible until the very end.
          </Bullet>
          <Bullet label="Time-to-value in the Sandbox was long.">
            To see the API actually do anything, developers had to leave the dashboard, set up their own terminal environment, and write code against our docs. The &ldquo;aha&rdquo; moment lived outside our product.
          </Bullet>
          <Bullet label="Sandbox and Production were two different products.">
            They looked different, asked for different setup steps, and didn&rsquo;t share configuration. Worse: the moment a developer tried to move to Production, they hit Google&rsquo;s OAuth verification process for the first time: a multi-week gauntlet they had no idea was coming. Launches slipped by weeks. Some never happened.
          </Bullet>
        </Bullets>
        <P strong>This wasn&rsquo;t a UI problem. It was a product architecture problem dressed up as a UI problem.</P>
      </Section>

      <Wide>
        <FragFigure tint={T}>
          <Frag file="nylas-legacy-connect-banner.png" alt="The legacy Nylas connect banner" ratio="16 / 4" />
        </FragFigure>
      </Wide>

      {/* My role */}
      <Section title="My role.">
        <P>
          I was Nylas&rsquo; sole product designer in FY25, owning the end-to-end product experience while also acting as PM for the Dashboard, driving prioritization, cross-functional alignment, and execution across every initiative below. I partnered closely with Engineering, Product, and Marketing to ship work that spanned design, strategy, and roadmap ownership.
        </P>
      </Section>

      {/* 01 */}
      <Section eyebrow="01" title={<>Rebuilding the dashboard<br />from Sandbox to post-purchase.</>}>
        <P>
          I led a full redesign of the dashboard experience, from a developer&rsquo;s first sign-up through purchase and beyond. The work covered:
        </P>
        <Bullets>
          <Bullet label="Unified UX and visual language">between Sandbox and Production, so configuration and mental models carry over.</Bullet>
          <Bullet label="Improved navigation and global search">that moves beyond wayfinding to act as a functional command hub.</Bullet>
          <Bullet label="New notification infrastructure." />
          <Bullet label="Organization-level settings, metrics, and redesigned billing and usage">that gives customers a clear view into what they&rsquo;re consuming and paying for.</Bullet>
          <Bullet label="Infrastructure to market and launch new products">within the dashboard, opening new growth pathways.</Bullet>
        </Bullets>
        <P strong>Impact: +104% YoY increase in subscriptions created. 1,104 subscriptions in FY25 vs. FY24.</P>
      </Section>

      <Wide>
        <Evidence tint={T} file="/organization-settings.png" alt="Organization Settings" />
      </Wide>

      {/* 02 */}
      <Section eyebrow="02" title={<>Product Explorers<br />bringing the &ldquo;aha&rdquo; inside.</>}>
        <P>
          The single biggest activation problem at Nylas was that the moment of value lived in the developer&rsquo;s terminal, not in our product. So I designed and shipped Product Explorers: interactive surfaces inside the dashboard where users can hit our APIs against real data and see the response immediately, without writing a line of code.
        </P>
        <P>
          I partnered with Engineering and Product to define reusable patterns that make complex features easier to explore, configure, and implement, accelerating time-to-value and supporting our PLG motion.
        </P>
        <P strong>Impact:</P>
        <P>Each Explorer reached roughly 500 unique users in its first months live.</P>
      </Section>

      {/* What I tried first, and rejected */}
      <Section title={<>What I tried first,<br />and rejected.</>}>
        <P>
          The Explorers weren&rsquo;t the first answer. The first thing I shipped was honestly a baby step: condensing the Quickstart guides to pull the setup steps above the fold. It wasn&rsquo;t the solution, but it was real improvement, live in weeks, while I kept working on the bigger one.
        </P>
        <P>
          Then I explored a guided setup wizard, including a version where users described their goal and got a custom-built guide. More helpful on the surface, but it failed the test that became the bar for everything after: <em>how fast can a user feel the product working?</em> It still routed people through documentation. I killed it.
        </P>
        <P>
          That test is what led to the Explorers: don&rsquo;t explain the product, let users experience it, live, with their own data, in their first session.
        </P>
      </Section>

      <Wide>
        <FragFigure tint={T}>
          <Frag file="nylas-wizard-setup-controls.png" alt="Rejected exploration: guided setup wizard controls" ratio="16 / 9" />
        </FragFigure>
      </Wide>

      {/* The solution: Explorers */}
      <Wide>
        <FragFigure tint={T} columns="1fr 1fr">
          <Frag file="nylas-explorer-fetch-step.png" alt="Email Explorer: fetch step" ratio="4 / 3" />
          <Frag file="nylas-explorer-results-table.png" alt="Email Explorer: results table" ratio="4 / 3" />
        </FragFigure>
        <FragFigure tint={T}>
          <Frag file="nylas-notetaker-send.png" alt="Notetaker Explorer: send step" ratio="16 / 9" />
        </FragFigure>
      </Wide>

      {/* 03 */}
      <Section eyebrow="03" title={<>Setting the stage<br />for Nylas AI.</>}>
        <P>I designed the foundation for Nylas&rsquo; 2026 AI product vision, shipping the dashboard experiences for:</P>
        <Bullets>
          <Bullet label="MCP (Model Context Protocol) integration." />
          <Bullet label="Inbound AI capabilities." />
          <Bullet label="Templates and Workflows">for agent-driven product use.</Bullet>
        </Bullets>
        <P>This work positions the dashboard to support customers building with AI agents on top of our full product line.</P>
      </Section>

      <Wide>
        <Evidence tint={T} file="/agent-accounts.png" alt="Agent Accounts" />
      </Wide>

      {/* 04 */}
      <Section eyebrow="04" title={<>The system underneath<br />designing for the AI era.</>}>
        <P>
          To ship this much surface area as a sole designer, and to set up the team for AI-assisted development, I rebuilt the design system around shadcn and Tailwind, aligning Figma design tokens with the conventions engineers and LLMs already use.
        </P>
        <P>
          The point isn&rsquo;t just consistency. It&rsquo;s that a token-driven, semantically-named system creates a shared layer between design, AI-assisted code generation, and engineering implementation. Prompting an LLM to build a Nylas component now produces something that actually matches our system, because the system speaks the same language the model does.
        </P>
        <P strong>
          Impact: Measurably increased velocity in design and engineering deliverables, with a shared semantic foundation that scales beyond any single contributor.
        </P>
      </Section>

      <Wide>
        <Evidence tint={T} file="/Nylas UI updated.png" alt="NDS Component Library" />
      </Wide>

      {/* 05 */}
      <Section eyebrow="05" title="Marketing site redesign.">
        <p className="t-eyebrow" style={{ marginTop: -12, marginBottom: 28 }}>In progress; partial soft-launch.</p>
        <P>
          In parallel with the dashboard work, I led the visual redesign of the Nylas marketing site, repositioning the brand from &ldquo;a collection of APIs&rdquo; to &ldquo;the infrastructure that powers communications.&rdquo; The goal was to push past the flat, grim aesthetic that dominates developer infrastructure marketing, using atmospheric dark mode, editorial dark/light pacing, and a restrained accent system to make the brand feel present and intentional.
        </P>
        <P>A version of the new homepage is live, with elements of the previous design still in place. The remaining pages are pre-launch.</P>
      </Section>

      {/* Four page captures, shown as two compositions of two so no composition exceeds three */}
      <Wide>
        <FragFigure tint={T} columns="1fr 1fr">
          <Frag file="/marketing-site-homepage-dark.jpg" alt="Nylas Marketing Site: Homepage" style={{ aspectRatio: "4 / 3", objectFit: "cover", objectPosition: "top" }} />
          <Frag file="/scheduler-product-page.jpg" alt="Nylas Marketing Site: Scheduler page" style={{ aspectRatio: "4 / 3", objectFit: "cover", objectPosition: "top" }} />
        </FragFigure>
        <FragFigure tint={T} columns="1fr 1fr">
          <Frag file="/marketing-site-email.jpg" alt="Nylas Marketing Site: Email product page" style={{ aspectRatio: "4 / 3", objectFit: "cover", objectPosition: "top" }} />
          <Frag file="/Solutions Page.png" alt="Nylas Marketing Site: Solutions page" style={{ aspectRatio: "4 / 3", objectFit: "cover", objectPosition: "top" }} />
        </FragFigure>
      </Wide>

      {/* Outcome */}
      <Section title={<>What the data<br />actually said.</>}>
        <P>
          The results were strong: users who engaged with the Explorers activated at roughly 3x the rate of everyone else, with activation climbing the more they interacted, and subscribers who&rsquo;d used them churned about 25% less.
        </P>
        <P>
          But my conversion hypothesis kind of fell apart when I dug into the data. I&rsquo;d assumed the Explorers were driving subscriptions: try the product, feel it work, subscribe. When I looked at the sequencing, most usage was happening <em>after</em> people subscribed, not before. My first reaction was disappointment. My second was that this was the real finding: paying customers were seeking these tools out on product pages, while a brand-new user, three minutes into the Sandbox, never found them at all.
        </P>
        <P>The Explorers weren&rsquo;t underperforming. They were undiscovered.</P>
        <P>
          <strong style={{ fontWeight: 600 }}>Where it&rsquo;s going.</strong>{" "}
          We&rsquo;re now moving the Explorers onto the overview page, the front door, so trying the product is the first thing a new user encounters. And this time we&rsquo;re shipping it measurably: event tracking defined for every product before launch, rolled out in stages by organization, so we can read the actual effect instead of a before/after off a growth curve that&rsquo;s already steep.
        </P>
      </Section>

      <Wide>
        <FragFigure tint={T}>
          <Frag file="nylas-overview-activation-steps.png" alt="Overview page with activation steps" ratio="16 / 9" />
        </FragFigure>
      </Wide>

      {/* Reflection */}
      <Section title="Reflection.">
        <P>
          The original dashboard treated each screen as a feature. The redesign treats the dashboard as a developer journey, from first sign-up to production launch to ongoing operations to AI-extended use.
        </P>
        <P>
          The shadcn/Tailwind migration gets attention internally, but it&rsquo;s the enabler, not the headline. The headline is that more developers are reaching production, faster, and Nylas saw subscription growth more than double year over year.
        </P>
        <P>
          Doing this as a sole designer required treating design as product strategy, not just execution, which is the work I want to keep doing.
        </P>
      </Section>

      <MoreWork
        items={[
          { title: "SeeTree", subtitle: "AgriTech / GIS · 2022–2024", href: "/work/seetree" },
          { title: "MyTzedakah", subtitle: "FinTech / Philanthropy · 2020–2022", href: "/work/mytzedakah" },
        ]}
      />
    </CaseMain>
  );
}
