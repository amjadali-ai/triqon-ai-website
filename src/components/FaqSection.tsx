import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { RevealBlock, MagneticLink } from "@/components/MotionPrimitives";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "how-to-start",
    question: "How do we start a project with TRIQON AI?",
    answer:
      "Start by submitting a brief through the Project Inquiry form below or messaging a founder directly on email or WhatsApp. We review your requirements, schedule a short discovery consultation, and reply with a clear scope, recommended technical approach, and realistic milestone plan.",
  },
  {
    id: "combined-services",
    question:
      "Can you combine AI automation with custom software or website development?",
    answer:
      "Yes—that is one of our core strengths. Many projects require both clean web or backend software and embedded AI capabilities, such as automated intake workflows, internal dashboards, or RAG-powered knowledge search. Building them together ensures clean API integration and easier long-term maintenance.",
  },
  {
    id: "international-clients",
    question: "Do you work with startups and international clients remotely?",
    answer:
      "Yes. We collaborate remotely with businesses, startups, and international teams using structured milestones, async written updates, Git-based previews, and scheduled video check-ins tailored to your time zone.",
  },
  {
    id: "data-privacy-oversight",
    question:
      "How do you handle business data privacy and reliability in AI workflows?",
    answer:
      "We design AI systems with clear boundaries: grounded retrieval over approved documents, strict validation before external API actions, minimal data exposure, and human-in-the-loop review gates wherever accuracy or compliance matters most.",
  },
  {
    id: "timelines-budgets",
    question: "How are project timelines and budgets structured?",
    answer:
      "Because every automation workflow, web application, or marketing engagement has different scope, we scope projects into transparent phases—starting with a focused MVP or pilot milestone where appropriate—so you can validate real progress before expanding.",
  },
  {
    id: "ongoing-support",
    question: "Do you provide post-launch maintenance and optimization?",
    answer:
      "Yes. After deployment we provide documentation and clean handoff, and we also offer ongoing software maintenance, AI prompt and retrieval tuning, analytics reviews, and feature iteration as your business grows.",
  },
];

export function FaqSection() {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-20 lg:py-24 border-b border-ivory-border scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <RevealBlock className="lg:col-span-4 space-y-4 lg:sticky lg:top-24 min-w-0">
            <p className="text-xs font-mono tracking-[0.14em] text-terracotta-dark font-medium">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-ink text-balance">
              Straight answers before we build together.
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[46ch]">
              Everything you need to know about how TRIQON AI scopes projects,
              combines AI with custom software, and collaborates with your team.
            </p>
            <div className="pt-2">
              <MagneticLink
                href="#contact"
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-forest/35 bg-ivory-light text-xs sm:text-sm font-semibold text-forest hover:bg-forest hover:text-ivory transition-colors"
              >
                Ask a Specific Question
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </MagneticLink>
            </div>
          </RevealBlock>

          <div className="lg:col-span-8 divide-y divide-ivory-border border-y border-ivory-border min-w-0">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-1">
                  <h3>
                    <button
                      type="button"
                      id={`faq-trigger-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => toggleItem(item.id)}
                      className="w-full py-5 text-left flex items-center justify-between gap-4 group focus:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-lg"
                    >
                      <span className="font-display text-base sm:text-lg font-bold text-ink group-hover:text-forest transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-ink-muted group-hover:text-forest shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-forest" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${item.id}`}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { opacity: 0, height: 0 }
                        }
                        animate={{ opacity: 1, height: "auto" }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { opacity: 0, height: 0 }
                        }
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-6 text-sm sm:text-base text-ink-secondary leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
