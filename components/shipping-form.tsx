"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/app/providers";

export function ShippingForm() {
  const router = useRouter();

  const {
    cartEntries,
    subtotal,
    clearCart,
  } = useStore();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [street, setStreet] = useState("");
  const [zipCode, setZipCode] = useState("");

  const tax = subtotal * 0.06;
  const total = subtotal + tax;

  const handleSubmit = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  try {
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fullName,
        email,
        phone,
        country,
        state,
        city,
        street,
        zipCode,
        subtotal,
        tax,
        total,
        items: cartEntries.map((item) => ({
          productId: item.product.id,
          productName: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
        })),
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to create order");
    }

    const data = await response.json();

    clearCart();
    
    router.push(`/order-success/${data.order.id}`);
  } catch (error) {
    console.error(error);
    alert("Failed to create order.");
  }
};
  return (
    <form
  onSubmit={handleSubmit}
  className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6"
>
      <h2 className="text-xl font-semibold">Shipping Address</h2>

      <div className="grid gap-4 md:grid-cols-2">
       <input
  type="text"
  placeholder="Full Name"
  value={fullName}
  onChange={(e) => setFullName(e.target.value)}
  className="rounded-lg border border-white/10 bg-transparent p-3"
/>

        <input
  type="email"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="rounded-lg border border-white/10 bg-transparent p-3"
/>

        <input
  type="tel"
  placeholder="Phone Number"
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
  className="rounded-lg border border-white/10 bg-transparent p-3"
/>

        <input
  type="text"
  placeholder="Country"
  value={country}
  onChange={(e) => setCountry(e.target.value)}
  className="rounded-lg border border-white/10 bg-transparent p-3"
/>

        <input
  type="text"
  placeholder="State"
  value={state}
  onChange={(e) => setState(e.target.value)}
  className="rounded-lg border border-white/10 bg-transparent p-3"
/>
<input
  type="text"
  placeholder="City"
  value={city}
  onChange={(e) => setCity(e.target.value)}
  className="rounded-lg border border-white/10 bg-transparent p-3"
/>
      </div>

      <textarea
  placeholder="Street Address"
  rows={4}
  value={street}
  onChange={(e) => setStreet(e.target.value)}
  className="w-full rounded-lg border border-white/10 bg-transparent p-3"
/>
<input
  type="text"
  placeholder="ZIP Code"
  value={zipCode}
  onChange={(e) => setZipCode(e.target.value)}
  className="w-full rounded-lg border border-white/10 bg-transparent p-3"
/>

      <button
        type="submit"
        className="button-primary w-full"
      >
        Continue to Payment
      </button>
    </form>
  );
}