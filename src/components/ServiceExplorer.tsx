import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Workflow,
  Code2,
  Globe,
  Cpu,
  BarChart3,
  TrendingUp,
  ArrowRight,
  Check,
  Layers,
} from "lucide-react";
import { RevealBlock, MagneticButton } from "@/components/MotionPrimitives";
import type { AllowedServiceOption } from "@/lib/firebase";

interface BusinessNeedOption {
  id: string;
  label: string;
  shortPrompt: string;
  icon: typeof Workflow;
  primaryService: AllowedServiceOption;
  defaultFocus: string;
  supportingServices: string[];
  summary: string;
  benefits: string[];
  deliverables: string[];
}

const BUSINESS_NEEDS: BusinessNeedOption[] = [
  {
    id: "automate-tasks",
    label: "Automating repetitive tasks",
    shortPrompt: "Reduce manual handoffs, triage, and routine operational work",
    icon: Workflow,
    primaryService: "AI Solutions & Automation",
    defaultFocus: "Intelligent business workflows & task automation",
    supportingServices: ["Software & Web Development", "Generative AI"],
    summary:
      "We map your repetitive workflows—such as lead intake, support routing, document triage, and internal updates—and build reliable AI-assisted pipelines with human review gates.",
    benefits: [
      "Reclaim team hours spent on copy-paste data entry and repetitive follow-ups",
      "Standardize response quality while keeping sensitive approvals under human oversight",
      "Connect cleanly to email, CRM, spreadsheets, and internal web tools via APIs",
    ],
    deliverables: [
      "Workflow audit and automation blueprint",
      "Production automation scripts, webhooks, or custom AI agents",
      "Error handling, logging, and operational handoff documentation",
    ],
  },
  {
    id: "custom-software",
    label: "Developing custom software",
    shortPrompt: "Build tailored business applications, portals, or backend APIs",
    icon: Code2,
    primaryService: "Software & Web Development",
    defaultFocus: "Custom full-stack web application or internal portal",
    supportingServices: ["AI Solutions & Automation", "Data Science & Analytics"],
    summary:
      "When off-the-shelf tools force awkward workarounds, we architect and ship clean, maintainable full-stack applications and backend services tailored directly to how your business operates.",
    benefits: [
      "Own a clean codebase built around your exact operational rules and user roles",
      "Consolidate fragmented spreadsheets and tools into one responsive web platform",
      "Prepare your software architecture for future AI modules and API integrations",
    ],
    deliverables: [
      "Technical architecture, data model, and UI specifications",
      "Responsive React/TypeScript frontend + structured backend & APIs",
      "Deployment pipeline, documentation, and maintenance roadmap",
    ],
  },
  {
    id: "professional-website",
    label: "Building a professional website",
    shortPrompt: "Launch a fast, credible, conversion-focused company website",
    icon: Globe,
    primaryService: "Software & Web Development",
    defaultFocus: "Responsive company website & conversion architecture",
    supportingServices: ["Digital Marketing", "AI Solutions & Automation"],
    summary:
      "We design and engineer fast, mobile-first websites with strong SEO fundamentals, structured metadata, and direct inquiry workflows built to turn international visitors into conversations.",
    benefits: [
      "Present your brand with architectural clarity rather than generic templates",
      "Improve technical SEO, crawlability, and page speed across desktop and mobile",
      "Capture and route qualified inquiries directly into your team inbox or database",
    ],
    deliverables: [
      "Custom responsive UI design and modern front-end implementation",
      "Technical SEO setup (structured data, metadata, sitemap, analytics)",
      "Working contact/inquiry workflows and production deployment",
    ],
  },
  {
    id: "integrate-ai",
    label: "Integrating AI into existing systems",
    shortPrompt: "Add RAG search, chatbots, or LLM workflows to current software",
    icon: Cpu,
    primaryService: "Generative AI",
    defaultFocus: "RAG knowledge assistant or LLM integration into existing apps",
    supportingServices: ["Software & Web Development", "AI Solutions & Automation"],
    summary:
      "Rather than replacing working software, we integrate focused AI capabilities—such as Retrieval-Augmented Generation (RAG), document Q&A, or intelligent classification—directly into your existing stack.",
    benefits: [
      "Ground AI responses in your verified internal documents to reduce hallucinations",
      "Expose AI features through clean REST APIs without disrupting active operations",
      "Maintain strict access boundaries and auditability over company knowledge",
    ],
    deliverables: [
      "Document ingestion, chunking, and retrieval architecture",
      "API-connected LLM service with prompt evaluation and guardrails",
      "Embedded UI widget or seamless integration into your existing app",
    ],
  },
  {
    id: "understand-data",
    label: "Understanding business data",
    shortPrompt: "Turn raw records into clear dashboards and predictive models",
    icon: BarChart3,
    primaryService: "Data Science & Analytics",
    defaultFocus: "Exploratory analysis, BI dashboards, or predictive modeling",
    supportingServices: ["Software & Web Development", "AI Solutions & Automation"],
    summary:
      "We audit raw operational, sales, or customer datasets to surface actionable patterns, build clear decision dashboards, and develop practical machine learning models when data supports them.",
    benefits: [
      "Replace manual spreadsheet reporting with repeatable analytical pipelines",
      "Identify bottlenecks, trends, and forecasting signals backed by real data",
      "Communicate findings clearly to both technical leads and business stakeholders",
    ],
    deliverables: [
      "Data quality review and exploratory data analysis report",
      "Interactive reporting views or automated analytical pipelines",
      "Evaluated predictive models with transparent assumptions",
    ],
  },
  {
    id: "digital-presence",
    label: "Growing their digital presence",
    shortPrompt: "Strengthen search visibility, social campaigns, and lead generation",
    icon: TrendingUp,
    primaryService: "Digital Marketing",
    defaultFocus: "SEO, content strategy, and lead generation campaigns",
    supportingServices: ["Software & Web Development", "Data Science & Analytics"],
    summary:
      "We pair structured SEO, content planning, and social media execution with performance analytics so your website and campaigns consistently attract the right business audience.",
    benefits: [
      "Align messaging across search, social channels, and landing pages",
      "Focus budget and content effort on measurable inquiry and visibility goals",
      "Iterate campaigns using clean analytics rather than guesswork",
    ],
    deliverables: [
      "Channel audit, SEO roadmap, and content calendar",
      "Campaign architecture for LinkedIn, Facebook, Instagram, and search",
      "Conversion tracking setup and ongoing performance reporting",
    ],
  },
];

interface ServiceExplorerProps {
  onSelectService?: (topic: AllowedServiceOption, focus?: string) => void;
}

export function ServiceExplorer({ onSelectService }: ServiceExplorerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(BUSINESS_NEEDS[0].id);

  const active =
    BUSINESS_NEEDS.find((item) => item.id === selectedId) ?? BUSINESS_NEEDS[0];
  const ActiveIcon = active.icon;

  const handleStartProject = () => {
    onSelectService?.(active.primaryService, active.defaultFocus);
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="explorer"
      className="py-16 sm:py-20 lg:py-24 border-b border-ivory-border scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <RevealBlock className="max-w-2xl space-y-4 mb-10 sm:mb-12">
          <p className="text-xs font-mono tracking-[0.14em] text-terracotta-dark font-medium">
            Interactive Service Explorer
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-ink text-balance">
            Match your business goal to the right technical solution.
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[62ch]">
            Select what your team is focusing on right now to see the recommended
            TRIQON AI service mix, practical benefits, and typical deliverables.
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left selector column */}
          <div
            role="tablist"
            aria-label="Select a business goal"
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5"
          >
            {BUSINESS_NEEDS.map((option) => {
              const Icon = option.icon;
              const isSelected = option.id === active.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`explorer-panel-${option.id}`}
                  id={`explorer-tab-${option.id}`}
                  onClick={() => setSelectedId(option.id)}
                  className={`w-full text-left rounded-xl border p-4 transition-all duration-200 flex items-start gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                    isSelected
                      ? "bg-forest text-ivory border-forest shadow-sm"
                      : "bg-ivory-light text-ink border-ivory-border hover:border-forest/45"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${
                      isSelected
                        ? "bg-ivory/12 border-ivory/25 text-ivory"
                        : "bg-ivory border-ivory-border text-forest"
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`font-display text-sm sm:text-base font-bold leading-snug ${
                        isSelected ? "text-ivory" : "text-ink"
                      }`}
                    >
                      {option.label}
                    </p>
                    <p
                      className={`text-xs mt-1 leading-relaxed ${
                        isSelected ? "text-ivory/80" : "text-ink-muted"
                      }`}
                    >
                      {option.shortPrompt}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right recommendation panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                role="tabpanel"
                id={`explorer-panel-${active.id}`}
                aria-labelledby={`explorer-tab-${active.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-ivory-border bg-ivory-light p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-ivory-border">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-ink-muted">
                      <span className="text-terracotta-dark font-medium">
                        Recommended Lead Service
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{active.primaryService}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                      {active.label}
                    </h3>
                  </div>
                  <div className="w-11 h-11 rounded-lg bg-forest/10 border border-forest/20 text-forest flex items-center justify-center shrink-0">
                    <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>

                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {active.summary}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                  <div className="rounded-xl border border-ivory-border bg-ivory p-5 space-y-3">
                    <p className="text-xs font-mono uppercase tracking-[0.12em] text-forest font-medium">
                      Key Business Benefits
                    </p>
                    <ul className="space-y-2.5">
                      {active.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-forest shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-ivory-border bg-ivory p-5 space-y-3">
                    <p className="text-xs font-mono uppercase tracking-[0.12em] text-terracotta-dark font-medium">
                      Typical Deliverables
                    </p>
                    <ul className="space-y-2.5">
                      {active.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary leading-relaxed"
                        >
                          <Layers
                            className="w-4 h-4 text-terracotta-dark shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 border-t border-ivory-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-ink-muted">
                    <span className="font-mono text-ink font-medium">
                      Supporting capabilities:
                    </span>{" "}
                    {active.supportingServices.join(" · ")}
                  </div>

                  <MagneticButton
                    type="button"
                    onClick={handleStartProject}
                    className="min-h-[44px] px-5 py-2.5 rounded-lg bg-forest text-ivory text-sm font-semibold hover:bg-forest-dark transition-colors inline-flex items-center justify-center gap-2 shrink-0"
                  >
                    Start This Project
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
