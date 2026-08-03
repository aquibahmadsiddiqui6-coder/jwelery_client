import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

interface OrderSuccessPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function OrderSuccessPage({
  params,
}: OrderSuccessPageProps) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const { id } = await params;

  const user = await prisma.user.findUnique({
    where: {
      clerkId: userId,
    },
  });

  if (!user) {
    redirect("/");
  }

  const order = await prisma.order.findFirst({
    where: {
      id,
      userId: user.id,
    },
    include: {
      address: true,
      items: true,
    },
  });

  if (!order) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h1 className="text-4xl font-bold">
          Order not found
        </h1>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <div className="rounded-3xl border border-green-500/20 bg-green-500/10 p-10">

        <div className="text-center">
          <div className="text-6xl">🎉</div>

          <h1 className="mt-4 text-4xl font-bold">
            Order Placed Successfully!
          </h1>

          <p className="mt-2 text-neutral-400">
            Thank you for shopping with Luxe & Loom.
          </p>
        </div>

        <div className="mt-10 space-y-6">

          <div>
            <h2 className="font-semibold">Order ID</h2>
            <p className="break-all">{order.id}</p>
          </div>

          <div>
  <h2 className="font-semibold">Status</h2>

  <span className="inline-block rounded-full bg-yellow-500/20 px-3 py-1 text-sm font-medium text-yellow-400">
    {order.status}
  </span>

  <p className="mt-3 text-sm text-neutral-400">
    Ordered on{" "}
    {new Date(order.createdAt).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })}
  </p>
</div>

          <div>
            <h2 className="font-semibold">Shipping Address</h2>

            <p>{order.address.fullName}</p>
            <p>{order.address.street}</p>
            <p>
              {order.address.city}, {order.address.state}
            </p>
            <p>
              {order.address.country} - {order.address.zipCode}
            </p>
          </div>

          <div>
            <h2 className="font-semibold mb-3">
              Ordered Items
            </h2>

            <div className="space-y-2">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between rounded-lg border border-white/10 p-3"
                >
                  <div>
                    <p>{item.productName}</p>
                    <p className="text-sm opacity-70">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <p>
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">

  <h2 className="mb-4 text-xl font-semibold">
    Payment Summary
  </h2>

  <div className="space-y-3">

    <div className="flex justify-between">
      <span className="text-neutral-400">Subtotal</span>
      <span>₹{order.subtotal.toLocaleString()}</span>
    </div>

    <div className="flex justify-between">
      <span className="text-neutral-400">Tax</span>
      <span>₹{order.tax.toLocaleString()}</span>
    </div>

    <hr className="border-white/10" />

    <div className="flex justify-between text-2xl font-bold">
      <span>Total</span>
      <span className="text-amber-400">
        ₹{order.total.toLocaleString()}
      </span>
    </div>

  </div>

</div>

          </div>

          <div className="text-center">
            <Link
              href="/products"
              className="button-primary inline-block"
            >
              Continue Shopping
            </Link>
          </div>

        </div>

      
    </main>
  );
}