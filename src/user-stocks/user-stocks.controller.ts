import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseUUIDPipe,
  UseGuards,
} from "@nestjs/common";
import { UserStocksService } from "./user-stocks.service";
import { CreateUserStockDto } from "./dto/create-user-stock.dto";
import { UpdateUserStockDto } from "./dto/update-user-stock.dto";
import { GetUserStockDto } from "./dto/query-user-stock.dto";
import { DeleteUserStockDto } from "./dto/delete-user-stock.dto";
import { CustomJwtAuthGuard } from "src/auth/guards/custom-jwt-auth.guard";
import { GetUser } from "./decorator/get-user.decorator";

@Controller("user-stocks")
@UseGuards(CustomJwtAuthGuard)
export class UserStocksController {
  constructor(private readonly userStocksService: UserStocksService) {}

  @Post("add-stocks")
  create(
    @Body() createUserStockDto: CreateUserStockDto,
    @GetUser() user: { sub: string },
  ) {
    // console.log("user.sub", user.sub);

    return this.userStocksService.create(createUserStockDto, user.sub); // passing user ID directly
  }

  @Get("get-stocks")
  findAll(
    @Query() getUserStockDto: GetUserStockDto,
    @GetUser() user: { sub: string; role: string },
  ) {
    return this.userStocksService.findAll(getUserStockDto, user);
  }

  @Patch(":id")
  update(
    @Param("id", new ParseUUIDPipe()) id: string,
    @Body() updateUserStockDto: UpdateUserStockDto,
  ) {
    return this.userStocksService.update(id, updateUserStockDto);
  }

  @Delete(":id")
  remove(@Query() deleteUserStockDto: DeleteUserStockDto) {
    return this.userStocksService.remove(deleteUserStockDto);
  }
}
