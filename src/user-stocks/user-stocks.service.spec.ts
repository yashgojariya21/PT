import { Test, TestingModule } from "@nestjs/testing";
import { UserStocksService } from "./user-stocks.service";
import { PrismaService } from "../prisma/prisma.service";
import { NotFoundException } from "@nestjs/common";

jest.mock("yahoo-finance2", () => ({
  quote: jest.fn(),
}));

describe("UserStocksService", () => {
  let service: UserStocksService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    userStock: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      count: jest.fn(),
    },
    stockTransaction: {
      create: jest.fn(),
      findFirst: jest.fn(),
      update: jest.fn(),
    },
    $transaction: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserStocksService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<UserStocksService>(UserStocksService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  describe("create", () => {
    it("should create user stock successfully", async () => {
      const mockStock = { id: "1", stockName: "RELIANCE", buyPrice: 100, quantity: 10 };
      const createDto = { stockName: "reliance", buyPrice: 100, quantity: 10 };
      
      mockPrismaService.$transaction.mockImplementation(async (callback) => {
        return callback({
          userStock: { create: jest.fn().mockResolvedValue(mockStock) },
          stockTransaction: { create: jest.fn() },
        });
      });

      const result = await service.create(createDto, "user1");
      expect(result).toBe(mockStock);
    });
  });

  describe("findAll", () => {
    it("should return user stocks with market data", async () => {
      const mockStocks = [{ id: "1", stockName: "RELIANCE", quantity: 10, buyPrice: 100 }];
      const user = { sub: "user1", role: "user" };
      
      mockPrismaService.$transaction.mockResolvedValue([mockStocks, 1]);
      
      const yahooFinance = require("yahoo-finance2");
      yahooFinance.quote.mockResolvedValue({ regularMarketPrice: 110 });

      const result = await service.findAll({}, user);
      expect(result.data).toHaveLength(1);
    });
  });

  describe("remove", () => {
    it("should throw NotFoundException for invalid stock", async () => {
      mockPrismaService.userStock.findUnique.mockResolvedValue(null);
      
      await expect(service.remove({ id: "invalid" }))
        .rejects.toThrow(NotFoundException);
    });
  });
});
