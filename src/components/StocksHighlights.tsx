import React from 'react';
import { StockItem } from '../types';

interface StocksHighlightsProps {
  stocks: StockItem[];
  onSelectStock: (stock: StockItem) => void;
}

export const StocksHighlights: React.FC<StocksHighlightsProps> = ({
  stocks,
  onSelectStock,
}) => {
  return (
    <div>
      <h2 className="font-headline-section text-2xl md:text-[28px] text-[#1a1c1c] mb-6">
        US stocks
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {stocks.map((stock) => {
          const isPositive = stock.changePercent >= 0;

          const min = Math.min(...stock.sparkline);
          const max = Math.max(...stock.sparkline);
          const range = max - min || 1;
          const pointsStr = stock.sparkline
            .map((val, idx) => {
              const x = (idx / (stock.sparkline.length - 1)) * 100;
              const y = 35 - ((val - min) / range) * 28 - 2;
              return `${x},${y}`;
            })
            .join(' ');

          return (
            <div
              key={stock.symbol}
              onClick={() => onSelectStock(stock)}
              className="bg-[#f3f3f3] hover:bg-[#ffffff] p-4 rounded-xl border border-[#E0E3EB] hover:border-[#0049db] transition-all cursor-pointer shadow-2xs group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-white flex items-center justify-center border border-[#E0E3EB] shadow-2xs group-hover:scale-105 transition-transform">
                    {stock.logoUrl ? (
                      <img
                        src={stock.logoUrl}
                        alt={stock.name}
                        className="w-6 h-6 object-contain"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <span className="font-bold text-xs text-[#0049db]">
                        {stock.symbol.slice(0, 2)}
                      </span>
                    )}
                  </div>
                  <div>
                    <span className="font-ticker-label text-sm text-[#1a1c1c] group-hover:text-[#0049db] transition-colors">
                      {stock.symbol}
                    </span>
                    <p className="text-xs text-[#737687] truncate max-w-[120px]">
                      {stock.name}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-data-tabular text-sm font-semibold text-[#1a1c1c]">
                    {stock.price.toFixed(2)}
                  </p>
                  <p
                    className={`font-data-tabular text-xs font-semibold ${
                      isPositive ? 'text-market-up' : 'text-market-down'
                    }`}
                  >
                    {isPositive ? '+' : ''}
                    {stock.changePercent.toFixed(2)}%
                  </p>
                </div>
              </div>

              {/* Sparkline chart container */}
              <div className="w-full h-12 bg-white/60 rounded-lg relative overflow-hidden border border-[#E0E3EB]/50">
                <div
                  className={`absolute inset-0 ${
                    isPositive ? 'chart-gradient-up' : 'chart-gradient-down'
                  } opacity-60`}
                />
                <svg
                  className="absolute bottom-0 left-0 w-full h-9"
                  viewBox="0 0 100 40"
                  preserveAspectRatio="none"
                >
                  <polyline
                    fill="none"
                    stroke={isPositive ? '#089981' : '#F23645'}
                    strokeWidth="2"
                    points={pointsStr}
                  />
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
