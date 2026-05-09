import { PrismaClient, ProductType, VisibilityStatus, AvailabilityStatus, PolicyStatus, FulfillmentMethod, UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  await prisma.auditEvent.deleteMany();
  await prisma.supportNote.deleteMany();
  await prisma.fulfillmentRecord.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("buyer123", 10);
  const adminPasswordHash = await bcrypt.hash("admin123", 10);

  await prisma.user.createMany({
    data: [
      {
        email: "buyer@example.com",
        passwordHash,
        displayName: "Demo Buyer",
        role: UserRole.CUSTOMER
      },
      {
        email: "admin@launchcart.test",
        passwordHash: adminPasswordHash,
        displayName: "LaunchCart Admin",
        role: UserRole.ADMIN
      }
    ]
  });

  await prisma.product.createMany({
    data: [
      {
        slug: "launchstack-pro",
        title: "LaunchStack Pro",
        summary: "Source code SaaS starter pack with admin and checkout-ready boundaries.",
        description:
          "A production-oriented source bundle for teams that want domain folders, admin surfaces, validation notes, and deployment guidance from day one.",
        type: ProductType.SOURCE_PACKAGE,
        priceCents: 349000,
        compareAtPriceCents: 499000,
        currency: "VND",
        visibility: VisibilityStatus.PUBLISHED,
        availability: AvailabilityStatus.AVAILABLE,
        policyStatus: PolicyStatus.APPROVED,
        fulfillmentMethod: FulfillmentMethod.SOURCE_BUNDLE,
        categories: ["Source Code", "AI Hot Trend"],
        tags: ["Next.js", "NestJS", "SaaS"],
        image: "/assets/launchstack-pro.svg",
        version: "v2.0.0",
        releaseNotes: "Next/Nest-ready architecture, API DTOs, and deployment checklist.",
        dependencyRequirements: "Node 22, PostgreSQL, Docker, and TypeScript familiarity.",
        supportTerms: "Includes 30 days of setup Q&A.",
        included: ["Source bundle", "Architecture notes", "Seed data", "Validation checklist"],
        soldCount: 128,
        rating: 4.9
      },
      {
        slug: "pluginforge-ui",
        title: "PluginForge UI Kit",
        summary: "Commerce UI components for digital product rails, cards, filters, and admin review.",
        description:
          "A dense but clean UI kit for digital stores selling plugins, templates, utility tools, and license packs.",
        type: ProductType.PLUGIN,
        priceCents: 179000,
        compareAtPriceCents: 259000,
        currency: "VND",
        visibility: VisibilityStatus.PUBLISHED,
        availability: AvailabilityStatus.AVAILABLE,
        policyStatus: PolicyStatus.APPROVED,
        fulfillmentMethod: FulfillmentMethod.FILE_DOWNLOAD,
        categories: ["Tiện ích", "Ưu đãi độc quyền"],
        tags: ["UI Kit", "Commerce", "Dashboard"],
        image: "/assets/pluginforge-ui.svg",
        version: "v2.1.0",
        releaseNotes: "Adds RitoKey-inspired product rail density and mobile cards.",
        dependencyRequirements: "React 19 or compatible component runtime.",
        supportTerms: "Includes component usage examples and one compatibility update.",
        included: ["Components", "Design tokens", "Responsive examples"],
        soldCount: 92,
        rating: 4.8
      },
      {
        slug: "cloudops-license-pack",
        title: "CloudOps License Pack",
        summary: "Legally transferable training activation pack with auditable delivery.",
        description:
          "A sandbox license product used to prove safe key assignment, fulfillment records, and order-linked access.",
        type: ProductType.LICENSE_KEY,
        priceCents: 99000,
        compareAtPriceCents: 149000,
        currency: "VND",
        visibility: VisibilityStatus.PUBLISHED,
        availability: AvailabilityStatus.AVAILABLE,
        policyStatus: PolicyStatus.APPROVED,
        fulfillmentMethod: FulfillmentMethod.LICENSE_KEY,
        categories: ["Key phần mềm", "Sản phẩm bán chạy"],
        tags: ["License", "Ops", "Activation"],
        image: "/assets/cloudops-license.svg",
        version: "2026.05",
        releaseNotes: "Refreshes activation notes and compatible training environments.",
        dependencyRequirements: "Requires internal training environment.",
        supportTerms: "Includes invalid unused key replacement after admin review.",
        included: ["Activation key", "License terms", "Training setup notes"],
        soldCount: 304,
        rating: 4.7
      },
      {
        slug: "legacy-account-transfer",
        title: "Legacy Account Transfer",
        summary: "Suspended access product retained for trust and safety review.",
        description:
          "This item demonstrates that account or access products stay blocked until legal transfer evidence is approved.",
        type: ProductType.ACCESS_PRODUCT,
        priceCents: 899000,
        compareAtPriceCents: 1199000,
        currency: "VND",
        visibility: VisibilityStatus.REVIEW,
        availability: AvailabilityStatus.PAUSED,
        policyStatus: PolicyStatus.SUSPENDED,
        fulfillmentMethod: FulfillmentMethod.ACCESS_CREDENTIAL,
        categories: ["Tài khoản", "Policy Review"],
        tags: ["Review", "Access", "Restricted"],
        image: "/assets/legacy-account-transfer.svg",
        version: "review-only",
        releaseNotes: "Not available for sale.",
        dependencyRequirements: "Requires legal transfer evidence before publication.",
        supportTerms: "Not available while suspended.",
        included: ["Policy review record"],
        riskNote: "Access products are blocked until legal transfer evidence is approved.",
        soldCount: 0,
        rating: 0
      }
    ]
  });

  console.log("Seeded LaunchCart demo data.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
