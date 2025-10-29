import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class StockTransaction {
  stockId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  stockName: string;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  buyPrice: number;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  quantity: number;

  type: string;

  totalInvestment: number;

  oneMonthGainPercent: number;
}
