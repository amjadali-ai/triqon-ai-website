import { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Mail } from "lucide-react";
import { useSiteContent } from "@/lib/contentLoader";
import { TriqonPrism3D } from "@/components/TriqonPrism3D";
import { MagneticLink } from "@/components/MotionPrimitives";

const HeroScene3D = lazy(() => import("@/components/HeroScene3D"));

export function Hero() {
  const { hero, company } = useSiteContent();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-ivory-border editorial-grid scroll-mt-20"
    >
      {/* Subtle architectural gradient wash derived strictly from existing ivory/sage/terracotta tokens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-sage-tint/50 blur-3xl opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[360px] h-[360px] rounded-full bg-terracotta-tint/45 blur-3xl opacity-60"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center space-y-5 sm:space-y-6 min-w-0"
          >
            <div className="flex items-center gap-3">
              <img
                src="/images/triqon-emblem.png"
                alt="TRIQON AI brand emblem"
                width={28}
                height={28}
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-7 h-7 object-contain shrink-0"
              />
              <p className="text-xs font-mono tracking-[0.12em] text-terracotta-dark font-medium">
                {hero.eyebrow}
              </p>
            </div>

            <h1 className="font-display text-[2.15rem] sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight text-ink leading-[1.07] text-balance">
              {hero.headlinePrefix}{" "}
              <span className="text-forest">{hero.headlineAccent}</span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-ink-secondary leading-relaxed max-w-[60ch]">
              {hero.lead}
            </p>

            <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-[58ch]">
              {hero.sublead}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 pt-2">
              <MagneticLink
                href="#contact"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-forest text-ivory text-sm font-semibold hover:bg-forest-dark transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                {hero.primaryCta}
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </MagneticLink>
              <MagneticLink
                href="#services"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-ink/20 bg-ivory-light text-ink text-sm font-semibold hover:border-forest hover:text-forest transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                <Compass className="w-4 h-4 text-forest shrink-0" aria-hidden="true" />
                {hero.secondaryCta}
              </MagneticLink>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-ink-muted">
              <a
                href={`mailto:${company.email}`}
                className="inline-flex items-center gap-1.5 font-mono text-forest hover:text-terracotta-dark underline underline-offset-4 transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {company.email}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="#automation-demo"
                className="font-medium text-ink-secondary hover:text-forest transition-colors underline underline-offset-4"
              >
                Try the Interactive AI Workflow Demo
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <Suspense fallback={<TriqonPrism3D />}>
              <HeroScene3D />
            </Suspense>
          </motion.div>
        </div>

        <div className="mt-10 sm:mt-14 pt-7 sm:pt-8 border-t border-ivory-border grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-8">
          {hero.highlights.map((item) => (
            <div key={item.label} className="space-y-1.5 min-w-0">
              <p className="text-xs font-mono text-terracotta-dark font-medium tabular-nums">
                {item.label}
              </p>
              <p className="text-sm font-semibold text-ink leading-snug">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
