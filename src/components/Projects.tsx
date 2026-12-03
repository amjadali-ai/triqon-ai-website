import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ExternalLink,
  GitBranch,
  Info,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useSiteContent } from "@/lib/contentLoader";
import { RevealBlock, TiltCard3D } from "@/components/MotionPrimitives";

type FilterType = "all" | "professional" | "opensource";

function ProjectArchitecturePreview({
  type,
}: {
  type?: "voice-ai" | "saas-portal" | "rag-engine" | "ai-mentor" | "web-platform";
}) {
  if (type === "voice-ai") {
    return (
      <svg
        viewBox="0 0 320 92"
        className="w-full h-20 rounded-lg border border-ivory-border bg-ivory"
        fill="none"
        aria-hidden="true"
      >
        <rect width="320" height="92" fill="#F5F2E9" />
        {/* Audio signal bars */}
        {[24, 34, 44, 54, 64].map((x, idx) => {
          const h = [16, 30, 44, 26, 18][idx];
          return (
            <rect
              key={x}
              x={x}
              y={46 - h / 2}
              width="5"
              height={h}
              rx="2.5"
              fill={idx === 2 ? "#B86449" : "#2D483F"}
              fillOpacity={idx === 2 ? 0.9 : 0.65}
            />
          );
        })}
        <path
          d="M78 46 H122"
          stroke="#6D7D69"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <rect
          x="124"
          y="24"
          width="74"
          height="44"
          rx="8"
          fill="#FAF8F3"
          stroke="#2D483F"
          strokeWidth="1.3"
        />
        <text
          x="161"
          y="43"
          textAnchor="middle"
          fill="#2D483F"
          fontSize="9"
          fontFamily="monospace"
          fontWeight="600"
        >
          VOICE AI
        </text>
        <text
          x="161"
          y="56"
          textAnchor="middle"
          fill="#60645B"
          fontSize="7.5"
          fontFamily="monospace"
        >
          NLP · ASR
        </text>
        <path d="M198 46 H232" stroke="#B86449" strokeWidth="1.5" />
        <rect
          x="234"
          y="20"
          width="66"
          height="22"
          rx="5"
          fill="#EBF0E8"
          stroke="#2D483F"
          strokeOpacity="0.4"
        />
        <text
          x="267"
          y="34"
          textAnchor="middle"
          fill="#2D483F"
          fontSize="8"
          fontFamily="monospace"
        >
          CALENDAR
        </text>
        <rect
          x="234"
          y="50"
          width="66"
          height="22"
          rx="5"
          fill="#F7EAE5"
          stroke="#B86449"
          strokeOpacity="0.5"
        />
        <text
          x="267"
          y="64"
          textAnchor="middle"
          fill="#9A4D34"
          fontSize="8"
          fontFamily="monospace"
        >
          BOOKING
        </text>
      </svg>
    );
  }

  if (type === "saas-portal") {
    return (
      <svg
        viewBox="0 0 320 92"
        className="w-full h-20 rounded-lg border border-ivory-border bg-ivory"
        fill="none"
        aria-hidden="true"
      >
        <rect width="320" height="92" fill="#F5F2E9" />
        {/* Window frame */}
        <rect
          x="22"
          y="14"
          width="276"
          height="64"
          rx="7"
          fill="#FAF8F3"
          stroke="#2D483F"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <line
          x1="22"
          y1="29"
          x2="298"
          y2="29"
          stroke="#E3DEC9"
          strokeWidth="1"
        />
        <circle cx="34" cy="21.5" r="2.5" fill="#B86449" />
        <circle cx="43" cy="21.5" r="2.5" fill="#6D7D69" />
        <circle cx="52" cy="21.5" r="2.5" fill="#2D483F" />
        {/* Sidebar + Multi-tenant panels */}
        <rect x="30" y="36" width="46" height="34" rx="4" fill="#EBF0E8" />
        <rect x="84" y="36" width="96" height="34" rx="4" fill="#F5F2E9" stroke="#E3DEC9" />
        <rect x="92" y="44" width="42" height="5" rx="2" fill="#2D483F" fillOpacity="0.7" />
        <rect x="92" y="54" width="76" height="4" rx="2" fill="#6D7D69" fillOpacity="0.45" />
        <rect x="188" y="36" width="100" height="34" rx="4" fill="#F7EAE5" stroke="#B86449" strokeOpacity="0.4" />
        <text
          x="238"
          y="56"
          textAnchor="middle"
          fill="#9A4D34"
          fontSize="8.5"
          fontFamily="monospace"
          fontWeight="600"
        >
          TENANT OPS
        </text>
      </svg>
    );
  }

  if (type === "rag-engine") {
    return (
      <svg
        viewBox="0 0 320 92"
        className="w-full h-20 rounded-lg border border-ivory-border bg-ivory"
        fill="none"
        aria-hidden="true"
      >
        <rect width="320" height="92" fill="#F5F2E9" />
        {/* Documents stack */}
        <rect x="24" y="22" width="54" height="48" rx="6" fill="#FAF8F3" stroke="#2D483F" strokeOpacity="0.5" />
        <line x1="34" y1="36" x2="68" y2="36" stroke="#2D483F" strokeOpacity="0.5" strokeWidth="1.5" />
        <line x1="34" y1="45" x2="62" y2="45" stroke="#6D7D69" strokeWidth="1.5" />
        <line x1="34" y1="54" x2="66" y2="54" stroke="#6D7D69" strokeWidth="1.5" />
        <path d="M78 46 H118" stroke="#2D483F" strokeWidth="1.4" strokeDasharray="3 3" />
        {/* Vector retrieval hexagon/prism */}
        <polygon
          points="160,18 194,32 194,60 160,74 126,60 126,32"
          fill="#EBF0E8"
          stroke="#2D483F"
          strokeWidth="1.3"
        />
        <text
          x="160"
          y="44"
          textAnchor="middle"
          fill="#2D483F"
          fontSize="8.5"
          fontFamily="monospace"
          fontWeight="600"
        >
          VECTOR
        </text>
        <text
          x="160"
          y="56"
          textAnchor="middle"
          fill="#60645B"
          fontSize="7.5"
          fontFamily="monospace"
        >
          RAG INDEX
        </text>
        <path d="M194 46 H228" stroke="#B86449" strokeWidth="1.5" />
        <rect x="230" y="24" width="68" height="44" rx="7" fill="#F7EAE5" stroke="#B86449" strokeWidth="1.2" />
        <text
          x="264"
          y="43"
          textAnchor="middle"
          fill="#9A4D34"
          fontSize="8.5"
          fontFamily="monospace"
          fontWeight="600"
        >
          GROUNDED
        </text>
        <text
          x="264"
          y="55"
          textAnchor="middle"
          fill="#9A4D34"
          fontSize="7.5"
          fontFamily="monospace"
        >
          ANSWER
        </text>
      </svg>
    );
  }

  if (type === "ai-mentor") {
    return (
      <svg
        viewBox="0 0 320 84"
        className="w-full h-18 rounded-lg border border-ivory-border bg-ivory"
        fill="none"
        aria-hidden="true"
      >
        <rect width="320" height="84" fill="#F5F2E9" />
        <circle cx="58" cy="42" r="20" fill="#EBF0E8" stroke="#2D483F" strokeWidth="1.2" />
        <circle cx="58" cy="42" r="6" fill="#B86449" />
        <path d="M78 42 H122" stroke="#6D7D69" strokeWidth="1.4" strokeDasharray="3 3" />
        <rect x="124" y="20" width="170" height="44" rx="7" fill="#FAF8F3" stroke="#2D483F" strokeOpacity="0.45" />
        <text x="140" y="39" fill="#2D483F" fontSize="8.5" fontFamily="monospace" fontWeight="600">
          GUIDED LEARNING ASSISTANT
        </text>
        <text x="140" y="53" fill="#60645B" fontSize="7.5" fontFamily="monospace">
          Python · Open Source · Interactive Q&amp;A
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 84"
      className="w-full h-18 rounded-lg border border-ivory-border bg-ivory"
      fill="none"
      aria-hidden="true"
    >
      <rect width="320" height="84" fill="#F5F2E9" />
      <polygon
        points="62,20 96,34 62,48 28,34"
        fill="#2D483F"
        fillOpacity="0.14"
        stroke="#2D483F"
        strokeWidth="1.2"
      />
      <polygon
        points="62,36 96,50 62,64 28,50"
        fill="#F7EAE5"
        stroke="#B86449"
        strokeWidth="1.1"
      />
      <path d="M98 42 H126" stroke="#6D7D69" strokeWidth="1.4" strokeDasharray="3 3" />
      <rect x="128" y="20" width="166" height="44" rx="7" fill="#FAF8F3" stroke="#2D483F" strokeOpacity="0.45" />
      <text x="142" y="39" fill="#2D483F" fontSize="8.5" fontFamily="monospace" fontWeight="600">
        REACT · TYPESCRIPT · THREE.JS
      </text>
      <text x="142" y="53" fill="#60645B" fontSize="7.5" fontFamily="monospace">
        Cloudflare Pages · Firestore · SEO
      </text>
    </svg>
  );
}

export function Projects() {
  const { professionalProjects, githubRepositories } = useSiteContent();
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<FilterType>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const showProfessional = filter === "all" || filter === "professional";
  const showOpenSource = filter === "all" || filter === "opensource";

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 lg:py-24 border-b border-ivory-border bg-ivory-light/50 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <RevealBlock className="max-w-2xl space-y-4">
            <p className="text-xs font-mono tracking-[0.14em] text-terracotta-dark font-medium">
              Projects &amp; Technical Portfolio
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-ink text-balance">
              Production engineering experience and open-source builds.
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[64ch]">
              Explore architectural breakdowns of production AI systems from
              Faizan Haider&apos;s prior individual work alongside open-source
              repositories from Amjad Ali&apos;s GitHub—presented with strict
              ownership and attribution.
            </p>
          </RevealBlock>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap sm:inline-flex p-1 rounded-lg border border-ivory-border bg-ivory self-start gap-1 w-full sm:w-auto"
          >
            {(
              [
                { id: "all", label: "All Work" },
                { id: "professional", label: "Prior Individual Work" },
                { id: "opensource", label: "Open Source & Internal" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`flex-1 sm:flex-none min-h-[44px] sm:min-h-[38px] px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                  filter === tab.id
                    ? "bg-forest text-ivory"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8 sm:mb-10 py-3.5 px-4 rounded-lg border border-sage/35 bg-sage-tint/55 flex items-start gap-3">
          <Info
            className="w-4 h-4 text-forest shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
            <strong className="text-ink font-semibold">Attribution Note:</strong>{" "}
            TRIQON AI is a newly founded company. The production systems below
            represent{" "}
            <strong className="text-ink">
              Faizan Haider&apos;s individual professional experience
            </strong>{" "}
            (not client deliveries by TRIQON AI), while the GitHub repositories
            below represent{" "}
            <strong className="text-ink">Amjad Ali&apos;s open-source builds</strong>{" "}
            (including this official website).
          </p>
        </div>

        {showProfessional && (
          <div className="mb-12 sm:mb-14">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
              <h3 className="font-display text-lg font-bold text-ink">
                Production Systems · Prior Individual Experience
              </h3>
              <span className="text-xs font-mono text-ink-muted">
                Faizan Haider · Individual Track Record
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {professionalProjects.map((project, idx) => {
                const isExpanded = Boolean(expandedIds[project.id]);
                return (
                  <RevealBlock key={project.id} delay={idx * 0.05}>
                    <TiltCard3D maxTilt={3.5}>
                      <article className="h-full rounded-xl border border-ivory-border bg-ivory p-6 sm:p-7 flex flex-col justify-between hover:border-forest/45 transition-colors duration-200 min-w-0">
                        <div className="space-y-4">
                          <ProjectArchitecturePreview type={project.previewType} />

                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted font-mono">
                            <span className="text-terracotta-dark font-medium">
                              {project.attribution}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{project.organization}</span>
                          </div>

                          <div className="space-y-2">
                            <h4 className="font-display text-xl font-bold text-ink">
                              {project.title}
                            </h4>
                            <p className="text-sm text-ink-secondary leading-relaxed">
                              {project.description}
                            </p>
                          </div>

                          <ul className="space-y-1.5 pt-1">
                            {project.highlights.map((h) => (
                              <li
                                key={h}
                                className="text-xs sm:text-sm text-ink-secondary flex items-start gap-2 leading-relaxed"
                              >
                                <span
                                  className="text-forest font-bold shrink-0"
                                  aria-hidden="true"
                                >
                                  –
                                </span>
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Expandable Architectural Breakdown */}
                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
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
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden"
                              >
                                <div className="pt-4 mt-2 border-t border-ivory-border space-y-3 text-xs sm:text-sm">
                                  {project.problem && (
                                    <div>
                                      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-terracotta-dark font-medium mb-1">
                                        Problem
                                      </p>
                                      <p className="text-ink-secondary leading-relaxed">
                                        {project.problem}
                                      </p>
                                    </div>
                                  )}
                                  {project.solution && (
                                    <div>
                                      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-forest font-medium mb-1">
                                        Solution Architecture
                                      </p>
                                      <p className="text-ink-secondary leading-relaxed">
                                        {project.solution}
                                      </p>
                                    </div>
                                  )}
                                  {project.businessValue && (
                                    <div>
                                      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink font-medium mb-1">
                                        Business Value
                                      </p>
                                      <p className="text-ink-secondary leading-relaxed">
                                        {project.businessValue}
                                      </p>
                                    </div>
                                  )}
                                  {project.resultsNote && (
                                    <p className="text-[11px] font-mono text-ink-muted pt-1">
                                      Scope Note: {project.resultsNote}
                                    </p>
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        <div className="pt-5 mt-5 border-t border-ivory-border space-y-3">
                          <p className="text-xs font-mono text-ink-secondary leading-relaxed">
                            {project.stack.join(" · ")}
                          </p>
                          <button
                            type="button"
                            onClick={() => toggleExpand(project.id)}
                            aria-expanded={isExpanded}
                            className="min-h-[38px] text-xs font-mono text-forest hover:text-terracotta-dark transition-colors inline-flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded"
                          >
                            {isExpanded ? (
                              <>
                                Hide Breakdown
                                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                              </>
                            ) : (
                              <>
                                Inspect Problem &amp; Architecture
                                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    </TiltCard3D>
                  </RevealBlock>
                );
              })}
            </div>
          </div>
        )}

        {showOpenSource && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-ink">
                Open Source &amp; Internal Web Builds
              </h3>
              <span className="text-xs font-mono text-ink-muted">
                github.com/amjadali-ai
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {githubRepositories.map((repo, idx) => {
                const repoKey = `repo-${repo.name}`;
                const isExpanded = Boolean(expandedIds[repoKey]);
                return (
                  <RevealBlock key={repo.url} delay={idx * 0.05}>
                    <TiltCard3D maxTilt={3.2}>
                      <article className="h-full rounded-xl border border-ivory-border bg-ivory p-6 sm:p-7 hover:border-forest/45 transition-colors duration-200 flex flex-col justify-between space-y-5 min-w-0">
                        <div className="space-y-4">
                          <ProjectArchitecturePreview type={repo.previewType} />

                          <div className="flex items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-forest min-w-0">
                              <GitBranch
                                className="w-3.5 h-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{repo.owner}</span>
                              <span aria-hidden="true" className="text-ink-muted">
                                ·
                              </span>
                              <span className="text-ink-muted">
                                {repo.language}
                              </span>
                              {repo.statusLabel && (
                                <>
                                  <span aria-hidden="true" className="text-ink-muted">
                                    ·
                                  </span>
                                  <span className="text-terracotta-dark">
                                    {repo.statusLabel}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <h4 className="font-display text-xl font-bold text-ink break-words">
                              {repo.name}
                            </h4>
                            <p className="text-sm text-ink-secondary leading-relaxed">
                              {repo.description}
                            </p>
                          </div>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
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
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden"
                              >
                                <div className="pt-4 border-t border-ivory-border space-y-3 text-xs sm:text-sm">
                                  {repo.problem && (
                                    <div>
                                      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-terracotta-dark font-medium mb-1">
                                        Problem
                                      </p>
                                      <p className="text-ink-secondary leading-relaxed">
                                        {repo.problem}
                                      </p>
                                    </div>
                                  )}
                                  {repo.solution && (
                                    <div>
                                      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-forest font-medium mb-1">
                                        Implementation
                                      </p>
                                      <p className="text-ink-secondary leading-relaxed">
                                        {repo.solution}
                                      </p>
                                    </div>
                                  )}
                                  {repo.businessValue && (
                                    <div>
                                      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink font-medium mb-1">
                                        Practical Value
                                      </p>
                                      <p className="text-ink-secondary leading-relaxed">
                                        {repo.businessValue}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        <div className="pt-4 border-t border-ivory-border space-y-3">
                          <span className="block text-xs font-mono text-ink-muted">
                            {repo.topics.join(" · ")}
                          </span>
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => toggleExpand(repoKey)}
                              aria-expanded={isExpanded}
                              className="min-h-[38px] text-xs font-mono text-ink-secondary hover:text-forest transition-colors inline-flex items-center gap-1.5"
                            >
                              {isExpanded ? (
                                <>
                                  Hide Details
                                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                                </>
                              ) : (
                                <>
                                  Inspect Breakdown
                                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                                </>
                              )}
                            </button>

                            <a
                              href={repo.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[38px] text-xs font-semibold text-forest hover:text-terracotta-dark transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                            >
                              View on GitHub
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </article>
                    </TiltCard3D>
                  </RevealBlock>
                );
              })}
            </div>

            <div className="rounded-xl border border-ivory-border bg-ivory p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-1.5 min-w-0">
                <p className="text-xs font-mono text-terracotta-dark font-medium">
                  GitHub Profiles
                </p>
                <h4 className="font-display text-lg font-bold text-ink">
                  Browse founder repositories on GitHub
                </h4>
                <p className="text-sm text-ink-secondary max-w-[56ch]">
                  Explore public AI engineering, RAG, automation, and web
                  application repositories maintained by our founders.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0">
                <a
                  href="https://github.com/amjadali-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-forest text-ivory text-xs sm:text-sm font-semibold hover:bg-forest-dark transition-colors whitespace-nowrap"
                >
                  github.com/amjadali-ai
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/Faizanhaider013"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-ivory-border bg-ivory-light text-ink text-xs sm:text-sm font-semibold hover:border-forest hover:text-forest transition-colors whitespace-nowrap"
                >
                  github.com/Faizanhaider013
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
