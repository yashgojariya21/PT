import { Module } from "@nestjs/common";
import { UserStocksService } from "./user-stocks.service";
import { UserStocksController } from "./user-stocks.controller";

@Module({
  imports: [],
  controllers: [UserStocksController],
  providers: [UserStocksService],
})
export class UserStocksModule {}
