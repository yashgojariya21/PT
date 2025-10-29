import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
} from "@nestjs/common";
import { UserWatchlistService } from "./user-watchlist.service";
import { CreateUserWatchlistDto } from "./dto/create-user-watchlist.dto";
import { UpdateUserWatchlistDto } from "./dto/update-user-watchlist.dto";
import { CustomJwtAuthGuard } from "src/auth/guards/custom-jwt-auth.guard";
import { GetUser } from "src/user-stocks/decorator/get-user.decorator";
import { GetUserWatchlistDto } from "./dto/query-user-watchlist.dto";

@Controller("user-watchlist")
@UseGuards(CustomJwtAuthGuard)
export class UserWatchlistController {
  constructor(private readonly userWatchlistService: UserWatchlistService) {}

  @Post("add-stock")
  create(
    @Body() dto: CreateUserWatchlistDto,
    @GetUser() user: { sub: string },
  ) {
    return this.userWatchlistService.create(dto, user.sub);
  }

  @Get("get-stock")
  findAll(
    @Query() getUserWatchlistDto: GetUserWatchlistDto,
    @GetUser() user: { sub: string; role: string },
  ) {
    return this.userWatchlistService.findAll(getUserWatchlistDto, user);
  }

  @Patch("update-stock/:id")
  update(
    @Param("id") id: string,
    @Body() updateUserWatchlistDto: UpdateUserWatchlistDto,
  ) {
    return this.userWatchlistService.update(id, updateUserWatchlistDto);
  }

  @Delete("delete-stock/:id")
  remove(@Param("id") id: string) {
    return this.userWatchlistService.remove(id);
  }
}
