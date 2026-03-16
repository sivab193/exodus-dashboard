# Exodus Crypto Dashboard

A premium, minimalist personal crypto portfolio dashboard built with **Next.js 15**, **TailwindCSS**, and **shadcn/ui**. This dashboard runs entirely on the frontend and fetches real-time data from the CoinGecko public API.

![Dashboard Preview](https://raw.githubusercontent.com/your-username/exodus-dashboard/main/preview.png)

## Features

- **Real-Time Prices**: Live updates directly from CoinGecko API.
- **Portfolio Summary**: Total value, asset count, and last refresh time.
- **Asset Table**: Detailed breakdown of token balances, current prices, and individual values.
- **Allocation Chart**: Visual breakdown of your portfolio distribution using Recharts.
- **Micro-Animations**: Smooth interactions with Framer Motion (optional/built-in) and Lucide icons.
- **Dark Mode Default**: Clean financial dashboard aesthetic.

## Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Data Fetching**: SWR (Auto-refresh every 60s)

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/exodus-dashboard.git
cd exodus-dashboard
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure your portfolio
Edit `config/portfolio.ts` and add your holdings:

```typescript
export const portfolio = [
  { id: "bitcoin", symbol: "BTC", amount: 0.12 },
  { id: "ethereum", symbol: "ETH", amount: 1.5 },
  // ...
]
```
*Note: `id` must match the [CoinGecko Coin ID](https://www.coingecko.com/en/api/documentation).*

### 4. Run locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration & Deployment

### Environment Variables
This app works out-of-the-box using CoinGecko's public rate-limited API. To avoid rate limits, you can add an API key:

| Variable | Description | Requirement |
|----------|-------------|-------------|
| `NEXT_PUBLIC_COINGECKO_API_KEY` | Your CoinGecko Demo/Pro API Key | **Optional** |

### Deploy on Vercel
The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new).

1. Push your code to GitHub.
2. Import the repository into Vercel.
3. (Optional) Add your `NEXT_PUBLIC_COINGECKO_API_KEY` in the Environment Variables section.
4. Click **Deploy**.

## License
MIT
