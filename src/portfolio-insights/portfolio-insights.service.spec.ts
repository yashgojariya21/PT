import { Test, TestingModule } from "@nestjs/testing";
import { PortfolioInsightsService } from "./portfolio-insights.service";
import { PrismaService } from "../prisma/prisma.service";
import { NotFoundException, ForbiddenException } from "@nestjs/common";

jest.mock("yahoo-finance2", () => ({
  quote: jest.fn(),
}));

describe("PortfolioInsightsService", () => {
  let service: PortfolioInsightsService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    userStock: {
      findMany: jest.fn(),
    },
    user: {
      findFirst: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PortfolioInsightsService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<PortfolioInsightsService>(PortfolioInsightsService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  describe("findAll", () => {
    it("should return portfolio insights for user", async () => {
      const mockHoldings = [
        { id: "1", userId: "user1", stockName: "RELIANCE", quantity: 10, buyPrice: 100, totalInvestment: 1000 }
      ];
      const user = { sub: "user1", role: "user" };
      
      mockPrismaService.userStock.findMany.mockResolvedValue(mockHoldings);
      
      const yahooFinance = require("yahoo-finance2");
      yahooFinance.quote.mockResolvedValue({
        regularMarketPrice: 110,
        regularMarketChange: 5
      });

      const result = await service.findAll({}, user);
      
      expect(result.portfolioValue).toBeGreaterThan(0);
      expect(result.holdings).toHaveLength(1);
    });

    it("should throw NotFoundException when no portfolio found", async () => {
      mockPrismaService.userStock.findMany.mockResolvedValue([]);
      const user = { sub: "user1", role: "user" };
      
      await expect(service.findAll({}, user))
        .rejects.toThrow(NotFoundException);
    });

    it("should throw ForbiddenException for unauthorized access", async () => {
      const mockHoldings = [
        { id: "1", userId: "user2", stockName: "RELIANCE", quantity: 10, buyPrice: 100, totalInvestment: 1000 }
      ];
      const user = { sub: "user1", role: "user" };
      
      mockPrismaService.userStock.findMany.mockResolvedValue(mockHoldings);
      
      await expect(service.findAll({}, user))
        .rejects.toThrow(ForbiddenException);
    });
  });
});
