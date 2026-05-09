import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import type { AuthUser } from "../auth/auth.types";

export const CurrentUser = createParamDecorator((_data: unknown, context: ExecutionContext) => {
  const request = context.switchToHttp().getRequest<{ user?: AuthUser }>();
  return request.user;
});
