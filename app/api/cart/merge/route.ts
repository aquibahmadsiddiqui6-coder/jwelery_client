import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { cartItems } = await req.json();

  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    return NextResponse.json({ success: true });
  }

  let user = await prisma.user.findUnique({
    where: {
      clerkId: userId,
    },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        clerkId: userId,
      },
    });
  }

  for (const item of cartItems) {
    const existing = await prisma.cartItem.findFirst({
      where: {
        userId: user.id,
        productId: item.productId,
      },
    });

    if (existing) {
      await prisma.cartItem.update({
        where: {
          id: existing.id,
        },
        data: {
          quantity: existing.quantity + item.quantity,
        },
      });
    } else {
      await prisma.cartItem.create({
        data: {
          userId: user.id,
          productId: item.productId,
          quantity: item.quantity,
        },
      });
    }
  }

  return NextResponse.json({
    success: true,
  });
}