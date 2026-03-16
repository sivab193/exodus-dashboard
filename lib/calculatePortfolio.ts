import { PortfolioItem } from "@/config/portfolio";
import { PriceMap } from "./fetchPrices";

export interface CalculatedAsset {
  symbol: string;
  amount: number;
  price: number;
  value: number;
}

export interface PortfolioSummary {
  assets: CalculatedAsset[];
  totalValue: number;
}

export function calculatePortfolio(
  portfolio: PortfolioItem[],
  prices: PriceMap
): PortfolioSummary {
  const assets: CalculatedAsset[] = portfolio.map((item) => {
    const price = prices[item.id]?.usd || 0;
    return {
      symbol: item.symbol,
      amount: item.amount,
      price: price,
      value: item.amount * price,
    };
  });

  const totalValue = assets.reduce((sum, asset) => sum + asset.value, 0);

  return {
    assets,
    totalValue,
  };
}
