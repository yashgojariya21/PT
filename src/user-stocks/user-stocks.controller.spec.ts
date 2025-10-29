import { Test, TestingModule } from "@nestjs/testing";
import { UserStocksController } from "./user-stocks.controller";
import { UserStocksService } from "./user-stocks.service";

describe("UserStocksController", () => {
  let controller: UserStocksController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserStocksController],
      providers: [UserStocksService],
    }).compile();

    controller = module.get<UserStocksController>(UserStocksController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });
});
