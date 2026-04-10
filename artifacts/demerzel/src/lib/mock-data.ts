export const TOKENS = [
  { symbol: 'AERO',    address: '0x940181a94A35A4569E4529A3CDfB74e38FD98631', name: 'Aerodrome Finance' },
  { symbol: 'BRETT',   address: '0x532f27101965dd16442E59d40670FaF5eBB142E4', name: 'Brett' },
  { symbol: 'DEGEN',   address: '0x4ed4E862860beD51a9570b96d89aF5E1B0Efefed', name: 'Degen' },
  { symbol: 'TOSHI',   address: '0xAC1Bd2486aAf3B5C0fc3Fd868558b082a531B2B6', name: 'Toshi' },
  { symbol: 'HIGHER',  address: '0x0578d8A44db98B23BF096A382e016e29a5Ce0ffe', name: 'Higher' },
  { symbol: 'VIRTUAL', address: '0x0b3e328455c4059EEb9e3f84b5543F74E24e7E1B', name: 'Virtual Protocol' },
  { symbol: 'MOCHI',   address: '0xF6e932Ca12afa26665dC4dDE7e27be02a6c1284e', name: 'Mochi' },
  { symbol: 'BASEDAI', address: '0x5DB905De68bc459f50F8CDc8F2E06Df8E6cfC09f', name: 'BasedAI' },
  { symbol: 'SKI',     address: '0x5f318DBcCbB8D8E14Bc83bf1dE6f1C45F1A7F14f', name: 'Ski Mask Dog' },
  { symbol: 'EXTRA',   address: '0x2dA56AcB9Ea78330f947bD57C54119Debda7AF71', name: 'Extra Finance' },
];

export const MOCK_SOURCES = [
  { id: 'NAN', name: 'NANSEN', color: 'text-nansen', cssColor: '#4488ff' },
  { id: 'AIX', name: 'AIXBT',  color: 'text-aixbt',  cssColor: '#aa66ff' },
  { id: 'WHL', name: 'WHALE',  color: 'text-whale',  cssColor: '#00cccc' },
];

export const MOCK_TYPES = ['ACCUMULATION', 'MOMENTUM', 'BREAKOUT', 'DISTRIBUTION', 'REVERSAL'];
export const MOCK_DIRS  = ['BUY', 'SELL', 'WATCH'];

const DESCRIPTIONS = [
  'SM accumulation: 23 wallets +$234K net inflow 2h',
  'AIXBT momentum signal: RSI breakout, volume spike 3x',
  'Whale 0xa1b2 dumped $120K in single tx',
  'Exchange outflow spike: $89K withdrawn to 5 new wallets',
  'Smart money rotation: exiting DEGEN → entering AERO',
  'Fund wallet 0xe5f6 accumulated $78K over 4h',
  'Bearish divergence: price up but SM outflow increasing',
  'New whale wallet tracking with $200K position',
  'Institutional buy: 3 fund wallets coordinated entry',
  'DEX volume anomaly: 8x avg, no price movement yet',
  'Nansen tag: smart money wallet opened fresh position',
  'Cross-chain inflow: $340K bridged from ETH mainnet',
  'Exchange withdrawal: large wallet moved to cold storage',
  'On-chain momentum: RSI oversold, whale buyer emerged',
  'Distribution detected: 15 wallets selling into strength',
];

export function generateMockSignals(count = 50) {
  const base = Date.now();
  return Array.from({ length: count }).map((_, i) => {
    const token  = TOKENS[Math.floor(Math.random() * TOKENS.length)];
    const source = MOCK_SOURCES[Math.floor(Math.random() * MOCK_SOURCES.length)];
    const dir    = MOCK_DIRS[Math.floor(Math.random() * MOCK_DIRS.length)];
    const score  = dir === 'BUY'
      ? Math.floor(Math.random() * 35) + 55  // 55-90
      : dir === 'SELL'
        ? Math.floor(Math.random() * 40) + 25 // 25-65
        : Math.floor(Math.random() * 30) + 35; // 35-65 for WATCH
    const numSrc = Math.floor(Math.random() * 3) + 1;
    return {
      id:          `SIG-${base}-${i}`,
      time:        new Date(Date.now() - Math.random() * 86400000).toISOString(),
      source:      source.id,
      sourceColor: source.color,
      sourceCss:   source.cssColor,
      token:       token.symbol,
      address:     token.address,
      type:        MOCK_TYPES[Math.floor(Math.random() * MOCK_TYPES.length)],
      direction:   dir,
      score,
      confidence:  Math.floor(Math.random() * 30) + 60,
      magnitude:   (Math.random() * 5 + 1).toFixed(1) + 'x',
      wallets:     Math.floor(Math.random() * 45) + 3,
      flow:        Math.random() * 800000 * (dir === 'SELL' ? -1 : 1),
      sources:     numSrc,
      // For cross-ref columns
      nan_score:   Math.random() > 0.35 ? Math.floor(Math.random() * 40) + 50 : null,
      aix_score:   Math.random() > 0.35 ? Math.floor(Math.random() * 40) + 45 : null,
      whl_score:   Math.random() > 0.45 ? Math.floor(Math.random() * 40) + 35 : null,
      description: DESCRIPTIONS[Math.floor(Math.random() * DESCRIPTIONS.length)].replace(
        'in single tx', `${token.symbol} in single tx`
      ),
    };
  }).sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
}

export function generateMockPositions() {
  return TOKENS.slice(0, 5).map(token => {
    const amount  = Math.random() * 8000 + 500;
    const entry   = Math.random() * 3 + 0.2;
    const current = entry * (1 + (Math.random() * 0.5 - 0.15));
    return {
      token:   token.symbol,
      address: token.address,
      amount,
      value:   amount * current,
      entry,
      current,
      pnlUsd:  (current - entry) * amount,
      pnlPct:  ((current - entry) / entry) * 100,
      sl:      entry * 0.9,
      tp:      entry * 1.25,
      highest: Math.max(entry, current) * (1 + Math.random() * 0.1),
    };
  });
}

export function generateMockWhaleTxns(count = 20) {
  const wallets = [
    'smart_money_1', 'dex_arb_bot', 'whale_0x8f', 'sniper_pro',
    'a16z_fund', 'inst_vault_3', 'mm_desk_x', 'yield_alpha',
  ];
  return Array.from({ length: count }).map((_, i) => {
    const token  = TOKENS[Math.floor(Math.random() * TOKENS.length)];
    const action = Math.random() > 0.4 ? 'BUY' : 'SELL';
    return {
      id:      `TX-${Date.now()}-${i}`,
      time:    new Date(Date.now() - Math.random() * 7200000).toISOString(),
      wallet:  wallets[Math.floor(Math.random() * wallets.length)],
      action,
      token:   token.symbol,
      address: token.address,
      amount:  Math.random() * 80000 + 1000,
      usd:     Math.random() * 350000 + 5000,
      tx:      `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`,
      block:   23456000 + Math.floor(Math.random() * 50000) - i * 50,
    };
  });
}

export const MOCK_RISK = {
  circuit_breaker: 'NORMAL',
  exposure_pct:    34,
  drawdown_pct:    2.3,
  daily_trades:    3,
  limits: {
    max_trade_usd:     500,
    max_position_pct:  10,
    max_exposure_pct:  80,
    max_drawdown_pct:  15,
    stop_loss_pct:     10,
    take_profit_pct:   25,
    max_daily_trades:  10,
  },
};