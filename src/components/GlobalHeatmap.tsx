import React from 'react';
import { IndicatorRow } from '../types';

interface GlobalHeatmapProps {
  indicators: IndicatorRow[];
  onSelectIndicator: (country: string, metric: string, value: string) => void;
}

export const GlobalHeatmap: React.FC<GlobalHeatmapProps> = ({
  indicators,
  onSelectIndicator,
}) => {
  return (
    <section className="py-12 bg-[#f3f3f3] border-y border-[#E0E3EB] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="font-headline-section text-2xl md:text-[28px] text-[#1a1c1c]">
              Global Indicators Heatmap
            </h2>
            <p className="text-xs text-[#737687] mt-1">
              Cross-country macroeconomic benchmark metrics & monetary policy status
            </p>
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full border-separate border-spacing-2 min-w-[640px]">
            <thead>
              <tr className="text-left">
                <th className="p-2 min-w-[140px] font-label-caps text-[11px] text-[#737687]">
                  Country
                </th>
                <th className="p-2 font-label-caps text-[11px] text-[#737687] text-center">
                  GDP
                </th>
                <th className="p-2 font-label-caps text-[11px] text-[#737687] text-center">
                  Interest Rate
                </th>
                <th className="p-2 font-label-caps text-[11px] text-[#737687] text-center">
                  Inflation
                </th>
                <th className="p-2 font-label-caps text-[11px] text-[#737687] text-center">
                  Unemployment
                </th>
              </tr>
            </thead>
            <tbody>
              {indicators.map((row) => (
                <tr key={row.country}>
                  <td className="p-2 font-ticker-label text-sm text-[#1a1c1c] font-semibold whitespace-nowrap">
                    <span className="mr-2">{row.flag}</span>
                    {row.country}
                  </td>

                  {/* GDP */}
                  <td
                    onClick={() => onSelectIndicator(row.country, 'GDP', row.gdp.value)}
                    className={`p-4 font-data-tabular text-sm font-semibold text-center rounded-lg border transition-all cursor-pointer hover:scale-[1.02] shadow-2xs ${
                      row.gdp.type === 'up'
                        ? 'bg-[#089981]/20 text-[#089981] border-[#089981]/20'
                        : row.gdp.type === 'down'
                        ? 'bg-[#ba1a1a]/10 text-[#ba1a1a] border-[#ba1a1a]/10'
                        : 'bg-[#e8e8e8] text-[#737687] border-[#E0E3EB]'
                    }`}
                  >
                    {row.gdp.value}
                  </td>

                  {/* Interest Rate */}
                  <td
                    onClick={() =>
                      onSelectIndicator(row.country, 'Interest Rate', row.interestRate.value)
                    }
                    className={`p-4 font-data-tabular text-sm font-semibold text-center rounded-lg border transition-all cursor-pointer hover:scale-[1.02] shadow-2xs ${
                      row.interestRate.type === 'up'
                        ? 'bg-[#089981]/20 text-[#089981] border-[#089981]/20'
                        : row.interestRate.type === 'down'
                        ? 'bg-[#ba1a1a]/10 text-[#ba1a1a] border-[#ba1a1a]/10'
                        : 'bg-[#e8e8e8] text-[#737687] border-[#E0E3EB]'
                    }`}
                  >
                    {row.interestRate.value}
                  </td>

                  {/* Inflation */}
                  <td
                    onClick={() =>
                      onSelectIndicator(row.country, 'Inflation', row.inflation.value)
                    }
                    className={`p-4 font-data-tabular text-sm font-semibold text-center rounded-lg border transition-all cursor-pointer hover:scale-[1.02] shadow-2xs ${
                      row.inflation.type === 'up'
                        ? 'bg-[#089981]/20 text-[#089981] border-[#089981]/20'
                        : row.inflation.type === 'down'
                        ? 'bg-[#ba1a1a]/10 text-[#ba1a1a] border-[#ba1a1a]/10'
                        : 'bg-[#e8e8e8] text-[#737687] border-[#E0E3EB]'
                    }`}
                  >
                    {row.inflation.value}
                  </td>

                  {/* Unemployment */}
                  <td
                    onClick={() =>
                      onSelectIndicator(row.country, 'Unemployment', row.unemployment.value)
                    }
                    className={`p-4 font-data-tabular text-sm font-semibold text-center rounded-lg border transition-all cursor-pointer hover:scale-[1.02] shadow-2xs ${
                      row.unemployment.type === 'up'
                        ? 'bg-[#089981]/20 text-[#089981] border-[#089981]/20'
                        : row.unemployment.type === 'down'
                        ? 'bg-[#ba1a1a]/10 text-[#ba1a1a] border-[#ba1a1a]/10'
                        : 'bg-[#e8e8e8] text-[#737687] border-[#E0E3EB]'
                    }`}
                  >
                    {row.unemployment.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
