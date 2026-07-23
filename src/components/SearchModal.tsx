import React, { useState, useEffect } from 'react';
import { Search, X, TrendingUp, DollarSign, BarChart2 } from 'lucide-react';
import { StockItem, IndexItem, CryptoItem } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  indices: IndexItem[];
  stocks: StockItem[];
  cryptoItems: CryptoItem[];
  onSelectAsset: (asset: StockItem | IndexItem | CryptoItem) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  indices,
  stocks,
  cryptoItems,
  onSelectAsset,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open handled by parent or toggle
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredIndices = indices.filter(
    (i) =>
      i.name.toLowerCase().includes(query.toLowerCase()) ||
      i.symbol.toLowerCase().includes(query.toLowerCase())
  );

  const filteredStocks = stocks.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.symbol.toLowerCase().includes(query.toLowerCase())
  );

  const filteredCrypto = cryptoItems.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.symbol.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/40 backdrop-blur-xs">
      <div className="bg-[#ffffff] border border-[#E0E3EB] rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#E0E3EB]">
          <Search className="w-5 h-5 text-[#0049db] mr-3" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stocks, crypto, indices, futures (e.g. TSLA, NVDA, BTC)..."
            className="w-full bg-transparent border-none outline-hidden text-sm text-[#1a1c1c] placeholder:text-[#737687]"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#737687] hover:bg-[#f3f3f3] hover:text-[#1a1c1c]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[380px] overflow-y-auto p-3 custom-scrollbar divide-y divide-[#E0E3EB]/50">
          {/* Indices */}
          {filteredIndices.length > 0 && (
            <div className="py-2">
              <div className="text-[10px] font-bold text-[#737687] uppercase tracking-wider px-3 mb-1 flex items-center gap-1">
                <BarChart2 className="w-3 h-3 text-[#0049db]" /> Indices
              </div>
              {filteredIndices.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelectAsset(item);
                    onClose();
                  }}
                  className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[#f3f3f3] cursor-pointer"
                >
                  <div>
                    <span className="font-ticker-label text-sm text-[#1a1c1c]">
                      {item.symbol}
                    </span>
                    <span className="text-xs text-[#737687] ml-2">{item.name}</span>
                  </div>
                  <div className="text-right font-data-tabular text-xs">
                    <p className="font-semibold">{item.price.toFixed(2)}</p>
                    <p
                      className={
                        item.changePercent >= 0 ? 'text-market-up' : 'text-market-down'
                      }
                    >
                      {item.changePercent >= 0 ? '+' : ''}
                      {item.changePercent.toFixed(2)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Stocks */}
          {filteredStocks.length > 0 && (
            <div className="py-2">
              <div className="text-[10px] font-bold text-[#737687] uppercase tracking-wider px-3 mb-1 flex items-center gap-1">
                <DollarSign className="w-3 h-3 text-[#0049db]" /> Stocks
              </div>
              {filteredStocks.map((item) => (
                <div
                  key={item.symbol}
                  onClick={() => {
                    onSelectAsset(item);
                    onClose();
                  }}
                  className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[#f3f3f3] cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-ticker-label text-sm text-[#0049db] font-bold">
                      {item.symbol}
                    </span>
                    <span className="text-xs text-[#737687]">{item.name}</span>
                  </div>
                  <div className="text-right font-data-tabular text-xs">
                    <p className="font-semibold">${item.price.toFixed(2)}</p>
                    <p
                      className={
                        item.changePercent >= 0 ? 'text-market-up' : 'text-market-down'
                      }
                    >
                      {item.changePercent >= 0 ? '+' : ''}
                      {item.changePercent.toFixed(2)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Crypto */}
          {filteredCrypto.length > 0 && (
            <div className="py-2">
              <div className="text-[10px] font-bold text-[#737687] uppercase tracking-wider px-3 mb-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-[#0049db]" /> Crypto
              </div>
              {filteredCrypto.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelectAsset(item);
                    onClose();
                  }}
                  className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[#f3f3f3] cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-ticker-label text-sm text-[#1a1c1c]">
                      {item.symbol}
                    </span>
                    <span className="text-xs text-[#737687]">{item.name}</span>
                  </div>
                  <div className="text-right font-data-tabular text-xs">
                    <p className="font-semibold">${item.price.toLocaleString()}</p>
                    <p
                      className={
                        item.changePercent >= 0 ? 'text-market-up' : 'text-market-down'
                      }
                    >
                      {item.changePercent >= 0 ? '+' : ''}
                      {item.changePercent.toFixed(1)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {filteredIndices.length === 0 &&
            filteredStocks.length === 0 &&
            filteredCrypto.length === 0 && (
              <div className="py-8 text-center text-xs text-[#737687]">
                No matching assets found for &quot;{query}&quot;
              </div>
            )}
        </div>

        {/* Footer shortcuts */}
        <div className="bg-[#f3f3f3] px-4 py-2 border-t border-[#E0E3EB] flex items-center justify-between text-[11px] text-[#737687]">
          <span>
            Press <kbd className="px-1 bg-white rounded border border-[#E0E3EB]">Esc</kbd> to exit
          </span>
          <span>MarketTerminal Intelligence Engine</span>
        </div>
      </div>
    </div>
  );
};
