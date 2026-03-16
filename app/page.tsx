"use client";

import useSWR from "swr";
import { portfolio } from "@/config/portfolio";
import { fetchPrices } from "@/lib/fetchPrices";
import { calculatePortfolio } from "@/lib/calculatePortfolio";
import { PortfolioSummary } from "@/components/PortfolioSummary";
import { AssetTable } from "@/components/AssetTable";
import { AllocationChart } from "@/components/AllocationChart";
import { useEffect, useState } from "react";
import { Loader2, RefreshCcw } from "lucide-react";

const REFRESH_INTERVAL = 60000; // 60 seconds

export default function Dashboard() {
  const [lastUpdated, setLastUpdated] = useState<string>("");

  const { data: prices, error, isLoading, mutate } = useSWR(
    "prices",
    () => fetchPrices(portfolio.map((p) => p.id)),
    {
      refreshInterval: REFRESH_INTERVAL,
      onSuccess: () => {
        setLastUpdated(new Date().toLocaleTimeString());
      },
    }
  );

  useEffect(() => {
    if (prices) {
      setLastUpdated(new Date().toLocaleTimeString());
    }
  }, [prices]);

  if (isLoading && !prices) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center gap-4">
        <p className="text-destructive font-semibold">Error loading portfolio data</p>
        <button
          onClick={() => mutate()}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md transition-colors hover:bg-primary/90"
        >
          <RefreshCcw className="h-4 w-4" /> Try Again
        </button>
      </div>
    );
  }

  const { assets, totalValue } = calculatePortfolio(portfolio, prices || {});

  return (
    <main className="min-h-screen p-4 md:p-8 space-y-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">Portfolio</h1>
          <p className="text-muted-foreground mt-2">
            Real-time tracking of your digital assets.
          </p>
        </div>
      </header>

      <section>
        <PortfolioSummary
          totalValue={totalValue}
          assetCount={portfolio.length}
          lastUpdated={lastUpdated}
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2">
          <AssetTable assets={assets} />
        </section>
        <section>
          <AllocationChart assets={assets} />
        </section>
      </div>
    </main>
  );
}
