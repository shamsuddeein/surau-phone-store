import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Check, Loader2, MessageCircle } from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPhonePrice, generateWhatsAppLink, getPhone, getPhoneImageSrc } from "@/lib/phones";
import { CONTACT_LINKS, SITE, TRUST_POINTS } from "@/lib/site";

function DetailState({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1 px-3 py-8 sm:px-5 sm:py-12">
        <div className="surface-panel mx-auto max-w-3xl rounded-[2rem] px-6 py-16 text-center sm:py-20">
          <p className="text-2xl font-semibold tracking-[-0.05em] text-foreground">{title}</p>
          {description ? <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">{description}</p> : null}
          <Button asChild variant="outline" className="mt-6">
            <Link to="/">Back to Store</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function PhoneDetail() {
  const { id } = useParams();
  const { data: phone, error, isError, isLoading } = useQuery({
    queryKey: ["phone", id],
    queryFn: () => getPhone(id || ""),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1 flex items-center justify-center px-4">
          <div className="text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-4 text-sm font-medium text-foreground">Loading device details</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (isError) {
    return <DetailState title="Could not load this phone." description={error.message} />;
  }

  if (!phone) {
    return <DetailState title="Phone not found." description="The listing may have been removed, renamed, or sold already." />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1 px-3 py-4 sm:px-5 sm:py-8">
        <div className="mx-auto max-w-6xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-white/78 px-4 py-2 text-sm font-medium text-foreground shadow-[0_12px_30px_rgba(15,23,42,0.05)] transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to store
          </Link>

          <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)] xl:gap-8">
            <section className="surface-panel overflow-hidden rounded-[2.2rem] p-4 sm:p-5">
              <div className="rounded-[1.9rem] bg-[linear-gradient(180deg,#f7fafe,#edf3fb)] p-4 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className={`border-0 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${phone.is_sold ? "bg-sold text-sold-foreground" : "bg-slate-950 text-white"}`}>
                    {phone.is_sold ? "Sold" : "Available"}
                  </Badge>
                  <Badge variant="secondary" className="border-0 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
                    {phone.condition}
                  </Badge>
                </div>

                <img
                  src={getPhoneImageSrc(phone.image)}
                  alt={phone.name}
                  className="mx-auto aspect-[4/5] w-full max-w-[560px] object-contain py-6"
                  width={960}
                  height={1200}
                />
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Brand", value: phone.brand },
                  { label: "Condition", value: phone.condition },
                  { label: "Status", value: phone.is_sold ? "Sold" : "Ready to confirm" },
                ].map((item) => (
                  <div key={item.label} className="rounded-[1.4rem] bg-white/76 px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">{item.label}</p>
                    <p className="mt-2 text-base font-semibold tracking-[-0.03em] text-foreground">{item.value}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="surface-panel rounded-[2.2rem] px-5 py-6 sm:px-7 sm:py-7">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">{SITE.shortName}</p>
              <h1 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.06em] text-foreground sm:text-4xl">
                {phone.name}
              </h1>
              <p className="mt-3 text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground">{phone.brand}</p>

              <div className="mt-6 flex flex-wrap items-end gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">Price</p>
                  <p className="mt-2 text-3xl font-semibold tracking-[-0.06em] text-foreground sm:text-4xl">{formatPhonePrice(phone.price)}</p>
                </div>
                <p className="pb-1 text-sm text-muted-foreground">Confirm current stock before payment on WhatsApp.</p>
              </div>

              <div className="mt-6 rounded-[1.7rem] bg-white/74 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                <p className="text-sm font-semibold text-foreground">Overview</p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                  {phone.description || "This device is available with clear condition details and direct WhatsApp support from the store."}
                </p>
              </div>

              <div className="mt-5 space-y-3">
                {TRUST_POINTS.map((point) => (
                  <div key={point} className="flex items-start gap-3 rounded-[1.4rem] bg-white/70 px-4 py-3 shadow-[0_12px_30px_rgba(15,23,42,0.04)]">
                    <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-medium leading-6 text-foreground">{point}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3">
                {phone.is_sold ? (
                  <>
                    <div className="rounded-[1.7rem] border border-sold/20 bg-sold/10 px-5 py-4">
                      <p className="text-sm font-semibold text-foreground">This phone has already been sold.</p>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">Message us and we can help you find a similar device from the next available stock.</p>
                    </div>
                    <Button asChild size="lg" variant="outline" className="w-full justify-center gap-2">
                      <a href={CONTACT_LINKS.whatsapp} target="_blank" rel="noreferrer">
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Ask About Similar Phones
                      </a>
                    </Button>
                  </>
                ) : (
                  <Button asChild size="lg" className="w-full justify-center gap-2">
                    <a href={generateWhatsAppLink(phone)} target="_blank" rel="noreferrer">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Buy on WhatsApp
                    </a>
                  </Button>
                )}
              </div>

              <div className="mt-6 rounded-[1.7rem] bg-slate-950 px-5 py-5 text-white shadow-[0_24px_60px_rgba(15,23,42,0.18)]">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">Visit or Call</p>
                <p className="mt-3 text-lg font-semibold tracking-[-0.04em]">{SITE.address}</p>
                <p className="mt-2 text-sm leading-6 text-white/72">
                  Prefer to inspect the device first? Call {SITE.phoneDisplay} or visit during {SITE.hoursLabel}.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
