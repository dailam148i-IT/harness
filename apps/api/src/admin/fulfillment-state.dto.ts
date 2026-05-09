import { IsIn } from "class-validator";

export class FulfillmentStateDto {
  @IsIn(["FULFILLED", "REVOKED"])
  state!: "FULFILLED" | "REVOKED";
}
