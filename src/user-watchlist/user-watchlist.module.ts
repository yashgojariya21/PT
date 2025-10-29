import { Module } from "@nestjs/common";
import { UserWatchlistService } from "./user-watchlist.service";
import { UserWatchlistController } from "./user-watchlist.controller";

@Module({
  controllers: [UserWatchlistController],
  providers: [UserWatchlistService],
})
export class UserWatchlistModule {}
