import { Controller, Get, Query, UseGuards } from "@nestjs/common";
import { GetStockDetailService } from "./get-stock-detail.service";
import { GetStockDetailDto } from "./dto/create-get-stock-detail.dto";
import { CustomJwtAuthGuard } from "src/auth/guards/custom-jwt-auth.guard";

@Controller("get-stock-detail")
export class GetStockDetailController {
  constructor(private readonly getStockDetailService: GetStockDetailService) {}

  @Get()
  @UseGuards(CustomJwtAuthGuard)
  findAll(@Query() getStockDetailDto: GetStockDetailDto) {
    return this.getStockDetailService.findAll(getStockDetailDto);
  }
}
