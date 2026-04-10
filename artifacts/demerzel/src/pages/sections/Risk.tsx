import React, { useState } from 'react';
import { Panel, DataRow } from '@/components/terminal/Panels';

export function Risk() {
  const [breakerTripped, setBreakerTripped] = useState(false);

  const getGaugeColor = (pct: number) => {
    if (pct < 50) return '#00e676';
    if (pct < 75) return '#ffff00';
    return '#ff1744';
  };

  const renderGauge = (label: string, value: number, max: number, textValue: string) => {
    const pct = (value / max) * 100;
    const filled = Math.round((pct / 100) * 20);
    const bar = '█'.repeat(filled) + '░'.repeat(20 - filled);
    const color = getGaugeColor(pct);

    return (
      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-end">
          <span className="text-[#ff6600] text-[10px] uppercase">{label}</span>
          <span className="text-white text-[10px] tabular-nums">{textValue}</span>
        </div>
        <div className="text-[12px] leading-none" style={{ color }}>{bar}</div>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col p-0 gap-0 bg-[#050507]">
      {/* Top Row */}
      <div className="flex gap-0 h-[120px] shrink-0">
        <Panel title="CIRCUIT BREAKER" className="flex-[0.4] border-b-0 border-r-0" noPadding>
          <div className="flex flex-col h-full items-center justify-center p-2">
            <div 
              className="w-full flex-1 flex items-center justify-center font-bold mb-2 transition-colors"
              style={{
                border: '2px double #333',
                color: breakerTripped ? '#ff1744' : '#00e676',
                fontSize: '16px',
              }}
            >
              {breakerTripped ? <span className="animate-pulse">CIRCUIT BREAKER TRIPPED (04:23:11)</span> : 'NORMAL'}
            </div>
            <button 
              onClick={() => setBreakerTripped(!breakerTripped)}
              className="border border-[#333] text-[#555] text-[10px] px-4 py-0.5 hover:text-white transition-colors"
            >
              TOGGLE OVERRIDE
            </button>
          </div>
        </Panel>

        <Panel title="RISK GAUGES" className="flex-[0.6] border-b-0" noPadding>
          <div className="p-2 grid grid-cols-3 gap-4 h-full items-center">
            {renderGauge('EXPOSURE', 34, 80, '34% / 80%')}
            {renderGauge('DRAWDOWN', 2.3, 15, '2.3% / 15%')}
            {renderGauge('DAILY TRADES', 3, 10, '3 / 10')}
          </div>
        </Panel>
      </div>

      {/* Middle Row */}
      <div className="flex gap-0 h-[160px] shrink-0">
        <Panel title="RISK PARAMETERS" className="flex-1 border-b-0 border-r-0" noPadding>
          <div className="p-0 text-[10px]">
             <DataRow label="MAX TRADE USD" value="$500" />
             <DataRow label="MAX POSITION PCT" value="10%" />
             <DataRow label="MAX EXPOSURE PCT" value="80%" />
             <DataRow label="MAX DRAWDOWN PCT" value="15%" />
             <DataRow label="GLOBAL STOP LOSS" value="10%" />
             <DataRow label="GLOBAL TAKE PROFIT" value="25%" />
             <DataRow label="MAX DAILY TRADES" value="10" />
          </div>
        </Panel>
        <Panel title="PORTFOLIO METRICS" className="flex-1 border-b-0" noPadding>
          <div className="p-0 text-[10px]">
             <DataRow label="TOTAL PORTFOLIO" value="$12,450.00" valueClass="text-white" />
             <DataRow label="TOTAL EXPOSURE" value="$4,233.00 (34%)" />
             <DataRow label="PEAK VALUE (ATH)" value="$12,740.00" />
             <DataRow label="CURRENT DRAWDOWN" value="-2.3%" valueClass="text-[#ff1744]" />
             <DataRow label="DAILY PNL" value="+$234.00" valueClass="text-[#00e676]" />
             <DataRow label="SHARPE RATIO (30D)" value="1.84" valueClass="text-white" />
          </div>
        </Panel>
      </div>

      {/* Bottom Log */}
      <Panel title="RISK EVENT LOG" noPadding className="flex-1">
        <div className="overflow-y-auto h-full scrollbar-hide">
          <table className="w-full text-[10px] text-left whitespace-nowrap">
            <thead className="bg-[#0e0e1c] sticky top-0 text-[#ff6600] uppercase z-10">
              <tr>
                <th className="py-0 px-2 font-normal">TIME</th>
                <th className="py-0 px-2 font-normal">SEVERITY</th>
                <th className="py-0 px-2 font-normal">EVENT</th>
                <th className="py-0 px-2 font-normal">VALUE</th>
                <th className="py-0 px-2 font-normal">ACTION TAKEN</th>
              </tr>
            </thead>
            <tbody>
              <tr className="cursor-pointer transition-colors"
                  style={{ height: '18px', borderBottom: '1px solid #1a1a1a' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#0a0a18'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <td className="py-0 px-2 text-[#888] tabular-nums">10:45:12</td>
                <td className="py-0 px-2 font-bold" style={{ color: '#ffff00' }}>WARN</td>
                <td className="py-0 px-2 text-white">Daily Trade Limit Approaching</td>
                <td className="py-0 px-2 text-white tabular-nums">8/10 Trades</td>
                <td className="py-0 px-2 text-[#ccc]">Alert sent to Telegram</td>
              </tr>
              <tr className="cursor-pointer transition-colors bg-[rgba(255,23,68,0.1)] hover:bg-[rgba(255,23,68,0.2)]"
                  style={{ height: '18px', borderBottom: '1px solid #1a1a1a' }}>
                <td className="py-0 px-2 text-[#888] tabular-nums">04:23:11</td>
                <td className="py-0 px-2 font-bold" style={{ color: '#ff1744' }}>CRITICAL</td>
                <td className="py-0 px-2 text-white">Drawdown Limit Reached</td>
                <td className="py-0 px-2 text-white tabular-nums">-15.2%</td>
                <td className="py-0 px-2 font-bold" style={{ color: '#ff1744' }}>CIRCUIT BREAKER TRIPPED. HALTED.</td>
              </tr>
              <tr className="cursor-pointer transition-colors"
                  style={{ height: '18px', borderBottom: '1px solid #1a1a1a' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#0a0a18'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <td className="py-0 px-2 text-[#888] tabular-nums">YESTERDAY</td>
                <td className="py-0 px-2 font-bold" style={{ color: '#00e676' }}>INFO</td>
                <td className="py-0 px-2 text-white">Trading Resumed</td>
                <td className="py-0 px-2 text-white">--</td>
                <td className="py-0 px-2 text-[#ccc]">Manual override by admin</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
