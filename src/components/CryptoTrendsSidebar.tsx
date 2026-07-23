import React from 'react';
import { TrendingUp } from 'lucide-react';
import { CryptoItem } from '../types';

interface CryptoTrendsSidebarProps {
  cryptoItems: CryptoItem[];
  onSelectCrypto: (crypto: CryptoItem) => void;
  onOpenFullRanking: () => void;
}

export const CryptoTrendsSidebar: React.FC<CryptoTrendsSidebarProps> = ({
  cryptoItems,
  onSelectCrypto,
  onOpenFullRanking,
}) => {
  return (
    <div className="bg-[#ffffff] border border-[#E0E3EB] rounded-2xl p-6 shadow-2xs">
      {/* Header */}
      <h3 className="font-headline-subsection text-lg md:text-[20px] text-[#1a1c1c] mb-6 flex items-center justify-between">
        <span>Crypto Trends</span>
        <TrendingUp className="w-5 h-5 text-[#737687]" />
      </h3>

      {/* List */}
      <ul className="space-y-3">
        {cryptoItems.map((item) => {
          const isPositive = item.changePercent > 0;
          const isZero = item.changePercent === 0;

          return (
            <li
              key={item.id}
              onClick={() => onSelectCrypto(item)}
              className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[#eeeeee] transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-xs shadow-2xs group-hover:scale-105 transition-transform"
                  style={{ backgroundColor: item.badgeColor }}
                >
                  {item.symbol.slice(0, 3)}
                </div>
                <div>
                  <p className="font-ticker-label text-sm text-[#1a1c1c] group-hover:text-[#0049db] transition-colors">
                    {item.name}
                  </p>
                  <p className="text-[10px] text-[#737687] uppercase tracking-widest font-semibold">
                    {item.tag}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-data-tabular text-sm font-semibold text-[#1a1c1c]">
                  ${item.price.toLocaleString()}
                </p>
                <p
                  className={`font-data-tabular text-xs font-semibold ${
                    isZero
                      ? 'text-[#737687]'
                      : isPositive
                      ? 'text-market-up'
                      : 'text-market-down'
                  }`}
                >
                  {isPositive ? '+' : ''}
                  {item.changePercent.toFixed(1)}%
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Button */}
      <button
        onClick={onOpenFullRanking}
        className="w-full mt-6 py-2.5 border border-[#E0E3EB] rounded-lg text-xs font-semibold text-[#1a1c1c] hover:bg-[#eeeeee] active:scale-[0.98] transition-all cursor-pointer"
      >
        See all crypto ranking
      </button>
    </div>
  );
};
