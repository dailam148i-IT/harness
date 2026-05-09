import { IsOptional, IsString, MinLength } from "class-validator";

export class SupportNoteDto {
  @IsString()
  customerEmail!: string;

  @IsOptional()
  @IsString()
  orderId?: string;

  @IsString()
  @MinLength(5)
  note!: string;
}
