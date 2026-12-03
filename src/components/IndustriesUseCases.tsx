import {
  Stethoscope,
  Rocket,
  Briefcase,
  ShoppingBag,
  ArrowRight,
  Check,
} from "lucide-react";
import { RevealBlock, TiltCard3D } from "@/components/MotionPrimitives";
import type { AllowedServiceOption } from "@/lib/firebase";

interface IndustryUseCase {
  id: string;
  number: string;
  sector: string;
  icon: typeof Stethoscope;
  leadService: AllowedServiceOption;
  focusPrompt: string;
  summary: string;
  useCases: string[];
  spanClass: string;
}

const INDUSTRY_USE_CASES: IndustryUseCase[] = [
  {
    id: "healthcare-clinics",
    number: "01",
    sector: "Healthcare, Clinics & Patient Operations",
    icon: Stethoscope,
    leadService: "AI Solutions & Automation",
    focusPrompt: "Clinic scheduling, patient intake automation, and staff portals",
    summary:
      "Operational software and AI workflows designed to reduce front-desk congestion while keeping clinical staff in full control of decisions.",
    useCases: [
      "Automated appointment scheduling, reminders, and intake routing",
      "Internal clinic management dashboards and multi-role staff portals",
      "Structured document parsing for onboarding forms and operational summaries",
    ],
    spanClass: "lg:col-span-7",
  },
  {
    id: "startups-saas",
    number: "02",
    sector: "Startups & SaaS Product Teams",
    icon: Rocket,
    leadService: "Software & Web Development",
    focusPrompt: "MVP full-stack product engineering and embedded AI features",
    summary:
      "Direct engineering collaboration to take early-stage software concepts from architecture to production web apps with AI built in cleanly.",
    useCases: [
      "Full-stack React/TypeScript web applications and scalable backend APIs",
      "Embedded RAG search, AI copilots, and intelligent workflow features",
      "High-converting product websites with clean technical SEO foundations",
    ],
    spanClass: "lg:col-span-5",
  },
  {
    id: "professional-services",
    number: "03",
    sector: "Professional Services, Consulting & Agencies",
    icon: Briefcase,
    leadService: "Generative AI",
    focusPrompt: "Internal knowledge assistants and automated client onboarding",
    summary:
      "Knowledge retrieval and workflow automation systems that help distributed teams locate internal information faster and streamline client delivery.",
    useCases: [
      "Private RAG knowledge assistants grounded in SOPs, proposals, and briefs",
      "Automated inquiry qualification, CRM syncing, and follow-up drafts",
      "Executive reporting dashboards combining operational and campaign data",
    ],
    spanClass: "lg:col-span-5",
  },
  {
    id: "ecommerce-smbs",
    number: "04",
    sector: "E-Commerce & Growing Businesses",
    icon: ShoppingBag,
    leadService: "Digital Marketing",
    focusPrompt: "Storefront optimization, support automation, and growth analytics",
    summary:
      "Combining responsive web engineering, customer support automation, data analytics, and targeted digital marketing to support sustainable growth.",
    useCases: [
      "24/7 AI-assisted order status and FAQ routing with human escalation",
      "Customer cohort, demand trend, and inventory data analysis",
      "SEO, content strategy, and measurable multi-channel lead generation",
    ],
    spanClass: "lg:col-span-7",
  },
];

interface IndustriesUseCasesProps {
  onSelectService?: (topic: AllowedServiceOption, focus?: string) => void;
}

export function IndustriesUseCases({
  onSelectService,
}: IndustriesUseCasesProps) {
  const handleDiscuss = (topic: AllowedServiceOption, focus: string) => {
    onSelectService?.(topic, focus);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="industries"
      className="py-16 sm:py-20 lg:py-24 border-b border-ivory-border scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <RevealBlock className="max-w-2xl space-y-4 mb-10 sm:mb-14">
          <p className="text-xs font-mono tracking-[0.14em] text-terracotta-dark font-medium">
            Industries &amp; Business Use Cases
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-ink text-balance">
            Practical applications tailored to real operational environments.
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[64ch]">
            Whether you are an early-stage startup or an established business
            modernizing manual processes, our technical capabilities map to
            clear, grounded industry use cases.
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {INDUSTRY_USE_CASES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <RevealBlock
                key={item.id}
                delay={idx * 0.05}
                className={item.spanClass}
              >
                <TiltCard3D maxTilt={3.2}>
                  <article className="group h-full rounded-xl border border-ivory-border bg-ivory-light p-6 sm:p-7 flex flex-col justify-between hover:border-forest/45 transition-colors duration-200">
                    <div className="space-y-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="w-11 h-11 rounded-lg border border-forest/20 bg-forest/10 text-forest flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs text-ink-muted tabular-nums">
                          {item.number} · {item.leadService}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-display text-lg sm:text-xl font-bold text-ink">
                          {item.sector}
                        </h3>
                        <p className="text-sm text-ink-secondary leading-relaxed">
                          {item.summary}
                        </p>
                      </div>

                      <ul className="space-y-2.5 pt-4 border-t border-ivory-border">
                        {item.useCases.map((useCase) => (
                          <li
                            key={useCase}
                            className="flex items-start gap-2.5 text-sm text-ink"
                          >
                            <Check
                              className="w-4 h-4 text-forest shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{useCase}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-5 mt-6 border-t border-ivory-border">
                      <button
                        type="button"
                        onClick={() =>
                          handleDiscuss(item.leadService, item.focusPrompt)
                        }
                        className="min-h-[44px] sm:min-h-[36px] text-xs font-mono tracking-wide text-forest hover:text-terracotta-dark transition-colors inline-flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded"
                      >
                        Discuss Your Requirements
                        <ArrowRight
                          className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </article>
                </TiltCard3D>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
