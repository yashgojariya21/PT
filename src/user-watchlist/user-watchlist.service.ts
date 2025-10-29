import { BadRequestException, Injectable } from "@nestjs/common";
import { CreateUserWatchlistDto } from "./dto/create-user-watchlist.dto";
import { UpdateUserWatchlistDto } from "./dto/update-user-watchlist.dto";
import { PrismaService } from "src/prisma/prisma.service";
import { GetUserWatchlistDto } from "./dto/query-user-watchlist.dto";
import yahooFinance from "yahoo-finance2";

@Injectable()
export class UserWatchlistService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateUserWatchlistDto, userId: string) {
    const addStock = await this.prisma.whatchlist.create({
      data: {
        userId,
        stockName: dto.stockName.toUpperCase(),
        targetPrice: dto.targetPrice,
        notes: dto.notes,
      },
    });
    return addStock;
  }

  async findAll(
    getUserWatchlistDto: GetUserWatchlistDto,
    user: { sub: string; role: string },
  ) {
    const { id, name, userId, targetPrice, notes, ...rest } =
      getUserWatchlistDto;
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

    if (user.role !== "super admin") {
      whereClause.userId = user.sub;
      whereClause.isActive = true;
    }

    const [getData, total] = await this.prisma.$transaction([
      this.prisma.whatchlist.findMany({
        where: whereClause,
      }),
      this.prisma.whatchlist.count({ where: whereClause }),
    ]);

    console.log(getData);

    const dataWithMarketPrice = await Promise.all(
      getData.map(async (stock) => {
        try {
          const quote = await yahooFinance.quote(`${stock.stockName}.NS`);
          const sharePrice = quote.regularMarketPrice;
          if (!sharePrice) {
            return { sharePrice: null };
          }
          const priceChange = quote.regularMarketChangePercent;
          if (!priceChange) {
            return { priceChange: null };
          }

          return {
            id: stock.id,
            userId: stock.userId,
            name: stock.stockName,
            targetPrice: stock.targetPrice,
            notes: stock.notes,
            livePrice: sharePrice,
            priceChange: `${priceChange}%`,
          };
        } catch (error) {
          return {
            message: "Data not found",
            data: null,
          };
        }
      }),
    );

    return { total, data: dataWithMarketPrice };
  }

  async update(id: string, updateUserWatchlistDto: UpdateUserWatchlistDto) {
    const stock = await this.prisma.whatchlist.findUnique({
      where: { id: id },
    });
    if (!stock) {
      message: "Invalid StockId";
    }

    const updateWhatchlist = await this.prisma.whatchlist.update({
      where: { id },
      data: {
        stockName:
          updateUserWatchlistDto.stockName?.toUpperCase() ?? stock?.stockName,
        targetPrice: updateUserWatchlistDto.targetPrice ?? stock?.targetPrice,
        notes: updateUserWatchlistDto.notes ?? stock?.notes,
      },
    });
    return updateWhatchlist;
  }

  async remove(id: string) {
    try {
      const deleted = await this.prisma.whatchlist.delete({
        where: { id },
      });

      return {
        message: "Stock removed from watchlist",
        deleted,
      };
      return deleted;
    } catch (error) {
      throw new BadRequestException("Error deleting stock");
    }
  }
}
