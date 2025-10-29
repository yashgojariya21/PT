import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PortfolioInsightDto } from "./dto/portfolio-insights.dto";
import { PrismaService } from "src/prisma/prisma.service";
import yahooFinance from "yahoo-finance2";

@Injectable()
export class PortfolioInsightsService {
  constructor(private prisma: PrismaService) {}
  async findAll(
    portfolioInsightDto: PortfolioInsightDto,
    user: { sub: string; role: string },
  ) {
    const { name, ...rest } = portfolioInsightDto;

    const whereClause: any = {
      ...rest,
      ...(name && {
        stockName: {
          equals: name,
          mode: "insensitive",
        },
      }),
    };

    if (user.role !== "super admin") {
      whereClause.userId = user.sub;
      whereClause.isActive = true;
    }

    // fetch all stock from db
    const holdings = await this.prisma.userStock.findMany({
      where: whereClause,
    });

    // calculate totalInvestment
    const totalInvestment = holdings.reduce(
      (sum, stock) => sum + stock.totalInvestment,
      0,
    );

    if (!holdings.length) {
      throw new NotFoundException("No portfolio found for this user");
    }

    let resolvedUserId: string | null = null;

    if (user.role === "super admin") {
      const fetchAdminId = await this.prisma.user.findFirst({
        where: {
          id: holdings[0]?.userId ?? undefined,
          isActive: true,
        },
      });

      resolvedUserId = fetchAdminId?.id ?? null;
    } else {
      // Validate if user is accessing only their own data
      if (holdings[0]?.userId !== user.sub) {
        throw new ForbiddenException(
          "You are not allowed to access this portfolio",
        );
      }
      resolvedUserId = user.sub;
    }
    // calculate portfolioValue
    const stocksWithPrice = await Promise.all(
      holdings.map(async (stock) => {
        const symbol = `${stock.stockName}.NS`;
        let currentPrice = 0;
        let openPrice = 0;

        try {
          const quote = await yahooFinance.quote(symbol);
          currentPrice = quote?.regularMarketPrice ?? 0;
          openPrice = quote.regularMarketChange ?? 0;
        } catch (error) {
          console.error(`Failed to fetch quote for ${symbol}`, error);
        }

        const currentValue = currentPrice * stock.quantity;
        const gainLossAmount = (currentPrice - stock.buyPrice) * stock.quantity;
        const gainLossPercent =
          ((currentPrice - stock.buyPrice) / stock.buyPrice) * 100;
        // const todayGainLoss = (currentPrice - openPrice) * stock.quantity;
        const todayGainLoss = openPrice * stock.quantity;

        return {
          ...stock,
          currentPrice,
          currentValue,
          gainLossAmount,
          gainLossPercent,
          todayGainLoss,
        };
      }),
    );

    // Total Portfolio Value
    const portfolioValues = stocksWithPrice.reduce(
      (sum, stock) => sum + stock.currentValue,
      0,
    );
    const portfolioValue = Math.round(portfolioValues * 100) / 100;

    // Gain Loss Amount
    const gainLossValues = stocksWithPrice.reduce(
      (sum, stock) => sum + stock.gainLossAmount,
      0,
    );
    const gainLossValue = Math.round(gainLossValues * 100) / 100;

    // Gain Loss Percent
    const gainLossPercentage =
      totalInvestment > 0
        ? Math.round((gainLossValues / totalInvestment) * 10000) / 100
        : 0;

    // Top performer
    const topPerformer = stocksWithPrice.reduce((top, stock) => {
      return stock.gainLossPercent > (top?.gainLossPercent ?? -Infinity)
        ? stock
        : top;
    }, stocksWithPrice[0]); // default to first stock to avoid null type

    // Top 3 performers
    const topPerformers = stocksWithPrice
      .slice()
      .sort((a, b) => b.gainLossPercent - a.gainLossPercent)
      .slice(0, 3);

    // today gain loss
    const todayGainLossValues = stocksWithPrice.reduce(
      (sum, stock) => sum + stock.todayGainLoss,
      0,
    );
    // const toDayGainLoss = Math.round(todatGainLossValues * 100) / 100;

    const response: any = {
      userId: resolvedUserId,
      portfolioValue,
      totalInvestment,
      gainLossAmount: gainLossValue,
      gainLossPercentage,
      todayGainLoss: todayGainLossValues,
      holdings: stocksWithPrice.map((stock) => {
        const holding = {
          stockId: stock.id,
          Symbol: stock.stockName,
          quantity: stock.quantity,
          buyPrice: stock.buyPrice,
          currentPrice: Math.round(stock.currentPrice * 100) / 100,
          totalToDayGainLoss: Math.round(stock.todayGainLoss * 100) / 100,
          investment: Math.round(stock.totalInvestment * 100) / 100,
          currentValue: Math.round(stock.currentValue * 100) / 100,
          gainLossAmount: Math.round(stock.gainLossAmount * 100) / 100,
          gainLossPercentage: Math.round(stock.gainLossPercent * 100) / 100,
        };

        if (user.role === "super admin") {
          holding["userId"] = stock.userId;
        }

        return holding;
      }),
    };

    // Only include topPerformers if NOT super admin
    if (user.role !== "super admin") {
      response.topPerformers = topPerformers.map((stock) => ({
        symbol: stock.stockName,
        gainLossPercentage: Math.round(stock.gainLossPercent * 100) / 100,
        gainLossAmount: Math.round(stock.gainLossAmount * 100) / 100,
        currentValue: Math.round(stock.currentValue * 100) / 100,
      }));
    }

    return response;
  }
}
