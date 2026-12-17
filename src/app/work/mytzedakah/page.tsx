import { CaseMain, CaseHeader, Section, Wide, P, Bullets, Bullet, MoreWork } from "@/components/case";
import { Frag, FragFigure, Evidence } from "@/components/Fragment";

const T = "mytz" as const;

export default function MyTzedakahPage() {
  return (
    <CaseMain>
      <CaseHeader
        eyebrow="Case Study · FinTech / Philanthropy · 2020–2022"
        title={<>Designing MyTzedakah:<br />a complete giving platform, end to end.</>}
        meta={[
          { label: "Company", value: "MyTzedakah" },
          { label: "Role", value: "Sole Product Designer (end-to-end)" },
          { label: "Scope", value: "Consumer mobile app, P2P fundraising, B2B white-label" },
          { label: "Year", value: "2020–2022" },
        ]}
      >
        <p className="t-lead" style={{ marginTop: 32, maxWidth: "68ch" }}>
          What I shipped: A live consumer fintech product covering personal giving funds, peer-to-peer fundraising, in-app charity discovery, and a white-label donation platform for partner organizations.
        </p>
      </CaseHeader>

      <Wide>
        <Evidence tint={T} file="/MTF Cover.png" alt="MyTzedakah Platform Hero Shot" eager maxWidth="840px" />
      </Wide>

      {/* 01 The product */}
      <Section eyebrow="01" title="The product.">
        <P>
          MyTzedakah is a giving platform built around the Jewish tradition of tzedakah, charitable giving as a regular, structured practice rather than a one-time emotional response. The product turns that tradition into a modern fintech experience: users build personalized giving funds, contribute on a recurring basis, discover and add new causes, and direct funds to specific charities over time.
        </P>
        <P>
          The challenge for the company was that &ldquo;habitual giving&rdquo; requires a meaningfully different product than &ldquo;one-time donation.&rdquo; Most charity tech is optimized for the impulse: emergency campaigns, one-tap donation buttons, urgency-driven CTAs. MyTzedakah needed an interface that supported a slower, more deliberate behavior: building a portfolio of causes, tracking commitments over time, and giving in a way that feels intentional rather than reactive.
        </P>
        <P strong>I joined as the sole product designer and led design end-to-end across every surface of the product.</P>
      </Section>

      <Wide>
        <Evidence tint={T} file="mytz-fund-view-full.png" alt="MyTzedakah fund view" />
      </Wide>

      {/* My role */}
      <Section title="My role.">
        <P>
          I was the only product designer on MyTzedakah, working directly with the founders, engineering, and product on every surface that shipped. The work spanned three distinct product areas: consumer giving, peer-to-peer fundraising, and B2B white-label, each with its own design language considerations, user populations, and flows. I owned the design system, the IA, the component library, and the visual language that holds it all together.
        </P>
      </Section>

      {/* 02 Consumer */}
      <Section eyebrow="02" title={<>The consumer experience:<br />making giving a habit, not an event.</>}>
        <P>
          The core consumer flow is fund creation. A user picks a giving cadence (monthly, weekly, custom), sets an amount, and selects the charities the fund will support over time. The design problem was that MyTzedakah had been treating &ldquo;Learn more about this charity&rdquo; as an exit: users would tap out to a browser, research on a charity&rsquo;s external site, and often never return.
        </P>
        <P>
          I designed the discovery experience into the app. A unified Charity Spotlight pattern lets users explore any partner organization in a consistent in-app surface (mission, financials, programs, recent campaigns) without leaving the fund-creation flow. A persistent Fund Tray shows their selections accumulating in real time, so the act of building a fund feels tangible rather than abstract.
        </P>
        <P>
          The flow is mobile-first and optimized for one-handed use. The tactile feedback (the Fund Tray growing as charities are added, the cadence affirmations, the confirmation states) is designed to make the experience of committing to give feel as good as the experience of giving itself.
        </P>
      </Section>

      <Wide>
        <Evidence tint={T} file="mytz-choose-charities-full.png" alt="Choose charities flow" />
        <FragFigure tint={T}>
          <div style={{ maxWidth: 420, margin: "0 auto", width: "100%" }}>
            <Frag file="mytz-charity-card.png" alt="Charity Spotlight card" ratio="3 / 4" />
          </div>
        </FragFigure>
      </Wide>

      {/* 03 P2P */}
      <Section eyebrow="03" title={<>Peer-to-peer fundraising:<br />turning donors into campaigners.</>}>
        <P>
          I designed the P2P campaign builder, a flow that lets any user create a fundraising campaign in support of one or more charities, customize the campaign&rsquo;s narrative, and share it via a generated link. Recipients of the link land on a campaign page anchored around the campaigner&rsquo;s story, with a clear path to give.
        </P>
        <P>
          I designed the social proof layer too: a live comment wall and donor feedback system that surfaces public messages of support and creates a visible narrative around the campaign as it grows.
        </P>
        <P>
          The design challenge here was tone. Most P2P fundraising tools optimize hard for urgency and gamification: progress bars maxing out, emoji explosions, countdown timers. That register doesn&rsquo;t fit tzedakah. I designed for warmth and dignity instead: progress shown without pressure, social proof that feels communal rather than competitive, donation amounts presented as meaningful rather than maximized.
        </P>
      </Section>

      <Wide>
        <FragFigure tint={T}>
          <div style={{ maxWidth: 560, margin: "0 auto", width: "100%" }}>
            <Frag file="mytz-fundraiser-card.png" alt="P2P fundraiser card" ratio="4 / 5" />
          </div>
        </FragFigure>
      </Wide>

      {/* 04 B2B */}
      <Section eyebrow="04" title={<>The B2B white-label platform:<br />one engine, many brands.</>}>
        <P>
          I designed a white-label system that lets partner organizations deploy their own branded donation experiences on top of MyTzedakah&rsquo;s underlying infrastructure. Organizations get visual customization (brand colors, typography, logo, hero imagery) without forking the underlying flows that handle payments, recurring giving, tax receipts, and reporting.
        </P>
        <P>
          The design challenge was scope discipline. Every white-label customer wants more flexibility; every additional flexibility point makes the system harder to maintain and easier to break. I designed the customization surface as a constrained, tokenized system: the things partners can change are clearly bounded, and the things they can&rsquo;t change are the things that protect the integrity of the giving experience.
        </P>
        <P strong>This is shipped product, used by partner organizations running their own donation experiences on the platform.</P>
      </Section>

      {/* 05 What I owned */}
      <Section eyebrow="05" title="What I owned.">
        <Bullets>
          <Bullet label="The full consumer mobile experience:">fund creation, charity discovery, recurring giving, account management.</Bullet>
          <Bullet label="The P2P campaign builder,">campaign pages, and social proof layer.</Bullet>
          <Bullet label="The B2B white-label platform:">customization framework, partner onboarding flows, deployment templates.</Bullet>
          <Bullet label="The design system and component library">underlying all three surfaces.</Bullet>
          <Bullet label="The brand and visual language">as expressed through the product.</Bullet>
        </Bullets>
      </Section>

      {/* Reflection */}
      <Section title="Reflection.">
        <P>
          MyTzedakah was the first project where I owned every product surface end-to-end as the sole designer. Three product areas, one design system, one designer. What I took from it was that consistency at that scope isn&rsquo;t a stylistic concern, it&rsquo;s a survival concern. Without a strict component library and a tokenized system, a sole designer working across consumer, P2P, and B2B can&rsquo;t ship at the velocity the work requires.
        </P>
        <P strong>
          The product is live and in use today, supporting recurring giving for individuals, peer-to-peer campaigns, and partner organizations running their own donation experiences on the platform.
        </P>
      </Section>

      <Wide>
        <Evidence tint={T} file="/Choose Amounts.jpg" alt="MyTzedakah: Choose Amounts" maxWidth="1000px" />
      </Wide>

      <MoreWork
        items={[
          { title: "Nylas", subtitle: "Platform Design · 2024–present", href: "/work/nylas" },
          { title: "SeeTree", subtitle: "AgriTech / GIS · 2022–2024", href: "/work/seetree" },
        ]}
      />
    </CaseMain>
  );
}
