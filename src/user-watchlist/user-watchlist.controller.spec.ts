import { Test, TestingModule } from "@nestjs/testing";
import { UserWatchlistController } from "./user-watchlist.controller";
import { UserWatchlistService } from "./user-watchlist.service";

describe("UserWatchlistController", () => {
  let controller: UserWatchlistController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserWatchlistController],
      providers: [UserWatchlistService],
    }).compile();

    controller = module.get<UserWatchlistController>(UserWatchlistController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });
});
