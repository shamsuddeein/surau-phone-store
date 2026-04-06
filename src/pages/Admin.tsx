import { useId, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, Edit2, ImageIcon, KeyRound, Loader2, Lock, Plus, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";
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

const BRANDS = ["Apple", "Samsung", "Tecno", "Infinix", "Xiaomi", "Nokia", "Huawei", "Other"];

const labelClassName = "mb-2 block text-sm font-medium text-foreground";
const selectClassName =
  "h-11 w-full rounded-2xl border border-white/70 bg-white/82 px-4 text-sm text-foreground shadow-[0_14px_34px_rgba(15,23,42,0.05)] backdrop-blur focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
const textareaClassName =
  "min-h-[120px] w-full rounded-[1.5rem] border border-white/70 bg-white/82 px-4 py-3 text-sm text-foreground shadow-[0_14px_34px_rgba(15,23,42,0.05)] backdrop-blur placeholder:text-muted-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

function AdminLogin({ onAuthenticated }: { onAuthenticated: () => void }) {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const passwordId = useId();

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
      <main id="main-content" className="flex-1 px-3 py-8 sm:px-5 sm:py-12">
        <form onSubmit={handleSubmit} className="surface-panel mx-auto w-full max-w-md rounded-[2rem] px-6 py-7 sm:px-7">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Lock className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="mt-4 text-2xl font-semibold tracking-[-0.05em] text-foreground">Admin access</h1>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">Sign in to manage the store inventory, pricing, and sold status.</p>
          </div>

          <div className="mt-6">
            <label htmlFor={passwordId} className={labelClassName}>
              Password
            </label>
            <Input
              id={passwordId}
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              placeholder="Enter admin password"
              autoComplete="current-password"
              autoFocus
              aria-describedby={error ? `${passwordId}-error` : undefined}
            />
            {error ? (
              <p id={`${passwordId}-error`} role="alert" className="mt-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}
          </div>

          <Button type="submit" className="mt-6 w-full" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : "Enter admin panel"}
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
  const nameId = useId();
  const brandId = useId();
  const priceId = useId();
  const conditionId = useId();
  const imageUrlId = useId();
  const descriptionId = useId();
  const soldId = useId();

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
      toast.success("Image uploaded");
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
    <form onSubmit={handleSubmit} className="surface-panel rounded-[2rem] px-5 py-5 sm:px-6 sm:py-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.04em] text-foreground">{initial ? "Edit phone" : "Add new phone"}</h2>
          <p className="mt-1 text-sm leading-7 text-muted-foreground">Use clear names, accurate pricing, and an image that matches the listing.</p>
        </div>
        <Badge variant="secondary" className="border-0 bg-white/76 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground">
          Inventory Form
        </Badge>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={nameId} className={labelClassName}>
            Name
          </label>
          <Input
            id={nameId}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="iPhone 15 Pro"
            required
          />
        </div>

        <div>
          <label htmlFor={brandId} className={labelClassName}>
            Brand
          </label>
          <select id={brandId} value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className={selectClassName}>
            {BRANDS.map((brand) => (
              <option key={brand}>{brand}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={priceId} className={labelClassName}>
            Price (NGN)
          </label>
          <Input
            id={priceId}
            type="number"
            inputMode="numeric"
            min={0}
            value={form.price || ""}
            onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
            required
          />
        </div>

        <div>
          <label htmlFor={conditionId} className={labelClassName}>
            Condition
          </label>
          <select
            id={conditionId}
            value={form.condition}
            onChange={(e) => setForm({ ...form, condition: e.target.value as "New" | "Used" })}
            className={selectClassName}
          >
            <option>New</option>
            <option>Used</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <div className="mb-2 flex items-center justify-between gap-3">
            <label htmlFor={imageUrlId} className="text-sm font-medium text-foreground">
              Phone image
            </label>
            <p className="text-xs text-muted-foreground">Upload a file or paste a hosted image URL.</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_100px]">
            <div className="space-y-3">
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="w-full justify-center gap-2"
              >
                {uploading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Uploading image
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" aria-hidden="true" />
                    Upload image
                  </>
                )}
              </Button>
              <Input
                id={imageUrlId}
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="Paste image URL"
              />
            </div>

            <div className="flex h-[100px] items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/70 bg-[linear-gradient(180deg,#f8fbff,#edf3fb)] shadow-[0_14px_34px_rgba(15,23,42,0.05)]">
              {form.image ? (
                <img src={getPhoneImageSrc(form.image)} alt={`${form.name || "Phone"} preview`} className="h-full w-full object-contain p-2" />
              ) : (
                <ImageIcon className="h-7 w-7 text-muted-foreground/50" aria-hidden="true" />
              )}
            </div>
          </div>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={descriptionId} className={labelClassName}>
            Description
          </label>
          <textarea
            id={descriptionId}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={4}
            className={textareaClassName}
            placeholder="Add any useful notes about storage, color, battery, accessories, or condition."
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor={soldId}
            className="flex items-center gap-3 rounded-[1.4rem] bg-white/70 px-4 py-3 text-sm font-medium text-foreground shadow-[0_12px_30px_rgba(15,23,42,0.04)]"
          >
            <input
              id={soldId}
              type="checkbox"
              checked={form.is_sold}
              onChange={(e) => setForm({ ...form, is_sold: e.target.checked })}
              className="h-4 w-4 rounded border-border"
            />
            Mark this phone as sold
          </label>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button type="submit" className="gap-2">
          <Check className="h-4 w-4" aria-hidden="true" />
          Save phone
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel} className="gap-2">
          <X className="h-4 w-4" aria-hidden="true" />
          Cancel
        </Button>
      </div>
    </form>
  );
}

function ChangePasswordForm({ onDone }: { onDone: () => void }) {
  const [newPass, setNewPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const newPassId = useId();
  const confirmId = useId();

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
      toast.success("Password changed");
      onDone();
    } catch (passwordError) {
      toast.error(passwordError instanceof Error ? passwordError.message : "Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="surface-panel mb-5 rounded-[2rem] px-5 py-5 sm:px-6 sm:py-6">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
          <KeyRound className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-lg font-semibold tracking-[-0.04em] text-foreground">Change admin password</h2>
          <p className="text-sm leading-7 text-muted-foreground">Use a password with at least six characters.</p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={newPassId} className={labelClassName}>
            New password
          </label>
          <Input
            id={newPassId}
            type="password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            autoComplete="new-password"
          />
        </div>
        <div>
          <label htmlFor={confirmId} className={labelClassName}>
            Confirm password
          </label>
          <Input
            id={confirmId}
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button type="submit" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : "Update password"}
        </Button>
        <Button type="button" variant="ghost" onClick={onDone}>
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
      toast.success("Phone saved");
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
      <main id="main-content" className="flex-1 px-3 py-4 sm:px-5 sm:py-8">
        <div className="mx-auto max-w-5xl">
          <section className="surface-panel rounded-[2rem] px-5 py-5 sm:px-6 sm:py-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Admin</p>
                <h1 className="mt-2 text-3xl font-semibold tracking-[-0.06em] text-foreground">Manage store inventory</h1>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
                  Add new phones, update pricing, mark sold stock, and keep the storefront current.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {!adding && !editing ? (
                  <Button onClick={() => setAdding(true)} className="gap-2">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Add phone
                  </Button>
                ) : null}
                <Button onClick={() => setShowChangePassword((value) => !value)} variant="outline" className="gap-2">
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  {showChangePassword ? "Hide password form" : "Password"}
                </Button>
                <Button onClick={handleLogout} variant="outline">
                  Logout
                </Button>
              </div>
            </div>
          </section>

          {showChangePassword ? <ChangePasswordForm onDone={() => setShowChangePassword(false)} /> : null}

          {adding || editing ? (
            <div className="mt-5">
              <PhoneForm
                initial={editing || undefined}
                onSave={handleSave}
                onCancel={() => {
                  setAdding(false);
                  setEditing(null);
                }}
              />
            </div>
          ) : null}

          <section className="mt-5">
            {isLoading ? (
              <div className="surface-panel rounded-[2rem] px-6 py-16 text-center">
                <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
                <p className="mt-4 text-sm font-medium text-foreground">Loading inventory</p>
              </div>
            ) : isError ? (
              <div className="surface-panel rounded-[2rem] px-6 py-10 text-center">
                <p className="text-lg font-semibold tracking-[-0.03em] text-foreground">Could not load phones.</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{error.message}</p>
              </div>
            ) : phones.length === 0 ? (
              <div className="surface-panel rounded-[2rem] px-6 py-10 text-center">
                <p className="text-lg font-semibold tracking-[-0.03em] text-foreground">No phones listed yet.</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">Add the first device to start populating the storefront.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {phones.map((phone) => (
                  <article
                    key={phone.id}
                    className="surface-panel flex flex-col gap-4 rounded-[1.8rem] px-4 py-4 sm:flex-row sm:items-center sm:px-5"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-[1.5rem] bg-[linear-gradient(180deg,#f8fbff,#edf3fb)]">
                        <img src={getPhoneImageSrc(phone.image)} alt={phone.name} className="h-full w-full object-contain p-2" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-lg font-semibold tracking-[-0.04em] text-foreground">{phone.name}</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {phone.brand} . {phone.condition}
                        </p>
                        <p className="mt-2 text-sm font-medium text-foreground">{formatPhonePrice(phone.price)}</p>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-wrap items-center justify-between gap-3 sm:justify-end">
                      {phone.is_sold ? (
                        <Badge className="border-0 bg-sold px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-sold-foreground">
                          Sold
                        </Badge>
                      ) : (
                        <Badge className="border-0 bg-white/78 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground">
                          Available
                        </Badge>
                      )}

                      <div className="flex gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          type="button"
                          onClick={() => toggleSold(phone)}
                          aria-label={phone.is_sold ? `Mark ${phone.name} as available` : `Mark ${phone.name} as sold`}
                          title={phone.is_sold ? "Mark as available" : "Mark as sold"}
                        >
                          {phone.is_sold ? (
                            <Check className="h-4 w-4 text-success" aria-hidden="true" />
                          ) : (
                            <X className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                          )}
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          type="button"
                          onClick={() => setEditing(phone)}
                          aria-label={`Edit ${phone.name}`}
                          title="Edit phone"
                        >
                          <Edit2 className="h-4 w-4" aria-hidden="true" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          type="button"
                          onClick={() => handleDelete(phone.id)}
                          aria-label={`Delete ${phone.name}`}
                          title="Delete phone"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
