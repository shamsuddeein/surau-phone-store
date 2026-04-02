export interface Phone {
  id: string;
  name: string;
  brand: string;
  price: number;
  condition: "New" | "Used";
  description: string;
  image: string;
  is_sold: boolean;
  created_at: string;
}

const STORAGE_KEY = "msurau_phones";

const defaultPhones: Phone[] = [
  {
    id: "1",
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    price: 950000,
    condition: "New",
    description: "Brand new iPhone 15 Pro Max, 256GB, Natural Titanium. Comes with full accessories and 1 year warranty.",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80",
    is_sold: false,
    created_at: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    price: 850000,
    condition: "New",
    description: "Samsung Galaxy S24 Ultra, 256GB, Titanium Black. Brand new with warranty.",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80",
    is_sold: false,
    created_at: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Tecno Camon 20 Pro",
    brand: "Tecno",
    price: 165000,
    condition: "New",
    description: "Tecno Camon 20 Pro, 256GB. Great camera phone at an affordable price.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
    is_sold: false,
    created_at: new Date().toISOString(),
  },
  {
    id: "4",
    name: "iPhone 13",
    brand: "Apple",
    price: 350000,
    condition: "Used",
    description: "Neatly used iPhone 13, 128GB, Blue. Battery health 89%. No scratches.",
    image: "https://images.unsplash.com/photo-1632661674596-df8be59a8f7c?w=600&q=80",
    is_sold: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "5",
    name: "Infinix Note 30 Pro",
    brand: "Infinix",
    price: 145000,
    condition: "New",
    description: "Infinix Note 30 Pro, 256GB. Fast charging, big screen, great performance.",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80",
    is_sold: false,
    created_at: new Date().toISOString(),
  },
  {
    id: "6",
    name: "Samsung Galaxy A54",
    brand: "Samsung",
    price: 220000,
    condition: "Used",
    description: "Clean Samsung Galaxy A54, 128GB. Excellent condition with charger.",
    image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=600&q=80",
    is_sold: false,
    created_at: new Date().toISOString(),
  },
];

export function getPhones(): Phone[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPhones));
    return defaultPhones;
  }
  return JSON.parse(stored);
}

export function getPhone(id: string): Phone | undefined {
  return getPhones().find((p) => p.id === id);
}

export function savePhone(phone: Phone): void {
  const phones = getPhones();
  const idx = phones.findIndex((p) => p.id === phone.id);
  if (idx >= 0) {
    phones[idx] = phone;
  } else {
    phones.unshift(phone);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(phones));
}

export function deletePhone(id: string): void {
  const phones = getPhones().filter((p) => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(phones));
}

export function generateWhatsAppLink(phone: Phone): string {
  const message = `Hello, I want to buy:\n\nPhone: ${phone.name}\nPrice: ₦${phone.price.toLocaleString()}\n\nIs it still available?`;
  return `https://wa.me/234816553665?text=${encodeURIComponent(message)}`;
}
