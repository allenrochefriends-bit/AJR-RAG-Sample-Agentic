import React from 'react';
import { Globe, Rss } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#f3f3f3] border-t border-[#E0E3EB] pt-16 pb-8 text-[#1a1c1c]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-16">
          {/* Brand Info */}
          <div className="col-span-2">
            <a href="#" className="font-display-hero text-2xl text-[#1a1c1c] mb-4 block">
              MarketTerminal
            </a>
            <p className="text-xs text-[#737687] max-w-xs leading-relaxed">
              Data provided by Global Exchange Services. Financial tools for traders and
              investors of all levels.
            </p>
            <div className="flex gap-3 mt-6">
              <button className="w-8 h-8 rounded-full bg-[#e8e8e8] flex items-center justify-center text-[#737687] hover:text-[#0049db] transition-colors cursor-pointer">
                <Globe className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 rounded-full bg-[#e8e8e8] flex items-center justify-center text-[#737687] hover:text-[#0049db] transition-colors cursor-pointer">
                <Rss className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-label-caps text-[11px] text-[#1a1c1c] mb-4 uppercase">
              Products
            </h4>
            <ul className="space-y-2 text-xs text-[#737687]">
              <li>
                <a href="#" className="hover:text-[#1a1c1c] transition-colors">
                  Supercharts
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#1a1c1c] transition-colors">
                  Screeners
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#1a1c1c] transition-colors">
                  Heatmaps
                </a>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-label-caps text-[11px] text-[#1a1c1c] mb-4 uppercase">
              Community
            </h4>
            <ul className="space-y-2 text-xs text-[#737687]">
              <li>
                <a href="#" className="hover:text-[#1a1c1c] transition-colors">
                  Social network
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#1a1c1c] transition-colors">
                  Ideas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#1a1c1c] transition-colors">
                  House Rules
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-label-caps text-[11px] text-[#1a1c1c] mb-4 uppercase">
              Company
            </h4>
            <ul className="space-y-2 text-xs text-[#737687]">
              <li>
                <a href="#" className="hover:text-[#1a1c1c] transition-colors">
                  About us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#1a1c1c] transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#1a1c1c] transition-colors">
                  Help Center
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-label-caps text-[11px] text-[#1a1c1c] mb-4 uppercase">
              Legal
            </h4>
            <ul className="space-y-2 text-xs text-[#737687]">
              <li>
                <a href="#" className="hover:text-[#1a1c1c] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#1a1c1c] transition-colors">
                  Terms of Use
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#1a1c1c] transition-colors">
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-[#E0E3EB] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#737687]">
          <p>© 2026 MarketTerminal Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 cursor-pointer hover:text-[#1a1c1c]">
              <Globe className="w-4 h-4" />
              English
            </span>
            <span>Data via ICE Data Services</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
