import { Injectable } from "@nestjs/common";
import { AuditActor, AuditTarget, FulfillmentState, PolicyStatus, UserRole } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import type { AuthUser } from "../auth/auth.types";

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async summary() {
    const [orders, fulfillments, auditEvents, policyQueue, revenue] = await Promise.all([
      this.prisma.order.count(),
      this.prisma.fulfillmentRecord.count(),
      this.prisma.auditEvent.count(),
      this.prisma.product.count({ where: { NOT: { policyStatus: PolicyStatus.APPROVED } } }),
      this.prisma.order.aggregate({ _sum: { totalCents: true } })
    ]);

    return {
      orders,
      fulfillments,
      auditEvents,
      policyQueue,
      revenueCents: revenue._sum.totalCents ?? 0,
      currency: "VND"
    };
  }

  orders() {
    return this.prisma.order.findMany({
      include: { items: true, fulfillments: true },
      orderBy: { createdAt: "desc" }
    });
  }

  fulfillments() {
    return this.prisma.fulfillmentRecord.findMany({
      orderBy: { createdAt: "desc" }
    });
  }

  policyQueue() {
    return this.prisma.product.findMany({
      where: { NOT: { policyStatus: PolicyStatus.APPROVED } },
      orderBy: { updatedAt: "desc" }
    });
  }

  audit() {
    return this.prisma.auditEvent.findMany({
      orderBy: { createdAt: "desc" },
      take: 80
    });
  }

  supportNotes() {
    return this.prisma.supportNote.findMany({
      orderBy: { createdAt: "desc" }
    });
  }

  async addSupportNote(user: AuthUser, customerEmail: string, note: string, orderId?: string) {
    const supportNote = await this.prisma.supportNote.create({
      data: {
        customerEmail,
        orderId,
        authorId: user.sub,
        note,
        visibility: "internal"
      }
    });

    await this.prisma.auditEvent.create({
      data: {
        actor: AuditActor.ADMIN,
        action: "support_note_recorded",
        targetType: AuditTarget.SUPPORT,
        targetId: supportNote.id,
        userId: user.sub,
        orderId,
        message: `${user.email} recorded an internal support note.`
      }
    });

    return supportNote;
  }

  async setFulfillmentState(user: AuthUser, id: string, state: "FULFILLED" | "REVOKED") {
    const record = await this.prisma.fulfillmentRecord.update({
      where: { id },
      data: { state: state === "FULFILLED" ? FulfillmentState.FULFILLED : FulfillmentState.REVOKED }
    });

    await this.prisma.auditEvent.create({
      data: {
        actor: AuditActor.ADMIN,
        action: state === "REVOKED" ? "fulfillment_revoked" : "fulfillment_restored",
        targetType: AuditTarget.FULFILLMENT,
        targetId: id,
        userId: user.sub,
        orderId: record.orderId,
        message: `${user.email} changed fulfillment ${id} to ${state}.`
      }
    });

    return record;
  }

  assertAdminRole(role: UserRole) {
    return role === UserRole.ADMIN;
  }
}
