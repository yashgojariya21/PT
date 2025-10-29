import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class GetStockDetailDto {
  @ApiPropertyOptional({ description: "Name of the stock" })
  @IsString({ message: "stock name must be a string" })
  @IsOptional()
  stockName: string;

  @ApiPropertyOptional({ description: "Name of the sector" })
  @IsString({ message: "sector name must be a string" })
  @IsOptional()
  sectorName: string;
}
