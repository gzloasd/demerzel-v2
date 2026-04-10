import React, { useState } from 'react';
import { Panel } from '@/components/terminal/Panels';
import { generateMockWhaleTxns, TOKENS } from '@/lib/mock-data';
import { cn, formatUSD } from '@/lib/utils';
import { useDashboard } from '@/context/DashboardContext';

const MOCK_WALLETS = [
  { label: 'smart_money_1', addr: '0x1111...2222', cat: 'smart_money', txns: 145 },
  { label: 'dex_arb_bot', addr: '0x3333...4444', cat: 'bot', txns: 8902 },
  { label: 'whale_0x8f', addr: '0x5555...6666', cat: 'whale', txns: 12 },
  { label: 'a16z_fund', addr: '0x7777...8888', cat: 'fund', txns: 45 },
];

export function Whales() {
  const txns = generateMockWhaleTxns(30);
  const { openChartModal } = useDashboard();
  const [selectedToken, setSelectedToken] = useState(TOKENS[0]);

  return (
    <div className="h-full flex flex-col p-0 gap-0 bg-[#050507]">
      {/* Top Row */}
      <div className="flex gap-0 h-[120px] shrink-0">
        <Panel title="TRACKED WALLETS" noPadding className="flex-[0.6] border-b-0 border-r-0">
          <div className="overflow-y-auto h-full scrollbar-hide">
            <table className="w-full text-[10px] text-left whitespace-nowrap">
              <thead className="bg-[#0e0e1c] sticky top-0 text-[#ff6600] uppercase">
                <tr>
                  <th className="py-0 px-2 font-normal">LABEL</th>
                  <th className="py-0 px-2 font-normal">ADDRESS</th>
                  <th className="py-0 px-2 font-normal">CAT</th>
                  <th className="py-0 px-2 font-normal text-right">TXNS</th>
                  <th className="py-0 px-2 font-normal text-center">ACT</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_WALLETS.map(w => (
                  <tr key={w.label} className="cursor-pointer transition-colors"
                      style={{ height: '18px', borderBottom: '1px solid #1a1a1a' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#0a0a18'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <td className="py-0 px-2 font-bold" style={{ color: '#00cccc' }}>{w.label}</td>
                    <td className="py-0 px-2 text-[#888]">{w.addr}</td>
                    <td className="py-0 px-2 text-[#ccc] uppercase">{w.cat}</td>
                    <td className="py-0 px-2 text-right tabular-nums">{w.txns}</td>
                    <td className="py-0 px-2 text-center text-[#ff1744] font-bold hover:text-white">[X]</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title="ADD WALLET" noPadding className="flex-[0.4] border-b-0">
          <div className="flex flex-col gap-1 p-2 text-[10px]">
            <div className="flex items-center gap-2">
              <span className="text-[#ff6600] w-16">ADDRESS</span>
              <input type="text" className="flex-1 bg-[#050507] border border-[#333] p-1 h-[22px] text-white outline-none" placeholder="0x..." />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#ff6600] w-16">LABEL</span>
              <input type="text" className="flex-1 bg-[#050507] border border-[#333] p-1 h-[22px] text-white outline-none" placeholder="name" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#ff6600] w-16">CATEGORY</span>
              <select className="flex-1 bg-[#050507] border border-[#333] p-1 h-[22px] text-white outline-none uppercase">
                <option>SMART_MONEY</option><option>WHALE</option><option>FUND</option><option>BOT</option>
              </select>
              <button className="border border-[#333] text-[#ff8c00] h-[22px] px-3 hover:bg-[#ff8c00] hover:text-black font-bold">ADD</button>
            </div>
          </div>
        </Panel>
      </div>

      {/* Feed */}
      <Panel title="WHALE TRANSACTION FEED" noPadding className="flex-1 border-b-0">
        <div className="overflow-y-auto h-full scrollbar-hide">
          <table className="w-full text-[10px] text-left whitespace-nowrap">
            <thead className="bg-[#0e0e1c] sticky top-0 text-[#ff6600] uppercase z-10">
              <tr>
                <th className="py-0 px-2 font-normal">TIME</th>
                <th className="py-0 px-2 font-normal">WALLET</th>
                <th className="py-0 px-2 font-normal">ACTION</th>
                <th className="py-0 px-2 font-normal">TOKEN</th>
                <th className="py-0 px-2 font-normal text-right">AMOUNT</th>
                <th className="py-0 px-2 font-normal text-right">USD</th>
                <th className="py-0 px-2 font-normal text-right">TX</th>
                <th className="py-0 px-2 font-normal text-right">BLOCK</th>
              </tr>
            </thead>
            <tbody>
              {txns.map(tx => (
                <tr 
                  key={tx.id} 
                  className="cursor-pointer transition-colors"
                  style={{ height: '18px', borderBottom: '1px solid #1a1a1a' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#0a0a18'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  onClick={() => {
                    const t = TOKENS.find(tk => tk.symbol === tx.token) || TOKENS[0];
                    setSelectedToken(t);
                  }}
                >
                  <td className="py-0 px-2 text-[#888] tabular-nums">{tx.time.split('T')[1].split('.')[0]}</td>
                  <td className="py-0 px-2 font-bold" style={{ color: '#00cccc' }}>{tx.wallet}</td>
                  <td className="py-0 px-2 font-bold" style={{ color: tx.action === 'BUY' ? '#00e676' : '#ff1744' }}>{tx.action}</td>
                  <td className="py-0 px-2 font-bold text-white">{tx.token}</td>
                  <td className="py-0 px-2 text-right tabular-nums">{tx.amount.toLocaleString(undefined, {maximumFractionDigits:0})}</td>
                  <td className="py-0 px-2 text-right font-bold text-white tabular-nums">{formatUSD(tx.usd)}</td>
                  <td className="py-0 px-2 text-right text-[#888] tabular-nums">{tx.tx}</td>
                  <td className="py-0 px-2 text-right text-[#555] tabular-nums">{tx.block}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {/* Bottom Chart */}
      <Panel title={`CHART: ${selectedToken.symbol}`} noPadding className="h-[200px] shrink-0">
        <div className="bg-[#0e0e1c] p-1 border-b border-[#333] text-[10px] text-white">
          <span style={{ color: '#00cccc' }}>smart_money_1</span> bought <span className="font-bold">$45,231 {selectedToken.symbol}</span> at 12:34:05.
        </div>
        <div className="h-[calc(100%-20px)] relative">
          <iframe 
            src={`https://dexscreener.com/base/${selectedToken.address}?embed=1&theme=dark&trades=0`}
            className="w-full h-full border-none"
            style={{ filter: 'saturate(0.85) brightness(0.9)' }}
            title="dex"
          />
        </div>
      </Panel>
    </div>
  );
}
