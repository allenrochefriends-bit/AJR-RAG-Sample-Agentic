import React from 'react';
import { Calendar } from 'lucide-react';
import { EconomicEvent } from '../types';

interface EconomicCalendarSidebarProps {
  events: EconomicEvent[];
  onSelectEvent: (event: EconomicEvent) => void;
  onOpenFullCalendar: () => void;
}

export const EconomicCalendarSidebar: React.FC<EconomicCalendarSidebarProps> = ({
  events,
  onSelectEvent,
  onOpenFullCalendar,
}) => {
  return (
    <div className="bg-[#ffffff] border border-[#E0E3EB] rounded-2xl p-6 shadow-2xs">
      {/* Header */}
      <h3 className="font-headline-subsection text-lg md:text-[20px] text-[#1a1c1c] mb-6 flex items-center justify-between">
        <span>Economic Calendar</span>
        <Calendar className="w-5 h-5 text-[#737687]" />
      </h3>

      {/* Events Timeline */}
      <div className="space-y-6">
        {events.slice(0, 3).map((event, idx) => {
          const isToday = event.dateStr.startsWith('TODAY');

          return (
            <div
              key={event.id}
              onClick={() => onSelectEvent(event)}
              className="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-[1px] before:bg-[#E0E3EB] cursor-pointer group"
            >
              {/* Dot */}
              <div
                className={`absolute -left-[4px] top-1.5 w-2.5 h-2.5 rounded-full ${
                  isToday
                    ? 'bg-[#0049db] ring-4 ring-[#0049db]/15'
                    : 'bg-[#E0E3EB]'
                }`}
              />

              <p className="text-[10px] font-bold text-[#737687] uppercase tracking-widest mb-1">
                {event.dateStr}
              </p>

              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] px-1.5 py-0.5 bg-[#eeeeee] rounded font-bold text-[#1a1c1c]">
                  {event.country}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-[#1a1c1c] group-hover:text-[#0049db] transition-colors">
                  {event.title}
                </p>
              </div>

              <div className="flex gap-6 text-xs text-[#737687]">
                <div>
                  <p className="text-[10px] text-[#737687] uppercase font-bold">Forecast</p>
                  <p className="font-data-tabular text-xs font-medium text-[#1a1c1c]">
                    {event.forecast}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-[#737687] uppercase font-bold">Actual</p>
                  <p className="font-data-tabular text-xs font-medium text-[#1a1c1c]">
                    {event.actual}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Button */}
      <button
        onClick={onOpenFullCalendar}
        className="w-full mt-6 py-2.5 bg-[#0049db]/10 text-[#0049db] rounded-lg text-xs font-bold hover:bg-[#0049db]/15 active:scale-[0.98] transition-all cursor-pointer"
      >
        Open full calendar
      </button>
    </div>
  );
};
