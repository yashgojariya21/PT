import { Controller, Get, Query, UseGuards } from "@nestjs/common";
import { PortfolioInsightsService } from "./portfolio-insights.service";
import { PortfolioInsightDto } from "./dto/portfolio-insights.dto";
import { GetUser } from "src/user-stocks/decorator/get-user.decorator";
import { CustomJwtAuthGuard } from "src/auth/guards/custom-jwt-auth.guard";

@Controller("portfolio-insights")
export class PortfolioInsightsController {
  constructor(
    private readonly portfolioInsightsService: PortfolioInsightsService,
  ) {}

  @Get()
  @UseGuards(CustomJwtAuthGuard)
  findAll(
    @Query() portfolioInsightDto: PortfolioInsightDto,
    @GetUser() user: { sub: string; role: string },
  ) {
    return this.portfolioInsightsService.findAll(portfolioInsightDto, user);
  }
}
