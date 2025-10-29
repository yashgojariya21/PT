import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateUserWatchlistDto {
  userId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  stockName: string;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  targetPrice: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  notes: string;
}
