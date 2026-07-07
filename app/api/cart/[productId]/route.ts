import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type Params = {
  params: Promise<{
    productId: string;
  }>;
};

// DELETE - Remove item from cart
export async function DELETE(req: Request, { params }: Params) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { productId } = await params;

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

  await prisma.cartItem.deleteMany({
    where: {
      userId: user.id,
      productId,
    },
  });

  return NextResponse.json({
    success: true,
  });
}

// PATCH - Update quantity
export async function PATCH(req: Request, { params }: Params) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { quantity } = await req.json();
  const { productId } = await params;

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

  await prisma.cartItem.updateMany({
    where: {
      userId: user.id,
      productId,
    },
    data: {
      quantity,
    },
  });

  return NextResponse.json({
    success: true,
  });
}