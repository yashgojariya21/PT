import { Module } from "@nestjs/common";
import { PortfolioInsightsService } from "./portfolio-insights.service";
import { PortfolioInsightsController } from "./portfolio-insights.controller";

@Module({
  controllers: [PortfolioInsightsController],
  providers: [PortfolioInsightsService],
})
export class PortfolioInsightsModule {}
