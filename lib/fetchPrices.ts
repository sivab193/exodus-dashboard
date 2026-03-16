export interface PriceMap {
  [id: string]: {
    usd: number;
  };
}

export async function fetchPrices(ids: string[]): Promise<PriceMap> {
  const idsString = ids.join(",");
  const apiKey = process.env.NEXT_PUBLIC_COINGECKO_API_KEY;
  
  const url = `https://api.coingecko.com/api/v3/simple/price?ids=${idsString}&vs_currencies=usd`;
  
  const headers: HeadersInit = {
    "Accept": "application/json",
  };

  if (apiKey) {
    headers["x-cg-demo-api-key"] = apiKey;
  }

  try {
    const response = await fetch(url, { headers });
    if (!response.ok) {
      throw new Error(`Failed to fetch prices: ${response.statusText}`);
    }
    const data: PriceMap = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching prices:", error);
    throw error;
  }
}
