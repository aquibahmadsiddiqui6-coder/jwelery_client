"use client";

export function ShippingForm() {
  return (
    <form className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6">
      <h2 className="text-xl font-semibold">Shipping Address</h2>

      <div className="grid gap-4 md:grid-cols-2">
        <input
          type="text"
          placeholder="Full Name"
          className="rounded-lg border border-white/10 bg-transparent p-3"
        />

        <input
          type="email"
          placeholder="Email"
          className="rounded-lg border border-white/10 bg-transparent p-3"
        />

        <input
          type="tel"
          placeholder="Phone Number"
          className="rounded-lg border border-white/10 bg-transparent p-3"
        />

        <input
          type="text"
          placeholder="Country"
          className="rounded-lg border border-white/10 bg-transparent p-3"
        />

        <input
          type="text"
          placeholder="State"
          className="rounded-lg border border-white/10 bg-transparent p-3"
        />

        <input
          type="text"
          placeholder="City"
          className="rounded-lg border border-white/10 bg-transparent p-3"
        />
      </div>

      <textarea
        placeholder="Street Address"
        rows={4}
        className="w-full rounded-lg border border-white/10 bg-transparent p-3"
      />

      <input
        type="text"
        placeholder="ZIP Code"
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