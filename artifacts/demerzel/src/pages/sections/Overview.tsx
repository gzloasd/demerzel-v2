import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Panel, DataRow } from '@/components/terminal/Panels';
import { useDashboard } from '@/context/DashboardContext';
import { TOKENS, generateMockSignals, generateMockWhaleTxns } from '@/lib/mock-data';
import { cn, formatUSD, generateScoreBar, formatTime } from '@/lib/utils';

const WALLETS = ['smart_money_1','inst_vault_3','dex_arb_bot','whale_0x8f','a16z_fund','mm_desk_x','sniper_pro','yield_alpha'];

function getBadgeStyle(source: string): React.CSSProperties {
  if (source === 'NAN') return { background: 'rgba(68,136,255,0.14)', color: '#4488ff', padding: '0 4px', fontSize: '9px', fontWeight: 700 };
  if (source === 'AIX') return { background: 'rgba(170,102,255,0.14)', color: '#aa66ff', padding: '0 4px', fontSize: '9px', fontWeight: 700 };
  if (source === 'WHL') return { background: 'rgba(0,204,204,0.14)', color: '#00cccc', padding: '0 4px', fontSize: '9px', fontWeight: 700 };
  return {};
}

// Stable token scores per session
const TOKEN_SCORES = TOKENS.map((_, i) => ({
  score: 92 - i * 7 + (i % 3 === 0 ? 4 : 0),
  type: i % 3 === 0 ? 'BUY' : i % 3 === 1 ? 'WATCH' : 'SELL',
  nan: 88 - i * 6,
  aix: 85 - i * 7 + (i % 2 === 0 ? 3 : 0),
  whl: i % 4 === 3 ? null : 80 - i * 8,
}));

export function Overview() {
  const { selectedToken, setSelectedToken, tick, openChartModal } = useDashboard();
  const [signals, setSignals] = useState(() => generateMockSignals(30));
  const [whales, setWhales] = useState(() => generateMockWhaleTxns(20));
  const [activeTab, setActiveTab] = useState('ALL');
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (tick % 15 === 0 && tick > 0) {
      setSignals(prev => {
        const newSig = generateMockSignals(1)[0];
        return [newSig, ...prev.slice(0, 29)];
      });
    }
    if (tick % 30 === 0 && tick > 0) {
      setWhales(prev => {
        const newTx = generateMockWhaleTxns(1)[0];
        return [newTx, ...prev.slice(0, 19)];
      });
    }
  }, [tick]);

  const filteredSignals = useMemo(() => {
    if (activeTab === 'ALL') return signals;
    return signals.filter(s => s.source === activeTab);
  }, [signals, activeTab]);

  const tabs = [
    { id: 'ALL', label: 'ALL' },
    { id: 'NAN', label: 'NANSEN' },
    { id: 'AIX', label: 'AIXBT' },
    { id: 'WHL', label: 'WHALE' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateRows: '1fr 155px', height: '100%', width: '100%', gap: 0 }}>

      {/* TOP 3-COLUMN SECTION */}
      <div style={{ display: 'grid', gridTemplateColumns: '228px 1fr 228px', gap: 0, minHeight: 0 }}>

        {/* LEFT: System Status + Portfolio */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, minHeight: 0 }}>
          <div style={{ flexShrink: 0 }}>
            <Panel title="SYSTEM STATUS" noPadding>
              <DataRow label="NANSEN NODE"     value={<span style={{color:'#00e676'}}>ONLINE</span>} />
              <DataRow label="AIXBT STREAM"    value={<span style={{color:'#00e676'}}>ONLINE</span>} />
              <DataRow label="WHALE TRACKER"   value={<span style={{color:'#00e676'}}>ONLINE</span>} />
              <DataRow label="TELEGRAM BOT"    value={<span style={{color:'#ff1744'}}>OFFLINE</span>} />
              <DataRow label="TRADING ENGINE"  value={<span style={{color:'#00e676'}}>ON</span>} />
              <DataRow label="CORE VERSION"    value="v2.0.1-stable" />
            </Panel>
          </div>
          <div style={{ flex: 1, minHeight: 0 }}>
            <Panel title="PORTFOLIO SNAPSHOT" noPadding className="h-full">
              <div style={{ borderBottom: '1px solid #1e1e1e', padding: '4px 4px 6px' }}>
                <div style={{ color: '#ff6600', fontSize: '9px', textTransform: 'uppercase', marginBottom: '1px' }}>TOTAL VALUE</div>
                <div style={{ color: '#fff', fontSize: '18px', fontWeight: 800, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em' }}>$12,450.00</div>
              </div>
              <DataRow label="ETH BALANCE"    value="3.45 ETH ($11,200)" />
              <DataRow label="POSITIONS"      value="5 OPEN" />
              <DataRow label="TODAY P&L"      value={<span style={{color:'#00e676'}}>+$234 (+1.9%)</span>} />
              <DataRow label="UNREALIZED PNL" value={<span style={{color:'#00e676'}}>+$445.50</span>} />
              <DataRow label="REALIZED PNL"   value={<span style={{color:'#ff1744'}}>-$211.20</span>} />
              <DataRow label="DRAWDOWN"        value={<span style={{color:'#ff1744'}}>2.3%</span>} />
              <DataRow label="MAX POSITION"   value="10%" />
              <DataRow label="GAS SPENT"      value="$4.82" />
            </Panel>
          </div>
        </div>

        {/* CENTER: Top Tokens + Chart */}
        <div style={{ display: 'grid', gridTemplateRows: '1fr 185px', gap: 0, minHeight: 0 }}>
          <Panel title="TOP TOKENS WATCHLIST" noPadding className="h-full">
            <div style={{ overflow: 'auto', height: '100%' }}>
              <table style={{ width: '100%', fontSize: '10px', textAlign: 'left', whiteSpace: 'nowrap', borderCollapse: 'collapse' }}>
                <thead style={{ position: 'sticky', top: 0, zIndex: 10, background: '#0e0e1c', borderBottom: '1px solid #333' }}>
                  <tr>
                    {['TOKEN','TYPE','SCORE','SRC'].map(h => (
                      <th key={h} style={{ padding: '0 4px', fontWeight: 500, fontSize: '10px', color: '#ff6600', textTransform: 'uppercase', height: '18px' }}>{h}</th>
                    ))}
                    <th style={{ padding: '0 4px', fontWeight: 500, fontSize: '10px', color: '#4488ff', height: '18px' }}>NAN</th>
                    <th style={{ padding: '0 4px', fontWeight: 500, fontSize: '10px', color: '#aa66ff', height: '18px' }}>AIX</th>
                    <th style={{ padding: '0 4px', fontWeight: 500, fontSize: '10px', color: '#00cccc', height: '18px' }}>WHL</th>
                  </tr>
                </thead>
                <tbody>
                  {TOKENS.map((t, i) => {
                    const isSel = selectedToken?.symbol === t.symbol;
                    const { score, type, nan, aix, whl } = TOKEN_SCORES[i];
                    const typeColor = type === 'BUY' ? '#00e676' : type === 'SELL' ? '#ff1744' : '#ffff00';
                    const scoreColor = score > 70 ? '#00e676' : score < 40 ? '#ff1744' : '#ffff00';
                    return (
                      <tr
                        key={t.symbol}
                        onClick={() => setSelectedToken(t)}
                        onDoubleClick={() => openChartModal(t.symbol, t.address)}
                        style={{
                          height: '20px',
                          background: isSel ? '#0f2744' : 'transparent',
                          borderBottom: '1px solid #1a1a1a',
                          cursor: 'pointer',
                          position: 'relative',
                        }}
                        onMouseEnter={e => { if (!isSel) e.currentTarget.style.background = '#0a0a18'; }}
                        onMouseLeave={e => { if (!isSel) e.currentTarget.style.background = 'transparent'; }}
                      >
                        <td style={{ padding: '0 4px', fontWeight: 700, color: '#fff', position: 'relative' }}>
                          {isSel && <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '2px', background: '#ff8c00' }} />}
                          <span style={{ paddingLeft: isSel ? '4px' : '0' }}>{t.symbol}</span>
                        </td>
                        <td style={{ padding: '0 4px', fontWeight: 700, color: typeColor }}>{type}</td>
                        <td style={{ padding: '0 4px' }}>
                          <span style={{ fontVariantNumeric: 'tabular-nums', color: scoreColor, marginRight: '3px' }}>{score}</span>
                          <span style={{ fontSize: '8px', color: scoreColor, letterSpacing: '-1px' }}>{generateScoreBar(score, 6)}</span>
                        </td>
                        <td style={{ padding: '0 4px', fontVariantNumeric: 'tabular-nums', color: '#888' }}>{3 - (i % 2)}</td>
                        <td style={{ padding: '0 4px', fontVariantNumeric: 'tabular-nums', color: '#4488ff' }}>{nan}</td>
                        <td style={{ padding: '0 4px', fontVariantNumeric: 'tabular-nums', color: '#aa66ff' }}>{aix}</td>
                        <td style={{ padding: '0 4px', fontVariantNumeric: 'tabular-nums', color: '#00cccc' }}>{whl !== null ? whl : <span style={{color:'#555'}}>--</span>}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Panel>

          <Panel title={`CHART: ${selectedToken?.symbol ?? 'NONE'}/WETH — DEXSCREENER`} noPadding className="h-full">
            {selectedToken ? (
              <iframe
                src={`https://dexscreener.com/base/${selectedToken.address}?embed=1&theme=dark&trades=0&info=0`}
                style={{ width: '100%', height: '100%', border: 'none', filter: 'saturate(0.85) brightness(0.9)' }}
                title="dex-chart"
              />
            ) : (
              <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555', fontSize: '10px', fontWeight: 700 }} className="animate-blink">
                LOADING CHART...
              </div>
            )}
          </Panel>
        </div>

        {/* RIGHT: Risk + Whale Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, minHeight: 0 }}>
          <div style={{ flexShrink: 0 }}>
            <Panel title="RISK & COMPLIANCE" noPadding>
              <div style={{ border: '1px double #333', margin: '3px 4px 4px', padding: '4px', textAlign: 'center' }}>
                <span style={{ color: '#00e676', fontWeight: 700, fontSize: '11px' }}>CIRCUIT BREAKER: NORMAL</span>
              </div>
              {[
                { label: 'EXPOSURE', val: 34, max: 80, text: '34/80%' },
                { label: 'DRAWDOWN', val: 2.3, max: 15, text: '2.3/15%' },
                { label: 'DAILY TRADES', val: 3, max: 10, text: '3/10' },
              ].map(g => {
                const pct = (g.val / g.max) * 100;
                const filled = Math.round((pct / 100) * 16);
                const bar = '█'.repeat(filled) + '░'.repeat(16 - filled);
                const c = pct < 50 ? '#00e676' : pct < 75 ? '#ffff00' : '#ff1744';
                return (
                  <div key={g.label} style={{ padding: '2px 4px 3px', borderBottom: '1px solid #1a1a1a' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#ff6600', marginBottom: '1px' }}>
                      <span>{g.label}</span><span style={{ color: '#888' }}>{g.text}</span>
                    </div>
                    <div style={{ fontSize: '9px', color: c, letterSpacing: '-0.5px', lineHeight: 1 }}>{bar}</div>
                  </div>
                );
              })}
            </Panel>
          </div>
          <div style={{ flex: 1, minHeight: 0 }}>
            <Panel title="WHALE ACTIVITY FEED" noPadding className="h-full">
              <div ref={feedRef} style={{ overflowY: 'auto', height: '100%', padding: '2px 0' }}>
                {whales.map((tx, i) => (
                  <div key={tx.id} className={i === 0 && tick % 30 === 0 ? 'flash-up' : ''}
                    style={{ borderBottom: '1px solid #1a1a1a', padding: '1px 4px', fontSize: '10px', lineHeight: '16px' }}>
                    <span style={{ color: '#555', marginRight: '4px' }}>{tx.time.split('T')[1].split('.')[0]}</span>
                    <span style={{ color: '#00cccc', marginRight: '4px' }}>{tx.wallet}</span>
                    <span style={{ color: tx.action === 'BUY' ? '#00e676' : '#ff1744', fontWeight: 700, marginRight: '4px' }}>{tx.action}</span>
                    <span style={{ color: '#fff', fontWeight: 700, marginRight: '4px' }}>{tx.token}</span>
                    <span style={{ color: '#fff', fontVariantNumeric: 'tabular-nums' }}>${Math.round(tx.usd).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        </div>
      </div>

      {/* BOTTOM: Live Signal Stream */}
      <Panel title="LIVE SIGNAL STREAM" noPadding className="h-full">
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          {/* Tab bar */}
          <div style={{ display: 'flex', borderBottom: '1px solid #333', background: '#0e0e1c', flexShrink: 0 }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '2px 10px',
                  fontSize: '10px',
                  textTransform: 'uppercase',
                  borderRight: '1px solid #333',
                  borderBottom: activeTab === tab.id ? '1px solid #ff8c00' : '1px solid transparent',
                  color: activeTab === tab.id ? '#ff8c00' : '#555',
                  fontWeight: activeTab === tab.id ? 700 : 400,
                  cursor: 'pointer',
                  background: 'transparent',
                  outline: 'none',
                  fontFamily: "'JetBrains Mono', monospace",
                  height: '20px',
                }}
              >
                {tab.label}
              </button>
            ))}
            <span style={{ flex: 1 }} />
            <span style={{ color: '#555', fontSize: '9px', padding: '0 8px', display: 'flex', alignItems: 'center' }}>
              {filteredSignals.length} SIGNALS
            </span>
          </div>
          {/* Signal rows */}
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {filteredSignals.map((sig, i) => (
              <div
                key={sig.id}
                className={cn(i === 0 && tick % 15 === 0 ? (sig.direction === 'BUY' ? 'flash-up' : 'flash-down') : '')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '1px 6px',
                  borderBottom: '1px solid #1a1a1a',
                  height: '20px',
                  fontSize: '10px',
                  cursor: 'default',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#0a0a18')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <span style={{ color: '#555', width: '56px', flexShrink: 0, fontVariantNumeric: 'tabular-nums' }}>
                  {sig.time.split('T')[1].split('.')[0]}
                </span>
                <span style={{ width: '10px', flexShrink: 0, color: sig.direction === 'BUY' ? '#00e676' : sig.direction === 'SELL' ? '#ff1744' : '#ffff00', fontWeight: 700 }}>
                  {sig.direction === 'BUY' ? '▲' : sig.direction === 'SELL' ? '▼' : '►'}
                </span>
                <span style={{ ...getBadgeStyle(sig.source), width: '32px', textAlign: 'center', flexShrink: 0 }}>{sig.source}</span>
                <span style={{ width: '56px', fontWeight: 700, color: '#fff', flexShrink: 0 }}>{sig.token}</span>
                <span style={{ width: '40px', fontWeight: 700, color: sig.direction === 'BUY' ? '#00e676' : sig.direction === 'SELL' ? '#ff1744' : '#ffff00', flexShrink: 0 }}>{sig.direction}</span>
                <span style={{ width: '24px', color: '#ff8c00', fontWeight: 700, fontVariantNumeric: 'tabular-nums', textAlign: 'right', flexShrink: 0 }}>{sig.score}</span>
                <span style={{ color: '#555', flexShrink: 0, fontSize: '9px' }}>│</span>
                <span style={{ color: '#666', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>{sig.description}</span>
              </div>
            ))}
          </div>
        </div>
      </Panel>
    </div>
  );
}
