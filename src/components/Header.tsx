import React from 'react';
import { Search, Globe, User, Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenGetStarted: () => void;
  activeNavTab: string;
  setActiveNavTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch,
  onOpenGetStarted,
  activeNavTab,
  setActiveNavTab,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = ['Products', 'Community', 'Markets', 'Brokers', 'More'];

  return (
    <header className="sticky top-0 z-40 bg-[#ffffff] border-b border-[#E0E3EB] h-14 flex items-center shadow-xs">
      <div className="flex justify-between items-center w-full px-4 md:px-6 max-w-[1280px] mx-auto">
        <div className="flex items-center gap-6 lg:gap-8">
          {/* Brand Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setActiveNavTab('Markets');
            }}
            className="font-display-hero text-xl md:text-2xl text-[#1a1c1c] tracking-tighter flex items-center gap-1.5"
          >
            MarketTerminal
          </a>

          {/* Desktop Search Bar */}
          <div
            onClick={onOpenSearch}
            className="hidden md:flex items-center bg-[#eeeeee] hover:bg-[#e8e8e8] transition-colors rounded-lg px-3 py-1.5 w-60 lg:w-72 cursor-pointer group"
          >
            <Search className="text-[#737687] w-4 h-4 mr-2 group-hover:text-[#0049db] transition-colors" />
            <span className="text-xs text-[#737687] flex-1">Search (Ctrl+K)</span>
            <kbd className="hidden lg:inline-block bg-[#ffffff] text-[10px] font-mono text-[#737687] px-1.5 py-0.5 rounded border border-[#E0E3EB] shadow-2xs">
              ⌘K
            </kbd>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => setActiveNavTab(item)}
                className={`font-label-caps text-[11px] uppercase tracking-wider transition-all relative py-4 ${
                  activeNavTab === item
                    ? 'text-[#0049db] font-bold border-b-2 border-[#0049db]'
                    : 'text-[#5a5e6b] hover:text-[#1a1c1c]'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <button
            onClick={onOpenSearch}
            className="md:hidden p-2 text-[#737687] hover:text-[#1a1c1c] rounded-lg hover:bg-[#f3f3f3]"
            title="Search"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            className="hidden sm:flex p-2 text-[#737687] hover:text-[#1a1c1c] transition-colors rounded-lg hover:bg-[#f3f3f3]"
            title="Language"
          >
            <Globe className="w-5 h-5" />
          </button>

          <button
            className="hidden sm:flex p-2 text-[#737687] hover:text-[#1a1c1c] transition-colors rounded-lg hover:bg-[#f3f3f3]"
            title="Profile"
          >
            <User className="w-5 h-5" />
          </button>

          <button
            onClick={onOpenGetStarted}
            className="bg-[#0049db] text-white font-label-caps text-[11px] uppercase tracking-wider px-4 py-2 rounded-lg hover:bg-[#003ab3] active:scale-95 transition-all shadow-xs"
          >
            Get started
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#737687] hover:text-[#1a1c1c] rounded-lg hover:bg-[#f3f3f3]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-14 left-0 w-full bg-[#ffffff] border-b border-[#E0E3EB] p-4 shadow-lg z-50 flex flex-col gap-3">
          <div
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSearch();
            }}
            className="flex items-center bg-[#f3f3f3] rounded-lg px-3 py-2 w-full cursor-pointer"
          >
            <Search className="text-[#737687] w-4 h-4 mr-2" />
            <span className="text-xs text-[#737687]">Search stocks, crypto, indices...</span>
          </div>
          <div className="flex flex-col gap-1 border-t border-[#E0E3EB] pt-2">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActiveNavTab(item);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2 rounded-lg text-sm font-medium ${
                  activeNavTab === item
                    ? 'bg-[#0049db]/10 text-[#0049db] font-bold'
                    : 'text-[#1a1c1c] hover:bg-[#f3f3f3]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
