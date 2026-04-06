import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { CONTACT_LINKS, SITE, TRUST_POINTS } from "@/lib/site";
import { Clock3, MapPin, MessageCircle, Phone } from "lucide-react";

const CONTACT_CARDS = [
  {
    icon: MapPin,
    title: "Visit the store",
    primary: SITE.address,
    description: "Walk in to inspect available devices and accessories in person.",
  },
  {
    icon: Phone,
    title: "Call directly",
    primary: SITE.phoneDisplay,
    description: "Reach the shop for a quick stock or pricing check.",
    href: CONTACT_LINKS.phone,
  },
  {
    icon: Clock3,
    title: "Business hours",
    primary: SITE.hoursLabel,
    description: "Plan a visit or message during store hours for faster replies.",
  },
] as const;

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1 px-3 py-4 sm:px-5 sm:py-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <section className="surface-panel overflow-hidden rounded-[2.3rem] px-5 py-10 sm:px-8 sm:py-14">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.85fr)]">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">Contact</p>
                <h1 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.06em] text-foreground sm:text-5xl">
                  Start with a message, call, or store visit.
                </h1>
                <p className="mt-5 text-pretty text-base leading-8 text-muted-foreground sm:text-lg">
                  If you already know the phone you want, send us the model name on WhatsApp. If you are still deciding, we can
                  help you narrow down the right option before you buy.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {TRUST_POINTS.map((point) => (
                    <span
                      key={point}
                      className="rounded-full border border-white/70 bg-white/76 px-3 py-2 text-xs font-medium text-muted-foreground shadow-[0_10px_24px_rgba(15,23,42,0.05)]"
                    >
                      {point}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] bg-slate-950 px-5 py-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.18)]">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">Fastest Contact</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.05em]">WhatsApp the store</h2>
                <p className="mt-3 text-sm leading-7 text-white/72">
                  Share the phone model you want and we will confirm current availability, condition, and next steps.
                </p>
                <Button asChild size="lg" className="mt-6 w-full justify-center gap-2 bg-white text-slate-950 hover:bg-white/92">
                  <a href={CONTACT_LINKS.whatsapp} target="_blank" rel="noreferrer">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {SITE.whatsappLabel}
                  </a>
                </Button>
              </div>
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-3">
            {CONTACT_CARDS.map(({ icon: Icon, title, primary, description, href }) => (
              <article key={title} className="surface-panel rounded-[1.8rem] px-5 py-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-lg font-semibold tracking-[-0.04em] text-foreground">{title}</h2>
                {href ? (
                  <a
                    href={href}
                    className="mt-3 inline-block text-base font-semibold tracking-[-0.03em] text-foreground transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {primary}
                  </a>
                ) : (
                  <p className="mt-3 text-base font-semibold tracking-[-0.03em] text-foreground">{primary}</p>
                )}
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{description}</p>
              </article>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
