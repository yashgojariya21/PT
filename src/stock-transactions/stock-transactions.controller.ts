import { Controller, Get, Query, UseGuards } from "@nestjs/common";
import { StockTransactionsService } from "./stock-transactions.service";
import { GetStockTransactionDto } from "./dto/query-stock-transaction.dto";
import { MultiAuthGuard } from "src/auth/guards/multi-auth.guard";
import { GetUser } from "src/user-stocks/decorator/get-user.decorator";

@Controller("stock-transactions")
export class StockTransactionsController {
  constructor(
    private readonly stockTransactionsService: StockTransactionsService,
  ) {}

  @Get()
  @UseGuards(MultiAuthGuard)
  findAll(@Query() dto: GetStockTransactionDto) {
    return this.stockTransactionsService.findAll(dto);
  }
}
