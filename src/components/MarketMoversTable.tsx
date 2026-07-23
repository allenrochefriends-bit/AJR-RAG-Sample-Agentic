import React from 'react';
import { StockItem } from '../types';

interface MarketMoversTableProps {
  movers: StockItem[];
  onSelectStock: (stock: StockItem) => void;
}

export const MarketMoversTable: React.FC<MarketMoversTableProps> = ({
  movers,
  onSelectStock,
}) => {
  const [activeTab, setActiveTab] = React.useState<'active' | 'gainers' | 'losers'>('active');

  const filteredMovers = React.useMemo(() => {
    if (activeTab === 'gainers') {
      return movers.filter((m) => m.changePercent > 0);
    }
    if (activeTab === 'losers') {
      return movers.filter((m) => m.changePercent < 0);
    }
    return movers;
  }, [movers, activeTab]);

  return (
    <div className="bg-[#ffffff] border border-[#E0E3EB] rounded-2xl overflow-hidden shadow-2xs">
      {/* Header and Tabs */}
      <div className="border-b border-[#E0E3EB] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#ffffff]">
        <h3 className="font-headline-subsection text-lg md:text-[20px] text-[#1a1c1c]">
          Market Movers
        </h3>

        <div className="flex bg-[#eeeeee] p-1 rounded-full w-fit">
          <button
            onClick={() => setActiveTab('active')}
            className={`px-4 py-1.5 rounded-full text-xs font-ticker-label transition-all cursor-pointer ${
              activeTab === 'active'
                ? 'bg-[#ffffff] text-[#1a1c1c] shadow-xs font-bold'
                : 'text-[#737687] hover:text-[#1a1c1c]'
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setActiveTab('gainers')}
            className={`px-4 py-1.5 rounded-full text-xs font-ticker-label transition-all cursor-pointer ${
              activeTab === 'gainers'
                ? 'bg-[#ffffff] text-[#1a1c1c] shadow-xs font-bold'
                : 'text-[#737687] hover:text-[#1a1c1c]'
            }`}
          >
            Gainers
          </button>
          <button
            onClick={() => setActiveTab('losers')}
            className={`px-4 py-1.5 rounded-full text-xs font-ticker-label transition-all cursor-pointer ${
              activeTab === 'losers'
                ? 'bg-[#ffffff] text-[#1a1c1c] shadow-xs font-bold'
                : 'text-[#737687] hover:text-[#1a1c1c]'
            }`}
          >
            Losers
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#f3f3f3] border-b border-[#E0E3EB]">
              <th className="px-6 py-3 font-label-caps text-[11px] text-[#737687]">Symbol</th>
              <th className="px-6 py-3 font-label-caps text-[11px] text-[#737687]">Price</th>
              <th className="px-6 py-3 font-label-caps text-[11px] text-[#737687]">Change</th>
              <th className="px-6 py-3 font-label-caps text-[11px] text-[#737687]">Volume</th>
              <th className="px-6 py-3 font-label-caps text-[11px] text-[#737687] text-right">
                Technical
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E0E3EB]">
            {filteredMovers.map((item) => {
              const isPositive = item.changePercent >= 0;

              return (
                <tr
                  key={item.symbol}
                  onClick={() => onSelectStock(item)}
                  className="hover:bg-[#f3f3f3] transition-colors group cursor-pointer"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="font-ticker-label text-sm text-[#0049db] group-hover:underline">
                        {item.symbol}
                      </span>
                      <span className="text-xs text-[#737687] hidden sm:inline truncate max-w-[150px]">
                        {item.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4 font-data-tabular text-sm text-[#1a1c1c]">
                    {item.price.toFixed(2)}
                  </td>

                  <td
                    className={`px-6 py-4 font-data-tabular text-sm font-medium ${
                      isPositive ? 'text-market-up' : 'text-market-down'
                    }`}
                  >
                    {isPositive ? '+' : ''}
                    {item.changePercent.toFixed(2)}%
                  </td>

                  <td className="px-6 py-4 font-data-tabular text-xs text-[#5a5e6b]">
                    {item.volume}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <span
                      className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                        item.technical === 'STRONG BUY'
                          ? 'bg-[#089981]/15 text-[#089981]'
                          : item.technical === 'BUY'
                          ? 'bg-[#089981]/10 text-[#089981]'
                          : item.technical === 'NEUTRAL'
                          ? 'bg-[#e8e8e8] text-[#737687]'
                          : item.technical === 'SELL'
                          ? 'bg-[#F23645]/10 text-[#F23645]'
                          : 'bg-[#F23645]/15 text-[#F23645]'
                      }`}
                    >
                      {item.technical}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="p-4 bg-[#f3f3f3] flex justify-center border-t border-[#E0E3EB]">
          <button
            onClick={() => setActiveTab('active')}
            className="text-[#0049db] font-ticker-label text-xs hover:underline cursor-pointer"
          >
            See all most actively traded stocks
          </button>
        </div>
      </div>
    </div>
  );
};
