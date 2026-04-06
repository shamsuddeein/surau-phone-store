import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SITE, TRUST_POINTS } from "@/lib/site";
import { Clock3, HeartHandshake, ShieldCheck, Smartphone } from "lucide-react";

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Honest condition details",
    description: "We present new and pre-owned devices clearly so you know what to expect before you contact the store.",
  },
  {
    icon: HeartHandshake,
    title: "Helpful buying support",
    description: "Questions are answered directly on WhatsApp, with fast confirmation on availability and pricing.",
  },
  {
    icon: Smartphone,
    title: "Curated everyday devices",
    description: "The focus is on phones people actually want to carry, use, and rely on every day.",
  },
  {
    icon: Clock3,
    title: "Reliable local service",
    description: `Visit the store at ${SITE.address} during ${SITE.hoursLabel} for direct assistance.`,
  },
] as const;

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1 px-3 py-4 sm:px-5 sm:py-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <section className="surface-panel overflow-hidden rounded-[2.3rem] px-5 py-10 sm:px-8 sm:py-14">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">About the Store</p>
                <h1 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.06em] text-foreground sm:text-5xl">
                  A calmer way to shop for phones in Gombe.
                </h1>
                <p className="mt-5 text-pretty text-base leading-8 text-muted-foreground sm:text-lg">
                  {SITE.brandName} is built around straightforward product presentation, careful sourcing, and direct communication.
                  Whether you want a brand-new device or a dependable pre-owned phone, the goal is the same: make it easy to
                  find the right fit and confirm it with confidence.
                </p>
              </div>

              <div className="space-y-3 rounded-[2rem] bg-slate-950 px-5 py-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.18)]">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">What Matters Here</p>
                {TRUST_POINTS.map((point) => (
                  <div key={point} className="rounded-[1.3rem] bg-white/8 px-4 py-3">
                    <p className="text-sm font-medium leading-6 text-white/88">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
            <div className="surface-panel rounded-[2rem] px-5 py-6 sm:px-6 sm:py-7">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Our Story</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.05em] text-foreground sm:text-3xl">Thoughtful selection over noisy selling.</h2>
              <div className="mt-5 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
                <p>
                  The store serves customers looking for dependable phones and accessories without the confusion that often comes
                  with online listings. Clear prices, accurate condition notes, and direct contact matter more than flashy promises.
                </p>
                <p>
                  That approach is why the storefront is simple by design. You can browse online, shortlist what you like, and then
                  speak with the shop directly to confirm availability before paying.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {VALUES.map(({ icon: Icon, title, description }) => (
                <article key={title} className="surface-panel rounded-[1.8rem] px-5 py-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-[-0.04em] text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{description}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
