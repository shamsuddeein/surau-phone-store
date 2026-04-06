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
  return `https://wa.me/2349124449345?text=${encodeURIComponent(message)}`;
}

export async function changeAdminPassword(newPassword: string): Promise<boolean> {
  const { data, error } = await supabase.functions.invoke("admin-phones", {
    body: {
      password: getAdminPassword(),
      action: "change_password",
      newPassword,
    },
  });

  if (error || data?.error) {
    console.error("Error changing password:", error || data?.error);
    return false;
  }
  // Update session with new password
  sessionStorage.setItem("admin_password", newPassword.trim());
  return true;
}

export async function uploadPhoneImage(file: File): Promise<string | null> {
  const ext = file.name.split(".").pop() || "jpg";
  const fileName = `${crypto.randomUUID()}.${ext}`;

  // Convert file to base64
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const fileBase64 = btoa(binary);

  const { data, error } = await supabase.functions.invoke("admin-phones", {
    body: {
      password: getAdminPassword(),
      action: "upload_image",
      fileName,
      fileBase64,
      contentType: file.type,
    },
  });

  if (error || data?.error) {
    console.error("Error uploading image:", error || data?.error);
    return null;
  }
  return data.url;
}
