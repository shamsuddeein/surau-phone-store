import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-card">
          <div className="container mx-auto px-4 py-10 sm:py-16 text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              Contact Us
            </h1>
            <p className="text-muted-foreground mt-3 text-sm sm:text-base max-w-lg mx-auto">
              Got questions? We'd love to hear from you. Reach out anytime!
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8 sm:py-12 max-w-2xl">
          <div className="grid gap-4 sm:gap-5">
            {[
              { icon: MapPin, title: "Visit Us", info: "001 SMB Plaza, Gombe Road", sub: "Walk in anytime during business hours" },
              { icon: Phone, title: "Call Us", info: "09124449345", sub: "Available Mon–Sat, 9AM–6PM", href: "tel:09124449345" },
              { icon: Clock, title: "Business Hours", info: "Mon – Sat: 9:00 AM – 6:00 PM", sub: "Sunday: Closed" },
            ].map(({ icon: Icon, title, info, sub, href }) => (
              <div key={title} className="bg-card rounded-xl border p-5 sm:p-6 flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{title}</h3>
                  {href ? (
                    <a href={href} className="text-sm text-primary hover:underline mt-0.5 block">{info}</a>
                  ) : (
                    <p className="text-sm text-foreground mt-0.5">{info}</p>
                  )}
                  <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a href="https://wa.me/2349124449345" target="_blank" rel="noopener noreferrer">
              <Button className="h-12 px-8 text-sm font-semibold rounded-xl bg-[#25D366] hover:bg-[#1da851] text-white gap-2">
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
