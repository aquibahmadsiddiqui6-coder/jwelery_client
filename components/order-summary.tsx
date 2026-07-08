"use client";

import { useStore } from "@/app/providers";
import { formatCurrency } from "@/lib/utils";

export function OrderSummary() {
  const { cartEntries, subtotal } = useStore();

  const tax = subtotal * 0.06;
  const total = subtotal + tax;

  return (
    <div className="rounded-3xl border p-8">
      <h2 className="text-xl font-semibold mb-6">
        Order Summary
      </h2>

      <div className="space-y-4">
        {cartEntries.map((item) => (
          <div
            key={item.product.id}
            className="flex justify-between"
          >
            <div>
              <p>{item.product.name}</p>
              <p className="text-sm opacity-70">
                Qty: {item.quantity}
              </p>
            </div>

            <p>
              {formatCurrency(
                item.product.price * item.quantity
              )}
            </p>
          </div>
        ))}
      </div>

      <hr className="my-6" />

      <div className="space-y-2">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>

        <div className="flex justify-between">
          <span>Tax</span>
          <span>{formatCurrency(tax)}</span>
        </div>

        <div className="flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
}