export type ProductType =
  | "source_package"
  | "template"
  | "plugin"
  | "license_key"
  | "access_product"
  | "documentation_bundle"
  | "configuration_pack";

export type VisibilityStatus =
  | "draft"
  | "review"
  | "published"
  | "hidden"
  | "archived"
  | "removed";

export type AvailabilityStatus =
  | "available"
  | "sold_out"
  | "coming_soon"
  | "paused"
  | "discontinued";

export type PolicyStatus =
  | "unreviewed"
  | "approved"
  | "needs_changes"
  | "rejected"
  | "suspended"
  | "takedown";

export type FulfillmentMethod =
  | "file_download"
  | "source_bundle"
  | "license_key"
  | "access_credential"
  | "external_instruction"
  | "manual_fulfillment";

export type PaymentState =
  | "unpaid"
  | "pending"
  | "paid"
  | "failed"
  | "refunded"
  | "partially_refunded"
  | "disputed"
  | "chargeback";

export type FulfillmentState =
  | "not_started"
  | "pending"
  | "fulfilled"
  | "partially_fulfilled"
  | "manual_review"
  | "revoked"
  | "failed";

export type RefundState =
  | "not_requested"
  | "requested"
  | "approved"
  | "rejected"
  | "processing"
  | "refunded"
  | "partially_refunded";

export type Money = {
  amount: number;
  currency: "USD";
};

export type Product = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  type: ProductType;
  price: Money;
  visibility: VisibilityStatus;
  availability: AvailabilityStatus;
  policyStatus: PolicyStatus;
  categories: string[];
  tags: string[];
  image: string;
  version: string;
  releaseNotes: string;
  dependencyRequirements: string;
  supportTerms: string;
  fulfillmentMethod: FulfillmentMethod;
  included: string[];
  riskNote?: string;
};

export type OrderItem = {
  id: string;
  productId: string;
  productTitle: string;
  productType: ProductType;
  quantity: number;
  unitPrice: Money;
  fulfillmentState: FulfillmentState;
  policySnapshot: PolicyStatus;
};

export type Order = {
  id: string;
  customerEmail: string;
  items: OrderItem[];
  total: Money;
  paymentState: PaymentState;
  fulfillmentState: FulfillmentState;
  refundState: RefundState;
  createdAt: string;
  updatedAt: string;
};

export type FulfillmentRecord = {
  id: string;
  orderId: string;
  orderItemId: string;
  customerEmail: string;
  productId: string;
  method: FulfillmentMethod;
  state: FulfillmentState;
  accessLabel: string;
  accessValue: string;
  expiresAt: string;
  deliveryAttempts: number;
  createdAt: string;
  updatedAt: string;
};

export type AuditEvent = {
  id: string;
  actor: "customer" | "admin" | "system";
  action: string;
  targetType: "product" | "order" | "fulfillment" | "support" | "checkout";
  targetId: string;
  message: string;
  createdAt: string;
};

export type SupportNote = {
  id: string;
  customerEmail: string;
  orderId?: string;
  author: "customer" | "admin";
  visibility: "internal" | "customer_visible";
  note: string;
  createdAt: string;
};

export type StorefrontState = {
  orders: Order[];
  fulfillments: FulfillmentRecord[];
  auditEvents: AuditEvent[];
  supportNotes: SupportNote[];
};
