'use client';

import { useEffect, useState } from 'react';

interface StockUpdate {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  timestamp: number;
}

interface StockTicker {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  lastUpdate: number;
}

export default function StreamTicker() {
  const [stocks, setStocks] = useState<Map<string, StockTicker>>(new Map());
  const [isConnected, setIsConnected] = useState(false);
  const [updateCount, setUpdateCount] = useState(0);
  const [flashingSymbol, setFlashingSymbol] = useState<string | null>(null);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
    const eventSource = new EventSource(`${apiUrl}/api/stocks/stream`);

    eventSource.onopen = () => {
      setIsConnected(true);
    };

    eventSource.onmessage = (event) => {
      const data: StockUpdate = JSON.parse(event.data);
      setStocks((prev) => {
        const newMap = new Map(prev);
        newMap.set(data.symbol, {
          symbol: data.symbol,
          name: data.name,
          price: data.price,
          change: data.change,
          changePercent: data.changePercent,
          lastUpdate: data.timestamp,
        });
        return newMap;
      });
      setUpdateCount((prev) => prev + 1);
      
      // Trigger flash effect
      setFlashingSymbol(data.symbol);
    };

    eventSource.onerror = () => {
      setIsConnected(false);
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, []);

  // Clear flash after 3 seconds
  useEffect(() => {
    if (flashingSymbol) {
      const timer = setTimeout(() => {
        setFlashingSymbol(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [flashingSymbol]);

  const stockArray = Array.from(stocks.values()).sort((a, b) =>
    a.symbol.localeCompare(b.symbol)
  );

  const formatPrice = (price: number) => {
    return price.toFixed(2);
  };

  const formatChange = (change: number) => {
    return change >= 0 ? `+${change.toFixed(2)}` : change.toFixed(2);
  };

  const formatPercent = (percent: number) => {
    return percent >= 0 ? `+${percent.toFixed(2)}%` : `${percent.toFixed(2)}%`;
  };

  return (
    <div className="w-full max-w-6xl">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className={`h-3 w-3 rounded-full ${
              isConnected ? 'bg-green-500' : 'bg-red-500'
            }`}
          />
          <span className="text-sm text-zinc-600 dark:text-zinc-400">
            {isConnected ? 'Live' : 'Disconnected'}
          </span>
          {updateCount > 0 && (
            <span className="text-xs text-zinc-500">
              ({updateCount} updates)
            </span>
          )}
        </div>
        <h2 className="text-2xl font-bold text-black dark:text-zinc-50">
          Stock Ticker
        </h2>
      </div>

      <div className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        {stockArray.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-zinc-500">Waiting for stock updates...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                    Symbol
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                    Company
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                    Price
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                    Change
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                    Change %
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-700">
                {stockArray.map((stock) => {
                  const isPositive = stock.change >= 0;
                  const isFlashing = flashingSymbol === stock.symbol;
                  return (
                    <tr
                      key={stock.symbol}
                      className={`transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50 ${
                        isFlashing ? 'animate-flash' : ''
                      }`}
                    >
                      <td className="px-4 py-3">
                        <span className="font-mono font-semibold text-black dark:text-zinc-50">
                          {stock.symbol}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-zinc-600 dark:text-zinc-400">
                        {stock.name}
                      </td>
                      <td className="px-4 py-3 text-right font-mono font-semibold text-black dark:text-zinc-50">
                        ${formatPrice(stock.price)}
                      </td>
                      <td
                        className={`px-4 py-3 text-right font-mono ${
                          isPositive
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {formatChange(stock.change)}
                      </td>
                      <td
                        className={`px-4 py-3 text-right font-mono ${
                          isPositive
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {formatPercent(stock.changePercent)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

