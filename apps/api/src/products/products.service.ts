import { Injectable, NotFoundException } from "@nestjs/common";
import { AvailabilityStatus, PolicyStatus, VisibilityStatus } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  listPublic(search?: string, category?: string) {
    return this.prisma.product.findMany({
      where: {
        visibility: VisibilityStatus.PUBLISHED,
        availability: AvailabilityStatus.AVAILABLE,
        policyStatus: PolicyStatus.APPROVED,
        ...(category && category !== "all" ? { categories: { has: category } } : {}),
        ...(search
          ? {
              OR: [
                { title: { contains: search, mode: "insensitive" } },
                { summary: { contains: search, mode: "insensitive" } },
                { tags: { has: search } }
              ]
            }
          : {})
      },
      orderBy: [{ soldCount: "desc" }, { title: "asc" }]
    });
  }

  async getPublicBySlug(slug: string) {
    const product = await this.prisma.product.findUnique({ where: { slug } });
    if (!product) {
      throw new NotFoundException("Product not found.");
    }
    return product;
  }

  async requireSellableProduct(productId: string) {
    const product = await this.prisma.product.findUnique({ where: { id: productId } });
    if (
      !product ||
      product.visibility !== VisibilityStatus.PUBLISHED ||
      product.availability !== AvailabilityStatus.AVAILABLE ||
      product.policyStatus !== PolicyStatus.APPROVED
    ) {
      throw new NotFoundException("Product is not available for purchase.");
    }
    return product;
  }
}
