import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { UserRole } from "@prisma/client";
import { CurrentUser } from "../common/current-user.decorator";
import type { AuthUser } from "../auth/auth.types";
import { Roles } from "../auth/roles.decorator";
import { AdminService } from "./admin.service";
import { FulfillmentStateDto } from "./fulfillment-state.dto";
import { SupportNoteDto } from "./support-note.dto";

@Roles(UserRole.ADMIN)
@Controller("admin")
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get("summary")
  summary() {
    return this.adminService.summary();
  }

  @Get("orders")
  orders() {
    return this.adminService.orders();
  }

  @Get("fulfillments")
  fulfillments() {
    return this.adminService.fulfillments();
  }

  @Patch("fulfillments/:id")
  setFulfillmentState(
    @CurrentUser() user: AuthUser,
    @Param("id") id: string,
    @Body() dto: FulfillmentStateDto
  ) {
    return this.adminService.setFulfillmentState(user, id, dto.state);
  }

  @Get("policy")
  policyQueue() {
    return this.adminService.policyQueue();
  }

  @Get("support-notes")
  supportNotes() {
    return this.adminService.supportNotes();
  }

  @Post("support-notes")
  addSupportNote(@CurrentUser() user: AuthUser, @Body() dto: SupportNoteDto) {
    return this.adminService.addSupportNote(user, dto.customerEmail, dto.note, dto.orderId);
  }

  @Get("audit")
  audit() {
    return this.adminService.audit();
  }
}
