import { prisma } from "./prisma";

export async function getAllProducts() {
  return prisma.product.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getFeaturedProducts() {
  return prisma.product.findMany({
    where: {
      featured: true,
    },
    take: 4,
  });
}

export async function getProduct(id: string) {
  return prisma.product.findUnique({
    where: {
      id,
    },
  });
}
export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: {
      id: slug,
    },
  });
}

export async function getRelatedProducts(category: string, id: string) {
  return prisma.product.findMany({
    where: {
      category,
      NOT: {
        id,
      },
    },
    take: 4,
  });
}