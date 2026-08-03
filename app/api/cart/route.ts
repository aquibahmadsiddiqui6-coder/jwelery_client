import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET - Fetch user's cart
export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json([]);
  }

  let user = await prisma.user.findUnique({
  where: {
    clerkId: userId,
  },
  include: {
    cartItems: {
      include: {
        product: true,
      },
    },
  },
});

  if (!user) {
    user = await prisma.user.create({
  data: {
    clerkId: userId,
  },
  include: {
    cartItems: {
      include: {
        product: true,
      },
    },
  },
});
  }

  return NextResponse.json(user.cartItems);
}

// POST - Add item to cart
export async function POST(req: Request) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { productId, quantity } = await req.json();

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

  const existing = await prisma.cartItem.findFirst({
    where: {
      userId: user.id,
      productId,
    },
  });

  if (existing) {
    await prisma.cartItem.update({
      where: {
        id: existing.id,
      },
      data: {
        quantity: existing.quantity + quantity,
      },
    });
  } else {
    await prisma.cartItem.create({
      data: {
        productId,
        quantity,
        userId: user.id,
      },
    });
  }

  return NextResponse.json({
    success: true,
  });
}