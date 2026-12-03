import { Mail } from "lucide-react";
import { useSiteContent } from "@/lib/contentLoader";

function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.7V21h3.4z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

interface CompanySocialLinksProps {
  variant?: "compact" | "labeled";
  includeEmail?: boolean;
}

export function CompanySocialLinks({
  variant = "labeled",
  includeEmail = true,
}: CompanySocialLinksProps) {
  const { company } = useSiteContent();

  const items = [
    {
      name: "LinkedIn",
      href: company.socials.linkedin,
      external: true,
      icon: LinkedInIcon,
      ariaLabel: "TRIQON AI on LinkedIn (opens in a new tab)",
    },
    {
      name: "Facebook",
      href: company.socials.facebook,
      external: true,
      icon: FacebookIcon,
      ariaLabel: "TRIQON AI on Facebook (opens in a new tab)",
    },
    {
      name: "Instagram",
      href: company.socials.instagram,
      external: true,
      icon: InstagramIcon,
      ariaLabel: "TRIQON AI on Instagram (opens in a new tab)",
    },
    ...(includeEmail
      ? [
          {
            name: "Email",
            href: `mailto:${company.email}`,
            external: false,
            icon: Mail,
            ariaLabel: `Email TRIQON AI at ${company.email}`,
          },
        ]
      : []),
  ];

  if (variant === "compact") {
    return (
      <div className="flex flex-wrap items-center gap-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.name}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              aria-label={item.ariaLabel}
              title={item.name}
              className="min-w-[44px] min-h-[44px] sm:min-w-[38px] sm:min-h-[38px] inline-flex items-center justify-center rounded-lg border border-ivory-border bg-ivory-light text-ink-secondary hover:border-forest hover:bg-forest hover:text-ivory transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <Icon className="w-4 h-4" />
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.name}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            aria-label={item.ariaLabel}
            className="min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-ivory-border bg-ivory-light text-xs font-medium text-ink hover:border-forest hover:text-forest transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            <Icon className="w-4 h-4 text-forest shrink-0" />
            <span>{item.name}</span>
          </a>
        );
      })}
    </div>
  );
}
