import { Test, TestingModule } from "@nestjs/testing";
import { GetStockDetailService } from "./get-stock-detail.service";

describe("GetStockDetailService", () => {
  let service: GetStockDetailService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GetStockDetailService],
    }).compile();

    service = module.get<GetStockDetailService>(GetStockDetailService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });
});
