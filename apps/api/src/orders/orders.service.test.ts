import { describe, expect, it, vi } from "vitest";
import { OrdersService } from "./orders.service";

describe("OrdersService", () => {
  it("creates a paid order, fulfillment, product counter, and audit events in one checkout", async () => {
    const product = {
      id: "prod_1",
      title: "LaunchStack Pro",
      slug: "launchstack-pro",
      type: "SOURCE_PACKAGE",
      priceCents: 349000,
      currency: "VND",
      policyStatus: "APPROVED",
      fulfillmentMethod: "SOURCE_BUNDLE"
    };
    const createdOrder = {
      id: "order_1",
      items: [{ id: "item_1" }]
    };
    const transaction = vi.fn(async (callback) =>
      callback({
        order: {
          create: vi.fn().mockResolvedValue(createdOrder),
          findUniqueOrThrow: vi.fn().mockResolvedValue({ ...createdOrder, fulfillments: [{ id: "ful_1" }] })
        },
        fulfillmentRecord: { create: vi.fn().mockResolvedValue({ id: "ful_1" }) },
        product: { update: vi.fn().mockResolvedValue({}) },
        auditEvent: { createMany: vi.fn().mockResolvedValue({ count: 2 }) }
      })
    );

    const service = new OrdersService(
      { $transaction: transaction } as never,
      { requireSellableProduct: vi.fn().mockResolvedValue(product) } as never
    );

    const result = await service.checkout(
      { sub: "user_1", email: "buyer@example.com", role: "CUSTOMER" },
      "prod_1"
    );

    expect(transaction).toHaveBeenCalledTimes(1);
    expect(result.fulfillments).toEqual([{ id: "ful_1" }]);
  });
});
