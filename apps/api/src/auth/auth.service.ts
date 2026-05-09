import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { AccountStatus, AuditActor, AuditTarget } from "@prisma/client";
import bcrypt from "bcryptjs";
import { PrismaService } from "../prisma/prisma.service";
import type { LoginDto } from "./login.dto";

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService
  ) {}

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase() }
    });

    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException("Invalid email or password.");
    }
    if (user.status !== AccountStatus.ACTIVE) {
      throw new UnauthorizedException("Account is not active.");
    }

    await this.prisma.auditEvent.create({
      data: {
        actor: user.role === "ADMIN" ? AuditActor.ADMIN : AuditActor.CUSTOMER,
        action: "login",
        targetType: AuditTarget.AUTH,
        targetId: user.id,
        userId: user.id,
        message: `${user.email} signed in.`
      }
    });

    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
      role: user.role
    });

    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        role: user.role
      }
    };
  }
}
