import { describe, expect, it } from "vitest";
import { products } from "../data/catalog";
import {
  canPurchase,
  createAuditEvent,
  createFulfillmentRecord,
  createPaidOrder,
  getSellableProducts,
  validateCheckout
} from "./storefront";

const fixedNow = new Date("2026-05-09T12:00:00.000Z");

function idFactory() {
  let count = 0;
  return () => {
    count += 1;
    return `id-${count}`;
  };
}

describe("storefront domain", () => {
  it("exposes only published, available, policy-approved products for purchase", () => {
    const sellable = getSellableProducts(products);

    expect(sellable.map((product) => product.slug)).toEqual([
      "launchstack-pro",
      "pluginforge-ui",
      "cloudops-license-pack"
    ]);
    expect(canPurchase(products[3])).toEqual({
      allowed: false,
      reason: "Product is not published."
    });
  });

  it("validates checkout eligibility and customer email", () => {
    expect(validateCheckout(products[0], "buyer@example.com")).toEqual([]);
    expect(validateCheckout(products[0], "bad-email")).toEqual([
      "A valid email address is required."
    ]);
    expect(validateCheckout(products[3], "buyer@example.com")).toEqual([
      "Product is not published."
    ]);
  });

  it("creates a paid order with captured product terms", () => {
    const order = createPaidOrder({
      product: products[0],
      customerEmail: "Buyer@Example.com",
      now: fixedNow,
      idFactory: idFactory()
    });

    expect(order.id).toBe("id-2");
    expect(order.customerEmail).toBe("buyer@example.com");
    expect(order.items[0]).toMatchObject({
      id: "id-1",
      productTitle: "LaunchStack Pro",
      quantity: 1,
      fulfillmentState: "fulfilled",
      policySnapshot: "approved"
    });
    expect(order.paymentState).toBe("paid");
  });

  it("creates fulfillment and audit evidence for a paid order", () => {
    const order = createPaidOrder({
      product: products[2],
      customerEmail: "buyer@example.com",
      now: fixedNow,
      idFactory: idFactory()
    });
    const fulfillment = createFulfillmentRecord({
      product: products[2],
      order,
      now: fixedNow,
      idFactory: idFactory()
    });
    const event = createAuditEvent({
      actor: "system",
      action: "fulfillment_created",
      targetType: "fulfillment",
      targetId: fulfillment.id,
      message: "Fulfillment access created.",
      now: fixedNow,
      idFactory: idFactory()
    });

    expect(fulfillment.accessLabel).toBe("Sandbox license key");
    expect(fulfillment.accessValue).toContain("SANDBOX");
    expect(fulfillment.deliveryAttempts).toBe(1);
    expect(event).toMatchObject({
      actor: "system",
      action: "fulfillment_created",
      targetType: "fulfillment"
    });
  });
});
