export const SITE = {
  brandName: "M Sugau Phones",
  shortName: "M Sugau",
  eyebrow: "Premium Devices In Gombe",
  heroTitle: "Phones Worth Carrying Every Day.",
  heroDescription:
    "New and carefully selected pre-owned phones, presented with honest details and fast WhatsApp support.",
  tagline: "Thoughtfully sourced phones & accessories for work, play, and everyday carry.",
  address: "001 SMB Plaza, Gombe Road",
  phoneDisplay: "09124449345",
  phoneIntl: "2349124449345",
  hoursLabel: "Mon-Sat, 9:00 AM-6:00 PM",
  whatsappLabel: "Chat on WhatsApp",
} as const;

export const CONTACT_LINKS = {
  phone: `tel:${SITE.phoneDisplay}`,
  whatsapp: `https://wa.me/${SITE.phoneIntl}`,
} as const;

export const TRUST_POINTS = [
  "Inspected new & pre-owned devices",
  "Clear availability before payment",
  "Quick replies on WhatsApp",
] as const;
