import { Test, TestingModule } from "@nestjs/testing";
import { UserWatchlistService } from "./user-watchlist.service";

describe("UserWatchlistService", () => {
  let service: UserWatchlistService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserWatchlistService],
    }).compile();

    service = module.get<UserWatchlistService>(UserWatchlistService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });
});
