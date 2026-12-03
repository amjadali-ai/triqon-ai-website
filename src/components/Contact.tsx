import { useState, useEffect, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  ExternalLink,
  Phone,
  MessageCircle,
  Building2,
  ArrowLeft,
  ArrowRight,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { useSiteContent } from "@/lib/contentLoader";
import { CompanySocialLinks } from "@/components/SocialIcons";
import {
  isFirebaseClientConfigured,
  submitProjectInquiryToFirestore,
  type AllowedServiceOption,
} from "@/lib/firebase";

const SERVICE_OPTIONS: AllowedServiceOption[] = [
  "AI Solutions & Automation",
  "Software & Web Development",
  "Generative AI",
  "Data Science & Analytics",
  "Digital Marketing",
  "Partnership / General Inquiry",
];

const SERVICE_FOCUS_PROMPTS: Record<
  AllowedServiceOption,
  { question: string; options: string[] }
> = {
  "AI Solutions & Automation": {
    question: "Which workflow or automation goal fits best?",
    options: [
      "Intelligent business workflows & task automation",
      "Custom AI assistant / customer support automation",
      "AI integration into existing CRM or internal tools",
      "Process audit & end-to-end automation blueprint",
    ],
  },
  "Software & Web Development": {
    question: "What kind of software or web platform do you need?",
    options: [
      "Custom full-stack web application or internal portal",
      "Responsive company website & conversion architecture",
      "Backend development, API design, or system integration",
      "AI-powered software product or existing app optimization",
    ],
  },
  "Generative AI": {
    question: "Which generative AI capability are you exploring?",
    options: [
      "RAG knowledge assistant over company documents",
      "Domain-specific AI chatbot or internal copilot",
      "LLM-powered application or content pipeline",
      "Generative AI feasibility & prompt architecture",
    ],
  },
  "Data Science & Analytics": {
    question: "What data challenge are you aiming to solve?",
    options: [
      "Exploratory data analysis & data quality audit",
      "Business intelligence dashboards & KPI reporting",
      "Predictive modeling & applied machine learning",
      "Automated analytics pipeline for recurring reports",
    ],
  },
  "Digital Marketing": {
    question: "Which growth channel is your main priority?",
    options: [
      "SEO, content strategy, and organic search visibility",
      "Social media marketing & brand positioning",
      "Lead generation strategy & campaign planning",
      "Marketing analytics & conversion tracking",
    ],
  },
  "Partnership / General Inquiry": {
    question: "What would you like to discuss with TRIQON AI?",
    options: [
      "Combined AI + custom software roadmap",
      "Agency or technical partnership",
      "Advisory / discovery consultation",
      "Other business inquiry",
    ],
  },
};

const BUDGET_OPTIONS = [
  "Not decided yet / Exploring scope",
  "Under $1,500 (Focused pilot / landing site)",
  "$1,500 – $5,000 (Core workflow / web app)",
  "$5,000 – $15,000 (Custom platform / AI system)",
  "$15,000+ (Multi-phase product / enterprise)",
];

function normalizeServiceOption(input?: string): AllowedServiceOption {
  if (!input) return "AI Solutions & Automation";
  const matched = SERVICE_OPTIONS.find(
    (option) => option.toLowerCase() === input.toLowerCase()
  );
  if (matched) return matched;
  if (input.toLowerCase().includes("software") || input.toLowerCase().includes("web")) {
    return "Software & Web Development";
  }
  if (input.toLowerCase().includes("generative") || input.toLowerCase().includes("rag")) {
    return "Generative AI";
  }
  if (input.toLowerCase().includes("data")) {
    return "Data Science & Analytics";
  }
  if (input.toLowerCase().includes("marketing")) {
    return "Digital Marketing";
  }
  if (input.toLowerCase().includes("partner") || input.toLowerCase().includes("general")) {
    return "Partnership / General Inquiry";
  }
  return "AI Solutions & Automation";
}

interface FormErrors {
  fullName?: string;
  businessEmail?: string;
  description?: string;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | {
      status: "submitted";
      inquiryId: string;
      recipientName: string;
      whatsappUrl?: string;
      mailtoUrl?: string;
      copyText: string;
    }
  | {
      status: "error";
      message: string;
      whatsappUrl?: string;
      mailtoUrl?: string;
      copyText: string;
    };

interface ContactProps {
  selectedTopic?: string;
  selectedFocus?: string;
  selectedFounderId?: string;
}

export function Contact({
  selectedTopic = "AI Solutions & Automation",
  selectedFocus = "",
  selectedFounderId = "company",
}: ContactProps) {
  const { company, founders } = useSiteContent();
  const prefersReducedMotion = useReducedMotion();
  const inquiryEndpoint = import.meta.env.VITE_INQUIRY_ENDPOINT?.trim() || "";

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [service, setService] = useState<AllowedServiceOption>(
    normalizeServiceOption(selectedTopic)
  );
  const [serviceFocus, setServiceFocus] = useState<string>(
    selectedFocus ||
      SERVICE_FOCUS_PROMPTS[normalizeServiceOption(selectedTopic)].options[0]
  );
  const [estimatedBudget, setEstimatedBudget] = useState<string>(
    BUDGET_OPTIONS[0]
  );
  const [fullName, setFullName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [recipientId, setRecipientId] = useState(selectedFounderId);
  const [description, setDescription] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const normalized = normalizeServiceOption(selectedTopic);
    setService(normalized);
    if (selectedFocus) {
      setServiceFocus(selectedFocus);
    } else {
      setServiceFocus(SERVICE_FOCUS_PROMPTS[normalized].options[0]);
    }
  }, [selectedTopic, selectedFocus]);

  useEffect(() => {
    setRecipientId(selectedFounderId);
  }, [selectedFounderId]);

  const activeFounder =
    recipientId === "company"
      ? null
      : founders.find((f) => f.id === recipientId) || null;

  const focusConfig = SERVICE_FOCUS_PROMPTS[service];

  const handleServiceChange = (nextService: AllowedServiceOption) => {
    setService(nextService);
    setServiceFocus(SERVICE_FOCUS_PROMPTS[nextService].options[0]);
  };

  const copyToClipboard = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2000);
  };

  const validateStep2 = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    const trimmedEmail = businessEmail.trim();
    if (
      !trimmedEmail ||
      trimmedEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      next.businessEmail = "Please enter a valid business or personal email address.";
    }
    return next;
  };

  const validateStep3 = (): FormErrors => {
    const next = validateStep2();
    const trimmedDesc = description.trim();
    if (trimmedDesc.length < 10) {
      next.description =
        "Please include at least 10 characters describing your project goals or requirements.";
    } else if (trimmedDesc.length > 3000) {
      next.description = "Please keep your project description under 3000 characters.";
    }
    return next;
  };

  const goToNextStep = () => {
    if (step === 1) {
      setStep(2);
      return;
    }
    if (step === 2) {
      const step2Errors = validateStep2();
      setErrors(step2Errors);
      if (Object.keys(step2Errors).length === 0) {
        setStep(3);
      }
    }
  };

  const buildFollowUpLinks = (pageUrl: string) => {
    const cleanName = fullName.trim();
    const cleanEmail = businessEmail.trim();
    const cleanCompany = companyName.trim();
    const cleanDescription = description.trim();

    const recipientLabel = activeFounder
      ? `${activeFounder.name} (${company.name})`
      : `${company.name} Team`;

    const formattedText = [
      `Hello ${recipientLabel},`,
      "",
      `Full Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      ...(cleanCompany ? [`Company: ${cleanCompany}`] : []),
      `Service: ${service}`,
      `Focus: ${serviceFocus}`,
      `Estimated Budget: ${estimatedBudget}`,
      `Page: ${pageUrl}`,
      "",
      "Project Description:",
      cleanDescription,
    ].join("\n");

    const subject = `[TRIQON AI Project Inquiry] ${service} — ${cleanName}`;
    const targetEmail = activeFounder?.email || company.email;
    const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(formattedText)}`;

    const whatsappUrl = activeFounder
      ? `https://wa.me/${activeFounder.whatsapp}?text=${encodeURIComponent(
          formattedText
        )}`
      : undefined;

    return {
      recipientName: activeFounder
        ? activeFounder.name
        : `${company.name} (${company.email})`,
      mailtoUrl,
      whatsappUrl,
      copyText: formattedText,
    };
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const validationErrors = validateStep3();
    setErrors(validationErrors);
    if (validationErrors.fullName || validationErrors.businessEmail) {
      setStep(2);
      return;
    }
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const pageUrl =
      typeof window !== "undefined" ? window.location.href : company.websiteUrl;
    const followUp = buildFollowUpLinks(pageUrl);
    const recipientText = activeFounder
      ? `${activeFounder.name} (${activeFounder.role.split("|")[0].trim()})`
      : "TRIQON AI General Inbox";

    const payload = {
      fullName: fullName.trim(),
      businessEmail: businessEmail.trim(),
      companyName: companyName.trim(),
      service,
      serviceFocus: serviceFocus.trim(),
      estimatedBudget,
      recipient: recipientText,
      description: description.trim(),
      pageUrl,
    };

    setSubmitState({ status: "submitting" });

    try {
      let inquiryId = "";
      const targetEndpoint =
        inquiryEndpoint || (!isFirebaseClientConfigured ? "/api/inquiry" : "");

      if (targetEndpoint) {
        const response = await fetch(targetEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ...payload,
            honeypot,
          }),
        });

        const result = (await response.json().catch(() => null)) as {
          ok?: boolean;
          id?: string;
        } | null;

        if (!response.ok || result?.ok !== true) {
          throw new Error("Inquiry API rejected submission.");
        }
        inquiryId = result.id || "recorded";
      } else {
        inquiryId = await submitProjectInquiryToFirestore(payload);
      }

      setSubmitState({
        status: "submitted",
        inquiryId,
        recipientName: followUp.recipientName,
        whatsappUrl: followUp.whatsappUrl,
        mailtoUrl: followUp.mailtoUrl,
        copyText: followUp.copyText,
      });
      setDescription("");
    } catch {
      setSubmitState({
        status: "error",
        message:
          "We could not save your project inquiry online right now. Please try again, or send your prepared brief directly by email or WhatsApp below.",
        whatsappUrl: followUp.whatsappUrl,
        mailtoUrl: followUp.mailtoUrl,
        copyText: followUp.copyText,
      });
    }
  };

  const resetForNewInquiry = () => {
    setSubmitState({ status: "idle" });
    setStep(1);
    setErrors({});
  };

  const progressPercent = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-24 border-b border-ivory-border bg-ivory-light/60 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Company Inbox, Official Social Media & Direct Founder Channels */}
          <div className="lg:col-span-5 space-y-6 min-w-0">
            <div className="space-y-3">
              <p className="text-xs font-mono tracking-[0.14em] text-terracotta-dark font-medium">
                Contact &amp; Project Inquiries
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-ink leading-tight text-balance">
                Start a conversation about your next build.
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Submit your project brief using the guided form, email our
                official company inbox, follow our social channels, or connect
                directly with a founder.
              </p>
            </div>

            {/* Official Company Inbox */}
            <div className="p-5 rounded-xl border border-forest/35 bg-ivory space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-forest font-medium">
                    <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Official Company Inbox</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-ink">
                    {company.name} Project Desk
                  </h3>
                  <a
                    href={`mailto:${company.email}`}
                    className="block text-sm font-mono text-forest hover:text-terracotta-dark underline underline-offset-4 break-all transition-colors"
                  >
                    {company.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setRecipientId("company")}
                  className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    recipientId === "company"
                      ? "bg-forest text-ivory"
                      : "border border-ivory-border bg-ivory-light text-ink-secondary hover:border-forest hover:text-forest"
                  }`}
                >
                  {recipientId === "company" ? "Selected" : "Route Here"}
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${company.email}?subject=${encodeURIComponent(
                    `[TRIQON AI] Project Inquiry`
                  )}`}
                  className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-forest text-ivory text-xs font-semibold hover:bg-forest-dark transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  Email {company.email}
                </a>
                <button
                  type="button"
                  onClick={() => copyToClipboard(company.email, "company-email")}
                  className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-ivory-border bg-ivory-light text-xs font-medium text-ink hover:border-forest hover:text-forest transition-colors whitespace-nowrap shrink-0"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  {copiedKey === "company-email" ? "Copied!" : "Copy Email"}
                </button>
              </div>

              {/* Official Social Media Accounts */}
              <div className="pt-3.5 border-t border-ivory-border space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-ink-muted">
                  Official TRIQON AI Channels
                </p>
                <CompanySocialLinks variant="labeled" includeEmail={false} />
              </div>
            </div>

            {/* Direct Founder Contacts */}
            <div className="space-y-3 pt-1">
              <p className="text-xs font-mono tracking-[0.12em] text-ink-muted">
                Direct Founder Contacts
              </p>

              {founders.map((person) => {
                const isSelected = person.id === recipientId;
                return (
                  <div
                    key={person.id}
                    className={`p-4 rounded-xl border transition-colors ${
                      isSelected
                        ? "border-forest bg-ivory"
                        : "border-ivory-border bg-ivory"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="min-w-0">
                        <h3 className="font-display text-sm font-bold text-ink">
                          {person.name}
                        </h3>
                        <p className="text-xs text-ink-muted">{person.role}</p>
                        <p className="text-xs font-mono text-ink-secondary mt-1 tabular-nums">
                          {person.phone}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setRecipientId(person.id)}
                        className={`min-h-[36px] px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          isSelected
                            ? "bg-forest text-ivory"
                            : "border border-ivory-border bg-ivory-light text-ink-secondary hover:border-forest hover:text-forest"
                        }`}
                      >
                        {isSelected ? "Selected" : "Route Here"}
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`https://wa.me/${person.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Message ${person.name} on WhatsApp`}
                        className="min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-forest text-ivory text-xs font-semibold hover:bg-forest-dark transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        WhatsApp
                      </a>
                      <a
                        href={`tel:${person.phone.replace(/\s+/g, "")}`}
                        aria-label={`Call ${person.name}`}
                        className="min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-ivory-border bg-ivory-light text-xs font-medium text-ink hover:border-forest hover:text-forest transition-colors whitespace-nowrap shrink-0"
                      >
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                        Call
                      </a>
                      {person.email && (
                        <a
                          href={`mailto:${person.email}`}
                          aria-label={`Email ${person.name} at ${person.email}`}
                          className="min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-ivory-border bg-ivory-light text-xs font-medium text-ink hover:border-forest hover:text-forest transition-colors whitespace-nowrap shrink-0"
                        >
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          Email
                        </a>
                      )}
                      <a
                        href={person.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${person.name} on LinkedIn`}
                        className="min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-ivory-border bg-ivory-light text-xs font-medium text-ink hover:border-forest hover:text-forest transition-colors whitespace-nowrap shrink-0"
                      >
                        <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                        LinkedIn
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Smart 3-Step Multi-Step Project Inquiry Form */}
          <div className="lg:col-span-7 min-w-0">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-ivory-border bg-ivory p-5 sm:p-8 space-y-6"
            >
              {/* Spam honeypot — hidden from humans */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="inquiry-website-field">Leave blank</label>
                <input
                  id="inquiry-website-field"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* Form Header + Multi-Step Progress */}
              <div className="space-y-4 pb-5 border-b border-ivory-border">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-ink">
                      Guided Project Inquiry
                    </h3>
                    <p className="text-xs text-ink-muted mt-0.5">
                      Routed to{" "}
                      <span className="font-medium text-ink">
                        {activeFounder
                          ? activeFounder.name
                          : `${company.name} Official Inbox`}
                      </span>
                    </p>
                  </div>
                  <span className="text-xs font-mono text-forest font-medium tabular-nums">
                    Step {step} of 3
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="h-1.5 w-full rounded-full bg-ivory-border overflow-hidden">
                    <div
                      className="h-full bg-forest transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
                    {(
                      [
                        { num: 1, label: "01 · Service Scope" },
                        { num: 2, label: "02 · Your Details" },
                        { num: 3, label: "03 · Project Brief" },
                      ] as const
                    ).map((s) => (
                      <button
                        key={s.num}
                        type="button"
                        onClick={() => {
                          if (s.num < step) setStep(s.num);
                        }}
                        disabled={s.num > step}
                        className={`text-left transition-colors ${
                          step === s.num
                            ? "text-forest font-semibold"
                            : s.num < step
                              ? "text-ink-secondary hover:text-forest cursor-pointer"
                              : "text-ink-muted cursor-default"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Confirmed Submission View */}
              {submitState.status === "submitted" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-forest/35 bg-sage-tint/70 p-5 sm:p-6 space-y-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-forest shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1.5">
                      <h4 className="font-display text-lg font-bold text-ink">
                        Project inquiry received and recorded.
                      </h4>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        Thank you. Your inquiry for{" "}
                        <strong className="text-ink">{service}</strong> has been
                        saved securely for{" "}
                        <strong className="text-ink">
                          {submitState.recipientName}
                        </strong>{" "}
                        (Reference:{" "}
                        <span className="font-mono text-xs text-forest">
                          {submitState.inquiryId}
                        </span>
                        ). We will reply directly to your email.
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-forest/20 space-y-2.5">
                    <p className="text-xs font-mono text-ink-secondary">
                      Want to follow up immediately on WhatsApp or email?
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {submitState.whatsappUrl && (
                        <a
                          href={submitState.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-forest text-ivory text-xs font-semibold hover:bg-forest-dark transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          Also Send on WhatsApp
                        </a>
                      )}
                      {submitState.mailtoUrl && (
                        <a
                          href={submitState.mailtoUrl}
                          className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-forest/30 bg-ivory text-ink text-xs font-semibold hover:border-forest transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          Open Email Copy
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          copyToClipboard(submitState.copyText, "submitted-copy")
                        }
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-ivory-border bg-ivory text-xs font-medium text-ink hover:border-forest transition-colors"
                      >
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        {copiedKey === "submitted-copy" ? "Copied!" : "Copy Summary"}
                      </button>
                      <button
                        type="button"
                        onClick={resetForNewInquiry}
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono text-forest hover:text-terracotta-dark transition-colors"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, x: -10 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-5"
                      >
                        <fieldset className="space-y-2.5">
                          <legend className="text-xs font-mono tracking-wider text-ink-secondary">
                            Required Service{" "}
                            <span className="text-terracotta-dark">*</span>
                          </legend>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {SERVICE_OPTIONS.map((option) => {
                              const active = service === option;
                              return (
                                <button
                                  key={option}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => handleServiceChange(option)}
                                  className={`min-h-[46px] px-3.5 py-2.5 rounded-lg border text-left text-xs sm:text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                                    active
                                      ? "border-forest bg-forest text-ivory"
                                      : "border-ivory-border bg-ivory-light text-ink hover:border-forest/50"
                                  }`}
                                >
                                  {option}
                                </button>
                              );
                            })}
                          </div>
                        </fieldset>

                        {/* Dynamic Service-Specific Focus Selector */}
                        <div className="space-y-2.5 pt-1">
                          <label
                            htmlFor="inquiry-focus"
                            className="block text-xs font-mono tracking-wider text-ink-secondary"
                          >
                            {focusConfig.question}
                          </label>
                          <div className="grid grid-cols-1 gap-2">
                            {focusConfig.options.map((focusOption) => {
                              const active = serviceFocus === focusOption;
                              return (
                                <button
                                  key={focusOption}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => setServiceFocus(focusOption)}
                                  className={`min-h-[42px] px-3.5 py-2 rounded-lg border text-left text-xs sm:text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                                    active
                                      ? "border-terracotta/50 bg-terracotta-tint text-ink font-medium"
                                      : "border-ivory-border bg-ivory-light text-ink-secondary hover:border-forest/40 hover:text-ink"
                                  }`}
                                >
                                  {focusOption}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="inquiry-budget"
                            className="block text-xs font-mono tracking-wider text-ink-secondary"
                          >
                            Estimated Budget (optional)
                          </label>
                          <select
                            id="inquiry-budget"
                            value={estimatedBudget}
                            onChange={(e) => setEstimatedBudget(e.target.value)}
                            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-ivory-border bg-ivory-light text-base sm:text-sm text-ink focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest"
                          >
                            {BUDGET_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, x: -10 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-5"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                          <div className="space-y-1.5">
                            <label
                              htmlFor="contact-name"
                              className="block text-xs font-mono tracking-wider text-ink-secondary"
                            >
                              Full Name{" "}
                              <span className="text-terracotta-dark">*</span>
                            </label>
                            <input
                              id="contact-name"
                              type="text"
                              autoComplete="name"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              aria-invalid={Boolean(errors.fullName)}
                              aria-describedby={
                                errors.fullName ? "contact-name-error" : undefined
                              }
                              placeholder="e.g. Sara Ahmed"
                              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-ivory-border bg-ivory-light text-base sm:text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest"
                            />
                            {errors.fullName && (
                              <p
                                id="contact-name-error"
                                role="alert"
                                className="text-xs text-terracotta-dark"
                              >
                                {errors.fullName}
                              </p>
                            )}
                          </div>

                          <div className="space-y-1.5">
                            <label
                              htmlFor="contact-email"
                              className="block text-xs font-mono tracking-wider text-ink-secondary"
                            >
                              Business Email{" "}
                              <span className="text-terracotta-dark">*</span>
                            </label>
                            <input
                              id="contact-email"
                              type="email"
                              autoComplete="email"
                              value={businessEmail}
                              onChange={(e) => setBusinessEmail(e.target.value)}
                              aria-invalid={Boolean(errors.businessEmail)}
                              aria-describedby={
                                errors.businessEmail
                                  ? "contact-email-error"
                                  : undefined
                              }
                              placeholder="you@company.com"
                              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-ivory-border bg-ivory-light text-base sm:text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest"
                            />
                            {errors.businessEmail && (
                              <p
                                id="contact-email-error"
                                role="alert"
                                className="text-xs text-terracotta-dark"
                              >
                                {errors.businessEmail}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                          <div className="space-y-1.5">
                            <label
                              htmlFor="contact-company"
                              className="block text-xs font-mono tracking-wider text-ink-secondary"
                            >
                              Company Name (optional)
                            </label>
                            <input
                              id="contact-company"
                              type="text"
                              autoComplete="organization"
                              value={companyName}
                              onChange={(e) => setCompanyName(e.target.value)}
                              placeholder="e.g. Horizon Logistics"
                              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-ivory-border bg-ivory-light text-base sm:text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label
                              htmlFor="contact-recipient"
                              className="block text-xs font-mono tracking-wider text-ink-secondary"
                            >
                              Route Inquiry To
                            </label>
                            <select
                              id="contact-recipient"
                              value={recipientId}
                              onChange={(e) => setRecipientId(e.target.value)}
                              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-ivory-border bg-ivory-light text-base sm:text-sm text-ink focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest"
                            >
                              <option value="company">
                                TRIQON AI Official Inbox ({company.email})
                              </option>
                              {founders.map((founder) => (
                                <option key={founder.id} value={founder.id}>
                                  {founder.name} (
                                  {founder.role.split("|")[0].trim()})
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step-3"
                        initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, x: -10 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-5"
                      >
                        {/* Concise summary strip of Steps 1 & 2 */}
                        <div className="rounded-xl border border-ivory-border bg-ivory-light p-4 space-y-1.5 text-xs">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-forest font-medium">
                              {service}
                            </span>
                            <span className="font-mono text-ink-muted">
                              {estimatedBudget}
                            </span>
                          </div>
                          <p className="text-ink-secondary">
                            <strong className="text-ink">Focus:</strong>{" "}
                            {serviceFocus}
                          </p>
                          <p className="text-ink-muted">
                            {fullName} ({businessEmail})
                            {companyName ? ` · ${companyName}` : ""}
                          </p>
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-description"
                            className="block text-xs font-mono tracking-wider text-ink-secondary"
                          >
                            Project Description{" "}
                            <span className="text-terracotta-dark">*</span>
                          </label>
                          <textarea
                            id="contact-description"
                            rows={5}
                            maxLength={3000}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            aria-invalid={Boolean(errors.description)}
                            aria-describedby={
                              errors.description
                                ? "contact-description-error"
                                : undefined
                            }
                            placeholder="Share your goals, current tools or website, target timeline, and any specific requirements..."
                            className="w-full px-3.5 py-2.5 rounded-lg border border-ivory-border bg-ivory-light text-base sm:text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest resize-y"
                          />
                          {errors.description && (
                            <p
                              id="contact-description-error"
                              role="alert"
                              className="text-xs text-terracotta-dark"
                            >
                              {errors.description}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Error Fallback Alert */}
                  {submitState.status === "error" && (
                    <div
                      role="alert"
                      className="p-4 rounded-lg border border-terracotta/40 bg-terracotta-tint/70 text-sm space-y-3"
                    >
                      <div className="flex items-start gap-2.5 text-ink">
                        <AlertCircle
                          className="w-4 h-4 text-terracotta-dark shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="leading-relaxed">{submitState.message}</p>
                      </div>
                      <div className="flex flex-wrap gap-2.5 sm:pl-6">
                        {submitState.mailtoUrl && (
                          <a
                            href={submitState.mailtoUrl}
                            className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-forest text-ivory text-xs font-semibold hover:bg-forest-dark transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                            Send via Email
                          </a>
                        )}
                        {submitState.whatsappUrl && (
                          <a
                            href={submitState.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-forest/35 bg-ivory text-ink text-xs font-semibold hover:border-forest transition-colors"
                          >
                            <MessageCircle
                              className="w-3.5 h-3.5 text-forest"
                              aria-hidden="true"
                            />
                            Send via WhatsApp
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            copyToClipboard(submitState.copyText, "error-copy")
                          }
                          className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-ivory-border bg-ivory text-xs font-medium text-ink hover:border-forest transition-colors"
                        >
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          {copiedKey === "error-copy" ? "Copied!" : "Copy Brief"}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step Navigation Buttons */}
                  <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
                        className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-ivory-border bg-ivory-light text-sm font-medium text-ink hover:border-forest hover:text-forest transition-colors"
                      >
                        <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                        Back
                      </button>
                    ) : (
                      <div className="flex items-center gap-1.5 text-xs text-ink-muted">
                        <ShieldCheck
                          className="w-3.5 h-3.5 text-forest shrink-0"
                          aria-hidden="true"
                        />
                        <span>Stored securely for founder review only.</span>
                      </div>
                    )}

                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={goToNextStep}
                        className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-forest text-ivory text-sm font-semibold hover:bg-forest-dark transition-colors"
                      >
                        Continue to {step === 1 ? "Your Details" : "Project Brief"}
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={submitState.status === "submitting"}
                        className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-forest text-ivory text-sm font-semibold hover:bg-forest-dark disabled:opacity-60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                      >
                        {submitState.status === "submitting" ? (
                          <>
                            <Loader2
                              className="w-4 h-4 animate-spin shrink-0"
                              aria-hidden="true"
                            />
                            Submitting Inquiry...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                            Submit Project Inquiry
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </>
              )}

              <p className="text-xs text-ink-muted pt-1 border-t border-ivory-border">
                Want to report a website bug or share site suggestions instead?{" "}
                <a
                  href="#feedback"
                  className="text-forest hover:text-terracotta-dark underline underline-offset-4 transition-colors"
                >
                  Use the Website Feedback form below
                </a>
                .
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
