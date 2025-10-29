import { IsArray, IsNumber, IsString, ValidateNested } from "class-validator";
import { Type } from "class-transformer";

class HoldingDto {
  @IsString()
  stockId: string;

  @IsString()
  symbol: string;

  @IsNumber()
  quantity: number;

  @IsNumber()
  buyPrice: number;

  @IsNumber()
  currentPrice: number;

  @IsNumber()
  investment: number;

  @IsNumber()
  currentValue: number;

  @IsNumber()
  gainLossAmount: number;

  @IsNumber()
  gainLossPercentage: number;
}

class TopPerformerDto {
  @IsString()
  symbol: string;

  @IsNumber()
  gainLossPercentage: number;

  @IsNumber()
  gainLossAmount: number;

  @IsNumber()
  currentValue: number;
}

export class PortfolioInsightDto {
  name: string;
  @IsString()
  userId: string;

  @IsNumber()
  portfolioValue: number;

  @IsNumber()
  totalInvestment: number;

  @IsNumber()
  gainLossAmount: number;

  @IsNumber()
  gainLossPercentage: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TopPerformerDto)
  topPerformers: TopPerformerDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => HoldingDto)
  holdings: HoldingDto[];
}
