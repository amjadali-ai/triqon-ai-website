import {
  Workflow,
  Code2,
  Sparkles,
  BarChart3,
  Megaphone,
  Check,
  ArrowRight,
  Compass,
} from "lucide-react";
import { useSiteContent } from "@/lib/contentLoader";
import { ServiceDepthVisual } from "@/components/ServiceDepthVisual";
import { RevealBlock, TiltCard3D } from "@/components/MotionPrimitives";

const ICON_MAP = {
  "ai-automation": Workflow,
  "software-dev": Code2,
  "generative-ai": Sparkles,
  "data-science": BarChart3,
  "digital-marketing": Megaphone,
};

const ACCENT_CLASSES = {
  forest: "bg-forest/10 text-forest border-forest/20",
  terracotta: "bg-terracotta/12 text-terracotta-dark border-terracotta/25",
  sage: "bg-sage/20 text-forest border-sage/35",
};

interface ServicesProps {
  onSelectTopic?: (topic: string, focus?: string) => void;
}

export function Services({ onSelectTopic }: ServicesProps) {
  const { services } = useSiteContent();

  const handleDiscuss = (topicLabel: string) => {
    onSelectTopic?.(topicLabel);
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      className="py-16 sm:py-20 lg:py-24 border-b border-ivory-border bg-ivory-light/60 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <RevealBlock className="max-w-2xl space-y-4">
            <p className="text-xs font-mono tracking-[0.14em] text-terracotta-dark font-medium">
              Services &amp; Core Capabilities
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-ink text-balance">
              Five integrated pillars built around AI automation and custom software.
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[64ch]">
              We lead with practical AI automation and full-stack software &amp; web
              development—supported by generative AI, data science, and digital
              marketing so every technical investment translates into measurable
              business capability.
            </p>
          </RevealBlock>

          <RevealBlock delay={0.08} className="shrink-0">
            <a
              href="#explorer"
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-ivory-border bg-ivory text-xs sm:text-sm font-medium text-forest hover:border-forest transition-colors"
            >
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              Not sure where to start? Try the Service Explorer
            </a>
          </RevealBlock>
        </div>

        {/* Asymmetric bento grid: Priority Pillars 01 & 02 occupy 6 columns each; Pillars 03–05 occupy 4 columns each */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {services.map((service, idx) => {
            const Icon =
              ICON_MAP[service.id as keyof typeof ICON_MAP] || Workflow;
            const isPriority = Boolean(service.priority);
            const colSpanClass = isPriority
              ? "lg:col-span-6"
              : "lg:col-span-4";

            return (
              <RevealBlock
                key={service.id}
                delay={idx * 0.05}
                className={colSpanClass}
              >
                <TiltCard3D maxTilt={isPriority ? 3.5 : 4.2}>
                  <article
                    className={`group h-full rounded-xl border p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200 ${
                      isPriority
                        ? "border-forest/30 bg-ivory hover:border-forest/60"
                        : "border-ivory-border bg-ivory hover:border-forest/45"
                    }`}
                  >
                    <div className="space-y-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-11 h-11 rounded-lg border flex items-center justify-center shrink-0 ${
                              ACCENT_CLASSES[service.accent]
                            }`}
                          >
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 text-xs font-mono text-ink-muted tabular-nums">
                              <span>{service.number}</span>
                              {isPriority && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-terracotta-dark font-medium">
                                    Core Focus
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <ServiceDepthVisual serviceId={service.id} />
                      </div>

                      <div className="space-y-2.5">
                        <h3 className="font-display text-lg sm:text-xl font-bold text-ink">
                          {service.title}
                        </h3>
                        <p className="text-sm text-ink-secondary leading-relaxed">
                          {service.summary}
                        </p>
                      </div>

                      <ul
                        className={`pt-4 border-t border-ivory-border grid gap-2.5 ${
                          isPriority ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
                        }`}
                      >
                        {service.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 text-sm text-ink"
                          >
                            <Check
                              className="w-4 h-4 text-forest shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>

                      {service.benefits && service.benefits.length > 0 && (
                        <div className="pt-4 border-t border-ivory-border space-y-2">
                          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-ink-muted">
                            Practical Business Value
                          </p>
                          <ul className="space-y-1.5">
                            {service.benefits.map((benefit) => (
                              <li
                                key={benefit}
                                className="text-xs sm:text-sm text-ink-secondary flex items-start gap-2 leading-relaxed"
                              >
                                <span
                                  className="text-terracotta-dark font-bold shrink-0"
                                  aria-hidden="true"
                                >
                                  –
                                </span>
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="pt-5 mt-6 border-t border-ivory-border flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => handleDiscuss(service.topicLabel)}
                        className="min-h-[44px] sm:min-h-[38px] text-xs font-mono tracking-wide text-forest hover:text-terracotta-dark transition-colors inline-flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded"
                      >
                        Request {service.title}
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
