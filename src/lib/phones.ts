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

export async function savePhone(phone: Omit<Phone, "id" | "created_at"> & { id?: string; created_at?: string }): Promise<Phone | null> {
  if (phone.id) {
    const { data, error } = await supabase
      .from("phones")
      .update({
        name: phone.name,
        brand: phone.brand,
        price: phone.price,
        condition: phone.condition,
        description: phone.description,
        image: phone.image,
        is_sold: phone.is_sold,
      })
      .eq("id", phone.id)
      .select()
      .single();

    if (error) {
      console.error("Error updating phone:", error);
      return null;
    }
    return data as Phone;
  } else {
    const { data, error } = await supabase
      .from("phones")
      .insert({
        name: phone.name,
        brand: phone.brand,
        price: phone.price,
        condition: phone.condition,
        description: phone.description,
        image: phone.image,
        is_sold: phone.is_sold,
      })
      .select()
      .single();

    if (error) {
      console.error("Error inserting phone:", error);
      return null;
    }
    return data as Phone;
  }
}

export async function deletePhone(id: string): Promise<boolean> {
  const { error } = await supabase.from("phones").delete().eq("id", id);
  if (error) {
    console.error("Error deleting phone:", error);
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

  const { error } = await supabase.storage
    .from("phone-images")
    .upload(fileName, file, { cacheControl: "3600", upsert: false });

  if (error) {
    console.error("Error uploading image:", error);
    return null;
  }

  const { data } = supabase.storage.from("phone-images").getPublicUrl(fileName);
  return data.publicUrl;
}
