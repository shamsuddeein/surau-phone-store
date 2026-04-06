import { Link } from "react-router-dom";
import { ArrowUpRight, Clock3, MapPin, Phone, Smartphone } from "lucide-react";
import { CONTACT_LINKS, SITE, TRUST_POINTS } from "@/lib/site";

const FOOTER_LINKS = [
  { to: "/", label: "Store" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="px-3 pb-3 pt-10 sm:px-5 sm:pb-5 sm:pt-16">
      <div className="surface-panel mx-auto max-w-6xl rounded-[2rem] px-5 py-8 sm:px-8 sm:py-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-3 rounded-full bg-white/78 px-4 py-2 shadow-[0_14px_34px_rgba(15,23,42,0.06)]">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Smartphone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">{SITE.shortName}</p>
                <p className="text-sm font-semibold tracking-[-0.02em] text-foreground">{SITE.brandName}</p>
              </div>
            </div>

            <div className="max-w-xl space-y-3">
              <h2 className="text-2xl font-semibold tracking-[-0.04em] text-foreground sm:text-3xl">
                Phones and accessories presented with a calmer, more honest buying experience.
              </h2>
              <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                {SITE.tagline} Browse the latest arrivals online, then confirm availability with us directly before you buy.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {TRUST_POINTS.map((point) => (
                <span
                  key={point}
                  className="rounded-full border border-white/70 bg-white/74 px-3 py-2 text-xs font-medium text-muted-foreground shadow-[0_10px_24px_rgba(15,23,42,0.05)]"
                >
                  {point}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-3 rounded-[1.5rem] bg-white/70 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Quick Links</p>
              <div className="space-y-2">
                {FOOTER_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="flex items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-white hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4 rounded-[1.5rem] bg-white/70 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Contact</p>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                  <span>{SITE.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                  <a
                    href={CONTACT_LINKS.phone}
                    className="font-medium text-foreground transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock3 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                  <span>{SITE.hoursLabel}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/70 pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {SITE.brandName}. All rights reserved.</p>
          <a
            href={CONTACT_LINKS.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-medium text-foreground transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {SITE.whatsappLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
