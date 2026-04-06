import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Smartphone, Shield, Heart, Star } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-card">
          <div className="container mx-auto px-4 py-10 sm:py-16 text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              About M SURAU PHONESS
            </h1>
            <p className="text-muted-foreground mt-3 text-sm sm:text-base max-w-lg mx-auto">
              Your trusted source for quality phones and accessories in Gombe.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8 sm:py-12 max-w-3xl">
          <div className="grid gap-6 sm:gap-8">
            <div className="bg-card rounded-2xl border p-5 sm:p-8">
              <h2 className="text-lg sm:text-xl font-bold text-foreground mb-3">Our Story</h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                M SURAU PHONESS is a leading phone store located at 001 SMB Plaza, Gombe Road. 
                We specialize in selling all kinds of phones and accessories — both brand new 
                and quality used devices — at the most competitive prices in the market.
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mt-3">
                Our mission is to provide everyone with access to great phones at prices they 
                can afford, backed by honest service and reliable products.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5">
              {[
                { icon: Shield, title: "Trusted", desc: "Verified quality on every phone we sell" },
                { icon: Heart, title: "Customer First", desc: "Your satisfaction is our priority" },
                { icon: Star, title: "Best Prices", desc: "Competitive pricing on all devices" },
                { icon: Smartphone, title: "Wide Range", desc: "All brands and accessories available" },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-card rounded-xl border p-4 sm:p-5 text-center">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">{title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
