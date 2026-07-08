import { ShippingForm } from "@/components/shipping-form";
import { OrderSummary } from "@/components/order-summary";

export default function CheckoutPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.3em] text-amber-600">
          Checkout
        </p>

        <h1 className="mt-2 text-5xl font-serif">
          Secure Checkout
        </h1>

        <p className="mt-4 max-w-2xl text-neutral-500">
          Complete your order by providing your shipping details and
          selecting your preferred payment method.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <ShippingForm />

        <OrderSummary />
      </div>
    </main>
  );
}