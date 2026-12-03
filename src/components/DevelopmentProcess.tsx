import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  MessageSquare,
  FileSearch,
  Compass,
  Code2,
  ShieldCheck,
  Rocket,
  Check,
  ArrowRight,
} from "lucide-react";
import { RevealBlock, MagneticLink } from "@/components/MotionPrimitives";

interface ProcessStage {
  step: string;
  title: string;
  shortLabel: string;
  icon: typeof MessageSquare;
  summary: string;
  deliverables: string[];
  clientInvolvement: string;
  handoff: string;
}

const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "Discovery and consultation",
    shortLabel: "Discovery",
    icon: MessageSquare,
    summary:
      "We start with a direct founder-led conversation to understand your business goals, current tools, operational bottlenecks, and timeline.",
    deliverables: [
      "Problem statement and success criteria summary",
      "High-level assessment of AI, software, or marketing fit",
      "Transparent communication on realistic scope and feasibility",
    ],
    clientInvolvement:
      "One focused discovery call plus sharing examples of current workflows or target goals.",
    handoff: "Approved problem brief moves directly into technical requirements analysis.",
  },
  {
    step: "02",
    title: "Requirements analysis",
    shortLabel: "Requirements",
    icon: FileSearch,
    summary:
      "We document functional requirements, data sources, integration touchpoints, security constraints, and edge cases before writing code.",
    deliverables: [
      "Detailed feature, workflow, and integration specification",
      "Data readiness and third-party API audit",
      "Clear definition of MVP scope vs. future enhancements",
    ],
    clientInvolvement:
      "Reviewing the written scope checklist and confirming priority workflows or user roles.",
    handoff: "Signed-off requirements feed into architecture and milestone planning.",
  },
  {
    step: "03",
    title: "Strategy and planning",
    shortLabel: "Planning",
    icon: Compass,
    summary:
      "We choose the right technology stack, design the system architecture, and structure the engagement into clear, inspectable milestones.",
    deliverables: [
      "System architecture diagram and data flow blueprint",
      "UI wireframes or interaction plan for web/software projects",
      "Milestone schedule with clear review checkpoints",
    ],
    clientInvolvement:
      "Approving the technical blueprint, design direction, and milestone cadence.",
    handoff: "Validated plan initiates iterative design and engineering.",
  },
  {
    step: "04",
    title: "Design and development",
    shortLabel: "Development",
    icon: Code2,
    summary:
      "We build your AI workflows, custom software, web interface, or analytics pipelines iteratively with regular demos so you see real progress.",
    deliverables: [
      "Production-grade TypeScript, React, Python, or AI pipeline code",
      "Clean API integrations, database schemas, and responsive UI",
      "Staged preview builds for hands-on milestone feedback",
    ],
    clientInvolvement:
      "Testing milestone previews and giving direct feedback to the engineers building it.",
    handoff: "Feature-complete staging build enters structured testing and optimization.",
  },
  {
    step: "05",
    title: "Testing and optimization",
    shortLabel: "Testing",
    icon: ShieldCheck,
    summary:
      "We verify reliability across devices, validate AI prompt/retrieval quality, tighten security rules, and optimize load performance.",
    deliverables: [
      "End-to-end functional, responsive, and edge-case testing",
      "AI output accuracy checks and human-in-the-loop fallback validation",
      "Performance, accessibility, and technical SEO verification",
    ],
    clientInvolvement:
      "Final user acceptance review on staging before production release.",
    handoff: "Verified release candidate is cleared for production deployment.",
  },
  {
    step: "06",
    title: "Deployment and ongoing support",
    shortLabel: "Deployment",
    icon: Rocket,
    summary:
      "We deploy cleanly to production hosting, hand over clear documentation, and remain available for maintenance, iteration, and growth.",
    deliverables: [
      "Production launch, environment setup, and monitoring checks",
      "Admin walkthrough and operational documentation",
      "Optional ongoing maintenance, AI tuning, and growth support",
    ],
    clientInvolvement:
      "Launch verification and optional monthly check-ins as your team scales.",
    handoff: "Live production system backed by direct engineering support.",
  },
];

export function DevelopmentProcess() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STAGES[activeIndex];
  const CurrentIcon = current.icon;

  return (
    <section
      id="process"
      className="py-16 sm:py-20 lg:py-24 border-b border-ivory-border scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <RevealBlock className="max-w-2xl space-y-4 mb-10 sm:mb-12">
          <p className="text-xs font-mono tracking-[0.14em] text-terracotta-dark font-medium">
            Development Process
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-ink text-balance">
            Six disciplined stages from discovery to production support.
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[64ch]">
            Every AI system, custom web application, and digital campaign follows
            a transparent, milestone-driven process so you always know what is
            being built and why.
          </p>
        </RevealBlock>

        <div className="rounded-2xl border border-ivory-border bg-ivory-light p-5 sm:p-7 lg:p-8 space-y-7">
          {/* Interactive 6-Stage Connected Stepper */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-8 right-8 top-6 h-[2px] bg-ivory-border"
            >
              <motion.div
                className="h-full bg-forest origin-left"
                initial={false}
                animate={{
                  scaleX: activeIndex / (PROCESS_STAGES.length - 1),
                }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
              />
            </div>

            <div
              role="tablist"
              aria-label="TRIQON AI 6-stage development process"
              className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3"
            >
              {PROCESS_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const isActive = idx === activeIndex;
                const isCompleted = idx < activeIndex;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`process-panel-${stage.step}`}
                    id={`process-tab-${stage.step}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-xl border p-3.5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                      isActive
                        ? "bg-forest text-ivory border-forest shadow-sm"
                        : isCompleted
                          ? "bg-ivory text-ink border-forest/40 hover:border-forest"
                          : "bg-ivory text-ink border-ivory-border hover:border-forest/45"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <div
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${
                          isActive
                            ? "bg-ivory/15 border-ivory/25 text-ivory"
                            : isCompleted
                              ? "bg-forest/10 border-forest/25 text-forest"
                              : "bg-ivory-light border-ivory-border text-ink-secondary"
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isActive ? "text-ivory/80" : "text-ink-muted"
                        }`}
                      >
                        {stage.step}
                      </span>
                    </div>
                    <p
                      className={`font-display text-xs sm:text-sm font-bold leading-snug ${
                        isActive ? "text-ivory" : "text-ink"
                      }`}
                    >
                      {stage.shortLabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              role="tabpanel"
              id={`process-panel-${current.step}`}
              aria-labelledby={`process-tab-${current.step}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl border border-ivory-border bg-ivory p-5 sm:p-7 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-ivory-border">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-lg bg-forest/10 border border-forest/20 text-forest flex items-center justify-center shrink-0">
                    <CurrentIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-mono text-terracotta-dark font-medium">
                      Phase {current.step} of 06
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-ink">
                      {current.step}. {current.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => Math.max(0, prev - 1))
                    }
                    disabled={activeIndex === 0}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg border border-ivory-border bg-ivory-light text-xs font-mono text-ink-secondary hover:border-forest hover:text-forest transition-colors disabled:opacity-40"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        Math.min(PROCESS_STAGES.length - 1, prev + 1)
                      )
                    }
                    disabled={activeIndex === PROCESS_STAGES.length - 1}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg border border-forest/35 bg-forest/8 text-xs font-mono text-forest hover:bg-forest hover:text-ivory transition-colors disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[74ch]">
                {current.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                <div className="md:col-span-7 rounded-xl border border-ivory-border bg-ivory-light p-5 space-y-3">
                  <p className="text-xs font-mono uppercase tracking-[0.12em] text-forest font-medium">
                    Stage Deliverables
                  </p>
                  <ul className="space-y-2.5">
                    {current.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <Check
                          className="w-4 h-4 text-forest shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5 rounded-xl border border-ivory-border bg-ivory-light p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-xs font-mono uppercase tracking-[0.12em] text-terracotta-dark font-medium">
                      Your Involvement
                    </p>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {current.clientInvolvement}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-ivory-border space-y-1.5">
                    <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-ink-muted">
                      Stage Handoff
                    </p>
                    <p className="text-xs sm:text-sm text-ink leading-relaxed">
                      {current.handoff}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-ivory-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs font-mono text-ink-muted">
                  Direct communication with the founders at every checkpoint.
                </p>
                <MagneticLink
                  href="#contact"
                  className="min-h-[44px] px-5 py-2.5 rounded-lg bg-forest text-ivory text-xs sm:text-sm font-semibold hover:bg-forest-dark transition-colors inline-flex items-center justify-center gap-2 shrink-0"
                >
                  Book Your Discovery Call
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </MagneticLink>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
