import React, { useState } from 'react';
import { X, CheckCircle2, TrendingUp, ShieldCheck, Zap } from 'lucide-react';

interface GetStartedModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmWatchlist: (selectedSymbols: string[]) => void;
}

export const GetStartedModal: React.FC<GetStartedModalProps> = ({
  isOpen,
  onClose,
  onConfirmWatchlist,
}) => {
  const [selected, setSelected] = useState<string[]>(['NVDA', 'TSLA', 'BTC', 'SPX']);

  if (!isOpen) return null;

  const popularSymbols = [
    { symbol: 'NVDA', name: 'NVIDIA Corp.', category: 'Stock' },
    { symbol: 'TSLA', name: 'Tesla, Inc.', category: 'Stock' },
    { symbol: 'AAPL', name: 'Apple Inc.', category: 'Stock' },
    { symbol: 'BTC', name: 'Bitcoin', category: 'Crypto' },
    { symbol: 'SPX', name: 'S&P 500', category: 'Index' },
    { symbol: 'ETH', name: 'Ethereum', category: 'Crypto' },
    { symbol: 'AMZN', name: 'Amazon.com', category: 'Stock' },
  ];

  const toggleSymbol = (sym: string) => {
    setSelected((prev) =>
      prev.includes(sym) ? prev.filter((s) => s !== sym) : [...prev, sym]
    );
  };

  const handleFinish = () => {
    onConfirmWatchlist(selected);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="bg-[#ffffff] border border-[#E0E3EB] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        <div className="p-6 bg-[#0049db] text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-yellow-300 fill-yellow-300" />
            <span className="font-label-caps text-xs uppercase text-white/80">
              Terminal Setup
            </span>
          </div>
          <h2 className="font-display-hero text-2xl">Get started with MarketTerminal</h2>
          <p className="text-xs text-white/80 mt-1">
            Build your personalized financial watchlist & real-time alerts.
          </p>
        </div>

        <div className="p-6 space-y-6">
          {/* Highlights */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 bg-[#f3f3f3] rounded-xl border border-[#E0E3EB]">
              <TrendingUp className="w-5 h-5 text-[#0049db] mx-auto mb-1" />
              <p className="text-xs font-bold text-[#1a1c1c]">Live Streaming</p>
            </div>
            <div className="p-3 bg-[#f3f3f3] rounded-xl border border-[#E0E3EB]">
              <ShieldCheck className="w-5 h-5 text-[#089981] mx-auto mb-1" />
              <p className="text-xs font-bold text-[#1a1c1c]">Verified Data</p>
            </div>
            <div className="p-3 bg-[#f3f3f3] rounded-xl border border-[#E0E3EB]">
              <CheckCircle2 className="w-5 h-5 text-[#0049db] mx-auto mb-1" />
              <p className="text-xs font-bold text-[#1a1c1c]">Zero Latency</p>
            </div>
          </div>

          {/* Quick Select Watchlist */}
          <div>
            <label className="text-xs font-bold text-[#1a1c1c] block mb-2">
              Select Assets for your Default Watchlist:
            </label>
            <div className="grid grid-cols-2 gap-2">
              {popularSymbols.map((item) => {
                const isChecked = selected.includes(item.symbol);

                return (
                  <button
                    key={item.symbol}
                    onClick={() => toggleSymbol(item.symbol)}
                    className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                      isChecked
                        ? 'bg-[#0049db]/10 border-[#0049db] text-[#0049db] font-bold'
                        : 'bg-[#f3f3f3] border-[#E0E3EB] text-[#1a1c1c] hover:bg-[#e8e8e8]'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-ticker-label">{item.symbol}</p>
                      <p className="text-[10px] text-[#737687]">{item.name}</p>
                    </div>
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${
                        isChecked
                          ? 'bg-[#0049db] text-white border-[#0049db]'
                          : 'border-[#737687]'
                      }`}
                    >
                      {isChecked && '✓'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={handleFinish}
            className="w-full py-3 bg-[#0049db] text-white font-bold text-sm rounded-xl hover:bg-[#003ab3] active:scale-[0.98] transition-all cursor-pointer shadow-md"
          >
            Launch Custom Terminal ({selected.length} Assets)
          </button>
        </div>
      </div>
    </div>
  );
};
