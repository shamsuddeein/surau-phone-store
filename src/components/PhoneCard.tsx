import { Link } from "react-router-dom";
import { Phone } from "@/lib/phones";
import { Badge } from "@/components/ui/badge";

export default function PhoneCard({ phone }: { phone: Phone }) {
  return (
    <Link
      to={`/phone/${phone.id}`}
      className="group block rounded-2xl bg-card overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={phone.image}
          alt={phone.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {phone.is_sold && (
          <Badge className="absolute top-3 left-3 bg-sold text-sold-foreground text-xs font-semibold px-3 py-1">
            Sold
          </Badge>
        )}
        {!phone.is_sold && (
          <Badge className="absolute top-3 left-3 bg-success text-success-foreground text-xs font-semibold px-3 py-1">
            {phone.condition}
          </Badge>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{phone.brand}</p>
        <h3 className="text-sm font-semibold text-foreground mt-1 truncate">{phone.name}</h3>
        <p className="text-base font-bold text-primary mt-2">
          ₦{phone.price.toLocaleString()}
        </p>
      </div>
    </Link>
  );
}
