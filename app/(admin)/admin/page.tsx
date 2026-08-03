import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { products } from "@/lib/products";

export default async function AdminDashboard() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  // Replace this later with your client's Clerk User ID
  const ADMIN_USER_ID = "user_3GB8sZGvF8nMtGBpNa4KUFPoQ2K";

  if (userId !== ADMIN_USER_ID) {
    redirect("/");
  }

  const totalProducts = products.length;

  const totalOrders = await prisma.order.count();

  const pendingOrders = await prisma.order.count({
    where: {
      status: "PENDING",
    },
  });

  const revenue = await prisma.order.aggregate({
    _sum: {
      total: true,
    },
  });

  const recentOrders = await prisma.order.findMany({
    take: 5,
    orderBy: {
      createdAt: "desc",
    },
    include: {
      address: true,
    },
  });

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-[0.3em] text-amber-600">
          Admin Panel
        </p>

        <h1 className="mt-2 text-5xl font-serif">
          Dashboard
        </h1>

        <p className="mt-4 text-neutral-500">
          Manage products, orders, customers and your store from one place.
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm text-neutral-400">
            Products
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            {totalProducts}
          </h2>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm text-neutral-400">
            Orders
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            {totalOrders}
          </h2>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm text-neutral-400">
            Pending Orders
          </p>

          <h2 className="mt-3 text-4xl font-bold text-yellow-400">
            {pendingOrders}
          </h2>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm text-neutral-400">
            Revenue
          </p>

          <h2 className="mt-3 text-4xl font-bold text-green-400">
            ₹{revenue._sum.total?.toLocaleString() ?? 0}
          </h2>
        </div>

      </div>

      {/* Recent Orders */}
      <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">

        <h2 className="mb-6 text-2xl font-bold">
          Recent Orders
        </h2>

        {recentOrders.length === 0 ? (
          <p className="text-neutral-400">
            No orders found.
          </p>
        ) : (
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between rounded-xl border border-white/10 p-4"
              >
                <div>
                  <p className="font-semibold">
                    {order.address.fullName}
                  </p>

                  <p className="text-sm text-neutral-400">
                    #{order.id.slice(-8)}
                  </p>
                </div>

                <div className="font-bold">
                  ₹{order.total.toLocaleString()}
                </div>

                <span className="rounded-full bg-yellow-500/20 px-3 py-1 text-sm text-yellow-400">
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}