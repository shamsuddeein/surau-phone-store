import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPhonePrice, generateWhatsAppLink, getPhone, getPhoneImageSrc } from "@/lib/phones";
import { ArrowLeft, Loader2, MessageCircle } from "lucide-react";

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
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
        <Footer />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="text-center">
            <p className="text-lg text-foreground">Could not load this phone.</p>
            <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
            <Link to="/" className="text-primary mt-4 inline-block font-medium">
              Back to store
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!phone) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="text-center">
            <p className="text-lg text-muted-foreground">Phone not found.</p>
            <Link to="/" className="text-primary mt-4 inline-block font-medium">
              Back to store
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-4 sm:py-6">
        <Link to="/" className="inline-flex items-center gap-1 text-primary text-sm font-medium mb-4 sm:mb-6 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 max-w-5xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden bg-muted/50 aspect-square">
            <img src={getPhoneImageSrc(phone.image)} alt={phone.name} className="w-full h-full object-contain p-4" width={768} height={768} />
            {phone.is_sold && (
              <Badge className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-sold text-sold-foreground text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5">
                Sold
              </Badge>
            )}
          </div>

          <div className="flex flex-col">
            <p className="text-xs sm:text-sm text-muted-foreground font-medium uppercase tracking-wide">{phone.brand}</p>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mt-1">{phone.name}</h1>

            <div className="flex items-center gap-3 mt-3 sm:mt-4">
              <span className="text-2xl sm:text-3xl font-bold text-primary">{formatPhonePrice(phone.price)}</span>
              <Badge variant="secondary" className="text-[10px] sm:text-xs">
                {phone.condition}
              </Badge>
            </div>

            <p className="text-sm sm:text-base text-muted-foreground mt-4 sm:mt-6 leading-relaxed">
              {phone.description || "No description available for this phone yet."}
            </p>

            {phone.is_sold ? (
              <div className="mt-6 sm:mt-8 p-4 rounded-xl bg-muted text-center">
                <p className="text-muted-foreground font-medium text-sm sm:text-base">This phone has been sold.</p>
              </div>
            ) : (
              <a href={generateWhatsAppLink(phone)} target="_blank" rel="noopener noreferrer" className="mt-6 sm:mt-8">
                <Button className="w-full h-12 sm:h-14 text-sm sm:text-base font-semibold rounded-xl bg-[#25D366] hover:bg-[#1da851] text-white gap-2">
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                  Buy on WhatsApp
                </Button>
              </a>
            )}

            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t space-y-2 sm:space-y-3 text-xs sm:text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>Condition</span>
                <span className="text-foreground font-medium">{phone.condition}</span>
              </div>
              <div className="flex justify-between">
                <span>Brand</span>
                <span className="text-foreground font-medium">{phone.brand}</span>
              </div>
              <div className="flex justify-between">
                <span>Status</span>
                <span className={`font-medium ${phone.is_sold ? "text-sold" : "text-success"}`}>
                  {phone.is_sold ? "Sold" : "Available"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
