import {
  Code2,
  FlaskConical,
  Play,
  Sparkles,
  Terminal,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const focusTerms = [
  "Software systems",
  "Developer tooling",
  "Automation workflows",
  "Digital media",
  "Technical experiments",
  "AI-assisted work",
];

const footerLinks = [
  {
    label: "TriFactoria",
    href: "https://www.trifactoria.com",
    event: "click_trifactoria",
  },
  {
    label: "GitHub",
    href: "https://github.com/trifactoria",
    event: "click_github",
  },
  {
    label: "Email",
    href: "mailto:support@skillkraftz.com",
    event: "click_email",
  },
];

const focusIcons: LucideIcon[] = [
  Code2,
  Terminal,
  Workflow,
  Play,
  FlaskConical,
  Sparkles,
];

function TrackedLink({
  href,
  event,
  children,
  className = "",
}: {
  href: string;
  event: string;
  children: React.ReactNode;
  className?: string;
}) {
  const isEmail = href.startsWith("mailto:");

  return (
    <a
      className={className}
      data-analytics-event={event}
      href={href}
      rel={isEmail ? undefined : "noopener noreferrer"}
      target={isEmail ? undefined : "_blank"}
    >
      {children}
    </a>
  );
}

function SectionKicker({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
        {children}
      </p>
      <div className="mt-4 h-px w-7 bg-cyan-300/80" />
    </div>
  );
}

function TerminalPanel() {
  return (
    <div className="terminal-panel relative overflow-hidden rounded-[1.1rem] border border-white/14 bg-[#070b0d]/86 shadow-[0_24px_80px_rgba(0,0,0,0.55),0_0_40px_rgba(20,184,166,0.10)] backdrop-blur">
      <div className="relative flex items-center gap-2 border-b border-white/14 px-5 py-4 sm:px-6">
        <span className="h-3 w-3 rounded-full bg-[#ff6b5f]" />
        <span className="h-3 w-3 rounded-full bg-[#ffd45a]" />
        <span className="h-3 w-3 rounded-full bg-[#61df69]" />
        <span className="ml-3 font-mono text-xs text-zinc-500">
          skillkraftz://identity
        </span>
      </div>

      <div className="relative px-5 py-6 font-mono text-xs sm:px-6 sm:py-7 sm:text-sm">
        <p className="text-cyan-300">&gt; focus</p>
        <ul className="mt-6 space-y-5">
          {focusTerms.map((term, index) => (
            <li
              className="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 text-zinc-100"
              key={term}
            >
              <span className="flex h-8 w-8 items-center justify-center text-cyan-300">
                {(() => {
                  const Icon = focusIcons[index];

                  return (
                    <Icon
                      aria-hidden="true"
                      className="h-5 w-5 drop-shadow-[0_0_8px_rgba(34,211,238,0.42)]"
                      strokeWidth={1.65}
                    />
                  );
                })()}
              </span>
              <span className="min-w-0 uppercase tracking-[0.12em]">
                {term}
              </span>
              <span className="dotted-matrix hidden h-7 w-16 opacity-35 sm:block" />
            </li>
          ))}
        </ul>
        <p className="mt-7 text-cyan-300">
          &gt; building quietly <span className="cursor-block" />
        </p>
      </div>
    </div>
  );
}

function SystemPlaneGraphic() {
  return (
    <svg
      aria-hidden="true"
      className="system-plane mt-8 h-44 w-72 max-w-full overflow-visible"
      fill="none"
      viewBox="0 0 300 190"
    >
      <defs>
        <radialGradient id="planeGlow" cx="50%" cy="54%" r="38%">
          <stop offset="0%" stopColor="rgb(45 212 191)" stopOpacity="0.45" />
          <stop offset="55%" stopColor="rgb(45 212 191)" stopOpacity="0.12" />
          <stop offset="100%" stopColor="rgb(45 212 191)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="102" fill="url(#planeGlow)" rx="62" ry="36" />
      <g className="plane-layer plane-layer-one">
        <path d="M150 20 274 76 150 132 26 76 150 20Z" />
        <path d="M150 20v112M26 76h248M80 52l124 56M220 52 96 108" />
      </g>
      <g className="plane-layer plane-layer-two">
        <path d="M150 48 274 104 150 160 26 104 150 48Z" />
        <path d="M150 48v112M26 104h248M80 80l124 56M220 80 96 136" />
      </g>
      <g className="plane-layer plane-layer-three">
        <path d="M150 76 274 132 150 188 26 132 150 76Z" />
        <path d="M150 76v112M26 132h248M80 108l124 56M220 108 96 164" />
      </g>
      <g className="plane-layer plane-layer-four">
        <path d="M150 104 242 146 150 188 58 146 150 104Z" />
      </g>
      <circle className="plane-center" cx="150" cy="104" r="4" />
      <circle className="plane-node" cx="26" cy="76" r="2" />
      <circle className="plane-node" cx="274" cy="76" r="2" />
      <circle className="plane-node" cx="150" cy="20" r="2" />
      <circle className="plane-node" cx="26" cy="132" r="2" />
      <circle className="plane-node" cx="274" cy="132" r="2" />
      <circle className="plane-node" cx="150" cy="188" r="2" />
    </svg>
  );
}

function OrbitalGraphic() {
  return (
    <svg
      aria-hidden="true"
      className="orbital-graphic mt-8 h-52 w-64 max-w-full overflow-visible"
      fill="none"
      viewBox="0 0 240 210"
    >
      <defs>
        <radialGradient id="orbitGlow" cx="43%" cy="50%" r="42%">
          <stop offset="0%" stopColor="rgb(45 212 191)" stopOpacity="0.24" />
          <stop offset="100%" stopColor="rgb(45 212 191)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="104" cy="104" fill="url(#orbitGlow)" r="62" />
      <g className="orbital-rings">
        <circle cx="104" cy="104" r="22" />
        <circle cx="104" cy="104" r="44" />
        <circle cx="104" cy="104" r="72" />
        <circle cx="104" cy="104" r="98" />
      </g>
      <circle className="orbital-core" cx="104" cy="104" r="12" />
      <circle className="orbital-core-dot" cx="104" cy="104" r="3" />
      <g className="orbital-satellite orbital-satellite-one">
        <circle cx="104" cy="6" r="2.5" />
      </g>
      <g className="orbital-satellite orbital-satellite-two">
        <circle cx="176" cy="104" r="2" />
      </g>
      <g className="orbital-satellite orbital-satellite-three">
        <circle cx="104" cy="148" r="2.5" />
      </g>
      <g className="orbital-satellite orbital-satellite-four">
        <circle cx="32" cy="104" r="2" />
      </g>
      <path className="orbital-trace" d="M104 104 137 72" />
    </svg>
  );
}

export default function Home() {
  const navLink =
    "transition hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-4 focus:ring-offset-[#070b0d]";
  const footerLink =
    "inline-flex items-center gap-3 rounded-sm text-zinc-300 underline decoration-white/20 underline-offset-4 transition hover:text-white hover:decoration-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-4 focus:ring-offset-[#070b0d]";

  return (
    <main className="min-h-screen overflow-hidden bg-[#070b0d] text-zinc-100">
      <div className="site-grid pointer-events-none fixed inset-0" />
      <div className="site-glow pointer-events-none fixed inset-0" />
      <div className="noise-layer pointer-events-none fixed inset-0 opacity-[0.04]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-[1240px] flex-col px-5 sm:px-8 lg:px-11">
        <header className="flex flex-col gap-4 border-b border-white/14 py-5 sm:flex-row sm:items-center sm:justify-between">
          <a
            aria-label="SkillKraftz LLC home"
            className="font-mono text-sm font-semibold uppercase tracking-[0.24em] text-white"
            href="#top"
          >
            SkillKraftz LLC
          </a>
          <nav aria-label="Primary links">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-zinc-200 sm:justify-end sm:gap-x-8">
              <li>
                <TrackedLink
                  className={`${navLink} text-cyan-300`}
                  event="click_trifactoria"
                  href="https://www.trifactoria.com"
                >
                  TriFactoria
                </TrackedLink>
              </li>
              <li>
                <TrackedLink
                  className={navLink}
                  event="click_github"
                  href="https://github.com/trifactoria"
                >
                  GitHub
                </TrackedLink>
              </li>
              <li>
                <TrackedLink
                  className={navLink}
                  event="click_email"
                  href="mailto:support@skillkraftz.com"
                >
                  Contact
                </TrackedLink>
              </li>
            </ul>
          </nav>
        </header>

        <section
          id="top"
          className="grid min-h-[620px] items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14 lg:py-20"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
              technical identity / software + media
            </p>
            <h1 className="mt-7 text-[clamp(2.75rem,7vw,4.75rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-white">
              Software, systems, automation, and media under one roof.
            </h1>
            <div className="mt-8 h-px w-16 bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.75)]" />
            <p className="mt-8 max-w-xl text-base leading-8 text-zinc-200 sm:text-lg">
              SkillKraftz LLC is the operating identity behind applied software
              systems, developer tooling, automation workflows, digital media,
              and experimental technical work.
            </p>
            <p className="mt-6 max-w-md text-sm leading-7 text-zinc-500 sm:text-base">
              Built to keep the work coherent without forcing every project
              into the same box.
            </p>
          </div>

          <div className="w-full justify-self-end lg:max-w-[480px]">
            <TerminalPanel />
          </div>
        </section>

        <section className="grid gap-10 border-y border-white/14 py-14 sm:py-16 lg:grid-cols-[0.58fr_1fr] lg:items-center lg:py-20">
          <div>
            <SectionKicker>What it is</SectionKicker>
            <SystemPlaneGraphic />
          </div>
          <div>
            <h2 className="max-w-3xl text-[clamp(1.85rem,4vw,2.75rem)] font-semibold leading-[1.16] tracking-[-0.035em] text-white">
              A company layer for technical work that does not need to become a
              brand circus.
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-zinc-300">
              Some work becomes software. Some becomes infrastructure. Some
              becomes writing, media, experiments, or tools. SkillKraftz exists
              as the stable layer underneath those efforts.
            </p>
          </div>
        </section>

        <section className="grid gap-10 border-b border-white/14 py-14 sm:py-16 lg:grid-cols-[0.58fr_1fr] lg:items-center lg:py-20">
          <div>
            <SectionKicker>Our relationship</SectionKicker>
            <OrbitalGraphic />
          </div>
          <div>
            <h2 className="text-[clamp(1.85rem,4vw,2.75rem)] font-semibold leading-[1.16] tracking-[-0.035em] text-white">
              Public engineering lives elsewhere.
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-zinc-300">
              TriFactoria is where public repositories, experiments, and
              project pages are organized. SkillKraftz remains the company
              identity behind the work.
            </p>
            <TrackedLink
              className="mt-8 inline-flex min-h-11 items-center rounded-md border border-cyan-300/45 px-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200 transition hover:border-cyan-200 hover:bg-cyan-300/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-4 focus:ring-offset-[#070b0d]"
              event="click_trifactoria"
              href="https://www.trifactoria.com"
            >
              Visit TriFactoria -&gt;
            </TrackedLink>
          </div>
        </section>

        <footer
          id="contact"
          className="grid gap-10 py-12 sm:grid-cols-[1.1fr_0.9fr_0.7fr] sm:items-start"
        >
          <div>
            <p className="font-mono text-sm font-semibold uppercase tracking-[0.24em] text-white">
              SkillKraftz LLC
            </p>
            <p className="mt-5 text-sm leading-6 text-zinc-300">
              Software, systems, automation, and media.
            </p>
            <p className="mt-12 text-xs text-zinc-600">
              (c) 2026 SkillKraftz LLC. All rights reserved.
            </p>
          </div>

          <div>
            <SectionKicker>Contact</SectionKicker>
            <TrackedLink
              className={`${footerLink} mt-5 text-sm`}
              event="click_email"
              href="mailto:support@skillkraftz.com"
            >
              <span aria-hidden="true" className="text-cyan-300">
                []
              </span>
              support@skillkraftz.com
            </TrackedLink>
          </div>

          <div>
            <ul className="space-y-4 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <TrackedLink
                    className={footerLink}
                    event={link.event}
                    href={link.href}
                  >
                    <span aria-hidden="true" className="text-cyan-300">
                      o
                    </span>
                    {link.label}
                  </TrackedLink>
                </li>
              ))}
            </ul>
          </div>
        </footer>

        <div className="flex items-center justify-between gap-6 border-t border-white/10 py-5 font-mono text-xs text-zinc-600">
          <p>
            &gt; keep building. keep shipping. keep iterating.{" "}
            <span className="cursor-block" />
          </p>
          <div
            aria-hidden="true"
            className="dotted-matrix hidden h-8 w-72 opacity-35 sm:block"
          />
        </div>
      </div>
    </main>
  );
}
