import React, { useState } from 'react';
import { X, Star, Bell, ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { StockItem, IndexItem, CryptoItem } from '../types';
import { generateChartHistory } from '../data/marketData';

interface AssetDetailModalProps {
  asset: StockItem | IndexItem | CryptoItem | null;
  onClose: () => void;
  onToggleWatchlist: (symbol: string) => void;
  isWatchlisted: boolean;
}

export const AssetDetailModal: React.FC<AssetDetailModalProps> = ({
  asset,
  onClose,
  onToggleWatchlist,
  isWatchlisted,
}) => {
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '1Y'>('1D');
  const [tradeSuccessMsg, setTradeSuccessMsg] = useState<string | null>(null);

  if (!asset) return null;

  const isStock = 'symbol' in asset && 'technical' in asset;
  const isIndex = 'badgeNumber' in asset;
  const isCrypto = 'tag' in asset;

  const symbol = asset.symbol;
  const name = asset.name;
  const price = asset.price;
  const changePercent = asset.changePercent;
  const isPositive = changePercent >= 0;

  // Generate chart data based on timeframe
  const pointsCount = timeframe === '1D' ? 24 : timeframe === '1W' ? 40 : 60;
  const chartData = generateChartHistory(price, pointsCount);

  const handleSimulatedTrade = (type: 'BUY' | 'SELL') => {
    setTradeSuccessMsg(`Simulated ${type} order for 10 shares of ${symbol} executed at $${price.toFixed(2)}`);
    setTimeout(() => setTradeSuccessMsg(null), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="bg-[#ffffff] border border-[#E0E3EB] rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-[#E0E3EB] flex items-center justify-between bg-[#f3f3f3]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0049db] text-white font-bold flex items-center justify-center text-sm shadow-2xs">
              {symbol.slice(0, 3)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-headline-subsection text-xl text-[#1a1c1c]">
                  {name}
                </h2>
                <span className="text-xs font-bold text-[#0049db] bg-[#0049db]/10 px-2 py-0.5 rounded">
                  {symbol}
                </span>
              </div>
              <p className="text-xs text-[#737687]">
                Real-time market streaming & analysis
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleWatchlist(symbol)}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                isWatchlisted
                  ? 'bg-[#0049db] text-white border-[#0049db]'
                  : 'bg-white text-[#737687] border-[#E0E3EB] hover:text-[#1a1c1c]'
              }`}
              title={isWatchlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
            >
              <Star className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-white border border-[#E0E3EB] text-[#737687] hover:text-[#1a1c1c] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 max-h-[80vh] overflow-y-auto custom-scrollbar space-y-6">
          {/* Price Overview */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs text-[#737687] font-semibold uppercase tracking-wider">
                Current Price
              </span>
              <div className="flex items-baseline gap-3">
                <span className="font-data-tabular text-3xl md:text-4xl font-bold text-[#1a1c1c]">
                  ${price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
                <span
                  className={`font-data-tabular text-sm font-bold flex items-center gap-0.5 px-2 py-1 rounded ${
                    isPositive
                      ? 'text-[#089981] bg-[#089981]/10'
                      : 'text-[#F23645] bg-[#F23645]/10'
                  }`}
                >
                  {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  {isPositive ? '+' : ''}
                  {changePercent.toFixed(2)}%
                </span>
              </div>
            </div>

            {/* Timeframe Selector */}
            <div className="flex bg-[#eeeeee] p-1 rounded-lg self-start sm:self-auto">
              {(['1D', '1W', '1M', '1Y'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                    timeframe === tf
                      ? 'bg-white text-[#1a1c1c] shadow-2xs'
                      : 'text-[#737687] hover:text-[#1a1c1c]'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          {tradeSuccessMsg && (
            <div className="p-3 bg-[#089981]/15 text-[#089981] rounded-lg text-xs font-semibold animate-in fade-in duration-150">
              {tradeSuccessMsg}
            </div>
          )}

          {/* Interactive Recharts Area */}
          <div className="h-64 w-full bg-[#f9f9f9] border border-[#E0E3EB] rounded-xl p-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor={isPositive ? '#089981' : '#F23645'}
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor={isPositive ? '#089981' : '#F23645'}
                      stopOpacity={0.0}
                    />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#737687" fontSize={10} tickLine={false} />
                <YAxis
                  stroke="#737687"
                  fontSize={10}
                  domain={['auto', 'auto']}
                  orientation="right"
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#E0E3EB',
                    borderRadius: '8px',
                    fontSize: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  }}
                  formatter={(val: number) => [`$${val.toFixed(2)}`, 'Price']}
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke={isPositive ? '#089981' : '#F23645'}
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorPrice)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-[#f3f3f3] p-3 rounded-xl border border-[#E0E3EB]">
              <span className="text-[10px] text-[#737687] font-bold uppercase">
                {isStock ? 'Market Cap' : isCrypto ? 'Market Cap' : 'Region'}
              </span>
              <p className="font-data-tabular text-sm font-bold text-[#1a1c1c] mt-1">
                {isStock
                  ? (asset as StockItem).marketCap || '$1.2T'
                  : isCrypto
                  ? (asset as CryptoItem).marketCap
                  : (asset as IndexItem).region}
              </p>
            </div>

            <div className="bg-[#f3f3f3] p-3 rounded-xl border border-[#E0E3EB]">
              <span className="text-[10px] text-[#737687] font-bold uppercase">
                {isStock ? 'P/E Ratio' : 'Category'}
              </span>
              <p className="font-data-tabular text-sm font-bold text-[#1a1c1c] mt-1">
                {isStock
                  ? (asset as StockItem).peRatio || '32.1'
                  : isCrypto
                  ? (asset as CryptoItem).tag
                  : (asset as IndexItem).category}
              </p>
            </div>

            <div className="bg-[#f3f3f3] p-3 rounded-xl border border-[#E0E3EB]">
              <span className="text-[10px] text-[#737687] font-bold uppercase">
                Day Range
              </span>
              <p className="font-data-tabular text-xs font-bold text-[#1a1c1c] mt-1">
                ${(price * 0.985).toFixed(2)} - ${(price * 1.012).toFixed(2)}
              </p>
            </div>

            <div className="bg-[#f3f3f3] p-3 rounded-xl border border-[#E0E3EB]">
              <span className="text-[10px] text-[#737687] font-bold uppercase">
                Technical Rating
              </span>
              <p className="font-ticker-label text-xs font-bold text-[#0049db] mt-1">
                {isStock ? (asset as StockItem).technical : 'BUY'}
              </p>
            </div>
          </div>

          {/* Actions Bar */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => handleSimulatedTrade('BUY')}
              className="flex-1 py-3 bg-[#089981] text-white font-bold text-sm rounded-xl hover:bg-[#078570] transition-colors shadow-xs cursor-pointer"
            >
              Buy {symbol}
            </button>
            <button
              onClick={() => handleSimulatedTrade('SELL')}
              className="flex-1 py-3 bg-[#F23645] text-white font-bold text-sm rounded-xl hover:bg-[#d92c3a] transition-colors shadow-xs cursor-pointer"
            >
              Sell {symbol}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
