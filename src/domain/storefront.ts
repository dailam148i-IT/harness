import type {
  AuditEvent,
  FulfillmentRecord,
  FulfillmentState,
  Money,
  Order,
  Product
} from "./types";

type IdFactory = () => string;

const defaultIdFactory: IdFactory = () => crypto.randomUUID();

export function formatMoney(money: Money): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: money.currency,
    maximumFractionDigits: 0
  }).format(money.amount / 100);
}

export function getSellableProducts(products: Product[]): Product[] {
  return products.filter((product) => canPurchase(product).allowed);
}

export function canPurchase(product: Product): { allowed: boolean; reason?: string } {
  if (product.visibility !== "published") {
    return { allowed: false, reason: "Product is not published." };
  }

  if (product.availability !== "available") {
    return { allowed: false, reason: "Product is not available." };
  }

  if (product.policyStatus !== "approved") {
    return { allowed: false, reason: "Product has not passed policy review." };
  }

  return { allowed: true };
}

export function validateCheckout(product: Product, customerEmail: string): string[] {
  const errors: string[] = [];
  const purchase = canPurchase(product);

  if (!purchase.allowed) {
    errors.push(purchase.reason ?? "Product cannot be purchased.");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
    errors.push("A valid email address is required.");
  }

  return errors;
}

export function createPaidOrder(input: {
  product: Product;
  customerEmail: string;
  now?: Date;
  idFactory?: IdFactory;
}): Order {
  const now = input.now ?? new Date();
  const idFactory = input.idFactory ?? defaultIdFactory;
  const orderItemId = idFactory();

  return {
    id: idFactory(),
    customerEmail: input.customerEmail.trim().toLowerCase(),
    items: [
      {
        id: orderItemId,
        productId: input.product.id,
        productTitle: input.product.title,
        productType: input.product.type,
        quantity: 1,
        unitPrice: input.product.price,
        fulfillmentState: "fulfilled",
        policySnapshot: input.product.policyStatus
      }
    ],
    total: input.product.price,
    paymentState: "paid",
    fulfillmentState: "fulfilled",
    refundState: "not_requested",
    createdAt: now.toISOString(),
    updatedAt: now.toISOString()
  };
}

export function createFulfillmentRecord(input: {
  product: Product;
  order: Order;
  now?: Date;
  idFactory?: IdFactory;
}): FulfillmentRecord {
  const now = input.now ?? new Date();
  const idFactory = input.idFactory ?? defaultIdFactory;
  const orderItem = input.order.items[0];
  const expiresAt = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  return {
    id: idFactory(),
    orderId: input.order.id,
    orderItemId: orderItem.id,
    customerEmail: input.order.customerEmail,
    productId: input.product.id,
    method: input.product.fulfillmentMethod,
    state: "fulfilled",
    accessLabel: accessLabelFor(input.product),
    accessValue: accessValueFor(input.product, input.order.id),
    expiresAt: expiresAt.toISOString(),
    deliveryAttempts: 1,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString()
  };
}

export function createAuditEvent(input: {
  actor: AuditEvent["actor"];
  action: string;
  targetType: AuditEvent["targetType"];
  targetId: string;
  message: string;
  now?: Date;
  idFactory?: IdFactory;
}): AuditEvent {
  const now = input.now ?? new Date();
  const idFactory = input.idFactory ?? defaultIdFactory;

  return {
    id: idFactory(),
    actor: input.actor,
    action: input.action,
    targetType: input.targetType,
    targetId: input.targetId,
    message: input.message,
    createdAt: now.toISOString()
  };
}

export function setFulfillmentState(
  record: FulfillmentRecord,
  state: FulfillmentState,
  now = new Date()
): FulfillmentRecord {
  return {
    ...record,
    state,
    updatedAt: now.toISOString()
  };
}

function accessLabelFor(product: Product): string {
  if (product.fulfillmentMethod === "license_key") {
    return "Sandbox license key";
  }

  if (product.fulfillmentMethod === "source_bundle") {
    return "Private source bundle";
  }

  return "Private download grant";
}

function accessValueFor(product: Product, orderId: string): string {
  if (product.fulfillmentMethod === "license_key") {
    return `LC-${orderId.slice(0, 8).toUpperCase()}-SANDBOX`;
  }

  return `/secure-downloads/${product.slug}/${orderId.slice(0, 8)}`;
}
