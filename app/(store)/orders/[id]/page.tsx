import { auth } from "@clerk/nextjs/server";
import { redirect, notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function OrderDetailsPage({
  params,
}: Props) {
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
    notFound();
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
    notFound();
  }

  return (
    <main className="container-shell py-16">
      <p className="eyebrow">
        Order Details
      </p>

      <h1 className="mt-3 font-display text-5xl">
        #{order.id.slice(-8).toUpperCase()}
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <section className="rounded-2xl border border-white/10 bg-white/5 p-8">

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-400">
                Placed on
              </p>

              <h2 className="mt-1 text-xl font-semibold">
                {new Date(order.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </h2>
            </div>

            <span className="rounded-full bg-amber-500/20 px-5 py-2 text-sm text-amber-400">
              {order.status}
            </span>
          </div>

          <div className="mt-10">
            <h3 className="text-lg font-semibold">
              Shipping Address
            </h3>

            <div className="mt-4 space-y-1 text-neutral-300">
              <p>{order.address.fullName}</p>
              <p>{order.address.street}</p>
              <p>
                {order.address.city}, {order.address.state}
              </p>
              <p>
                {order.address.country} - {order.address.zipCode}
              </p>
              <p>{order.address.phone}</p>
              <p>{order.address.email}</p>
            </div>
          </div>

          <div className="mt-10">
            <h3 className="text-lg font-semibold">
              Ordered Items
            </h3>

            <div className="mt-6 space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-5"
                >
                  <div>
                    <h4 className="text-lg font-medium">
                      {item.productName}
                    </h4>

                    <p className="text-sm text-neutral-400">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-lg font-semibold">
                      ₹{item.price * item.quantity}
                    </p>

                    <p className="text-xs text-neutral-500">
                      ₹{item.price} each
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="rounded-2xl border border-white/10 bg-white/5 p-8 h-fit">

          <h2 className="text-2xl font-serif">
            Payment Summary
          </h2>

          <div className="mt-8 space-y-4">

            <div className="flex justify-between text-neutral-400">
              <span>Subtotal</span>
              <span>₹{order.subtotal}</span>
            </div>

            <div className="flex justify-between text-neutral-400">
              <span>Tax</span>
              <span>₹{order.tax}</span>
            </div>

            <div className="border-t border-white/10 pt-4 flex justify-between">
              <span className="text-xl font-semibold">
                Total
              </span>

              <span className="text-2xl font-bold text-amber-400">
                ₹{order.total}
              </span>
            </div>

          </div>

        </aside>
      </div>
    </main>
  );
}