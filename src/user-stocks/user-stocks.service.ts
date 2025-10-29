import {
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateUserStockDto } from "./dto/create-user-stock.dto";
import { UpdateUserStockDto } from "./dto/update-user-stock.dto";
import { PrismaService } from "../prisma/prisma.service";
import { GetUserStockDto } from "./dto/query-user-stock.dto";
import yahooFinance from "yahoo-finance2";

@Injectable()
export class UserStocksService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateUserStockDto, userId: string) {
    const totalInvestment = dto.buyPrice * dto.quantity;

    return await this.prisma.$transaction(async (st) => {
      const newStock = await st.userStock.create({
        data: {
          userId,
          stockName: dto.stockName.toUpperCase(),
          buyPrice: dto.buyPrice,
          quantity: dto.quantity,
          totalInvestment,
        },
      });

      await st.stockTransaction.create({
        data: {
          ...dto,
          userId,
          stockId: newStock.id,
          type: "BUY",
        },
      });

      return newStock;
    });
  }

  async findAll(
    getUserStockDto: GetUserStockDto,
    user: { sub: string; role: string },
  ) {
    const { name, id, ...rest } = getUserStockDto;

    const whereClause: any = {
      ...rest,
      ...(name && {
        stockName: {
          equals: name,
          mode: "insensitive",
        },
      }),
      ...(id && { id }),
    };
    // const whereClause: any = {};

    if (user.role !== "super admin") {
      whereClause.userId = user.sub;
      whereClause.isActive = true;
    }

    const [getData, totle] = await this.prisma.$transaction([
      this.prisma.userStock.findMany({
        where: whereClause,
      }),
      this.prisma.userStock.count({ where: whereClause }),
    ]);

    const dataWithMarketPrice = await Promise.all(
      getData.map(async (stock) => {
        try {
          const quote = await yahooFinance.quote(`${stock.stockName}.NS`);
          // console.log(quote, "here");
          const sharePrice = quote.regularMarketPrice;
          if (!sharePrice) {
            return { marketPrice: null };
          }

          return {
            ...stock,
            marketValues: stock.quantity * sharePrice,
            sharePrice,
            gain: sharePrice - stock.buyPrice,
            totalGain: (sharePrice - stock.buyPrice) * stock.quantity,
            gainInPercent:
              ((sharePrice - stock.buyPrice) / stock.buyPrice) * 100,
          };
        } catch (error) {
          return {
            message: "Data not found",
            data: null,
          };
        }
      }),
    );

    return { totle, data: dataWithMarketPrice };
  }

  async update(id: string, updateUserStockDto: UpdateUserStockDto) {
    const stock = await this.prisma.userStock.findUnique({
      where: { id: id },
    });
    if (!stock) {
      return "Please enter valid id";
    }

    const buyPrice = updateUserStockDto.buyPrice ?? stock.buyPrice;
    const quantity = updateUserStockDto.quantity ?? stock.quantity;

    const totalInvestment = buyPrice * quantity;

    return await this.prisma.$transaction(async (st) => {
      const updatedData = await this.prisma.userStock.update({
        where: { id },
        data: {
          stockName: updateUserStockDto.name?.toUpperCase() ?? stock.stockName,
          buyPrice,
          quantity,
          totalInvestment,
        },
      });

      // return updateData;

      const existId = await this.prisma.stockTransaction.findFirst({
        where: { stockId: stock.id },
      });

      if (existId) {
        await st.stockTransaction.update({
          where: { id: existId.id },
          data: {
            stockName:
              updateUserStockDto.name?.toUpperCase() ?? stock.stockName,
            type: "UPDATED",
            quantity,
            buyPrice,
          },
        });
      }

      return updatedData;
    });
  }

  async remove(deleteUserStockDto: { id: string }) {
    const { id } = deleteUserStockDto;

    const stock = await this.prisma.userStock.findUnique({
      where: { id },
    });

    if (!stock || stock.isActive === false) {
      throw new NotFoundException("Stock ID not found");
    }

    const result = await this.prisma.$transaction(async (st) => {
      const deletedData = await st.userStock.update({
        where: { id },
        data: {
          isActive: false,
        },
      });

      const existTransaction = await st.stockTransaction.findFirst({
        where: { stockId: stock.id },
      });

      if (existTransaction) {
        await st.stockTransaction.update({
          where: { id: existTransaction.id },
          data: {
            type: "DELETED",
          },
        });
      }

      return {
        message: "Deleted successfully",
        data: deletedData,
      };
    });
    return result;
  }
}
