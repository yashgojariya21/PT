import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsNumber, IsOptional, IsString, IsUUID } from "class-validator";

export class GetStockTransactionDto {
  @ApiPropertyOptional()
  @IsUUID()
  @IsOptional()
  id: string;

  @ApiPropertyOptional()
  @IsUUID()
  @IsOptional()
  userId: string;

  @ApiPropertyOptional()
  @IsUUID()
  @IsOptional()
  stockId: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  stockName: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  type: string;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  quentity: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  buyPrice: number;
}
