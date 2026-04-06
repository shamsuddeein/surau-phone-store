import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { formatPhonePrice, getPhoneImageSrc, type Phone } from "@/lib/phones";

export default function PhoneCard({ phone }: { phone: Phone }) {
  return (
    <Link
      to={`/phone/${phone.id}`}
      className="group block rounded-2xl bg-card overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
    >
      <div className="relative aspect-square overflow-hidden bg-muted/50">
        <img
          src={getPhoneImageSrc(phone.image)}
          alt={phone.name}
          className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          width={768}
          height={768}
        />
        {phone.is_sold ? (
          <Badge className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-sold text-sold-foreground text-[10px] sm:text-xs font-semibold px-2 sm:px-3 py-0.5 sm:py-1">
            Sold
          </Badge>
        ) : (
          <Badge className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-success text-success-foreground text-[10px] sm:text-xs font-semibold px-2 sm:px-3 py-0.5 sm:py-1">
            {phone.condition}
          </Badge>
        )}
      </div>
      <div className="p-3 sm:p-4">
        <p className="text-[10px] sm:text-xs text-muted-foreground font-medium uppercase tracking-wide">{phone.brand}</p>
        <h3 className="text-xs sm:text-sm font-semibold text-foreground mt-0.5 sm:mt-1 truncate">{phone.name}</h3>
        <p className="text-sm sm:text-base font-bold text-primary mt-1 sm:mt-2">{formatPhonePrice(phone.price)}</p>
      </div>
    </Link>
  );
}
