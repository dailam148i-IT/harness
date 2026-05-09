import { Body, Controller, Get, Post } from "@nestjs/common";
import { CurrentUser } from "../common/current-user.decorator";
import { Public } from "../common/public.decorator";
import type { AuthUser } from "./auth.types";
import { AuthService } from "./auth.service";
import { LoginDto } from "./login.dto";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post("login")
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Get("me")
  me(@CurrentUser() user: AuthUser) {
    return user;
  }
}
