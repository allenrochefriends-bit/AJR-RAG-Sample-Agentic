import React from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { MarketCategory } from '../types';

interface HeroSectionProps {
  activeCategory: MarketCategory;
  onSelectCategory: (category: MarketCategory) => void;
}

const CATEGORIES: MarketCategory[] = [
  'US stocks',
  'World stocks',
  'Crypto',
  'Futures',
  'Forex',
  'Government bonds',
  'Economy',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

  return (
    <section className="py-10 md:py-12 bg-[#ffffff] border-b border-[#E0E3EB]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 text-center">
        {/* Hero Title with Dropdown */}
        <div className="relative inline-block">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="inline-flex items-center gap-2 group cursor-pointer text-[#1a1c1c] hover:opacity-90 transition-opacity focus:outline-hidden"
          >
            <h1 className="font-display-hero text-3xl sm:text-4xl md:text-5xl text-[#1a1c1c] tracking-tight">
              Markets, everywhere
            </h1>
            <ChevronDown
              className={`w-8 h-8 text-[#1a1c1c] transition-transform duration-200 ${
                dropdownOpen ? 'rotate-180' : 'group-hover:translate-y-0.5'
              }`}
            />
          </button>

          {/* Quick Region Selector Dropdown */}
          {dropdownOpen && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-56 bg-[#ffffff] border border-[#E0E3EB] rounded-xl shadow-xl z-30 p-2 text-left">
              <div className="text-[10px] font-bold uppercase text-[#737687] px-3 py-1">
                Select Primary Market
              </div>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    onSelectCategory(cat);
                    setDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                    activeCategory === cat
                      ? 'bg-[#0049db]/10 text-[#0049db] font-semibold'
                      : 'text-[#1a1c1c] hover:bg-[#f3f3f3]'
                  }`}
                >
                  <span>{cat}</span>
                  {activeCategory === cat && <Check className="w-3.5 h-3.5 text-[#0049db]" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Market Selector Chips */}
        <div className="flex flex-wrap justify-center gap-2 mt-6 md:mt-8 overflow-x-auto pb-2 custom-scrollbar px-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => onSelectCategory(category)}
                className={`px-5 py-2 rounded-full font-ticker-label text-xs sm:text-sm whitespace-nowrap transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#dfe2f2] text-[#171b26] font-bold shadow-2xs'
                    : 'bg-[#eeeeee] text-[#5a5e6b] hover:bg-[#e8e8e8] hover:text-[#1a1c1c]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
