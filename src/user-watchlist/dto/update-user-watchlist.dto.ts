import { PartialType } from "@nestjs/swagger";
import { CreateUserWatchlistDto } from "./create-user-watchlist.dto";

export class UpdateUserWatchlistDto extends PartialType(CreateUserWatchlistDto) {}
