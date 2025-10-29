import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsString, IsUUID } from "class-validator";

export class GetUserWatchlistDto {
  @ApiPropertyOptional()
  @IsUUID()
  @IsOptional()
  id: string;

  userId: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  name: string;

  targetPrice: number;

  notes: string;

  isActive: boolean;
}
