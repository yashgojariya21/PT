import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { UserStocksModule } from "./user-stocks/user-stocks.module";
import { PrismaModule } from "./prisma/prisma.module";
import { AuthModule } from "./auth/auth.module";
import { StockTransactionsModule } from "./stock-transactions/stock-transactions.module";
import { GetStockDetailModule } from "./get-stock-detail/get-stock-detail.module";
import { PortfolioInsightsModule } from "./portfolio-insights/portfolio-insights.module";
import { UserWatchlistModule } from "./user-watchlist/user-watchlist.module";
import { ConfigModule } from "@nestjs/config";

@Module({
  imports: [
    AuthModule,
    UserStocksModule,
    PrismaModule,
    PortfolioInsightsModule,
    GetStockDetailModule,
    UserWatchlistModule,
    StockTransactionsModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
