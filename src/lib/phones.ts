import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

type PhoneRow = Tables<"phones">;

type AdminFunctionError = {
  error?: string;
};

type SavePhoneResponse = AdminFunctionError & {
  phone?: PhoneRow | null;
};

type SuccessResponse = AdminFunctionError & {
  success?: boolean;
};

type UploadImageResponse = AdminFunctionError & {
  url?: string;
};

export type PhoneCondition = "New" | "Used";

export interface Phone {
  id: string;
  name: string;
  brand: string;
  price: number;
  condition: PhoneCondition;
  description: string;
  image: string;
  is_sold: boolean;
  created_at: string;
}

export type PhoneMutationInput = Omit<Phone, "id" | "created_at"> & {
  id?: string;
  created_at?: string;
};

export const PHONE_IMAGE_FALLBACK = "/placeholder.svg";

const WHATSAPP_NUMBER = "2349124449345";
const PRICE_FORMATTER = new Intl.NumberFormat("en-NG", {
  maximumFractionDigits: 0,
});

function createActionError(action: string, reason?: string) {
  return new Error(reason ? `${action}: ${reason}` : action);
}

function isPhoneCondition(value: string | null | undefined): value is PhoneCondition {
  return value === "New" || value === "Used";
}

function normalizePhone(row: PhoneRow): Phone {
  return {
    id: row.id,
    name: row.name.trim(),
    brand: row.brand.trim() || "Other",
    price: Number.isFinite(row.price) ? row.price : 0,
    condition: isPhoneCondition(row.condition) ? row.condition : "New",
    description: row.description?.trim() ?? "",
    image: row.image?.trim() ?? "",
    is_sold: Boolean(row.is_sold),
    created_at: row.created_at,
  };
}

function getAdminPassword(): string {
  if (typeof sessionStorage === "undefined") {
    return "";
  }

  return sessionStorage.getItem("admin_password")?.trim() ?? "";
}

async function invokeAdminFunction<T extends AdminFunctionError>(
  body: Record<string, unknown>,
  failureMessage: string,
): Promise<T> {
  const { data, error } = await supabase.functions.invoke<T>("admin-phones", {
    body,
  });

  if (error) {
    throw createActionError(failureMessage, error.message);
  }

  if (!data) {
    throw createActionError(failureMessage, "empty response");
  }

  if (data.error) {
    throw createActionError(failureMessage, data.error);
  }

  return data;
}

function sanitizePhoneInput(phone: PhoneMutationInput) {
  return {
    id: phone.id,
    name: phone.name.trim(),
    brand: phone.brand.trim() || "Other",
    price: Number.isFinite(phone.price) ? phone.price : 0,
    condition: phone.condition === "Used" ? "Used" : "New",
    description: phone.description.trim(),
    image: phone.image.trim(),
    is_sold: Boolean(phone.is_sold),
  };
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("Could not read image file"));
        return;
      }

      const [, base64 = ""] = reader.result.split(",", 2);
      if (!base64) {
        reject(new Error("Could not encode image file"));
        return;
      }

      resolve(base64);
    };

    reader.onerror = () => {
      reject(new Error("Could not read image file"));
    };

    reader.readAsDataURL(file);
  });
}

export function formatPhonePrice(price: number): string {
  return `NGN ${PRICE_FORMATTER.format(Math.max(0, Math.floor(price || 0)))}`;
}

export function getPhoneImageSrc(image: string): string {
  return image.trim() || PHONE_IMAGE_FALLBACK;
}

export async function getPhones(): Promise<Phone[]> {
  const { data, error } = await supabase
    .from("phones")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw createActionError("Could not fetch phones", error.message);
  }

  return (data ?? []).map(normalizePhone);
}

export async function getPhone(id: string): Promise<Phone | null> {
  const trimmedId = id.trim();
  if (!trimmedId) {
    return null;
  }

  const { data, error } = await supabase
    .from("phones")
    .select("*")
    .eq("id", trimmedId)
    .maybeSingle();

  if (error) {
    throw createActionError("Could not fetch phone", error.message);
  }

  return data ? normalizePhone(data) : null;
}

export async function savePhone(phone: PhoneMutationInput): Promise<Phone> {
  const data = await invokeAdminFunction<SavePhoneResponse>(
    {
      password: getAdminPassword(),
      action: "save",
      phone: sanitizePhoneInput(phone),
    },
    "Could not save phone",
  );

  if (!data.phone) {
    throw createActionError("Could not save phone", "missing phone data");
  }

  return normalizePhone(data.phone);
}

export async function deletePhone(id: string): Promise<void> {
  await invokeAdminFunction<SuccessResponse>(
    {
      password: getAdminPassword(),
      action: "delete",
      phoneId: id,
    },
    "Could not delete phone",
  );
}

export function generateWhatsAppLink(phone: Phone): string {
  const message = [
    "Hello, I want to buy:",
    "",
    `Phone: ${phone.name}`,
    `Price: ${formatPhonePrice(phone.price)}`,
    "",
    "Is it still available?",
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export async function changeAdminPassword(newPassword: string): Promise<void> {
  const trimmedPassword = newPassword.trim();
  if (trimmedPassword.length < 6) {
    throw new Error("New password must be at least 6 characters");
  }

  await invokeAdminFunction<SuccessResponse>(
    {
      password: getAdminPassword(),
      action: "change_password",
      newPassword: trimmedPassword,
    },
    "Could not change admin password",
  );

  if (typeof sessionStorage !== "undefined") {
    sessionStorage.setItem("admin_password", trimmedPassword);
  }
}

export async function uploadPhoneImage(file: File): Promise<string> {
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const fileName = `${crypto.randomUUID()}.${ext}`;
  const fileBase64 = await fileToBase64(file);

  const data = await invokeAdminFunction<UploadImageResponse>(
    {
      password: getAdminPassword(),
      action: "upload_image",
      fileName,
      fileBase64,
      contentType: file.type,
    },
    "Could not upload image",
  );

  if (!data.url) {
    throw createActionError("Could not upload image", "missing image URL");
  }

  return data.url;
}
