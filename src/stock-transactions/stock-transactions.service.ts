import { Injectable } from "@nestjs/common";
import { GetStockTransactionDto } from "./dto/query-stock-transaction.dto";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class StockTransactionsService {
  constructor(private prisma: PrismaService) {}

  async findAll(dto: GetStockTransactionDto) {
    const { userId, ...filters } = dto;

    const [stockData, total] = await this.prisma.$transaction([
      this.prisma.stockTransaction.findMany({
        where: {
          userId,
          ...filters,
        },
        include: {
          user: true, // ✅ Correct relation name from your schema
        },
      }),
      this.prisma.stockTransaction.count({
        where: {
          userId,
          ...filters,
        },
      }),
    ]);

    return {
      total,
      data: stockData,
    };
  }
}
