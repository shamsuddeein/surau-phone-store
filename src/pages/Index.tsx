import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getPhones } from "@/lib/phones";
import PhoneCard from "@/components/PhoneCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal, Loader2 } from "lucide-react";

export default function Index() {
  const { data: phones = [], isLoading } = useQuery({
    queryKey: ["phones"],
    queryFn: getPhones,
  });
  const [search, setSearch] = useState("");
  const [condition, setCondition] = useState<"All" | "New" | "Used">("All");
  const [sortBy, setSortBy] = useState<"newest" | "price-low" | "price-high">("newest");

  const filtered = useMemo(() => {
    let result = phones.filter(
      (p) =>
        (p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.brand.toLowerCase().includes(search.toLowerCase())) &&
        (condition === "All" || p.condition === condition)
    );
    if (sortBy === "price-low") result.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-high") result.sort((a, b) => b.price - a.price);
    else result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    return result;
  }, [phones, search, condition, sortBy]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-card">
          <div className="container mx-auto px-4 py-8 sm:py-12 md:py-20 text-center">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-foreground tracking-tight">
              Find Your Perfect Phone
            </h1>
            <p className="text-muted-foreground mt-2 sm:mt-3 text-sm sm:text-base md:text-lg max-w-md mx-auto">
              Quality phones and accessories at great prices. Browse, choose, and buy via WhatsApp.
            </p>
            <div className="mt-5 sm:mt-8 max-w-lg mx-auto relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
              <Input
                placeholder="Search by name or brand..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 sm:pl-10 h-10 sm:h-12 rounded-xl bg-background text-sm sm:text-base"
              />
            </div>
          </div>
        </section>

        {/* Filters */}
        <div className="container mx-auto px-4 mt-4 sm:mt-6">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-muted-foreground hidden sm:block flex-shrink-0" />
            <div className="flex items-center gap-1.5 sm:gap-2">
              {(["All", "New", "Used"] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCondition(c)}
                  className={`px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                    condition === c
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="ml-auto text-xs sm:text-sm bg-card border rounded-lg px-2 sm:px-3 py-1 sm:py-1.5 text-muted-foreground flex-shrink-0"
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
            </select>
          </div>
        </div>

        {/* Phone Grid */}
        <div className="container mx-auto px-4 mt-4 sm:mt-6 pb-8 sm:pb-12">
          {isLoading ? (
            <div className="text-center py-16 sm:py-20">
              <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
              <p className="text-muted-foreground text-sm mt-3">Loading phones...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 sm:py-20">
              <p className="text-muted-foreground text-base sm:text-lg">No phones found.</p>
              <p className="text-muted-foreground text-xs sm:text-sm mt-1">Try a different search or filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
              {filtered.map((phone) => (
                <PhoneCard key={phone.id} phone={phone} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
