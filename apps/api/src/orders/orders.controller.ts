import { Body, Controller, Get, Post } from "@nestjs/common";
import { UserRole } from "@prisma/client";
import { CurrentUser } from "../common/current-user.decorator";
import type { AuthUser } from "../auth/auth.types";
import { Roles } from "../auth/roles.decorator";
import { CheckoutDto } from "./checkout.dto";
import { OrdersService } from "./orders.service";

@Roles(UserRole.CUSTOMER)
@Controller("orders")
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get("my")
  myOrders(@CurrentUser() user: AuthUser) {
    return this.ordersService.myOrders(user.sub);
  }

  @Post("checkout")
  checkout(@CurrentUser() user: AuthUser, @Body() dto: CheckoutDto) {
    return this.ordersService.checkout(user, dto.productId);
  }
}
