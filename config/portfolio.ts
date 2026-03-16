export interface PortfolioItem {
  id: string;
  symbol: string;
  amount: number;
}

export const portfolio: PortfolioItem[] = [
  {
    id: "bitcoin",
    symbol: "BTC",
    amount: 0.12,
  },
  {
    id: "ethereum",
    symbol: "ETH",
    amount: 1.5,
  },
  {
    id: "solana",
    symbol: "SOL",
    amount: 12,
  },
];
