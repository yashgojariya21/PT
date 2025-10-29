import { Test, TestingModule } from "@nestjs/testing";
import { GetStockDetailController } from "./get-stock-detail.controller";
import { GetStockDetailService } from "./get-stock-detail.service";

describe("GetStockDetailController", () => {
  let controller: GetStockDetailController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GetStockDetailController],
      providers: [GetStockDetailService],
    }).compile();

    controller = module.get<GetStockDetailController>(GetStockDetailController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });
});
