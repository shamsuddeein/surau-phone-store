import { useParams, Link } from "react-router-dom";
import { getPhone, generateWhatsAppLink } from "@/lib/phones";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MessageCircle } from "lucide-react";

export default function PhoneDetail() {
  const { id } = useParams();
  const phone = getPhone(id || "");

  if (!phone) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-lg text-muted-foreground">Phone not found.</p>
            <Link to="/" className="text-primary mt-4 inline-block font-medium">← Back to store</Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-6">
        <Link to="/" className="inline-flex items-center gap-1 text-primary text-sm font-medium mb-6 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden bg-card aspect-square">
            <img src={phone.image} alt={phone.name} className="w-full h-full object-cover" />
            {phone.is_sold && (
              <Badge className="absolute top-4 left-4 bg-sold text-sold-foreground text-sm px-4 py-1.5">
                Sold
              </Badge>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wide">{phone.brand}</p>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mt-1">{phone.name}</h1>

            <div className="flex items-center gap-3 mt-4">
              <span className="text-3xl font-bold text-primary">₦{phone.price.toLocaleString()}</span>
              <Badge variant="secondary" className="text-xs">
                {phone.condition}
              </Badge>
            </div>

            <p className="text-muted-foreground mt-6 leading-relaxed">{phone.description}</p>

            {phone.is_sold ? (
              <div className="mt-8 p-4 rounded-xl bg-muted text-center">
                <p className="text-muted-foreground font-medium">This phone has been sold.</p>
              </div>
            ) : (
              <a href={generateWhatsAppLink(phone)} target="_blank" rel="noopener noreferrer" className="mt-8">
                <Button className="w-full h-14 text-base font-semibold rounded-xl bg-[#25D366] hover:bg-[#1da851] text-white gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Buy on WhatsApp
                </Button>
              </a>
            )}

            <div className="mt-8 pt-6 border-t space-y-3 text-sm text-muted-foreground">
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
