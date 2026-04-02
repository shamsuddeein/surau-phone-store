import { Link } from "react-router-dom";
import { Smartphone } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-xl border-b">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Smartphone className="w-6 h-6 text-primary" />
          <span className="font-bold text-foreground text-lg tracking-tight">M SURAU PHONESS</span>
        </Link>
        <Link
          to="/admin"
          className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          Admin
        </Link>
      </div>
    </header>
  );
}
