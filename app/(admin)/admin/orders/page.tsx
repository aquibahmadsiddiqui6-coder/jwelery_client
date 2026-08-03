import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { AdminOrderStatus } from "@/components/admin-order-status";

export default async function AdminOrdersPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const ADMIN_USER_ID = "user_3GB8sZGvF8nMtGBpNa4KUFPoQ2K";

  if (userId !== ADMIN_USER_ID) {
    redirect("/");
  }

  const orders = await prisma.order.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      address: true,
      items: true,
    },
  });

  return (
    <main className="px-6 py-10">

      <p className="text-sm uppercase tracking-[0.3em] text-amber-500">
        Admin
      </p>

      <h1 className="mt-3 text-5xl font-serif">
        Orders Management
      </h1>

      <p className="mt-4 text-neutral-400">
        View and manage all customer orders.
      </p>


      <div className="mt-10 space-y-6">

        {orders.length === 0 ? (
          <div className="rounded-xl border border-white/10 p-6">
            No orders found.
          </div>
        ) : (

          orders.map((order) => (

            <div
              key={order.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >

              <div className="flex justify-between items-start">

                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-amber-500">
                    Order
                  </p>

                  <h2 className="mt-2 text-2xl font-semibold">
                    #{order.id.slice(-8).toUpperCase()}
                  </h2>

                  <p className="mt-2 text-neutral-400">
                    {order.address.fullName}
                  </p>

                  <p className="text-sm text-neutral-500">
                    {order.address.city}, {order.address.state}
                  </p>
                </div>


                <AdminOrderStatus
  orderId={order.id}
  currentStatus={order.status}
/>
              </div>


              <div className="mt-6 space-y-3">

                {order.items.map((item) => (

                  <div
                    key={item.id}
                    className="flex justify-between border-b border-white/10 pb-3"
                  >

                    <div>
                      <p>
                        {item.productName}
                      </p>

                      <p className="text-sm text-neutral-400">
                        Qty: {item.quantity}
                      </p>
                    </div>


                    <p>
                      ₹{item.price * item.quantity}
                    </p>

                  </div>

                ))}

              </div>


              <div className="mt-6 flex justify-between text-xl font-bold">

                <span>
                  Total
                </span>

                <span className="text-amber-400">
                  ₹{order.total}
                </span>

              </div>

            </div>

          ))

        )}

      </div>

    </main>
  );
}