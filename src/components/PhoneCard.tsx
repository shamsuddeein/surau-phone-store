import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatPhonePrice, getPhoneImageSrc, type Phone } from "@/lib/phones";

export default function PhoneCard({ phone }: { phone: Phone }) {
  return (
    <Link
      to={`/phone/${phone.id}`}
      className="group surface-panel block h-full overflow-hidden rounded-[2rem] p-3 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(15,23,42,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <div className="relative overflow-hidden rounded-[1.6rem] bg-[linear-gradient(180deg,#f8fbff,#edf3fb)]">
        <div className="absolute inset-x-3 top-3 z-10 flex items-start justify-between gap-2 sm:inset-x-4 sm:top-4">
          <Badge
            className={`border-0 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
              phone.is_sold ? "bg-sold text-sold-foreground" : "bg-slate-950 text-white"
            }`}
          >
            {phone.is_sold ? "Sold" : phone.condition}
          </Badge>
          <span className="rounded-full bg-white/82 px-3 py-1 text-[11px] font-medium text-muted-foreground shadow-[0_10px_24px_rgba(15,23,42,0.05)]">
            {phone.brand}
          </span>
        </div>

        <img
          src={getPhoneImageSrc(phone.image)}
          alt={phone.name}
          className="mx-auto aspect-[4/5] w-full object-contain px-4 pb-4 pt-12 transition-transform duration-500 group-hover:scale-[1.03] sm:px-6 sm:pb-5 sm:pt-14"
          loading="lazy"
          width={768}
          height={960}
        />
      </div>

      <div className="px-1 pb-1 pt-4">
        <h3 className="text-lg font-semibold tracking-[-0.04em] text-foreground">{phone.name}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {phone.is_sold ? "This device has already been purchased." : "View full details, pricing, and confirm availability on WhatsApp."}
        </p>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">Price</p>
            <p className="mt-1 text-xl font-semibold tracking-[-0.04em] text-foreground">{formatPhonePrice(phone.price)}</p>
          </div>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors duration-200 group-hover:text-primary">
            {phone.is_sold ? "View details" : "Shop now"}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
