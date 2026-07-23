import React, { useState } from 'react';
import { Plus, Search, Bell, Activity, Star } from 'lucide-react';

interface QuickActionFabProps {
  onOpenSearch: () => void;
  onOpenGetStarted: () => void;
  isStreaming: boolean;
  onToggleStreaming: () => void;
}

export const QuickActionFab: React.FC<QuickActionFabProps> = ({
  onOpenSearch,
  onOpenGetStarted,
  isStreaming,
  onToggleStreaming,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {menuOpen && (
        <div className="mb-3 bg-[#ffffff] border border-[#E0E3EB] rounded-2xl p-2 shadow-2xl flex flex-col gap-1.5 min-w-[200px] animate-in slide-in-from-bottom-3 duration-150">
          <button
            onClick={() => {
              setMenuOpen(false);
              onOpenSearch();
            }}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#1a1c1c] hover:bg-[#f3f3f3] transition-colors text-left"
          >
            <Search className="w-4 h-4 text-[#0049db]" />
            <span>Search Assets (Ctrl+K)</span>
          </button>

          <button
            onClick={() => {
              setMenuOpen(false);
              onOpenGetStarted();
            }}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#1a1c1c] hover:bg-[#f3f3f3] transition-colors text-left"
          >
            <Star className="w-4 h-4 text-[#089981]" />
            <span>Watchlist Manager</span>
          </button>

          <button
            onClick={() => {
              onToggleStreaming();
              setMenuOpen(false);
            }}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#1a1c1c] hover:bg-[#f3f3f3] transition-colors text-left"
          >
            <Activity className={`w-4 h-4 ${isStreaming ? 'text-[#089981]' : 'text-[#737687]'}`} />
            <span>{isStreaming ? 'Pause Live Stream' : 'Resume Live Stream'}</span>
          </button>
        </div>
      )}

      {/* FAB Main Button matching the screenshot blue button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="w-14 h-14 bg-[#0049db] text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer group"
        title="Quick Actions"
      >
        <Plus
          className={`w-6 h-6 transition-transform duration-200 ${
            menuOpen ? 'rotate-45' : 'group-hover:rotate-90'
          }`}
        />
      </button>
    </div>
  );
};
