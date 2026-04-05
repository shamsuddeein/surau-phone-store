import { supabase } from "@/integrations/supabase/client";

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

export async function getPhones(): Promise<Phone[]> {
  const { data, error } = await supabase
    .from("phones")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching phones:", error);
    return [];
  }
  return (data || []) as Phone[];
}

export async function getPhone(id: string): Promise<Phone | null> {
  const { data, error } = await supabase
    .from("phones")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("Error fetching phone:", error);
    return null;
  }
  return data as Phone | null;
}

function getAdminPassword(): string {
  return sessionStorage.getItem("admin_password") || "";
}

export async function savePhone(phone: Omit<Phone, "id" | "created_at"> & { id?: string; created_at?: string }): Promise<Phone | null> {
  const { data, error } = await supabase.functions.invoke("admin-phones", {
    body: {
      password: getAdminPassword(),
      action: "save",
      phone: {
        id: phone.id,
        name: phone.name,
        brand: phone.brand,
        price: phone.price,
        condition: phone.condition,
        description: phone.description,
        image: phone.image,
        is_sold: phone.is_sold,
      },
    },
  });

  if (error) {
    console.error("Error saving phone:", error);
    return null;
  }
  if (data?.error) {
    console.error("Error saving phone:", data.error);
    return null;
  }
  return data.phone as Phone;
}

export async function deletePhone(id: string): Promise<boolean> {
  const { data, error } = await supabase.functions.invoke("admin-phones", {
    body: {
      password: getAdminPassword(),
      action: "delete",
      phoneId: id,
    },
  });

  if (error || data?.error) {
    console.error("Error deleting phone:", error || data?.error);
    return false;
  }
  return true;
}

export function generateWhatsAppLink(phone: Phone): string {
  const message = `Hello, I want to buy:\n\nPhone: ${phone.name}\nPrice: ₦${phone.price.toLocaleString()}\n\nIs it still available?`;
  return `https://wa.me/234816553665?text=${encodeURIComponent(message)}`;
}

export async function uploadPhoneImage(file: File): Promise<string | null> {
  const ext = file.name.split(".").pop() || "jpg";
  const fileName = `${crypto.randomUUID()}.${ext}`;

  // Upload via admin-phones edge function approach won't work for storage,
  // so we use a direct upload with the project URL
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(
    `${supabaseUrl}/storage/v1/object/phone-images/${fileName}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        "x-upsert": "false",
      },
      body: formData,
    }
  );

  if (!response.ok) {
    console.error("Error uploading image");
    return null;
  }

  const { data } = supabase.storage.from("phone-images").getPublicUrl(fileName);
  return data.publicUrl;
}
