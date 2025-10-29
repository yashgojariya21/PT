import { Module } from "@nestjs/common";
import { GetStockDetailService } from "./get-stock-detail.service";
import { GetStockDetailController } from "./get-stock-detail.controller";

@Module({
  controllers: [GetStockDetailController],
  providers: [GetStockDetailService],
})
export class GetStockDetailModule {}
