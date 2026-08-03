import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function OrdersPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const user = await prisma.user.findUnique({
    where: {
      clerkId: userId,
    },
  });

  if (!user) {
    return <p>User not found.</p>;
  }

  const orders = await prisma.order.findMany({
    where: {
      userId: user.id,
    },
    include: {
      items: true,
      address: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="container-shell py-16">
      <p className="eyebrow">
  Purchase History
</p>

<h1 className="mt-3 font-display text-5xl text-ink-950 dark:text-white">
  My Orders
</h1>

<p className="mt-4 max-w-2xl text-base leading-7 text-ink-500 dark:text-ink-200">
  View every order you've placed, track its current status,
  and review your purchase details.
</p>

      <div className="mt-10 space-y-6">
        {orders.length === 0 ? (
          <div className="rounded-xl border border-white/10 p-8">
            No orders found.
          </div>
        ) : (
          orders.map((order) => (
            <Link
  key={order.id}
  href={`/orders/${order.id}`}
  className="block rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:border-amber-500/40 hover:bg-white/10 hover:-translate-y-1"
>
              <div className="flex flex-col gap-4 border-b border-white/10 pb-5 md:flex-row md:items-start md:justify-between">
  <div>
    <p className="text-xs uppercase tracking-[0.3em] text-amber-500">
      Order
    </p>

    <h2 className="mt-2 text-2xl font-serif">
      #{order.id.slice(-8).toUpperCase()}
    </h2>

    <p className="mt-2 text-sm text-neutral-400">
      Placed on{" "}
      {new Date(order.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })}
    </p>
  </div>

  <span className="rounded-full bg-amber-500/20 px-5 py-2 text-sm font-medium text-amber-400">
    {order.status}
  </span>
</div>

              <div className="mt-6 space-y-4">
  <p className="text-sm uppercase tracking-[0.25em] text-amber-500">
    Ordered Items
  </p>

  {order.items.map((item) => (
    <div
      key={item.id}
      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-5 py-4"
    >
      <div>
        <h3 className="font-medium text-lg">
          {item.productName}
        </h3>

        <p className="mt-1 text-sm text-neutral-400">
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

              <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-5">
  <div className="flex items-center justify-between text-neutral-400">
    <span>Subtotal</span>
    <span>
      ₹{(order.total / 1.06).toFixed(2)}
    </span>
  </div>

  <div className="mt-3 flex items-center justify-between text-neutral-400">
    <span>Tax (6%)</span>
    <span>
      ₹{(order.total - order.total / 1.06).toFixed(2)}
    </span>
  </div>

  <div className="my-5 border-t border-white/10"></div>

  <div className="flex items-center justify-between">
    <span className="text-2xl font-serif">
      Total
    </span>

    <span className="text-3xl font-bold text-amber-400">
      ₹{order.total}
    </span>
  </div>
</div>
            </Link>
          ))
        )}
      </div>
    </main>
  );
}