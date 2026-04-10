import React, { useState } from 'react';
import { Panel, DataRow } from '@/components/terminal/Panels';
import { TOKENS } from '@/lib/mock-data';
import { cn, generateScoreBar } from '@/lib/utils';
import { useDashboard } from '@/context/DashboardContext';

export function CrossRef() {
  const { openChartModal } = useDashboard();
  const [selectedToken, setSelectedToken] = useState(TOKENS[0]);

  return (
    <div className="h-full flex p-0 gap-0 bg-[#050507]">
      {/* Left Col - Matrix */}
      <div className="flex flex-col flex-[0.68] gap-0">
        <Panel className="shrink-0 border-b-0 border-r-0" noPadding>
          <div className="flex items-center gap-3 text-[10px] p-1 bg-[#050507]">
            <div className="flex items-center gap-1">
              <span className="text-[#ff6600]">HOURS:</span>
              <select className="bg-[#050507] border border-[#333] text-white px-1 h-[20px] outline-none">
                <option>24h</option><option>12h</option>
              </select>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[#ff6600]">MIN SCORE:</span>
              <input type="number" defaultValue="30" className="bg-[#050507] border border-[#333] text-white px-1 h-[20px] w-12 text-right outline-none tabular-nums" />
            </div>
            <div className="flex-1" />
            <button className="border border-[#333] text-[#ff8c00] px-2 h-[20px] hover:bg-[#ff8c00] hover:text-black font-bold">APPLY</button>
            <button className="border border-[#333] text-[#555] px-2 h-[20px] hover:text-white">RESET</button>
          </div>
        </Panel>

        <Panel title="CROSS-REFERENCE MATRIX" noPadding className="flex-1 border-r-0 border-t-0">
          <div className="overflow-y-auto h-full scrollbar-hide">
            <table className="w-full text-[10px] text-left whitespace-nowrap">
              <thead className="bg-[#0e0e1c] sticky top-0 z-10 text-[#ff6600] uppercase">
                <tr>
                  <th className="py-0 px-2 font-normal">TOKEN</th>
                  <th className="py-0 px-2 font-normal">FINAL</th>
                  <th className="py-0 px-2 font-normal">TYPE</th>
                  <th className="py-0 px-2 font-normal text-center" style={{ color: '#4488ff' }}>NAN</th>
                  <th className="py-0 px-2 font-normal text-center" style={{ color: '#aa66ff' }}>AIX</th>
                  <th className="py-0 px-2 font-normal text-center" style={{ color: '#00cccc' }}>WHL</th>
                  <th className="py-0 px-2 font-normal">LAST EVAL</th>
                </tr>
              </thead>
              <tbody>
                {TOKENS.map((t, i) => {
                  const score = 85 - i * 5;
                  const isSel = selectedToken.symbol === t.symbol;
                  
                  const nanScore = Math.random() > 0.3 ? score + Math.floor(Math.random()*10) : null;
                  const aixScore = Math.random() > 0.3 ? score - Math.floor(Math.random()*5) : null;
                  const whlScore = Math.random() > 0.5 ? score + Math.floor(Math.random()*15) - 5 : null;

                  return (
                    <tr 
                      key={t.symbol} 
                      onClick={() => setSelectedToken(t)}
                      className="cursor-pointer transition-colors"
                      style={{
                        height: '18px',
                        background: isSel ? '#0f2744' : 'transparent',
                        borderBottom: '1px solid #1a1a1a',
                      }}
                      onMouseEnter={e => { if(!isSel) e.currentTarget.style.background = '#0a0a18'; }}
                      onMouseLeave={e => { if(!isSel) e.currentTarget.style.background = 'transparent'; }}
                    >
                      <td className="py-0 px-2 font-bold text-white relative">
                        {isSel && <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#ff8c00]" />}
                        {t.symbol}
                      </td>
                      <td className="py-0 px-2 flex items-center gap-1 h-[18px]">
                        <span className="w-5 text-right font-bold tabular-nums" style={{ color: score > 70 ? '#00e676' : score < 40 ? '#ff1744' : '#fff' }}>{score}</span>
                        <span className="text-[8px] leading-none" style={{ color: score > 70 ? '#00e676' : score < 40 ? '#ff1744' : '#555' }}>
                          {generateScoreBar(score, 8)}
                        </span>
                      </td>
                      <td className="py-0 px-2 text-[#ccc]">ACCUMULATION</td>
                      <td className="py-0 px-2 text-center font-bold tabular-nums">
                        {nanScore ? <span style={{ color: '#4488ff' }}>{nanScore}</span> : <span style={{ color: '#555' }}>--</span>}
                      </td>
                      <td className="py-0 px-2 text-center font-bold tabular-nums">
                        {aixScore ? <span style={{ color: '#aa66ff' }}>{aixScore}</span> : <span style={{ color: '#555' }}>--</span>}
                      </td>
                      <td className="py-0 px-2 text-center font-bold tabular-nums">
                        {whlScore ? <span style={{ color: '#00cccc' }}>{whlScore}</span> : <span style={{ color: '#555' }}>--</span>}
                      </td>
                      <td className="py-0 px-2 text-[#888] tabular-nums">2m ago</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      {/* Right Col - Deep Dive */}
      <div className="flex-[0.32] flex flex-col gap-0">
        <Panel title="TOKEN DEEP DIVE" noPadding className="flex-1">
          <div className="p-3 border-b border-[#333] bg-[#050507]">
            <div className="text-2xl font-bold text-white mb-1">{selectedToken.symbol}</div>
            <div className="flex items-center gap-3 mb-3">
              <div className="text-3xl font-bold tabular-nums text-[#00e676]">85</div>
              <div className="flex-1">
                 <div className="text-[#ff6600] text-[10px] mb-1 uppercase">FINAL SCORE</div>
                 <div className="text-[#00e676] text-[8px] leading-none">{generateScoreBar(85, 20)}</div>
              </div>
            </div>
            
            <div className="text-[#ff6600] text-[10px] uppercase mb-1">TYPE</div>
            <div className="text-white text-[10px] mb-3">ACCUMULATION</div>

            <div className="space-y-1 text-[10px]">
              <div className="text-[#ff6600] mb-1 uppercase">SOURCE BREAKDOWN</div>
              <div className="flex items-center gap-2">
                <span className="w-8 font-bold" style={{ color: '#4488ff' }}>NAN</span>
                <span className="text-[8px] leading-none flex-1" style={{ color: '#4488ff' }}>{generateScoreBar(85, 15)}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 font-bold" style={{ color: '#aa66ff' }}>AIX</span>
                <span className="text-[8px] leading-none flex-1" style={{ color: '#aa66ff' }}>{generateScoreBar(60, 15)}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-8 font-bold" style={{ color: '#00cccc' }}>WHL</span>
                <span className="text-[8px] leading-none flex-1" style={{ color: '#00cccc' }}>{generateScoreBar(40, 15)}</span>
              </div>
            </div>
          </div>
          
          <div className="p-2 border-b border-[#333]">
             <div className="text-[#ff6600] mb-1 text-[10px] uppercase">SCORE TREND (24H)</div>
             <div className="text-[#ff8c00] text-xl font-mono tracking-widest whitespace-pre overflow-hidden">
               ▂▃▃▄▅▅▆▇▇██▇▆▅▄
             </div>
             <div className="mt-2 text-[#00e676] text-[10px] font-bold border border-[#00e676] bg-[rgba(0,230,118,0.1)] p-1 inline-block uppercase">
               CORRELATION: SCORE LEADS PRICE BY ~2H
             </div>
          </div>

          <div className="p-0 border-b border-[#333]">
            <DataRow label="EVAL HISTORY" value="" />
            <table className="w-full text-[10px] text-left">
              <tbody>
                <tr className="border-b border-[#1a1a1a]">
                  <td className="py-0 px-2 text-[#888]">10:00</td>
                  <td className="py-0 px-2 text-white">Score updated to 85</td>
                </tr>
                <tr className="border-b border-[#1a1a1a]">
                  <td className="py-0 px-2 text-[#888]">09:30</td>
                  <td className="py-0 px-2 text-[#00cccc]">WHL detected large buy</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="flex-1 relative min-h-[180px]">
            <iframe 
              src={`https://dexscreener.com/base/${selectedToken.address}?embed=1&theme=dark&trades=0&info=0`}
              className="w-full h-full border-none"
              style={{ filter: 'saturate(0.85) brightness(0.9)' }}
              title="dex"
            />
            <button 
              className="absolute bottom-2 right-2 bg-[#050507] border border-[#333] text-[#ff8c00] px-2 py-0.5 text-[10px] hover:bg-[#ff8c00] hover:text-black transition-colors z-10"
              onClick={() => openChartModal(selectedToken.symbol, selectedToken.address)}
            >
              [↗]
            </button>
          </div>
        </Panel>
      </div>
    </div>
  );
}
