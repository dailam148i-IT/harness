import { Injectable } from "@nestjs/common";
import { AuditActor, AuditTarget, FulfillmentState, PaymentState, RefundState } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { ProductsService } from "../products/products.service";
import type { AuthUser } from "../auth/auth.types";

@Injectable()
export class OrdersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly productsService: ProductsService
  ) {}

  myOrders(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      include: {
        items: true,
        fulfillments: true
      },
      orderBy: { createdAt: "desc" }
    });
  }

  async checkout(user: AuthUser, productId: string) {
    const product = await this.productsService.requireSellableProduct(productId);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    return this.prisma.$transaction(async (tx) => {
      const order = await tx.order.create({
        data: {
          userId: user.sub,
          customerEmail: user.email,
          totalCents: product.priceCents,
          currency: product.currency,
          paymentState: PaymentState.PAID,
          fulfillmentState: FulfillmentState.FULFILLED,
          refundState: RefundState.NOT_REQUESTED,
          items: {
            create: {
              productId: product.id,
              productTitle: product.title,
              productType: product.type,
              quantity: 1,
              unitPriceCents: product.priceCents,
              currency: product.currency,
              fulfillmentState: FulfillmentState.FULFILLED,
              policySnapshot: product.policyStatus
            }
          }
        },
        include: { items: true }
      });

      const item = order.items[0];
      await tx.fulfillmentRecord.create({
        data: {
          orderId: order.id,
          orderItemId: item.id,
          userId: user.sub,
          customerEmail: user.email,
          productId: product.id,
          method: product.fulfillmentMethod,
          state: FulfillmentState.FULFILLED,
          accessLabel:
            product.fulfillmentMethod === "LICENSE_KEY"
              ? "Sandbox license key"
              : product.fulfillmentMethod === "SOURCE_BUNDLE"
                ? "Private source bundle"
                : "Private download grant",
          accessValue:
            product.fulfillmentMethod === "LICENSE_KEY"
              ? `LC-${order.id.slice(0, 8).toUpperCase()}-SANDBOX`
              : `/secure-downloads/${product.slug}/${order.id.slice(0, 8)}`,
          expiresAt
        }
      });

      await tx.product.update({
        where: { id: product.id },
        data: { soldCount: { increment: 1 } }
      });

      await tx.auditEvent.createMany({
        data: [
          {
            actor: AuditActor.CUSTOMER,
            action: "sandbox_checkout_paid",
            targetType: AuditTarget.CHECKOUT,
            targetId: order.id,
            userId: user.sub,
            orderId: order.id,
            message: `${user.email} completed sandbox checkout for ${product.title}.`
          },
          {
            actor: AuditActor.SYSTEM,
            action: "fulfillment_created",
            targetType: AuditTarget.FULFILLMENT,
            targetId: order.id,
            userId: user.sub,
            orderId: order.id,
            message: `Fulfillment created for ${product.title}.`
          }
        ]
      });

      return tx.order.findUniqueOrThrow({
        where: { id: order.id },
        include: { items: true, fulfillments: true }
      });
    });
  }
}
