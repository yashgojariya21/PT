import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsNumber, IsOptional, IsString } from "class-validator";

export class GetUserStockDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  id: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  name: string;

  // @ApiPropertyOptional()
  // @IsNumber()
  // @IsOptional()
  // buyPrice: number;

  isActive: boolean;
}
