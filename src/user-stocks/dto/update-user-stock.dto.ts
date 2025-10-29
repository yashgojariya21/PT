import { PartialType } from "@nestjs/swagger";
import { CreateUserStockDto } from "./create-user-stock.dto";

export class UpdateUserStockDto extends PartialType(CreateUserStockDto) {
  name: any;
}
