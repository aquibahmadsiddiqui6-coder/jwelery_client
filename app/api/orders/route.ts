import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const {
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
      items,
    } = await req.json();

    const user = await prisma.user.findUnique({
      where: {
        clerkId: userId,
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const address = await prisma.address.create({
  data: {
    fullName,
    email,
    phone,
    country,
    state,
    city,
    street,
    zipCode,
    userId: user.id,
  },
});

const order = await prisma.order.create({
  data: {
    subtotal,
    tax,
    total,
    userId: user.id,
    addressId: address.id,
    items: {
      create: items.map((item: any) => ({
        productId: item.productId,
        productName: item.productName,
        price: item.price,
        quantity: item.quantity,
      })),
    },
  },
  include: {
    items: true,
    address: true,
  },
});

return NextResponse.json({
  success: true,
  order,
});
      } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}