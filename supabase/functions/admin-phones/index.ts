import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { password, action, phone, phoneId } = body;

    // Validate admin password
    if (!password || typeof password !== "string") {
      return jsonResponse({ error: "Password is required" }, 400);
    }

    const adminPassword = Deno.env.get("ADMIN_PASSWORD");
    if (!adminPassword || password !== adminPassword) {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }

    // Validate action
    if (!action || !["save", "delete", "upload_image", "change_password"].includes(action)) {
      return jsonResponse({ error: "Invalid action" }, 400);
    }

    if (action === "change_password") {
      const newPassword = body.newPassword;
      if (!newPassword || typeof newPassword !== "string" || newPassword.length < 6) {
        return jsonResponse({ error: "New password must be at least 6 characters" }, 400);
      }

      // Update the secret via Supabase Management API is not available,
      // so we store the new password in a config table
      const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
      const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
      const { createClient } = await import("https://esm.sh/@supabase/supabase-js@2.49.4");
      const sb = createClient(supabaseUrl, serviceRoleKey);

      // Upsert into admin_config table
      const { error: upsertError } = await sb
        .from("admin_config")
        .upsert({ key: "admin_password", value: newPassword.trim() }, { onConflict: "key" });

      if (upsertError) return jsonResponse({ error: upsertError.message }, 500);
      return jsonResponse({ success: true });
    }

    // Create service-role client to bypass RLS
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    if (action === "save") {
      if (!phone || !phone.name || !phone.price) {
        return jsonResponse({ error: "Phone name and price are required" }, 400);
      }

      const phoneData = {
        name: String(phone.name).slice(0, 255),
        brand: String(phone.brand || "Other").slice(0, 100),
        price: Math.max(0, Math.floor(Number(phone.price))),
        condition: phone.condition === "Used" ? "Used" : "New",
        description: String(phone.description || "").slice(0, 2000),
        image: String(phone.image || "").slice(0, 2000),
        is_sold: Boolean(phone.is_sold),
      };

      if (phone.id) {
        const { data, error } = await supabase
          .from("phones")
          .update(phoneData)
          .eq("id", phone.id)
          .select()
          .single();

        if (error) return jsonResponse({ error: error.message }, 500);
        return jsonResponse({ phone: data });
      } else {
        const { data, error } = await supabase
          .from("phones")
          .insert(phoneData)
          .select()
          .single();

        if (error) return jsonResponse({ error: error.message }, 500);
        return jsonResponse({ phone: data });
      }
    }

    if (action === "delete") {
      if (!phoneId || typeof phoneId !== "string") {
        return jsonResponse({ error: "Phone ID is required" }, 400);
      }

      const { error } = await supabase.from("phones").delete().eq("id", phoneId);
      if (error) return jsonResponse({ error: error.message }, 500);
      return jsonResponse({ success: true });
    }

    if (action === "upload_image") {
      if (!body.fileName || !body.fileBase64 || !body.contentType) {
        return jsonResponse({ error: "File data is required" }, 400);
      }

      const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
      if (!allowedTypes.includes(body.contentType)) {
        return jsonResponse({ error: "Invalid file type" }, 400);
      }

      const raw = Uint8Array.from(atob(body.fileBase64), (c) => c.charCodeAt(0));

      const { error } = await supabase.storage
        .from("phone-images")
        .upload(body.fileName, raw, {
          contentType: body.contentType,
          cacheControl: "3600",
          upsert: false,
        });

      if (error) return jsonResponse({ error: error.message }, 500);

      const { data: urlData } = supabase.storage
        .from("phone-images")
        .getPublicUrl(body.fileName);

      return jsonResponse({ url: urlData.publicUrl });
    }

    return jsonResponse({ error: "Unknown action" }, 400);
  } catch {
    return jsonResponse({ error: "Invalid request" }, 400);
  }
});
