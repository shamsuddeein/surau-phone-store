import { useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Header from "@/components/Header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import {
  changeAdminPassword,
  deletePhone,
  formatPhonePrice,
  getPhoneImageSrc,
  getPhones,
  savePhone,
  uploadPhoneImage,
  type Phone,
  type PhoneMutationInput,
} from "@/lib/phones";
import { Check, Edit2, ImageIcon, KeyRound, Loader2, Lock, Plus, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";

const BRANDS = ["Apple", "Samsung", "Tecno", "Infinix", "Xiaomi", "Nokia", "Huawei", "Other"];

function AdminLogin({ onAuthenticated }: { onAuthenticated: () => void }) {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError("Enter the admin password");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const { data, error: fnError } = await supabase.functions.invoke<{ error?: string; valid?: boolean }>("verify-admin", {
        body: { password: password.trim() },
      });

      if (fnError) {
        throw fnError;
      }

      if (data?.error) {
        setError(data.error);
        return;
      }

      if (data?.valid) {
        sessionStorage.setItem("admin_auth", "true");
        sessionStorage.setItem("admin_password", password.trim());
        onAuthenticated();
        return;
      }

      setError("Wrong password");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Failed to verify. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4">
        <form onSubmit={handleSubmit} className="w-full max-w-sm bg-card rounded-2xl border p-6 space-y-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Lock className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-lg font-bold text-foreground">Admin Access</h1>
            <p className="text-sm text-muted-foreground mt-1">Enter password to manage phones</p>
          </div>
          <div>
            <Input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              placeholder="Admin password"
              autoFocus
              className="text-sm"
            />
            {error && <p className="text-xs text-destructive mt-1.5">{error}</p>}
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Enter Admin Panel"}
          </Button>
        </form>
      </main>
    </div>
  );
}

function PhoneForm({
  initial,
  onSave,
  onCancel,
}: {
  initial?: Phone;
  onSave: (phone: PhoneMutationInput) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState({
    name: initial?.name || "",
    brand: initial?.brand || BRANDS[0],
    price: initial?.price || 0,
    condition: (initial?.condition || "New") as "New" | "Used",
    description: initial?.description || "",
    image: initial?.image || "",
    is_sold: initial?.is_sold || false,
  });
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB");
      return;
    }

    setUploading(true);

    try {
      const url = await uploadPhoneImage(file);
      setForm((currentForm) => ({ ...currentForm, image: url }));
      toast.success("Image uploaded!");
    } catch (uploadError) {
      toast.error(uploadError instanceof Error ? uploadError.message : "Failed to upload image");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price) {
      toast.error("Name and price are required");
      return;
    }

    onSave({ ...form, id: initial?.id });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-4 sm:p-6 border space-y-4">
      <h3 className="font-semibold text-foreground text-sm sm:text-base">{initial ? "Edit Phone" : "Add New Phone"}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div>
          <label className="text-xs sm:text-sm text-muted-foreground mb-1 block">Name *</label>
          <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="iPhone 15 Pro" className="text-sm" />
        </div>
        <div>
          <label className="text-xs sm:text-sm text-muted-foreground mb-1 block">Brand</label>
          <select value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="w-full h-10 rounded-md border bg-background px-3 text-sm">
            {BRANDS.map((brand) => (
              <option key={brand}>{brand}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs sm:text-sm text-muted-foreground mb-1 block">Price (NGN) *</label>
          <Input type="number" value={form.price || ""} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} className="text-sm" />
        </div>
        <div>
          <label className="text-xs sm:text-sm text-muted-foreground mb-1 block">Condition</label>
          <select
            value={form.condition}
            onChange={(e) => setForm({ ...form, condition: e.target.value as "New" | "Used" })}
            className="w-full h-10 rounded-md border bg-background px-3 text-sm"
          >
            <option>New</option>
            <option>Used</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs sm:text-sm text-muted-foreground mb-1 block">Phone Image</label>
          <div className="flex gap-2 items-start">
            <div className="flex-1 space-y-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="gap-1.5 text-xs sm:text-sm w-full"
              >
                {uploading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="w-3.5 h-3.5" /> Upload Image
                  </>
                )}
              </Button>
              <Input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="Or paste image URL..."
                className="text-xs"
              />
            </div>
            {form.image ? (
              <div className="w-16 h-16 rounded-lg border bg-muted/50 overflow-hidden flex-shrink-0">
                <img src={getPhoneImageSrc(form.image)} alt="Preview" className="w-full h-full object-contain" />
              </div>
            ) : (
              <div className="w-16 h-16 rounded-lg border bg-muted/50 flex items-center justify-center flex-shrink-0">
                <ImageIcon className="w-6 h-6 text-muted-foreground/50" />
              </div>
            )}
          </div>
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs sm:text-sm text-muted-foreground mb-1 block">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3}
            className="w-full rounded-md border bg-background px-3 py-2 text-sm resize-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" checked={form.is_sold} onChange={(e) => setForm({ ...form, is_sold: e.target.checked })} className="rounded" />
          <label className="text-xs sm:text-sm text-muted-foreground">Mark as Sold</label>
        </div>
      </div>
      <div className="flex gap-2 pt-2">
        <Button type="submit" size="sm" className="gap-1 text-xs sm:text-sm">
          <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Save
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={onCancel} className="gap-1 text-xs sm:text-sm">
          <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Cancel
        </Button>
      </div>
    </form>
  );
}

function ChangePasswordForm({ onDone }: { onDone: () => void }) {
  const [newPass, setNewPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPass.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (newPass !== confirm) {
      toast.error("Passwords don't match");
      return;
    }

    setLoading(true);

    try {
      await changeAdminPassword(newPass);
      toast.success("Password changed!");
      onDone();
    } catch (passwordError) {
      toast.error(passwordError instanceof Error ? passwordError.message : "Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-4 sm:p-6 border space-y-3 mb-4">
      <h3 className="font-semibold text-foreground text-sm flex items-center gap-2">
        <KeyRound className="w-4 h-4 text-primary" /> Change Admin Password
      </h3>
      <Input type="password" value={newPass} onChange={(e) => setNewPass(e.target.value)} placeholder="New password" className="text-sm" />
      <Input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Confirm password" className="text-sm" />
      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={loading} className="text-xs sm:text-sm">
          {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Update Password"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={onDone} className="text-xs sm:text-sm">
          Cancel
        </Button>
      </div>
    </form>
  );
}

export default function Admin() {
  const [authenticated, setAuthenticated] = useState(() => sessionStorage.getItem("admin_auth") === "true");
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [editing, setEditing] = useState<Phone | null>(null);
  const [adding, setAdding] = useState(false);
  const queryClient = useQueryClient();

  const { data: phones = [], error, isError, isLoading } = useQuery({
    queryKey: ["phones"],
    queryFn: getPhones,
    enabled: authenticated,
  });

  const saveMutation = useMutation({
    mutationFn: savePhone,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["phones"] });
      setEditing(null);
      setAdding(false);
      toast.success("Phone saved!");
    },
    onError: (mutationError) => {
      toast.error(mutationError instanceof Error ? mutationError.message : "Failed to save phone");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deletePhone,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["phones"] });
      toast.success("Phone deleted");
    },
    onError: (mutationError) => {
      toast.error(mutationError instanceof Error ? mutationError.message : "Failed to delete phone");
    },
  });

  const handleSave = (phone: PhoneMutationInput) => {
    saveMutation.mutate(phone);
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this phone?")) {
      deleteMutation.mutate(id);
    }
  };

  const toggleSold = (phone: Phone) => {
    saveMutation.mutate({ ...phone, is_sold: !phone.is_sold });
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin_auth");
    sessionStorage.removeItem("admin_password");
    setAuthenticated(false);
  };

  if (!authenticated) {
    return <AdminLogin onAuthenticated={() => setAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-4 sm:py-6 max-w-3xl">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-foreground">Admin Panel</h1>
          <div className="flex gap-2">
            {!adding && !editing && (
              <Button onClick={() => setAdding(true)} size="sm" className="gap-1 text-xs sm:text-sm">
                <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Add Phone
              </Button>
            )}
            <Button onClick={() => setShowChangePassword((value) => !value)} variant="outline" size="sm" className="gap-1 text-xs sm:text-sm">
              <KeyRound className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Password</span>
            </Button>
            <Button onClick={handleLogout} variant="outline" size="sm" className="text-xs sm:text-sm">
              Logout
            </Button>
          </div>
        </div>

        {showChangePassword && <ChangePasswordForm onDone={() => setShowChangePassword(false)} />}

        {(adding || editing) && (
          <div className="mb-4 sm:mb-6">
            <PhoneForm
              initial={editing || undefined}
              onSave={handleSave}
              onCancel={() => {
                setAdding(false);
                setEditing(null);
              }}
            />
          </div>
        )}

        {isLoading ? (
          <div className="text-center py-16">
            <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
          </div>
        ) : isError ? (
          <div className="rounded-2xl border bg-card p-6 text-center">
            <p className="text-sm font-medium text-foreground">Could not load phones.</p>
            <p className="mt-1 text-sm text-muted-foreground">{error.message}</p>
          </div>
        ) : phones.length === 0 ? (
          <div className="rounded-2xl border bg-card p-6 text-center">
            <p className="text-sm font-medium text-foreground">No phones yet.</p>
            <p className="mt-1 text-sm text-muted-foreground">Add your first phone to start listing inventory.</p>
          </div>
        ) : (
          <div className="space-y-2 sm:space-y-3">
            {phones.map((phone) => (
              <div key={phone.id} className="flex items-center gap-2 sm:gap-4 bg-card rounded-xl p-2.5 sm:p-4 border">
                <img src={getPhoneImageSrc(phone.image)} alt={phone.name} className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg object-contain bg-muted/50 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-foreground truncate">{phone.name}</p>
                  <p className="text-[10px] sm:text-sm text-muted-foreground">
                    {formatPhonePrice(phone.price)} | {phone.condition}
                  </p>
                </div>
                {phone.is_sold && <Badge className="bg-sold text-sold-foreground text-[10px] sm:text-xs hidden sm:inline-flex">Sold</Badge>}
                <div className="flex gap-0.5 sm:gap-1 flex-shrink-0">
                  <Button size="icon" variant="ghost" onClick={() => toggleSold(phone)} title="Toggle sold" className="h-7 w-7 sm:h-8 sm:w-8">
                    {phone.is_sold ? <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-success" /> : <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground" />}
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => setEditing(phone)} className="h-7 w-7 sm:h-8 sm:w-8">
                    <Edit2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => handleDelete(phone.id)} className="h-7 w-7 sm:h-8 sm:w-8">
                    <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
