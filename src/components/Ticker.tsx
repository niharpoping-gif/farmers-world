import React from 'react';
import { TICKER_ITEMS } from '../data';

export const Ticker: React.FC = () => {
  // Duplicate items twice to ensure smooth seamless infinite scrolling
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div id="live-stock-ticker" className="bg-bgdark text-white border-b border-white/10 text-xs py-2.5 overflow-hidden select-none relative z-50">
      <div className="max-w-7xl mx-auto flex items-center">
        {/* Fixed Label on Left with subtle pulse */}
        <div className="absolute left-0 top-0 bottom-0 bg-primary text-bgdark font-mono font-semibold px-3 flex items-center z-10 shadow-lg text-[10px] tracking-wider uppercase">
          <span className="inline-block w-2 h-2 rounded-full bg-bgdark animate-pulse mr-1.5" />
          Live Advisory
        </div>

        {/* Marquee Body */}
        <div className="w-full pl-28 overflow-hidden flex items-center">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-12 py-0.5">
            {items.map((item, idx) => (
              <span
                key={`${item.id}-${idx}`}
                className="font-mono text-xs text-white/90 flex items-center gap-2"
              >
                <span className="text-primary font-bold">●</span>
                {item.text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
