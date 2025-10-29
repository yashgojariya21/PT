import { Injectable } from "@nestjs/common";
import { GetStockDetailDto } from "./dto/create-get-stock-detail.dto";
import yahooFinance from "yahoo-finance2";



@Injectable()
export class GetStockDetailService {
  async findAll(getStockDetailDto: GetStockDetailDto) {
    const { stockName, sectorName } = getStockDetailDto;

    const symbolMap: Record<string, string> = {
      icici: "ICICIBANK",
      tata: "TATAMOTORS",
      itc: "ITC",
      hdfc: "HDFCBANK",
      reliance: "RELIANCE",
      sbi: "SBIN",
      axis: "AXISBANK",
      kotak: "KOTAKBANK",
    };

    const sectorStockMap: Record<string, string[]> = {
      banking: [
        "HDFCBANK",
        "ICICIBANK",
        "SBIN",
        "KOTAKBANK",
        "AXISBANK",
        "INDUSINDBK",
        "PNB",
        "BANKBARODA",
        "CANARA",
        "UNIONBANK",
        "IDBI",
        "YESBANK",
      ],

      auto: [
        "MARUTI",
        "M&M",
        "TATAMOTORS",
        "EICHERMOT",
        "BAJAJ-AUTO",
        "TVSMOTOR",
        "BOSCHLTD",
        "BHARATFORG",
        "HEROMOTOCO",
        "APOLLOTYRE",
      ],

      it: [
        "TCS",
        "INFY",
        "HCLTECH",
        "WIPRO",
        "TECHM",
        "LTIMINDTREE",
        "MINDTREE",
        "MPHASIS",
        "COFORGE",
        "PERSISTENT",
        "NIITTECH",
        "ORACLEFIN",
      ],

      fmcg: [
        "HINDUNILVR",
        "ITC",
        "NESTLEIND",
        "DABUR",
        "BRITANNIA",
        "MARICO",
        "GODREJCP",
        "COLPAL",
        "PIDILITIND",
        "TATACONSUM",
      ],

      energy: [
        "RELIANCE",
        "ONGC",
        "NTPC",
        "POWERGRID",
        "ADANIGREEN",
        "COALINDIA",
        "IOC",
        "BPCL",
        "HPCL",
        "GAIL",
      ],

      healthcare: [
        "SUNPHARMA",
        "DRREDDY",
        "CIPLA",
        "DIVISLAB",
        "APOLLOHOSP",
        "BIOCON",
        "GLAND",
        "LAURUSLABS",
        "TRENT",
        "ABBOTINDIA",
      ],

      utilities: [
        "NTPC",
        "POWERGRID",
        "NHPC",
        "CESC",
        "TATAPOWER",
        "ADANIGREEN",
        "ADANIPOWER",
        "TORNTPOWER",
        "IRCON",
        "NLCINDIA",
      ],

      metals: [
        "JSWSTEEL",
        "TATASTEEL",
        "HINDALCO",
        "VEDL",
        "COALINDIA",
        "NMDC",
        "SINTERCOM",
        "JSWENERGY",
        "SAIL",
        "MOIL",
      ],

      chemicals: [
        "ONGC",
        "BPCL",
        "IOC",
        "HPCL",
        "GAIL",
        "TITAN",
        "GRASIM",
        "BERGEPAINT",
        "PIDILITIND",
        "ATULAUTO",
      ],

      realty: [
        "DLF",
        "BRIGADE",
        "OBEROIRLTY",
        "L&TFH",
        "REALTY",
        "PRESTIGE",
        "MAGMAFINSV",
        "SOBHA",
        "GODREJPROP",
        "CIPLA",
        "SUNTECK",
      ],

      telecom: [
        "BHARTIARTL",
        "IDEA",
        "RELIANCEJIO",
        "TATACOMM",
        "VODAFONEIDEA",
      ],

      media: ["ZEEL", "SUNTV", "TVSMOTOR", "EPL", "SONATSOFTW"],

      consumer_durables: [
        "TITAN",
        "ASIANPAINT",
        "WHIRLPOOL",
        "CROMPTON",
        "POLYCAB",
        "PREMIER",
        "PEL",
        "VOLTAS",
        "CGPOWER",
        "KEI",
      ],
    };

    // === Sector search ===
    if (sectorName) {
      const sectorKey = sectorName.toLowerCase();
      const stockList = sectorStockMap[sectorKey];
      if (!stockList || stockList.length === 0) {
        throw new Error(`No stocks found for sector: ${sectorName}`);
      }

      const top10Symbols = stockList.slice(0, 5);

      const stockDetails = await Promise.all(
        top10Symbols.map(async (symbol) => {
          try {
            return await this.getStockDetail(symbol);
          } catch (err: any) {
            console.error(`Failed to fetch ${symbol}:`, err?.message || "Unknown error");
            return null;
          }
        }),
      );

      return stockDetails.filter((s) => s !== null);
    }

    // === Single stock search ===
    const correctedName =
      symbolMap[stockName?.toLowerCase() ?? ""] ?? stockName;
    if (!correctedName) {
      throw new Error("No stockName or sectorName provided");
    }

    return await this.getStockDetail(correctedName);
  }

  private async getStockDetail(symbol: string) {
    const encodeSymbol = (symbol: string) =>
      encodeURIComponent(symbol.toUpperCase());
    const fullSymbol = `${encodeSymbol(symbol)}.NS`;
    // const fullSymbol = "M&MFIN.NS";
    let quote, summary, history;

    try {
      quote = await yahooFinance.quote(fullSymbol);
    } catch (nsErr) {
      try {
        quote = await yahooFinance.quote(`${symbol.toUpperCase()}.BO`);
      } catch (boErr) {
        console.error("NS and BO fetch failed:", nsErr, boErr);
        throw new Error(`Failed to fetch quote for ${symbol}`);
      }
    }

    try {
      summary = await yahooFinance.quoteSummary(fullSymbol, {
        modules: [
          "defaultKeyStatistics",
          "financialData",
          "incomeStatementHistory",
          "assetProfile",
        ],
      });
    } catch {
      throw new Error(`Failed to fetch summary for ${symbol}`);
    }

    const today = new Date();
    const oneWeekAgo = new Date(today);
    const oneMonthAgo = new Date(today);
    const oneYearAgo = new Date(today);
    oneWeekAgo.setDate(today.getDate() - 7);
    oneMonthAgo.setMonth(today.getMonth() - 1);
    oneYearAgo.setFullYear(today.getFullYear() - 1);

    try {
      history = await yahooFinance.historical(fullSymbol, {
        period1: oneYearAgo,
        period2: today,
        interval: "1d",
      });
    } catch {
      throw new Error(`Failed to fetch historical data for ${symbol}`);
    }

    const getClosestCloseBefore = (targetDate: Date): number | null => {
      const targetTime = targetDate.getTime();
      const filtered = (history as any[])
        .filter((h: any) => new Date(h?.date).getTime() <= targetTime)
        .sort(
          (a: any, b: any) => new Date(b?.date).getTime() - new Date(a?.date).getTime(),
        ); // descending
      return typeof filtered[0]?.close === "number" ? filtered[0]?.close : null;
    };

    if (!quote) {
      console.error(`Quote is undefined for symbol: ${symbol}`);
      throw new Error(`No quote data available for ${symbol}`);
    }

    const currentPrice: number | null = (quote as any)?.regularMarketPrice ?? null;
    const prevClose: number | null = quote.regularMarketPreviousClose ?? null;
    const weekClose = getClosestCloseBefore(oneWeekAgo);
    const monthClose = getClosestCloseBefore(oneMonthAgo);
    const yearClose = getClosestCloseBefore(oneYearAgo);

    const roe = summary?.financialData?.returnOnEquity ?? null;
    const pe = quote?.trailingPE ?? null;
    const dy = quote?.trailingAnnualDividendYield ?? null;

    let customRecommendation = "Neutral";
    if (roe != null && pe != null && dy != null) {
      if (roe * 100 > 15 && pe < 25 && dy > 0.02) {
        customRecommendation = "Good fundamentals";
      } else if (roe * 100 < 10) {
        customRecommendation = "Low profitability";
      }
    }

    const calculateChange = (
      current: number | null,
      past: number | null,
    ): string | null => {
      if (current == null || past == null) return null;
      const percentChange = ((current - past) / past) * 100;
      return `${percentChange.toFixed(2)}%`;
    };

    return {
      name: quote?.shortName ?? symbol,
      sector: summary?.assetProfile?.sector ?? null,
      industry: summary?.assetProfile?.industry ?? null,

      price: currentPrice,
      previousClose: prevClose,
      dayChangesInPrice: quote?.regularMarketChange ?? null,
      dayChangesInPercent:
        quote?.regularMarketChangePercent != null
          ? `${quote.regularMarketChangePercent.toFixed(2)}%`
          : null,
      weeklyChange: calculateChange(currentPrice, weekClose),
      monthlyChange: calculateChange(currentPrice, monthClose),
      yearlyChange: calculateChange(currentPrice, yearClose),

      dayRange: quote?.regularMarketDayRange ?? null,
      lastFiftyTwoWeekChangesPercent:
        quote?.fiftyTwoWeekChangePercent != null
          ? `${quote.fiftyTwoWeekChangePercent.toFixed(2)}%`
          : null,
      marketCap:
        quote?.marketCap != null
          ? `₹${(quote.marketCap / 1e7).toFixed(2)} Cr`
          : null,

      stockPE: pe,
      dividendYield: dy != null ? `${(dy * 100).toFixed(2)}%` : null,
      dividendRate: quote?.trailingAnnualDividendRate ?? null,
      ROE: roe != null ? `${(roe * 100).toFixed(2)}%` : null,
      netProfit:
        summary?.incomeStatementHistory?.incomeStatementHistory?.[0]
          ?.netIncome != null
          ? `₹${(
              summary.incomeStatementHistory.incomeStatementHistory[0]
                .netIncome / 1e7
            ).toFixed(2)} Cr`
          : null,

      EPS: summary?.defaultKeyStatistics?.trailingEps ?? null,
      bookValue: summary?.defaultKeyStatistics?.bookValue ?? null,
      pbRatio: summary?.defaultKeyStatistics?.priceToBook ?? null,
      debtToEquity: summary?.financialData?.debtToEquity ?? null,
      operatingMargin:
        summary?.financialData?.operatingMargins != null
          ? `${(summary.financialData.operatingMargins * 100).toFixed(2)}%`
          : null,
      recommendation: summary?.financialData?.recommendationMean ?? null,
      customRecommendation,
    };
  }
}
