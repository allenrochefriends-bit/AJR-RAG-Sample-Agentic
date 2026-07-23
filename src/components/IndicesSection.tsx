import React from 'react';
import { ChevronRight } from 'lucide-react';
import { IndexItem } from '../types';

interface IndicesSectionProps {
  indices: IndexItem[];
  onSelectIndex: (index: IndexItem) => void;
}

export const IndicesSection: React.FC<IndicesSectionProps> = ({
  indices,
  onSelectIndex,
}) => {
  return (
    <section className="py-8 bg-[#f9f9f9]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <button className="font-headline-section text-2xl md:text-[28px] flex items-center gap-1.5 text-[#1a1c1c] hover:text-[#0049db] transition-colors group">
            <span>Indices</span>
            <ChevronRight className="w-6 h-6 text-[#737687] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Indices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {indices.slice(0, 3).map((item) => {
            const isPositive = item.changePercent >= 0;

            // Render SVG sparkline
            const min = Math.min(...item.sparkline);
            const max = Math.max(...item.sparkline);
            const range = max - min || 1;
            const pointsStr = item.sparkline
              .map((val, idx) => {
                const x = (idx / (item.sparkline.length - 1)) * 100;
                const y = 40 - ((val - min) / range) * 32 - 4;
                return `${x},${y}`;
              })
              .join(' ');

            return (
              <div
                key={item.id}
                onClick={() => onSelectIndex(item)}
                className="bg-[#ffffff] border border-[#E0E3EB] p-5 rounded-xl hover:border-[#2962ff] hover:shadow-md transition-all cursor-pointer group relative overflow-hidden"
              >
                {/* Header info */}
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg text-white shadow-xs ${
                      item.badgeColor === 'error'
                        ? 'bg-[#ba1a1a]'
                        : item.badgeColor === 'primary'
                        ? 'bg-[#0049db]'
                        : 'bg-[#e2e2e2] text-[#1a1c1c]'
                    }`}
                  >
                    {item.badgeNumber}
                  </div>
                  <div>
                    <h3 className="font-headline-subsection text-lg md:text-[20px] text-[#1a1c1c] group-hover:text-[#0049db] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#737687]">
                      {item.symbol} • {item.region}
                    </p>
                  </div>
                </div>

                {/* Price and Sparkline */}
                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-data-tabular text-2xl font-semibold text-[#1a1c1c]">
                      {item.price.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                    <p
                      className={`font-data-tabular text-xs font-semibold ${
                        isPositive ? 'text-market-up' : 'text-market-down'
                      }`}
                    >
                      {isPositive ? '+' : ''}
                      {item.changePercent.toFixed(2)}% ({isPositive ? '+' : ''}
                      {item.changeValue.toFixed(2)})
                    </p>
                  </div>

                  {/* Sparkline box */}
                  <div
                    className={`h-10 w-28 rounded relative overflow-hidden border-b ${
                      isPositive
                        ? 'chart-gradient-up border-market-up'
                        : 'chart-gradient-down border-market-down'
                    }`}
                  >
                    <svg
                      className="absolute inset-0 w-full h-full"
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
