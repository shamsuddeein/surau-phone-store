import { useState } from "react";
import { getPhones, savePhone, deletePhone, Phone } from "@/lib/phones";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Trash2, Plus, Edit2, Check, X } from "lucide-react";
import { toast } from "sonner";

const BRANDS = ["Apple", "Samsung", "Tecno", "Infinix", "Xiaomi", "Nokia", "Huawei", "Other"];

function PhoneForm({
  initial,
  onSave,
  onCancel,
}: {
  initial?: Phone;
  onSave: (phone: Phone) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<Omit<Phone, "id" | "created_at">>({
    name: initial?.name || "",
    brand: initial?.brand || BRANDS[0],
    price: initial?.price || 0,
    condition: initial?.condition || "New",
    description: initial?.description || "",
    image: initial?.image || "",
    is_sold: initial?.is_sold || false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price) {
      toast.error("Name and price are required");
      return;
    }
    const phone: Phone = {
      ...form,
      id: initial?.id || Date.now().toString(),
      created_at: initial?.created_at || new Date().toISOString(),
    };
    onSave(phone);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 border space-y-4">
      <h3 className="font-semibold text-foreground">{initial ? "Edit Phone" : "Add New Phone"}</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-muted-foreground mb-1 block">Name *</label>
          <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="iPhone 15 Pro" />
        </div>
        <div>
          <label className="text-sm text-muted-foreground mb-1 block">Brand</label>
          <select
            value={form.brand}
            onChange={(e) => setForm({ ...form, brand: e.target.value })}
            className="w-full h-10 rounded-md border bg-background px-3 text-sm"
          >
            {BRANDS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm text-muted-foreground mb-1 block">Price (₦) *</label>
          <Input type="number" value={form.price || ""} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
        </div>
        <div>
          <label className="text-sm text-muted-foreground mb-1 block">Condition</label>
          <select
            value={form.condition}
            onChange={(e) => setForm({ ...form, condition: e.target.value as "New" | "Used" })}
            className="w-full h-10 rounded-md border bg-background px-3 text-sm"
          >
            <option>New</option>
            <option>Used</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="text-sm text-muted-foreground mb-1 block">Image URL</label>
          <Input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." />
        </div>
        <div className="md:col-span-2">
          <label className="text-sm text-muted-foreground mb-1 block">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3}
            className="w-full rounded-md border bg-background px-3 py-2 text-sm resize-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.is_sold}
            onChange={(e) => setForm({ ...form, is_sold: e.target.checked })}
            className="rounded"
          />
          <label className="text-sm text-muted-foreground">Mark as Sold</label>
        </div>
      </div>

      <div className="flex gap-2 pt-2">
        <Button type="submit" className="gap-1">
          <Check className="w-4 h-4" /> Save
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel} className="gap-1">
          <X className="w-4 h-4" /> Cancel
        </Button>
      </div>
    </form>
  );
}

export default function Admin() {
  const [phones, setPhones] = useState(getPhones());
  const [editing, setEditing] = useState<Phone | null>(null);
  const [adding, setAdding] = useState(false);

  const refresh = () => setPhones(getPhones());

  const handleSave = (phone: Phone) => {
    savePhone(phone);
    refresh();
    setEditing(null);
    setAdding(false);
    toast.success("Phone saved!");
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this phone?")) {
      deletePhone(id);
      refresh();
      toast.success("Phone deleted");
    }
  };

  const toggleSold = (phone: Phone) => {
    savePhone({ ...phone, is_sold: !phone.is_sold });
    refresh();
    toast.success(phone.is_sold ? "Marked as available" : "Marked as sold");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
          {!adding && !editing && (
            <Button onClick={() => setAdding(true)} className="gap-1">
              <Plus className="w-4 h-4" /> Add Phone
            </Button>
          )}
        </div>

        {(adding || editing) && (
          <div className="mb-6">
            <PhoneForm
              initial={editing || undefined}
              onSave={handleSave}
              onCancel={() => { setAdding(false); setEditing(null); }}
            />
          </div>
        )}

        <div className="space-y-3">
          {phones.map((phone) => (
            <div key={phone.id} className="flex items-center gap-4 bg-card rounded-xl p-4 border">
              <img src={phone.image} alt={phone.name} className="w-16 h-16 rounded-lg object-cover bg-muted" />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{phone.name}</p>
                <p className="text-sm text-muted-foreground">₦{phone.price.toLocaleString()} · {phone.condition}</p>
              </div>
              {phone.is_sold && <Badge className="bg-sold text-sold-foreground text-xs">Sold</Badge>}
              <div className="flex gap-1">
                <Button size="sm" variant="ghost" onClick={() => toggleSold(phone)} title="Toggle sold">
                  {phone.is_sold ? <Check className="w-4 h-4 text-success" /> : <X className="w-4 h-4 text-muted-foreground" />}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setEditing(phone)}>
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="ghost" onClick={() => handleDelete(phone.id)}>
                  <Trash2 className="w-4 h-4 text-destructive" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
