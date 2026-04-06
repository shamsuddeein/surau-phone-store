import { beforeEach, describe, expect, it, vi } from "vitest";

const { eqMock, fromMock, invokeMock, maybeSingleMock, orderMock, selectMock } = vi.hoisted(() => ({
  eqMock: vi.fn(),
  fromMock: vi.fn(),
  invokeMock: vi.fn(),
  maybeSingleMock: vi.fn(),
  orderMock: vi.fn(),
  selectMock: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: fromMock,
    functions: {
      invoke: invokeMock,
    },
  },
}));

import { formatPhonePrice, generateWhatsAppLink, getPhoneImageSrc, getPhones, savePhone, type Phone } from "@/lib/phones";

function makePhoneRow(overrides: Record<string, unknown> = {}) {
  return {
    id: "phone-1",
    name: " iPhone 15 Pro ",
    brand: " Apple ",
    price: 250000,
    condition: "Used",
    description: null,
    image: null,
    is_sold: false,
    created_at: "2024-01-01T00:00:00.000Z",
    updated_at: "2024-01-01T00:00:00.000Z",
    ...overrides,
  };
}

describe("phones helpers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();

    selectMock.mockReturnValue({
      eq: eqMock,
      order: orderMock,
    });

    eqMock.mockReturnValue({
      maybeSingle: maybeSingleMock,
    });

    fromMock.mockReturnValue({
      select: selectMock,
    });
  });

  it("normalizes nullable phone rows returned from Supabase", async () => {
    orderMock.mockResolvedValue({
      data: [makePhoneRow({ condition: "Refurbished" })],
      error: null,
    });

    await expect(getPhones()).resolves.toEqual([
      {
        id: "phone-1",
        name: "iPhone 15 Pro",
        brand: "Apple",
        price: 250000,
        condition: "New",
        description: "",
        image: "",
        is_sold: false,
        created_at: "2024-01-01T00:00:00.000Z",
      },
    ]);
  });

  it("throws when the admin save function responds with an error payload", async () => {
    sessionStorage.setItem("admin_password", "secret");
    invokeMock.mockResolvedValue({
      data: { error: "Unauthorized" },
      error: null,
    });

    await expect(
      savePhone({
        name: "Galaxy S24",
        brand: "Samsung",
        price: 450000,
        condition: "New",
        description: "",
        image: "",
        is_sold: false,
      }),
    ).rejects.toThrow("Could not save phone: Unauthorized");
  });

  it("formats outbound WhatsApp data consistently", () => {
    const phone: Phone = {
      id: "phone-1",
      name: "Galaxy S24",
      brand: "Samsung",
      price: 450000,
      condition: "New",
      description: "",
      image: "",
      is_sold: false,
      created_at: "2024-01-01T00:00:00.000Z",
    };

    const link = generateWhatsAppLink(phone);
    const message = decodeURIComponent(link.split("text=")[1] || "");

    expect(link).toContain("https://wa.me/2349124449345");
    expect(message).toContain("Phone: Galaxy S24");
    expect(message).toContain("Price: NGN 450,000");
    expect(formatPhonePrice(450000.75)).toBe("NGN 450,000");
    expect(getPhoneImageSrc("")).toBe("/placeholder.svg");
  });
});
