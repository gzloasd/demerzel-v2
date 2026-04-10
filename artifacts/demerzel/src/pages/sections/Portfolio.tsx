import React, { useState } from 'react';
import { Panel } from '@/components/terminal/Panels';
import { generateMockPositions } from '@/lib/mock-data';
import { cn, formatUSD, formatPct } from '@/lib/utils';
import { useDashboard } from '@/context/DashboardContext';

const positions = generateMockPositions();

export function Portfolio() {
  const { openChartModal, addAlert } = useDashboard();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('TRADES');

  const closePosition = (e: React.MouseEvent, token: string) => {
    e.stopPropagation();
    addAlert(`CLOSING POSITION: ${token}...`, 'WARN');
    setTimeout(() => addAlert(`POSITION CLOSED: ${token}`, 'SUCCESS'), 1500);
  };

  return (
    <div className="h-full flex flex-col p-0 gap-0 bg-[#050507]">
      {/* Summary Bar */}
      <div className="h-[24px] flex gap-0 shrink-0">
        {[
          { l: 'TOTAL VALUE', v: '$12,450.00' },
          { l: 'ETH BAL', v: '3.45' },
          { l: 'UNRL PNL', v: '+$445.50' },
          { l: 'REAL PNL', v: '-$211.20' },
          { l: 'OPEN POS', v: '5' },
          { l: 'WIN RATE', v: '58.3%' },
        ].map((item, i) => (
          <div key={item.l} className="flex-1 bg-[#050507] border border-[#333] flex items-center justify-between px-2" style={{ borderLeft: i > 0 ? 'none' : '1px solid #333' }}>
            <div className="text-[#ff6600] text-[9px] uppercase">{item.l}</div>
            <div className="text-[14px] font-bold text-white tabular-nums">{item.v}</div>
          </div>
        ))}
      </div>

      {/* Open Positions */}
      <Panel title="OPEN POSITIONS" noPadding className="flex-1 border-t-0">
        <div className="overflow-y-auto h-full scrollbar-hide">
          <table className="w-full text-[10px] text-left whitespace-nowrap">
            <thead className="bg-[#0e0e1c] sticky top-0 text-[#ff6600] uppercase z-10">
              <tr>
                <th className="py-0 px-2 font-normal">TOKEN</th>
                <th className="py-0 px-2 font-normal text-right">AMOUNT</th>
                <th className="py-0 px-2 font-normal text-right">VALUE</th>
                <th className="py-0 px-2 font-normal text-right">ENTRY</th>
                <th className="py-0 px-2 font-normal text-right">CURRENT</th>
                <th className="py-0 px-2 font-normal text-right">P&L $</th>
                <th className="py-0 px-2 font-normal text-right">P&L %</th>
                <th className="py-0 px-2 font-normal text-right">SL</th>
                <th className="py-0 px-2 font-normal text-right">TP</th>
                <th className="py-0 px-2 font-normal text-center">ACT</th>
              </tr>
            </thead>
            <tbody>
              {positions.map(pos => {
                const isExpanded = expandedId === pos.token;
                const isProfit = pos.pnlPct >= 0;
                return (
                  <React.Fragment key={pos.token}>
                    <tr 
                      className="transition-colors"
                      style={{
                        height: '20px',
                        background: isProfit ? 'rgba(0,230,118,0.05)' : 'rgba(255,23,68,0.05)',
                        borderBottom: '1px solid #1a1a1a',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#0a0a18'}
                      onMouseLeave={e => e.currentTarget.style.background = isProfit ? 'rgba(0,230,118,0.05)' : 'rgba(255,23,68,0.05)'}
                    >
                      <td className="py-0 px-2 font-bold text-white relative">
                        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-transparent" />
                        {pos.token}
                      </td>
                      <td className="py-0 px-2 text-right tabular-nums">{pos.amount.toFixed(2)}</td>
                      <td className="py-0 px-2 text-right font-bold tabular-nums text-white">{formatUSD(pos.value)}</td>
                      <td className="py-0 px-2 text-right text-[#888] tabular-nums">${pos.entry.toFixed(4)}</td>
                      <td className="py-0 px-2 text-right text-white tabular-nums">${pos.current.toFixed(4)}</td>
                      <td className="py-0 px-2 text-right font-bold tabular-nums" style={{ color: isProfit ? '#00e676' : '#ff1744' }}>{formatUSD(pos.pnlUsd)}</td>
                      <td className="py-0 px-2 text-right font-bold tabular-nums" style={{ color: isProfit ? '#00e676' : '#ff1744' }}>{formatPct(pos.pnlPct)}</td>
                      <td className="py-0 px-2 text-right text-[#888] tabular-nums">{pos.sl.toFixed(4)}</td>
                      <td className="py-0 px-2 text-right text-[#888] tabular-nums">{pos.tp.toFixed(4)}</td>
                      <td className="py-0 px-2 text-center">
                        <button className="mr-2 text-[#ff8c00] hover:text-white" onClick={() => setExpandedId(isExpanded ? null : pos.token)} title="Toggle Chart">
                          [📈]
                        </button>
                        <button className="text-[#ff1744] hover:text-white" onClick={(e) => {
                            if(confirm(`Close ${pos.token}?`)) closePosition(e, pos.token);
                        }} title="Close Position">
                          [X]
                        </button>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr>
                        <td colSpan={10} className="p-0 border-b border-[#333]">
                          <div className="h-[300px] bg-[#050507]">
                            <iframe 
                               src={`https://dexscreener.com/base/${pos.address}?embed=1&theme=dark&trades=0`} 
                               className="w-full h-full border-none" 
                               style={{ filter: 'saturate(0.85) brightness(0.9)' }}
                               title="dex" 
                            />
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>

      {/* Trade Log */}
      <Panel noPadding className="h-[40%] shrink-0 border-t-0">
        <div className="flex border-b border-[#333] bg-[#0e0e1c] text-[10px] uppercase">
          <button 
            className={cn("px-4 py-1 h-[20px]", activeTab === 'TRADES' ? "text-[#ff8c00] border-b border-[#ff8c00]" : "text-[#555] hover:text-white")}
            onClick={() => setActiveTab('TRADES')}
          >
            TRADES
          </button>
          <button 
            className={cn("px-4 py-1 h-[20px]", activeTab === 'CLOSED' ? "text-[#ff8c00] border-b border-[#ff8c00]" : "text-[#555] hover:text-white")}
            onClick={() => setActiveTab('CLOSED')}
          >
            CLOSED
          </button>
        </div>
        <div className="overflow-y-auto h-[calc(100%-21px)]">
          <table className="w-full text-[10px] text-left whitespace-nowrap">
            <thead className="bg-[#0e0e1c] sticky top-0 text-[#ff6600] uppercase z-10 hidden">
              <tr>
                <th>SIDE</th><th>TOKEN</th><th>AMOUNT</th><th>PRICE</th><th>USD</th><th>SCORE</th><th>GAS</th><th>STATUS</th><th>TX</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({length: 10}).map((_, i) => {
                const isBuy = i % 2 !== 0;
                return (
                  <tr 
                    key={i} 
                    className="transition-colors"
                    style={{ height: '18px', borderBottom: '1px solid #1a1a1a' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#0a0a18'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td className="py-0 px-2 font-bold" style={{ color: isBuy ? '#00e676' : '#ff1744' }}>{isBuy ? 'BUY' : 'SELL'}</td>
                    <td className="py-0 px-2 font-bold text-white">DEGEN</td>
                    <td className="py-0 px-2 text-right tabular-nums">45,000.00</td>
                    <td className="py-0 px-2 text-right tabular-nums text-[#888]">@ $0.0234</td>
                    <td className="py-0 px-2 text-right font-bold tabular-nums text-white">{formatUSD(1053)}</td>
                    <td className="py-0 px-2 text-right text-[#ff8c00]">SCORE: <span className="tabular-nums">85</span></td>
                    <td className="py-0 px-2 text-right text-[#888]">GAS: <span className="tabular-nums">$0.45</span></td>
                    <td className="py-0 px-2 text-right text-[#00e676]">CONFIRMED</td>
                    <td className="py-0 px-2 text-right text-[#555] font-mono hover:text-white cursor-pointer truncate max-w-[100px]">0xab12...34cd</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
