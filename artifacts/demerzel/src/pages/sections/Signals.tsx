import React, { useState } from 'react';
import { Panel, DataRow } from '@/components/terminal/Panels';
import { generateMockSignals } from '@/lib/mock-data';
import { cn, formatUSD, generateScoreBar } from '@/lib/utils';
import { useDashboard } from '@/context/DashboardContext';

const signalsData = generateMockSignals(50);

export function Signals() {
  const [selectedSignal, setSelectedSignal] = useState(signalsData[0]);
  const { openChartModal } = useDashboard();
  const [activeTab, setActiveTab] = useState('ALL');

  const tabs = ['ALL', 'NAN', 'AIX', 'WHL'];

  return (
    <div className="h-full flex p-0 gap-0 bg-[#050507]">
      {/* Left Col - Table */}
      <div className="flex flex-col flex-[0.68] gap-0">
        <Panel className="shrink-0 border-b-0 border-r-0" noPadding>
          <div className="flex items-center gap-3 text-[10px] p-1 bg-[#050507]">
            <div className="flex items-center gap-2">
              <span className="text-[#ff6600]">SOURCE:</span>
              <div className="flex gap-2">
                {tabs.map(t => (
                  <button 
                    key={t}
                    onClick={() => setActiveTab(t)}
                    className={cn("uppercase text-[10px] h-[20px] pb-0.5", activeTab === t ? "text-[#ff8c00] border-b border-[#ff8c00]" : "text-[#555]")}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-1 ml-2">
              <span className="text-[#ff6600]">MIN SCORE:</span>
              <input type="number" defaultValue="60" className="bg-[#050507] border border-[#333] text-white px-1 h-[20px] w-12 text-right outline-none tabular-nums" />
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[#ff6600]">HOURS:</span>
              <select className="bg-[#050507] border border-[#333] text-white px-1 h-[20px] outline-none">
                <option>24h</option><option>12h</option><option>4h</option>
              </select>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[#ff6600]">TYPE:</span>
              <select className="bg-[#050507] border border-[#333] text-white px-1 h-[20px] outline-none">
                <option>ALL</option><option>ACCUMULATION</option><option>MOMENTUM</option>
              </select>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[#ff6600]">TOKEN:</span>
              <input type="text" placeholder="SYMBOL" className="bg-[#050507] border border-[#333] text-white px-1 h-[20px] w-16 outline-none uppercase" />
            </div>
            <div className="flex-1" />
            <button className="border border-[#333] text-[#ff8c00] px-2 h-[20px] hover:bg-[#ff8c00] hover:text-black font-bold">APPLY</button>
            <button className="border border-[#333] text-[#555] px-2 h-[20px] hover:text-white">RESET</button>
            <button className="border border-[#333] text-[#555] px-2 h-[20px] hover:text-white">EXPORT</button>
          </div>
        </Panel>

        <Panel noPadding className="flex-1 border-r-0 border-t-0">
          <div className="overflow-y-auto h-full scrollbar-hide">
            <table className="w-full text-[10px] text-left whitespace-nowrap">
              <thead className="bg-[#0e0e1c] sticky top-0 z-10 text-[#ff6600] uppercase">
                <tr>
                  <th className="py-0 px-2 font-normal">ID</th>
                  <th className="py-0 px-2 font-normal">TIME</th>
                  <th className="py-0 px-2 font-normal">SRC</th>
                  <th className="py-0 px-2 font-normal">TOKEN</th>
                  <th className="py-0 px-2 font-normal">TYPE</th>
                  <th className="py-0 px-2 font-normal">DIR</th>
                  <th className="py-0 px-2 font-normal">SCORE</th>
                  <th className="py-0 px-2 font-normal text-right">CONF</th>
                  <th className="py-0 px-2 font-normal text-right">WALLETS</th>
                  <th className="py-0 px-2 font-normal text-right">FLOW</th>
                  <th className="py-0 px-2 font-normal">DESCRIPTION</th>
                </tr>
              </thead>
              <tbody>
                {signalsData.map(sig => {
                  const isSel = selectedSignal.id === sig.id;
                  const dirColor = sig.direction === 'BUY' ? '#00e676' : sig.direction === 'SELL' ? '#ff1744' : '#ffff00';
                  
                  let badgeStyle = { bg: 'transparent', color: '#fff' };
                  if (sig.source === 'NAN') badgeStyle = { bg: 'rgba(68,136,255,0.12)', color: '#4488ff' };
                  else if (sig.source === 'AIX') badgeStyle = { bg: 'rgba(170,102,255,0.12)', color: '#aa66ff' };
                  else if (sig.source === 'WHL') badgeStyle = { bg: 'rgba(0,204,204,0.12)', color: '#00cccc' };

                  return (
                    <tr 
                      key={sig.id}
                      onClick={() => setSelectedSignal(sig)}
                      className="cursor-pointer transition-colors"
                      style={{
                        height: '18px',
                        background: isSel ? '#0f2744' : 'transparent',
                        borderBottom: '1px solid #1a1a1a',
                      }}
                      onMouseEnter={e => { if(!isSel) e.currentTarget.style.background = '#0a0a18'; }}
                      onMouseLeave={e => { if(!isSel) e.currentTarget.style.background = 'transparent'; }}
                    >
                      <td className="py-0 px-2 text-[#555] tabular-nums relative">
                        {isSel && <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#ff8c00]" />}
                        {sig.id.split('-').pop()}
                      </td>
                      <td className="py-0 px-2 text-[#888] tabular-nums">{sig.time.split('T')[1].split('.')[0]}</td>
                      <td className="py-0 px-2">
                        <span className="px-1" style={{ backgroundColor: badgeStyle.bg, color: badgeStyle.color }}>{sig.source}</span>
                      </td>
                      <td className="py-0 px-2 font-bold text-white">{sig.token}</td>
                      <td className="py-0 px-2 text-[#ccc]">{sig.type}</td>
                      <td className="py-0 px-2 font-bold" style={{ color: dirColor }}>{sig.direction}</td>
                      <td className="py-0 px-2 flex items-center gap-1 h-[18px]">
                        <span className="w-5 text-right font-bold tabular-nums" style={{ color: sig.score > 70 ? '#00e676' : sig.score < 40 ? '#ff1744' : '#fff' }}>{sig.score}</span>
                        <span className="text-[8px] leading-none" style={{ color: sig.score > 70 ? '#00e676' : sig.score < 40 ? '#ff1744' : '#555' }}>
                          {generateScoreBar(sig.score, 6)}
                        </span>
                      </td>
                      <td className="py-0 px-2 text-right tabular-nums">{sig.confidence}%</td>
                      <td className="py-0 px-2 text-right tabular-nums text-[#ccc]">{sig.wallets}</td>
                      <td className="py-0 px-2 text-right tabular-nums" style={{ color: sig.flow >= 0 ? '#00e676' : '#ff1744' }}>{formatUSD(sig.flow)}</td>
                      <td className="py-0 px-2 text-[#888] max-w-[150px] truncate">{sig.description}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      {/* Right Col - Details */}
      <div className="flex-[0.32] flex flex-col gap-0">
        <Panel title="SIGNAL DEEP DIVE" noPadding className="flex-1">
          <div className="p-2 border-b border-[#333]">
            <div className="flex justify-between items-start mb-2">
              <div className="text-xl font-bold text-white">{selectedSignal.token}</div>
              <div className="px-2 py-0.5 font-bold text-[10px] border" style={{
                color: selectedSignal.direction === 'BUY' ? '#00e676' : selectedSignal.direction === 'SELL' ? '#ff1744' : '#ffff00',
                borderColor: selectedSignal.direction === 'BUY' ? '#00e676' : selectedSignal.direction === 'SELL' ? '#ff1744' : '#ffff00',
                backgroundColor: selectedSignal.direction === 'BUY' ? 'rgba(0,230,118,0.1)' : selectedSignal.direction === 'SELL' ? 'rgba(255,23,68,0.1)' : 'rgba(255,255,0,0.1)'
              }}>
                {selectedSignal.direction}
              </div>
            </div>
            
            <div className="flex flex-col gap-0 text-[10px]">
              {(() => {
                let badgeStyle = { bg: 'transparent', color: '#fff' };
                if (selectedSignal.source === 'NAN') badgeStyle = { bg: 'rgba(68,136,255,0.12)', color: '#4488ff' };
                else if (selectedSignal.source === 'AIX') badgeStyle = { bg: 'rgba(170,102,255,0.12)', color: '#aa66ff' };
                else if (selectedSignal.source === 'WHL') badgeStyle = { bg: 'rgba(0,204,204,0.12)', color: '#00cccc' };
                return <DataRow label="SOURCE" value={<span className="px-1" style={badgeStyle}>{selectedSignal.source}</span>} />;
              })()}
              <DataRow label="TYPE" value={selectedSignal.type} />
              <DataRow label="CONFIDENCE" value={`${selectedSignal.confidence}%`} />
              <DataRow label="WALLETS" value={selectedSignal.wallets.toString()} />
              <DataRow label="NET FLOW" value={formatUSD(selectedSignal.flow)} valueClass={selectedSignal.flow >= 0 ? 'text-[#00e676]' : 'text-[#ff1744]'} />
            </div>

            <div className="mt-2 flex items-center justify-between">
              <div className="text-[#ff6600] text-[10px] uppercase">SCORE</div>
              <div className="flex items-center gap-2">
                <span className="text-[8px] leading-none" style={{ color: selectedSignal.score > 70 ? '#00e676' : selectedSignal.score < 40 ? '#ff1744' : '#555' }}>
                  {generateScoreBar(selectedSignal.score, 12)}
                </span>
                <span className="text-lg font-bold tabular-nums" style={{ color: selectedSignal.score > 70 ? '#00e676' : selectedSignal.score < 40 ? '#ff1744' : '#fff' }}>{selectedSignal.score}</span>
              </div>
            </div>
          </div>
          
          <div className="p-2 border-b border-[#333]">
            <div className="text-[#ff6600] mb-1 text-[10px] uppercase">DESCRIPTION</div>
            <p className="text-[#ccc] text-[10px] leading-tight">
              {selectedSignal.description} Context analysis indicates sustained volume profile matching institutional entry behaviors.
            </p>
          </div>

          <div className="flex-1 relative h-[200px] bg-[#050507]">
            <iframe 
              src={`https://dexscreener.com/base/${selectedSignal.address}?embed=1&theme=dark&trades=0&info=0`}
              className="w-full h-full border-none"
              style={{ filter: 'saturate(0.85) brightness(0.9)' }}
              title="dex"
            />
            <button 
              className="absolute bottom-2 right-2 bg-[#050507] border border-[#333] text-[#ff8c00] px-2 py-0.5 text-[10px] hover:bg-[#ff8c00] hover:text-black transition-colors z-10"
              onClick={() => openChartModal(selectedSignal.token, selectedSignal.address)}
            >
              [↗]
            </button>
          </div>
        </Panel>
      </div>
    </div>
  );
}
