import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateUserStockDto {
  userId: string;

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

  totalInvestment: number;

  oneMonthGainPercent: number;
}
