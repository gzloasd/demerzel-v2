import React, { useState, useEffect } from 'react';
import { Panel, DataRow } from '@/components/terminal/Panels';

export function Backtest() {
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [config, setConfig] = useState({
    hours: 24, score: 60, sources: 2, hold: 4, sl: 10, tp: 25, maxpos: 10
  });

  const runBacktest = () => {
    setRunning(true);
    setDone(false);
    setProgress(0);
  };

  useEffect(() => {
    if (running) {
      const interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            clearInterval(interval);
            setRunning(false);
            setDone(true);
            return 100;
          }
          return p + 5;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [running]);

  const pBar = "█".repeat(Math.floor(progress / 10)) + "░".repeat(10 - Math.floor(progress / 10));

  // Generate SVG line data
  const dataPoints = [10000, 10200, 9800, 10500, 11000, 10900, 11500, 12200, 11800, 12840];
  const min = Math.min(...dataPoints) * 0.95;
  const max = Math.max(...dataPoints) * 1.05;
  const range = max - min;
  
  const pointsStr = dataPoints.map((p, i) => {
    const x = (i / (dataPoints.length - 1)) * 100;
    const y = 100 - ((p - min) / range) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="h-full flex flex-col p-0 gap-0 bg-[#050507]">
      {/* Top Row */}
      <div className="flex gap-0 h-[220px] shrink-0">
        <Panel title="CONFIG FORM" className="flex-[0.4] border-b-0 border-r-0" noPadding>
          <div className="flex flex-col h-full p-2 text-[10px]">
            <div className="flex gap-1 mb-2">
              <button className="flex-1 border border-[#333] text-[#888] h-[20px] hover:text-white" onClick={() => setConfig({hours:96, score:75, sources:3, hold:4, sl:8, tp:15, maxpos:5})}>CONSERVATIVE</button>
              <button className="flex-1 border border-[#333] text-[#888] h-[20px] hover:text-white" onClick={() => setConfig({hours:48, score:60, sources:2, hold:4, sl:10, tp:25, maxpos:10})}>BALANCED</button>
              <button className="flex-1 border border-[#333] text-[#888] h-[20px] hover:text-white" onClick={() => setConfig({hours:24, score:40, sources:1, hold:6, sl:15, tp:50, maxpos:15})}>AGGRESSIVE</button>
            </div>
            
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 mb-2 flex-1">
              <div className="flex justify-between items-center"><span className="text-[#ff6600]">LOOKBACK HRS</span><input type="number" value={config.hours} onChange={e=>setConfig({...config, hours: +e.target.value})} className="w-12 bg-[#050507] border border-[#333] h-[20px] text-white px-1 text-right tabular-nums outline-none" /></div>
              <div className="flex justify-between items-center"><span className="text-[#ff6600]">MIN SCORE</span><input type="number" value={config.score} onChange={e=>setConfig({...config, score: +e.target.value})} className="w-12 bg-[#050507] border border-[#333] h-[20px] text-white px-1 text-right tabular-nums outline-none" /></div>
              <div className="flex justify-between items-center"><span className="text-[#ff6600]">MIN SOURCES</span><input type="number" value={config.sources} onChange={e=>setConfig({...config, sources: +e.target.value})} className="w-12 bg-[#050507] border border-[#333] h-[20px] text-white px-1 text-right tabular-nums outline-none" /></div>
              <div className="flex justify-between items-center"><span className="text-[#ff6600]">HOLD HRS</span><input type="number" value={config.hold} onChange={e=>setConfig({...config, hold: +e.target.value})} className="w-12 bg-[#050507] border border-[#333] h-[20px] text-white px-1 text-right tabular-nums outline-none" /></div>
              <div className="flex justify-between items-center"><span className="text-[#ff6600]">SL %</span><input type="number" value={config.sl} onChange={e=>setConfig({...config, sl: +e.target.value})} className="w-12 bg-[#050507] border border-[#333] h-[20px] text-white px-1 text-right tabular-nums outline-none" /></div>
              <div className="flex justify-between items-center"><span className="text-[#ff6600]">TP %</span><input type="number" value={config.tp} onChange={e=>setConfig({...config, tp: +e.target.value})} className="w-12 bg-[#050507] border border-[#333] h-[20px] text-white px-1 text-right tabular-nums outline-none" /></div>
              <div className="flex justify-between items-center"><span className="text-[#ff6600]">MAX POS</span><input type="number" value={config.maxpos} onChange={e=>setConfig({...config, maxpos: +e.target.value})} className="w-12 bg-[#050507] border border-[#333] h-[20px] text-white px-1 text-right tabular-nums outline-none" /></div>
            </div>

            <button 
              onClick={runBacktest}
              disabled={running}
              className="w-full h-[32px] font-bold text-[12px] flex items-center justify-center transition-colors"
              style={{
                border: running ? '2px solid #ffff00' : '2px solid #00e676',
                color: running ? '#ffff00' : '#00e676',
                background: 'transparent'
              }}
            >
              {running ? <span className="animate-pulse">RUNNING... {pBar}</span> : '[ RUN BACKTEST ]'}
            </button>
          </div>
        </Panel>

        <Panel title="RESULTS SUMMARY" className="flex-[0.6] border-b-0" noPadding>
          {done ? (
            <div className="grid grid-cols-2 p-0">
               <DataRow label="TOTAL TRADES" value="142" />
               <DataRow label="WIN RATE" value="62.4%" />
               <DataRow label="WINS" value="89" valueClass="text-[#00e676]" />
               <DataRow label="LOSSES" value="53" valueClass="text-[#ff1744]" />
               <DataRow label="TOTAL P&L $" value="+$2,840.00" valueClass="text-[#00e676]" />
               <DataRow label="TOTAL P&L %" value="+28.4%" valueClass="text-[#00e676]" />
               <DataRow label="MAX DRAWDOWN" value="-4.2%" valueClass="text-[#ff1744]" />
               <DataRow label="SHARPE RATIO" value="1.85" />
               <DataRow label="PROFIT FACTOR" value="2.1" valueClass="text-[#00e676]" />
               <DataRow label="FINAL CAPITAL" value="$12,840.00" valueClass="text-white" />
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-[#555] text-[10px]">
              AWAITING EXECUTION
            </div>
          )}
        </Panel>
      </div>

      {/* Equity Curve */}
      <Panel title="EQUITY CURVE" noPadding className="h-[160px] shrink-0 border-b-0 relative">
        {done ? (
          <div className="w-full h-[140px] relative p-1 mt-1">
            {/* Grid lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 px-4 py-2">
              {[1,2,3,4,5].map(i => <div key={i} className="border-t border-[#888] w-full" />)}
            </div>
            {/* Axes Labels */}
            <div className="absolute left-1 top-2 text-[#555] text-[8px]">+{max.toFixed(0)}</div>
            <div className="absolute left-1 bottom-2 text-[#555] text-[8px]">{min.toFixed(0)}</div>
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <polyline 
                fill="none" 
                stroke="#00e676" 
                strokeWidth="1" 
                points={pointsStr}
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-[#555] text-[10px]">
            ── NO BACKTEST RUN ──
          </div>
        )}
      </Panel>

      {/* Trade List */}
      <Panel title="TRADE LIST" noPadding className="flex-[0.7] border-b-0">
        {done ? (
          <div className="overflow-y-auto h-full scrollbar-hide">
            <table className="w-full text-[10px] text-left whitespace-nowrap">
              <thead className="bg-[#0e0e1c] sticky top-0 text-[#ff6600] uppercase z-10">
                <tr>
                  <th className="py-0 px-2 font-normal">#</th>
                  <th className="py-0 px-2 font-normal">SYMBOL</th>
                  <th className="py-0 px-2 font-normal text-right">ENTRY</th>
                  <th className="py-0 px-2 font-normal text-right">EXIT</th>
                  <th className="py-0 px-2 font-normal text-right">P&L %</th>
                  <th className="py-0 px-2 font-normal text-right">P&L $</th>
                  <th className="py-0 px-2 font-normal text-right">TIME</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({length: 20}).map((_, i) => {
                  const isWin = Math.random() > 0.4;
                  return (
                    <tr key={i} className="transition-colors"
                        style={{ 
                          height: '18px', 
                          borderBottom: '1px solid #1a1a1a',
                          background: isWin ? 'rgba(0,230,118,0.06)' : 'rgba(255,23,68,0.06)'
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = '#0a0a18'}
                        onMouseLeave={e => e.currentTarget.style.background = isWin ? 'rgba(0,230,118,0.06)' : 'rgba(255,23,68,0.06)'}>
                      <td className="py-0 px-2 text-[#888] tabular-nums">{142 - i}</td>
                      <td className="py-0 px-2 font-bold text-white">TOKEN_{i}</td>
                      <td className="py-0 px-2 text-[#888] text-right tabular-nums">$1.234</td>
                      <td className="py-0 px-2 text-[#888] text-right tabular-nums">$1.550</td>
                      <td className="py-0 px-2 text-right font-bold tabular-nums" style={{ color: isWin ? '#00e676' : '#ff1744' }}>{isWin ? '+25.4%' : '-10.0%'}</td>
                      <td className="py-0 px-2 text-right font-bold tabular-nums" style={{ color: isWin ? '#00e676' : '#ff1744' }}>{isWin ? '+$124' : '-$45'}</td>
                      <td className="py-0 px-2 text-right text-[#888] tabular-nums">Day {30 - Math.floor(i/4)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-[#555] text-[10px]">
            AWAITING RUN
          </div>
        )}
      </Panel>

      <Panel title="BACKTEST HISTORY" noPadding className="flex-[0.3]">
         <table className="w-full text-[10px] text-left whitespace-nowrap">
            <thead className="bg-[#0e0e1c] sticky top-0 text-[#ff6600] uppercase z-10 hidden">
              <tr>
                <th className="py-0 px-2">TIME</th>
                <th className="py-0 px-2">CONFIG</th>
                <th className="py-0 px-2 text-right">P&L</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({length: 5}).map((_, i) => (
                <tr key={i} className="cursor-pointer transition-colors"
                    style={{ height: '18px', borderBottom: '1px solid #1a1a1a' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#0a0a18'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td className="py-0 px-2 text-[#888] tabular-nums">{`0${9-i}:00`}</td>
                  <td className="py-0 px-2 text-[#ccc]">CONSERVATIVE (48H/70)</td>
                  <td className="py-0 px-2 text-right text-[#00e676] font-bold tabular-nums">+$1,240</td>
                </tr>
              ))}
            </tbody>
          </table>
      </Panel>
    </div>
  );
}
