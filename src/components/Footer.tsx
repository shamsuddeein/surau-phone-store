import { Smartphone, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-card mt-16">
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Smartphone className="w-5 h-5 text-primary" />
              <span className="font-bold text-foreground">M SURAU PHONESS</span>
            </div>
            <p className="text-sm text-muted-foreground">Sales In All Kinds Of Phones And Accessories</p>
          </div>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>001 SMB Plaza, Gombe Road</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <a href="tel:0816553665" className="hover:text-foreground transition-colors">0816553665</a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} M SURAU PHONESS. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
