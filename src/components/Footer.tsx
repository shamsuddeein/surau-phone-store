import { Smartphone, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-card mt-8 sm:mt-16">
      <div className="container mx-auto px-4 py-6 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1 sm:mb-2">
              <Smartphone className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              <span className="font-bold text-foreground text-sm sm:text-base">M SUGAU PHONESS</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">Sales In All Kinds Of Phones And Accessories</p>
          </div>
          <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>001 SMB Plaza, Gombe Road</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              <a href="tel:09124449345" className="hover:text-foreground transition-colors">09124449345</a>
            </div>
          </div>
        </div>
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t text-center text-[10px] sm:text-xs text-muted-foreground">
          © {new Date().getFullYear()} M SUGAU PHONESS. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
