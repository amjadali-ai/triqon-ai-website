import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Inbox,
  Database,
  BrainCircuit,
  Zap,
  UserCheck,
  Play,
  Pause,
  ArrowRight,
  Info,
} from "lucide-react";
import { RevealBlock, MagneticButton } from "@/components/MotionPrimitives";
import type { AllowedServiceOption } from "@/lib/firebase";

interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  shortTitle: string;
  icon: typeof Inbox;
  accent: "forest" | "sage" | "terracotta";
  summary: string;
  sampleInput: string;
  processingStep: string;
  sampleOutput: string;
  businessValue: string;
}

const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: "inquiry",
    step: "01",
    title: "Customer Inquiry",
    shortTitle: "Inquiry",
    icon: Inbox,
    accent: "forest",
    summary:
      "An incoming request arrives via website form, support inbox, or messaging channel without waiting for manual sorting.",
    sampleInput:
      '"Hi, we run a 14-person logistics desk and spend hours matching emailed PDF invoices against spreadsheet entries."',
    processingStep:
      "Webhook receives payload, validates required fields, strips duplicates, and assigns a trace reference ID.",
    sampleOutput:
      "Normalized event packet: { source: 'web_form', channel: 'b2b_ops', priority: 'standard' }",
    businessValue:
      "Captures every inquiry immediately across time zones with zero missed messages.",
  },
  {
    id: "processing",
    step: "02",
    title: "Data Processing",
    shortTitle: "Processing",
    icon: Database,
    accent: "sage",
    summary:
      "Unstructured text and attachments are parsed, cleaned, and enriched with relevant company context before AI reasoning runs.",
    sampleInput:
      "Raw message text + operational metadata (sender domain, service category, attached document fields).",
    processingStep:
      "Schema extraction cleans formatting, redacts sensitive tokens where required, and pulls matching SOP/knowledge chunks.",
    sampleOutput:
      "Structured record: { domain: 'invoice_reconciliation', tools: ['email', 'PDF', 'spreadsheets'], contextDocs: 3 }",
    businessValue:
      "Ensures downstream AI works on clean, bounded facts rather than noisy raw inputs.",
  },
  {
    id: "analysis",
    step: "03",
    title: "AI Analysis",
    shortTitle: "AI Analysis",
    icon: BrainCircuit,
    accent: "terracotta",
    summary:
      "A domain-constrained AI model classifies intent, evaluates complexity, and drafts a grounded recommendation or response.",
    sampleInput:
      "Structured inquiry + retrieved architecture guidelines and scope templates.",
    processingStep:
      "Prompt-evaluated LLM scores intent confidence, maps candidate automation components, and drafts a structured brief.",
    sampleOutput:
      "Recommendation: OCR + validation API + exception queue · Confidence: High · Draft response prepared.",
    businessValue:
      "Cuts initial triage and discovery prep from hours of manual reading to seconds.",
  },
  {
    id: "action",
    step: "04",
    title: "Automated Action",
    shortTitle: "Auto Action",
    icon: Zap,
    accent: "forest",
    summary:
      "Approved deterministic actions execute automatically across connected tools—logging records, scheduling, or routing tasks.",
    sampleInput:
      "Validated analysis output + business routing rules for standard vs. edge-case inquiries.",
    processingStep:
      "API connectors create a structured ticket, log the summary in the database, and notify the assigned specialist.",
    sampleOutput:
      "Actions completed: Inquiry stored · Brief queued for engineering lead · Acknowledgment email staged.",
    businessValue:
      "Eliminates repetitive copy-pasting across email, CRM, and project tracking software.",
  },
  {
    id: "review",
    step: "05",
    title: "Human Review",
    shortTitle: "Human Review",
    icon: UserCheck,
    accent: "terracotta",
    summary:
      "Key decisions, quotes, and client communications pass through a transparent human approval step before final release.",
    sampleInput:
      "Staged client reply, extracted requirements summary, and flagged edge cases.",
    processingStep:
      "Specialist reviews the concise summary, adjusts scope nuances in seconds, and approves or edits the outgoing message.",
    sampleOutput:
      "Human-approved response sent · Audit log preserved · Feedback stored to refine routing rules.",
    businessValue:
      "Combines automation speed with human accountability, accuracy, and trust.",
  },
];

interface AutomationWorkflowDemoProps {
  onSelectService?: (topic: AllowedServiceOption, focus?: string) => void;
}

export function AutomationWorkflowDemo({
  onSelectService,
}: AutomationWorkflowDemoProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Auto-start playback only when reduced motion is not preferred
  useEffect(() => {
    if (!prefersReducedMotion) {
      setIsPlaying(true);
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WORKFLOW_STAGES.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPlaying, prefersReducedMotion]);

  const activeStage = WORKFLOW_STAGES[activeIndex];
  const ActiveIcon = activeStage.icon;

  const handleSelectStage = (index: number) => {
    setActiveIndex(index);
    setIsPlaying(false);
  };

  const handleBuildWorkflow = () => {
    onSelectService?.(
      "AI Solutions & Automation",
      "Custom end-to-end AI workflow with human-in-the-loop review"
    );
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="automation-demo"
      className="py-16 sm:py-20 lg:py-24 border-b border-ivory-border bg-ivory-light/70 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <RevealBlock className="max-w-2xl space-y-4">
            <p className="text-xs font-mono tracking-[0.14em] text-terracotta-dark font-medium">
              Interactive AI Automation Demonstration
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-ink text-balance">
              See how an intelligent business workflow moves from inquiry to action.
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[64ch]">
              Click any stage below to inspect how TRIQON AI structures intake,
              data processing, grounded AI analysis, API execution, and human
              oversight in a real operational pipeline.
            </p>
          </RevealBlock>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              disabled={Boolean(prefersReducedMotion)}
              className="min-h-[44px] sm:min-h-[38px] px-3.5 py-2 rounded-lg border border-ivory-border bg-ivory text-xs font-mono text-forest hover:border-forest transition-colors inline-flex items-center gap-2 disabled:opacity-50"
            >
              {isPlaying && !prefersReducedMotion ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  Pause Walkthrough
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  Auto-Step Demo
                </>
              )}
            </button>
          </div>
        </div>

        {/* Explicit Illustrative Disclaimer */}
        <div className="mb-8 py-3 px-4 rounded-lg border border-sage/35 bg-sage-tint/55 flex items-start gap-3">
          <Info
            className="w-4 h-4 text-forest shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
            <strong className="text-ink font-semibold">
              Illustrative Demonstration:
            </strong>{" "}
            This interactive workflow simulates a typical AI automation
            architecture to illustrate how our systems operate—it is a conceptual
            sample, not a specific client case study or live production telemetry.
          </p>
        </div>

        {/* Interactive 3D-layered 5-stage pipeline */}
        <div className="rounded-2xl border border-ivory-border bg-ivory p-5 sm:p-7 lg:p-8 space-y-8">
          <div className="relative">
            {/* Desktop connecting SVG rail behind cards */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-10 right-10 top-[52px] h-8 pointer-events-none"
            >
              <svg
                viewBox="0 0 1000 32"
                preserveAspectRatio="none"
                className="w-full h-full overflow-visible"
              >
                <line
                  x1="0"
                  y1="16"
                  x2="1000"
                  y2="16"
                  stroke="#E3DEC9"
                  strokeWidth="2.5"
                />
                <motion.line
                  x1="0"
                  y1="16"
                  y2="16"
                  stroke="#2D483F"
                  strokeWidth="2.5"
                  initial={false}
                  animate={{
                    x2: (activeIndex / (WORKFLOW_STAGES.length - 1)) * 1000,
                  }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
                />
                {!prefersReducedMotion && (
                  <motion.circle
                    cy="16"
                    r="5"
                    fill="#B86449"
                    initial={false}
                    animate={{
                      cx: (activeIndex / (WORKFLOW_STAGES.length - 1)) * 1000,
                    }}
                    transition={{ type: "spring", stiffness: 160, damping: 24 }}
                  />
                )}
              </svg>
            </div>

            <div
              role="tablist"
              aria-label="AI automation workflow stages"
              className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4"
            >
              {WORKFLOW_STAGES.map((stage, index) => {
                const Icon = stage.icon;
                const isActive = index === activeIndex;
                const isPassed = index < activeIndex;

                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`workflow-panel-${stage.id}`}
                    id={`workflow-tab-${stage.id}`}
                    onClick={() => handleSelectStage(index)}
                    style={{
                      transform:
                        isActive && !prefersReducedMotion
                          ? "translateY(-4px)"
                          : undefined,
                    }}
                    className={`group text-left rounded-xl border p-4 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                      isActive
                        ? "bg-forest text-ivory border-forest shadow-lg shadow-forest/15"
                        : isPassed
                          ? "bg-ivory-light text-ink border-forest/40 hover:border-forest"
                          : "bg-ivory-light text-ink border-ivory-border hover:border-forest/45"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div
                        className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${
                          isActive
                            ? "bg-ivory/15 border-ivory/25 text-ivory"
                            : isPassed
                              ? "bg-forest/10 border-forest/25 text-forest"
                              : "bg-ivory border-ivory-border text-ink-secondary group-hover:text-forest"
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
                      className={`font-display text-sm font-bold leading-snug ${
                        isActive ? "text-ivory" : "text-ink"
                      }`}
                    >
                      {stage.title}
                    </p>
                    <p
                      className={`text-[11px] font-mono mt-1.5 ${
                        isActive
                          ? "text-ivory/80"
                          : isPassed
                            ? "text-forest"
                            : "text-ink-muted"
                      }`}
                    >
                      {isActive
                        ? "Inspecting Stage"
                        : isPassed
                          ? "Completed Step"
                          : "Select to Inspect"}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Stage Inspector Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              role="tabpanel"
              id={`workflow-panel-${activeStage.id}`}
              aria-labelledby={`workflow-tab-${activeStage.id}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl border border-ivory-border bg-ivory-light p-5 sm:p-7 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-ivory-border">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-lg bg-terracotta/12 border border-terracotta/25 text-terracotta-dark flex items-center justify-center shrink-0">
                    <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-mono text-terracotta-dark font-medium">
                      Stage {activeStage.step} of 05 · Illustrative Signal Flow
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-ink">
                      {activeStage.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectStage(
                        (activeIndex - 1 + WORKFLOW_STAGES.length) %
                          WORKFLOW_STAGES.length
                      )
                    }
                    className="min-h-[38px] px-3 py-1.5 rounded-lg border border-ivory-border bg-ivory text-xs font-mono text-ink-secondary hover:border-forest hover:text-forest transition-colors"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectStage(
                        (activeIndex + 1) % WORKFLOW_STAGES.length
                      )
                    }
                    className="min-h-[38px] px-3 py-1.5 rounded-lg border border-forest/35 bg-forest/8 text-xs font-mono text-forest hover:bg-forest hover:text-ivory transition-colors"
                  >
                    Next Stage
                  </button>
                </div>
              </div>

              <p className="text-sm text-ink-secondary leading-relaxed max-w-[78ch]">
                {activeStage.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-lg border border-ivory-border bg-ivory p-4 space-y-2">
                  <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-ink-muted">
                    01 · Sample Input
                  </p>
                  <p className="text-xs sm:text-sm text-ink leading-relaxed font-mono">
                    {activeStage.sampleInput}
                  </p>
                </div>

                <div className="rounded-lg border border-ivory-border bg-ivory p-4 space-y-2">
                  <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-forest">
                    02 · Automated Processing
                  </p>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {activeStage.processingStep}
                  </p>
                </div>

                <div className="rounded-lg border border-ivory-border bg-ivory p-4 space-y-2">
                  <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-terracotta-dark">
                    03 · Structured Output
                  </p>
                  <p className="text-xs sm:text-sm text-ink leading-relaxed font-mono">
                    {activeStage.sampleOutput}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-ivory-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-ink-secondary">
                  <strong className="text-ink font-semibold">
                    Operational Value:
                  </strong>{" "}
                  {activeStage.businessValue}
                </p>

                <MagneticButton
                  type="button"
                  onClick={handleBuildWorkflow}
                  className="min-h-[44px] px-4 py-2.5 rounded-lg bg-forest text-ivory text-xs sm:text-sm font-semibold hover:bg-forest-dark transition-colors inline-flex items-center justify-center gap-2 shrink-0"
                >
                  Design a Workflow for Your Team
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </MagneticButton>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
