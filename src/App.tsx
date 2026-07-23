import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IndicesSection } from './components/IndicesSection';
import { StocksHighlights } from './components/StocksHighlights';
import { MarketMoversTable } from './components/MarketMoversTable';
import { CryptoTrendsSidebar } from './components/CryptoTrendsSidebar';
import { EconomicCalendarSidebar } from './components/EconomicCalendarSidebar';
import { GlobalHeatmap } from './components/GlobalHeatmap';
import { Footer } from './components/Footer';

import { SearchModal } from './components/SearchModal';
import { AssetDetailModal } from './components/AssetDetailModal';
import { GetStartedModal } from './components/GetStartedModal';
import { QuickActionFab } from './components/QuickActionFab';

import {
  INITIAL_INDICES,
  TOP_FEATURED_STOCKS,
  MARKET_MOVERS,
  CRYPTO_TRENDS,
  ECONOMIC_EVENTS,
  GLOBAL_INDICATORS,
} from './data/marketData';

import {
  MarketCategory,
  IndexItem,
  StockItem,
  CryptoItem,
  EconomicEvent,
} from './types';

export default function App() {
  const [activeNavTab, setActiveNavTab] = useState('Markets');
  const [activeCategory, setActiveCategory] = useState<MarketCategory>('US stocks');

  // Market Data States
  const [indices, setIndices] = useState<IndexItem[]>(INITIAL_INDICES);
  const [featuredStocks, setFeaturedStocks] = useState<StockItem[]>(TOP_FEATURED_STOCKS);
  const [marketMovers, setMarketMovers] = useState<StockItem[]>(MARKET_MOVERS);
  const [cryptoTrends, setCryptoTrends] = useState<CryptoItem[]>(CRYPTO_TRENDS);
  const [isStreaming, setIsStreaming] = useState(true);

  // Overlay / Modal states
  const [searchOpen, setSearchOpen] = useState(false);
  const [getStartedOpen, setGetStartedOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<
    StockItem | IndexItem | CryptoItem | null
  >(null);
  const [watchlist, setWatchlist] = useState<string[]>(['NVDA', 'TSLA', 'BTC', 'SPX']);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Live real-time market ticker tick simulator
  useEffect(() => {
    if (!isStreaming) return;

    const interval = setInterval(() => {
      // Randomly update a stock in Market Movers or Featured
      setMarketMovers((prev) =>
        prev.map((item) => {
          if (Math.random() < 0.35) {
            const delta = (Math.random() - 0.48) * (item.price * 0.005);
            const newPrice = Math.max(1, item.price + delta);
            const newPercent = item.changePercent + (delta / item.price) * 100;
            return {
              ...item,
              price: parseFloat(newPrice.toFixed(2)),
              changePercent: parseFloat(newPercent.toFixed(2)),
            };
          }
          return item;
        })
      );

      // Randomly update Crypto
      setCryptoTrends((prev) =>
        prev.map((item) => {
          if (Math.random() < 0.3) {
            const delta = (Math.random() - 0.48) * (item.price * 0.004);
            const newPrice = Math.max(0.01, item.price + delta);
            return {
              ...item,
              price: parseFloat(newPrice.toFixed(2)),
            };
          }
          return item;
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [isStreaming]);

  const handleToggleWatchlist = (symbol: string) => {
    setWatchlist((prev) => {
      const exists = prev.includes(symbol);
      const updated = exists
        ? prev.filter((s) => s !== symbol)
        : [...prev, symbol];

      setToastMsg(
        exists
          ? `Removed ${symbol} from watchlist`
          : `Added ${symbol} to watchlist`
      );
      setTimeout(() => setToastMsg(null), 3000);

      return updated;
    });
  };

  const handleSelectIndicator = (country: string, metric: string, value: string) => {
    setToastMsg(`${country} ${metric}: ${value} (Macroeconomic Benchmark)`);
    setTimeout(() => setToastMsg(null), 4000);
  };

  const handleSelectEconomicEvent = (event: EconomicEvent) => {
    setToastMsg(`Event Selected: ${event.title} (${event.country}) - Forecast: ${event.forecast}`);
    setTimeout(() => setToastMsg(null), 4000);
  };

  // Filter indices based on active Category pill
  const filteredIndices = indices.filter((idx) => {
    if (activeCategory === 'World stocks') {
      return idx.region !== 'US';
    }
    return idx.region === 'US' || idx.category === activeCategory;
  });

  return (
    <div className="min-h-screen bg-[#f9f9f9] text-[#1a1c1c] font-body-md antialiased flex flex-col">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-16 right-6 z-50 bg-[#1a1c1c] text-white px-4 py-2.5 rounded-xl shadow-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
          <span className="w-2 h-2 rounded-full bg-[#089981]" />
          {toastMsg}
        </div>
      )}

      {/* Top Header */}
      <Header
        onOpenSearch={() => setSearchOpen(true)}
        onOpenGetStarted={() => setGetStartedOpen(true)}
        activeNavTab={activeNavTab}
        setActiveNavTab={setActiveNavTab}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* Indices Section */}
        <IndicesSection
          indices={filteredIndices.length > 0 ? filteredIndices : indices}
          onSelectIndex={(idx) => setSelectedAsset(idx)}
        />

        {/* Main Grid: Stocks + Market Movers (Left) & Sidebars (Right) */}
        <section className="py-10">
          <div className="max-w-[1280px] mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
              {/* Left Column (8 cols): Top Stocks & Market Movers */}
              <div className="lg:col-span-8 space-y-10">
                <StocksHighlights
                  stocks={featuredStocks}
                  onSelectStock={(st) => setSelectedAsset(st)}
                />

                <MarketMoversTable
                  movers={marketMovers}
                  onSelectStock={(st) => setSelectedAsset(st)}
                />
              </div>

              {/* Right Column (4 cols): Crypto Trends & Economic Calendar */}
              <div className="lg:col-span-4 space-y-8">
                <CryptoTrendsSidebar
                  cryptoItems={cryptoTrends}
                  onSelectCrypto={(cr) => setSelectedAsset(cr)}
                  onOpenFullRanking={() => setSearchOpen(true)}
                />

                <EconomicCalendarSidebar
                  events={ECONOMIC_EVENTS}
                  onSelectEvent={handleSelectEconomicEvent}
                  onOpenFullCalendar={() => setGetStartedOpen(true)}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Global Indicators Heatmap */}
        <GlobalHeatmap
          indicators={GLOBAL_INDICATORS}
          onSelectIndicator={handleSelectIndicator}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        indices={indices}
        stocks={marketMovers}
        cryptoItems={cryptoTrends}
        onSelectAsset={(asset) => setSelectedAsset(asset)}
      />

      <AssetDetailModal
        asset={selectedAsset}
        onClose={() => setSelectedAsset(null)}
        onToggleWatchlist={handleToggleWatchlist}
        isWatchlisted={
          selectedAsset ? watchlist.includes(selectedAsset.symbol) : false
        }
      />

      <GetStartedModal
        isOpen={getStartedOpen}
        onClose={() => setGetStartedOpen(false)}
        onConfirmWatchlist={(selected) => {
          setWatchlist(selected);
          setToastMsg(`Watchlist updated with ${selected.length} assets`);
          setTimeout(() => setToastMsg(null), 3000);
        }}
      />

      {/* Floating Action Button */}
      <QuickActionFab
        onOpenSearch={() => setSearchOpen(true)}
        onOpenGetStarted={() => setGetStartedOpen(true)}
        isStreaming={isStreaming}
        onToggleStreaming={() => setIsStreaming(!isStreaming)}
      />
    </div>
  );
}
