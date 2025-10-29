import { Test, TestingModule } from "@nestjs/testing";
import { PortfolioInsightsController } from "./portfolio-insights.controller";
import { PortfolioInsightsService } from "./portfolio-insights.service";

describe("PortfolioInsightsController", () => {
  let controller: PortfolioInsightsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PortfolioInsightsController],
      providers: [PortfolioInsightsService],
    }).compile();

    controller = module.get<PortfolioInsightsController>(PortfolioInsightsController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });
});
