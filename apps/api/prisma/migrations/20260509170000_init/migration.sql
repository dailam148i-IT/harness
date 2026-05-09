CREATE TYPE "UserRole" AS ENUM ('CUSTOMER', 'ADMIN');
CREATE TYPE "AccountStatus" AS ENUM ('ACTIVE', 'LOCKED', 'SUSPENDED', 'DELETED', 'PENDING_REVIEW');
CREATE TYPE "ProductType" AS ENUM ('SOURCE_PACKAGE', 'TEMPLATE', 'PLUGIN', 'LICENSE_KEY', 'ACCESS_PRODUCT', 'DOCUMENTATION_BUNDLE', 'CONFIGURATION_PACK');
CREATE TYPE "VisibilityStatus" AS ENUM ('DRAFT', 'REVIEW', 'PUBLISHED', 'HIDDEN', 'ARCHIVED', 'REMOVED');
CREATE TYPE "AvailabilityStatus" AS ENUM ('AVAILABLE', 'SOLD_OUT', 'COMING_SOON', 'PAUSED', 'DISCONTINUED');
CREATE TYPE "PolicyStatus" AS ENUM ('UNREVIEWED', 'APPROVED', 'NEEDS_CHANGES', 'REJECTED', 'SUSPENDED', 'TAKEDOWN');
CREATE TYPE "FulfillmentMethod" AS ENUM ('FILE_DOWNLOAD', 'SOURCE_BUNDLE', 'LICENSE_KEY', 'ACCESS_CREDENTIAL', 'EXTERNAL_INSTRUCTION', 'MANUAL_FULFILLMENT');
CREATE TYPE "PaymentState" AS ENUM ('UNPAID', 'PENDING', 'PAID', 'FAILED', 'REFUNDED', 'PARTIALLY_REFUNDED', 'DISPUTED', 'CHARGEBACK');
CREATE TYPE "FulfillmentState" AS ENUM ('NOT_STARTED', 'PENDING', 'FULFILLED', 'PARTIALLY_FULFILLED', 'MANUAL_REVIEW', 'REVOKED', 'FAILED');
CREATE TYPE "RefundState" AS ENUM ('NOT_REQUESTED', 'REQUESTED', 'APPROVED', 'REJECTED', 'PROCESSING', 'REFUNDED', 'PARTIALLY_REFUNDED');
CREATE TYPE "AuditActor" AS ENUM ('CUSTOMER', 'ADMIN', 'SYSTEM');
CREATE TYPE "AuditTarget" AS ENUM ('PRODUCT', 'ORDER', 'FULFILLMENT', 'SUPPORT', 'CHECKOUT', 'AUTH');

CREATE TABLE "User" (
  "id" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "passwordHash" TEXT NOT NULL,
  "role" "UserRole" NOT NULL DEFAULT 'CUSTOMER',
  "status" "AccountStatus" NOT NULL DEFAULT 'ACTIVE',
  "displayName" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Product" (
  "id" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "summary" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "type" "ProductType" NOT NULL,
  "priceCents" INTEGER NOT NULL,
  "currency" TEXT NOT NULL DEFAULT 'VND',
  "compareAtPriceCents" INTEGER,
  "visibility" "VisibilityStatus" NOT NULL DEFAULT 'DRAFT',
  "availability" "AvailabilityStatus" NOT NULL DEFAULT 'AVAILABLE',
  "policyStatus" "PolicyStatus" NOT NULL DEFAULT 'UNREVIEWED',
  "fulfillmentMethod" "FulfillmentMethod" NOT NULL,
  "categories" TEXT[],
  "tags" TEXT[],
  "image" TEXT NOT NULL,
  "version" TEXT NOT NULL,
  "releaseNotes" TEXT NOT NULL,
  "dependencyRequirements" TEXT NOT NULL,
  "supportTerms" TEXT NOT NULL,
  "included" TEXT[],
  "riskNote" TEXT,
  "soldCount" INTEGER NOT NULL DEFAULT 0,
  "rating" DOUBLE PRECISION NOT NULL DEFAULT 4.8,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Order" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "customerEmail" TEXT NOT NULL,
  "totalCents" INTEGER NOT NULL,
  "currency" TEXT NOT NULL DEFAULT 'VND',
  "paymentState" "PaymentState" NOT NULL DEFAULT 'UNPAID',
  "fulfillmentState" "FulfillmentState" NOT NULL DEFAULT 'NOT_STARTED',
  "refundState" "RefundState" NOT NULL DEFAULT 'NOT_REQUESTED',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Order_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "OrderItem" (
  "id" TEXT NOT NULL,
  "orderId" TEXT NOT NULL,
  "productId" TEXT NOT NULL,
  "productTitle" TEXT NOT NULL,
  "productType" "ProductType" NOT NULL,
  "quantity" INTEGER NOT NULL DEFAULT 1,
  "unitPriceCents" INTEGER NOT NULL,
  "currency" TEXT NOT NULL DEFAULT 'VND',
  "fulfillmentState" "FulfillmentState" NOT NULL DEFAULT 'NOT_STARTED',
  "policySnapshot" "PolicyStatus" NOT NULL,
  CONSTRAINT "OrderItem_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "FulfillmentRecord" (
  "id" TEXT NOT NULL,
  "orderId" TEXT NOT NULL,
  "orderItemId" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "customerEmail" TEXT NOT NULL,
  "productId" TEXT NOT NULL,
  "method" "FulfillmentMethod" NOT NULL,
  "state" "FulfillmentState" NOT NULL DEFAULT 'PENDING',
  "accessLabel" TEXT NOT NULL,
  "accessValue" TEXT NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "deliveryAttempts" INTEGER NOT NULL DEFAULT 1,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "FulfillmentRecord_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "AuditEvent" (
  "id" TEXT NOT NULL,
  "actor" "AuditActor" NOT NULL,
  "action" TEXT NOT NULL,
  "targetType" "AuditTarget" NOT NULL,
  "targetId" TEXT NOT NULL,
  "message" TEXT NOT NULL,
  "userId" TEXT,
  "orderId" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AuditEvent_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "SupportNote" (
  "id" TEXT NOT NULL,
  "customerEmail" TEXT NOT NULL,
  "orderId" TEXT,
  "authorId" TEXT,
  "visibility" TEXT NOT NULL DEFAULT 'internal',
  "note" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SupportNote_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE UNIQUE INDEX "Product_slug_key" ON "Product"("slug");

ALTER TABLE "Order" ADD CONSTRAINT "Order_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "FulfillmentRecord" ADD CONSTRAINT "FulfillmentRecord_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "FulfillmentRecord" ADD CONSTRAINT "FulfillmentRecord_orderItemId_fkey" FOREIGN KEY ("orderItemId") REFERENCES "OrderItem"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "AuditEvent" ADD CONSTRAINT "AuditEvent_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "AuditEvent" ADD CONSTRAINT "AuditEvent_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "SupportNote" ADD CONSTRAINT "SupportNote_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "SupportNote" ADD CONSTRAINT "SupportNote_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
