import { useDeferredValue, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PhoneCard from "@/components/PhoneCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getPhones } from "@/lib/phones";
import { CONTACT_LINKS, SITE, TRUST_POINTS } from "@/lib/site";
import { ArrowRight, Check, Loader2, MessageCircle, Search, SlidersHorizontal } from "lucide-react";

const CONDITIONS = ["All", "New", "Used"] as const;
const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
] as const;

type ConditionFilter = (typeof CONDITIONS)[number];
type SortOption = (typeof SORT_OPTIONS)[number]["value"];

export default function Index() {
  const { data: phones = [], error, isError, isLoading } = useQuery({
    queryKey: ["phones"],
    queryFn: getPhones,
  });
  const [search, setSearch] = useState("");
  const [condition, setCondition] = useState<ConditionFilter>("All");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const deferredSearch = useDeferredValue(search);

  const filtered = useMemo(() => {
    const normalizedSearch = deferredSearch.trim().toLowerCase();
    const result = phones.filter(
      (phone) =>
        (phone.name.toLowerCase().includes(normalizedSearch) || phone.brand.toLowerCase().includes(normalizedSearch)) &&
        (condition === "All" || phone.condition === condition),
    );

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else {
      result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    }

    return result;
  }, [condition, deferredSearch, phones, sortBy]);

  const availableCount = useMemo(() => phones.filter((phone) => !phone.is_sold).length, [phones]);

  const conditionCounts = useMemo(
    () => ({
      All: phones.length,
      New: phones.filter((phone) => phone.condition === "New").length,
      Used: phones.filter((phone) => phone.condition === "Used").length,
    }),
    [phones],
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <section className="relative overflow-hidden px-3 pt-4 sm:px-5 sm:pt-6">
          <div className="hero-rings pointer-events-none absolute inset-0 opacity-80" aria-hidden="true" />
          <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-[2rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(248,251,255,0.74))] px-5 py-10 shadow-[0_24px_90px_rgba(15,23,42,0.08)] sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)] lg:px-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">{SITE.eyebrow}</p>
              <h1 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.06em] text-foreground sm:text-5xl lg:text-6xl">
                {SITE.heroTitle}
              </h1>
              <p className="mt-5 max-w-lg text-pretty text-base leading-8 text-muted-foreground sm:text-lg">
                {SITE.heroDescription}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="justify-center gap-2">
                  <a href="#inventory">
                    Browse Inventory
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="justify-center gap-2">
                  <a href={CONTACT_LINKS.whatsapp} target="_blank" rel="noreferrer">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {SITE.whatsappLabel}
                  </a>
                </Button>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {TRUST_POINTS.map((point) => (
                  <div
                    key={point}
                    className="rounded-[1.4rem] border border-white/70 bg-white/74 px-4 py-3 shadow-[0_14px_34px_rgba(15,23,42,0.05)]"
                  >
                    <div className="flex items-start gap-2">
                      <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                      <p className="text-sm font-medium leading-6 text-foreground">{point}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[540px]">
              <div className="surface-panel relative overflow-hidden rounded-[2.4rem] p-4 sm:p-5">
                <div className="flex items-center justify-between rounded-full bg-white/76 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                  <span>Featured Selection</span>
                  <span>{availableCount} Available</span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_180px]">
                  <div className="overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,#f7fafe,#edf3fb)] px-4 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                    <img
                      src="/phones/iphone-15-pro-max.jpg"
                      alt="Featured iPhone"
                      className="mx-auto aspect-[4/5] h-full max-h-[430px] w-full object-contain"
                      width={768}
                      height={960}
                    />
                  </div>

                  <div className="grid gap-3">
                    <div className="overflow-hidden rounded-[1.6rem] bg-[linear-gradient(180deg,#f9fbff,#eef3fb)] px-3 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                      <img
                        src="/phones/iphone-13.jpg"
                        alt="Secondary iPhone"
                        className="mx-auto aspect-square w-full object-contain"
                        width={512}
                        height={512}
                      />
                    </div>
                    <div className="rounded-[1.6rem] bg-slate-950 px-4 py-5 text-white shadow-[0_24px_60px_rgba(15,23,42,0.18)]">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-white/65">Store Promise</p>
                      <p className="mt-3 text-2xl font-semibold tracking-[-0.05em]">{conditionCounts.New}</p>
                      <p className="mt-1 text-sm leading-6 text-white/74">Brand-new devices currently available for same-day WhatsApp confirmation.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="surface-glass absolute -bottom-6 left-4 right-4 rounded-[1.6rem] border border-white/70 px-4 py-4 shadow-[0_24px_70px_rgba(15,23,42,0.12)] sm:left-auto sm:right-6 sm:w-[220px]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">Fresh Arrivals</p>
                <p className="mt-2 text-lg font-semibold tracking-[-0.04em] text-foreground">New stock is added with honest pricing and condition details.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="inventory" className="px-3 pb-8 pt-10 sm:px-5 sm:pb-14 sm:pt-16">
          <div className="mx-auto max-w-6xl">
            <div className="surface-panel rounded-[2rem] px-4 py-5 sm:px-6 sm:py-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Inventory</p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-[-0.05em] text-foreground sm:text-3xl">Browse the collection</h2>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                    Search by brand or model, filter by condition, and confirm the exact device with us on WhatsApp before checkout.
                  </p>
                </div>
                <div className="rounded-full bg-white/78 px-4 py-2 text-sm font-medium text-muted-foreground shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
                  {filtered.length} {filtered.length === 1 ? "device" : "devices"} showing
                </div>
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(240px,0.8fr)]">
                <div className="space-y-2">
                  <label htmlFor="phone-search" className="text-sm font-medium text-foreground">
                    Search inventory
                  </label>
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                    <Input
                      id="phone-search"
                      type="search"
                      placeholder="Search by iPhone, Samsung, Tecno..."
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      className="h-12 pl-11 text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_220px]">
                  <fieldset className="space-y-2">
                    <legend className="text-sm font-medium text-foreground">Condition</legend>
                    <div className="flex flex-wrap gap-2">
                      {CONDITIONS.map((value) => {
                        const active = condition === value;
                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setCondition(value)}
                            aria-pressed={active}
                            className={`rounded-full px-4 py-2 text-sm font-medium transition-[background-color,color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                              active
                                ? "bg-slate-950 text-white shadow-[0_18px_36px_rgba(15,23,42,0.16)]"
                                : "bg-white/78 text-muted-foreground shadow-[0_12px_30px_rgba(15,23,42,0.05)] hover:text-foreground"
                            }`}
                          >
                            {value}
                            <span className={`ml-2 text-xs ${active ? "text-white/70" : "text-muted-foreground/80"}`}>
                              {conditionCounts[value]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="space-y-2">
                    <label htmlFor="sort-by" className="text-sm font-medium text-foreground">
                      Sort by
                    </label>
                    <div className="relative">
                      <SlidersHorizontal className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                      <select
                        id="sort-by"
                        value={sortBy}
                        onChange={(event) => setSortBy(event.target.value as SortOption)}
                        className="h-12 w-full appearance-none rounded-2xl border border-white/70 bg-white/82 px-11 text-sm text-foreground shadow-[0_14px_34px_rgba(15,23,42,0.05)] backdrop-blur focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        {SORT_OPTIONS.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 sm:mt-8">
              {isLoading ? (
                <div className="surface-panel rounded-[2rem] px-6 py-16 text-center sm:py-20">
                  <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                  <p className="mt-4 text-sm font-medium text-foreground">Loading phones</p>
                  <p className="mt-2 text-sm text-muted-foreground">Refreshing the latest listings for the store.</p>
                </div>
              ) : isError ? (
                <div className="surface-panel rounded-[2rem] px-6 py-16 text-center sm:py-20">
                  <p className="text-lg font-semibold tracking-[-0.03em] text-foreground">Could not load the inventory.</p>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted-foreground">{error.message}</p>
                  <Button asChild variant="outline" className="mt-5">
                    <a href={CONTACT_LINKS.whatsapp} target="_blank" rel="noreferrer">
                      Contact on WhatsApp
                    </a>
                  </Button>
                </div>
              ) : filtered.length === 0 ? (
                <div className="surface-panel rounded-[2rem] px-6 py-16 text-center sm:py-20">
                  <p className="text-lg font-semibold tracking-[-0.03em] text-foreground">No phones matched your search.</p>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted-foreground">
                    Try another brand, remove a filter, or message us on WhatsApp if you want help finding a specific model.
                  </p>
                  <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                    <Button variant="outline" onClick={() => {
                      setSearch("");
                      setCondition("All");
                      setSortBy("newest");
                    }}>
                      Clear Filters
                    </Button>
                    <Button asChild>
                      <a href={CONTACT_LINKS.whatsapp} target="_blank" rel="noreferrer">
                        Ask on WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filtered.map((phone) => (
                    <PhoneCard key={phone.id} phone={phone} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
