import React, { useState } from 'react';
import { Panel, DataRow } from '@/components/terminal/Panels';
import { useDashboard } from '@/context/DashboardContext';
import { TOKENS } from '@/lib/mock-data';

export function Trading() {
  const [tradingOn, setTradingOn] = useState(true);
  const { addAlert } = useDashboard();

  const toggleTrading = () => {
    setTradingOn(!tradingOn);
    addAlert(`AUTO-TRADING ${!tradingOn ? 'ENABLED' : 'DISABLED'}`, !tradingOn ? 'SUCCESS' : 'ERROR');
  };

  return (
    <div className="h-full flex flex-col p-0 gap-0 bg-[#050507]">
      {/* Top Row */}
      <div className="flex gap-0 h-[140px] shrink-0">
        <Panel title="TRADING CONTROL" className="flex-1 border-b-0 border-r-0" noPadding>
          <div className="flex flex-col h-full p-2 gap-2">
            <div 
              onClick={toggleTrading}
              className="w-full flex-1 flex items-center justify-center border-2 cursor-pointer transition-colors"
              style={{
                background: tradingOn ? '#001a00' : '#1a0000',
                borderColor: tradingOn ? '#00e676' : '#ff1744',
                color: tradingOn ? '#00e676' : '#ff1744',
                fontSize: '14px',
                fontWeight: 'bold'
              }}
            >
              {tradingOn ? '██ AUTO-TRADING: ON ██' : '██ AUTO-TRADING: OFF ██'}
            </div>
            <div className="w-full space-y-0">
              <DataRow label="WALLET" value={<span className="text-[#888] cursor-pointer hover:text-white transition-colors">0x1234...abcd [COPY]</span>} />
              <DataRow label="ETH BALANCE" value="3.45 ETH" />
              <DataRow label="TRADES TODAY" value="3 / 10" />
            </div>
          </div>
        </Panel>
        
        <Panel title="TRADING PARAMETERS" className="flex-1 border-b-0" noPadding>
          <div className="p-0">
            <DataRow label="MAX TRADE SIZE" value="$500" />
            <DataRow label="MIN SIGNAL SCORE" value="70" />
            <DataRow label="MIN SOURCES" value="2" />
            <DataRow label="HOLD TIME" value="4h" />
            <DataRow label="STOP LOSS" value="10%" />
            <DataRow label="TAKE PROFIT" value="25%" />
            <DataRow label="MAX POSITIONS" value="10" />
          </div>
        </Panel>
      </div>

      {/* Middle Chart */}
      <Panel title="LAST TRADE: AERO/WETH" noPadding className="h-[280px] shrink-0 border-b-0">
        <iframe 
          src={`https://dexscreener.com/base/${TOKENS[0].address}?embed=1&theme=dark&trades=1&info=0`}
          className="w-full h-full border-none"
          style={{ filter: 'saturate(0.85) brightness(0.9)' }}
          title="dex"
        />
      </Panel>

      {/* Bottom Log */}
      <Panel title="TRADE LOG" noPadding className="flex-1">
        <div className="overflow-y-auto h-full">
          <table className="w-full text-[10px] text-left whitespace-nowrap">
            <thead className="bg-[#0e0e1c] sticky top-0 text-[#ff6600] uppercase z-10">
              <tr>
                <th className="py-0 px-2 font-normal">SIDE</th>
                <th className="py-0 px-2 font-normal">TOKEN</th>
                <th className="py-0 px-2 font-normal text-right">AMOUNT</th>
                <th className="py-0 px-2 font-normal text-right">PRICE</th>
                <th className="py-0 px-2 font-normal text-right">USD</th>
                <th className="py-0 px-2 font-normal text-right">SCORE</th>
                <th className="py-0 px-2 font-normal text-right">GAS</th>
                <th className="py-0 px-2 font-normal text-right">STATUS</th>
                <th className="py-0 px-2 font-normal text-right">TX</th>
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
                    <td className="py-0 px-2 text-right font-bold tabular-nums text-white">$1,053.00</td>
                    <td className="py-0 px-2 text-right text-[#ff8c00]">85</td>
                    <td className="py-0 px-2 text-right text-[#888]">$0.45</td>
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
