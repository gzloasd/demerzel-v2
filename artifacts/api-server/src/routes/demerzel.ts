import { Router, type IRouter } from "express";

const router: IRouter = Router();

const tokenAddresses: Record<string, string> = {
  AERO: "0x940181a94A35A4569E4529A3CDfB74e38FD98631",
  BRETT: "0x532f27101965dd16442E59d40670FaF5eBB142E4",
  DEGEN: "0x4ed4E862860beD51a9570b96d89aF5E1B0Efefed",
  CBBTC: "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
  VIRTUAL: "0x0b3e328455c4059EEb9e3f84b5543F74E24e7E1B",
  TOSHI: "0xAC1Bd2486aAf3B5C0fc3Fd868558b082a531B2B6",
  HIGHER: "0x0578d8A44db98B23BF096A382e016e29a5Ce0ffe",
  PRIME: "0xfA980cEd6895AC314E7dE34Ef1bFAE90a5AdD21b",
};

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function randomInt(min: number, max: number) {
  return Math.floor(randomBetween(min, max));
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function timeAgo(minutes: number): string {
  const d = new Date(Date.now() - minutes * 60 * 1000);
  return d.toISOString();
}

const walletLabels = [
  "smart_money_1",
  "smart_money_2",
  "whale_alpha",
  "dex_arb_bot",
  "inst_fund_1",
  "mm_vault_3",
  "yield_farm_x",
];

const walletAddresses = [
  "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b",
  "0x2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c",
  "0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d",
  "0x4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e",
  "0x5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f",
];

const signalTypes = [
  "ACCUMULATION",
  "DISTRIBUTION",
  "MOMENTUM",
  "BREAKOUT",
  "REVERSAL",
];
const directions = ["BUY", "SELL", "WATCH"];
const sources = ["NANSEN", "AIXBT", "WHALE"];
const tokens = Object.keys(tokenAddresses);

function generateSignals(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const token = randomChoice(tokens);
    const source = randomChoice(sources);
    const direction = randomChoice(directions);
    const score = randomInt(30, 98);
    return {
      id: `SIG-${String(i + 1).padStart(4, "0")}`,
      token_address: tokenAddresses[token],
      token_symbol: token,
      source,
      signal_type: randomChoice(signalTypes),
      direction,
      score,
      confidence: randomInt(50, 99),
      magnitude: randomInt(1, 10),
      net_flow_usd: randomBetween(-500000, 1200000),
      wallet_count: randomInt(3, 45),
      description: `${source === "NANSEN" ? "Smart money" : source === "AIXBT" ? "AI analysis" : "Whale wallet"} ${direction === "BUY" ? "accumulation" : direction === "SELL" ? "distribution" : "monitoring"} detected for ${token}. Score ${score}/100.`,
      created_at: timeAgo(randomInt(1, 120)),
    };
  });
}

const allSignals = generateSignals(120);

router.get("/health", (req, res) => {
  res.json({
    status: "ok",
    version: "2.0.1",
    collectors: {
      nansen: { last_run: timeAgo(1), status: "ok" },
      aixbt: { last_run: timeAgo(2), status: "ok" },
      whale: { last_run: timeAgo(1), status: "ok" },
    },
    signals_last_hour: 47,
    trading_enabled: true,
    telegram_configured: false,
  });
});

router.get("/signals", (req, res) => {
  const source = (req.query.source as string) || "";
  const minScore = parseInt((req.query.min_score as string) || "0");
  const hours = parseInt((req.query.hours as string) || "24");
  const limit = parseInt((req.query.limit as string) || "100");

  let filtered = allSignals.filter((s) => {
    if (source && source !== "ALL" && s.source !== source) return false;
    if (s.score < minScore) return false;
    return true;
  });

  filtered = filtered.slice(0, limit);
  res.json({ signals: filtered, count: filtered.length });
});

router.get("/signals/live", (_req, res) => {
  const live = allSignals.slice(0, 15);
  res.json({ signals: live });
});

function generateCrossRefTokens() {
  return tokens.map((token) => {
    const nanScore = Math.random() > 0.3 ? randomInt(20, 95) : null;
    const aixScore = Math.random() > 0.3 ? randomInt(15, 90) : null;
    const whlScore = Math.random() > 0.4 ? randomInt(10, 85) : null;

    const scores = [nanScore, aixScore, whlScore].filter(
      (s) => s !== null
    ) as number[];
    const bestScore =
      scores.length > 0 ? Math.max(...scores) : randomInt(30, 80);

    return {
      token_address: tokenAddresses[token],
      token_symbol: token,
      best_score: bestScore,
      signal_type: randomChoice(signalTypes),
      sources: scores.length,
      nansen_score: nanScore,
      aixbt_score: aixScore,
      whale_score: whlScore,
      last_eval: timeAgo(randomInt(10, 180)),
    };
  });
}

const crossRefData = generateCrossRefTokens();

router.get("/crossref", (_req, res) => {
  res.json({ tokens: crossRefData, count: crossRefData.length });
});

router.get("/crossref/:token_address", (req, res) => {
  const addr = req.params.token_address;
  const token =
    tokens.find((t) => tokenAddresses[t] === addr) ||
    tokens[0];

  const history = Array.from({ length: 10 }, (_, i) => ({
    token_address: tokenAddresses[token],
    token_symbol: token,
    final_score: randomInt(40, 95),
    signal_type: randomChoice(signalTypes),
    num_sources: randomInt(1, 3),
    source_breakdown: {
      nansen: Math.random() > 0.3 ? randomInt(20, 90) : null,
      aixbt: Math.random() > 0.3 ? randomInt(15, 85) : null,
      whale: Math.random() > 0.4 ? randomInt(10, 80) : null,
    },
    nansen_status: randomChoice(["ACCUMULATION", "DISTRIBUTION", "NEUTRAL"]),
    created_at: timeAgo(i * 30 + randomInt(0, 30)),
  }));

  res.json({ history });
});

router.get("/credits", (_req, res) => {
  res.json({
    today: { used: 234, limit: 1000, calls: 89 },
    month: { used: 8450, limit: 50000, calls: 3241 },
    errors: [
      { code: "RATE_LIMIT", count: 3 },
      { code: "TIMEOUT", count: 1 },
    ],
    by_endpoint: [
      { endpoint: "/wallet/portfolio", credits: 120, calls: 45, avg_ms: 340 },
      { endpoint: "/wallet/label", credits: 64, calls: 32, avg_ms: 210 },
      { endpoint: "/token/top-traders", credits: 50, calls: 12, avg_ms: 520 },
    ],
  });
});

router.get("/flows", (_req, res) => {
  const flows = tokens.map((token) => ({
    token_symbol: token,
    token_address: tokenAddresses[token],
    net_flow_usd: randomBetween(-800000, 1500000),
    sm_inflow: randomBetween(0, 1200000),
    sm_outflow: randomBetween(0, 800000),
    exchange_inflow: randomBetween(0, 500000),
    exchange_outflow: randomBetween(0, 400000),
    whale_inflow: randomBetween(0, 900000),
    whale_outflow: randomBetween(0, 600000),
    endpoint: "token_flow",
    created_at: timeAgo(randomInt(5, 60)),
  }));
  res.json({ flows, count: flows.length });
});

router.get("/flows/:token_address", (req, res) => {
  const addr = req.params.token_address;
  const token =
    tokens.find((t) => tokenAddresses[t] === addr) || "AERO";
  const flows = Array.from({ length: 24 }, (_, i) => ({
    token_symbol: token,
    token_address: tokenAddresses[token],
    net_flow_usd: randomBetween(-200000, 400000),
    sm_inflow: randomBetween(0, 300000),
    sm_outflow: randomBetween(0, 200000),
    exchange_inflow: randomBetween(0, 150000),
    exchange_outflow: randomBetween(0, 100000),
    whale_inflow: randomBetween(0, 250000),
    whale_outflow: randomBetween(0, 180000),
    endpoint: "token_flow_hourly",
    created_at: timeAgo(i * 60),
  }));
  res.json({ flows });
});

router.get("/stats", (_req, res) => {
  res.json({
    signals_by_source: [
      { source: "NANSEN", count: 234, avg_score: 71.2 },
      { source: "AIXBT", count: 189, avg_score: 65.8 },
      { source: "WHALE", count: 97, avg_score: 58.4 },
    ],
    signals_by_type: [
      { type: "ACCUMULATION", count: 156 },
      { type: "DISTRIBUTION", count: 98 },
      { type: "MOMENTUM", count: 145 },
      { type: "BREAKOUT", count: 78 },
      { type: "REVERSAL", count: 43 },
    ],
    cycles_24h: [
      { collector: "NANSEN", cycles: 48, avg_signals: 4.9, last_run: timeAgo(1) },
      { collector: "AIXBT", cycles: 96, avg_signals: 2.0, last_run: timeAgo(1) },
      { collector: "WHALE", cycles: 48, avg_signals: 2.0, last_run: timeAgo(1) },
    ],
  });
});

let tradingEnabled = true;

router.get("/trading/status", (_req, res) => {
  res.json({
    enabled: tradingEnabled,
    wallet: "0x1234567890abcdef1234567890abcdef12345678",
    eth_balance: 3.45,
    eth_balance_usd: 11203.15,
    trades_today: 3,
    max_trades_today: 10,
  });
});

router.post("/trading/toggle", (_req, res) => {
  tradingEnabled = !tradingEnabled;
  res.json({ enabled: tradingEnabled });
});

function generateTrades(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const token = randomChoice(tokens);
    const side = randomChoice(["BUY", "SELL"]);
    const price = randomBetween(0.001, 5.5);
    const amountIn = randomBetween(0.05, 0.5);
    const amountUsd = amountIn * 3247;
    return {
      id: `TRD-${String(i + 1).padStart(4, "0")}`,
      token_address: tokenAddresses[token],
      token_symbol: token,
      trade_type: "SIGNAL",
      side,
      amount_in: amountIn,
      amount_out: amountIn * (1 + randomBetween(-0.02, 0.02)),
      price_at_trade: price,
      amount_usd: amountUsd,
      tx_hash: `0x${Array.from({ length: 64 }, () => "0123456789abcdef"[randomInt(0, 16)]).join("")}`,
      status: randomChoice(["CONFIRMED", "CONFIRMED", "CONFIRMED", "PENDING", "FAILED"]),
      signal_score: randomInt(55, 95),
      gas_cost_usd: randomBetween(0.5, 3.5),
      slippage_actual: randomBetween(0.01, 0.8),
      error: null,
      created_at: timeAgo(randomInt(5, 720)),
    };
  });
}

const allTrades = generateTrades(50);

router.get("/trading/trades", (req, res) => {
  const limit = parseInt((req.query.limit as string) || "50");
  res.json({ trades: allTrades.slice(0, limit) });
});

function generatePositions() {
  const openTokens = tokens.slice(0, 5);
  return openTokens.map((token) => {
    const avgEntry = randomBetween(0.5, 4.0);
    const currentPrice = avgEntry * (1 + randomBetween(-0.15, 0.25));
    const amount = randomBetween(100, 2000);
    const costBasis = avgEntry * amount;
    const valueUsd = currentPrice * amount;
    const unrealPnl = valueUsd - costBasis;
    const unrealPnlPct = (unrealPnl / costBasis) * 100;
    return {
      token_address: tokenAddresses[token],
      token_symbol: token,
      amount,
      avg_entry: avgEntry,
      current_price: currentPrice,
      value_usd: valueUsd,
      cost_basis: costBasis,
      unrealized_pnl: unrealPnl,
      unrealized_pnl_pct: unrealPnlPct,
      realized_pnl: randomBetween(-100, 300),
      stop_loss: avgEntry * 0.9,
      take_profit: avgEntry * 1.25,
      highest_price: Math.max(currentPrice, avgEntry * (1 + randomBetween(0.05, 0.3))),
      opened_at: timeAgo(randomInt(60, 2880)),
    };
  });
}

const openPositions = generatePositions();

router.get("/portfolio", (_req, res) => {
  const totalUnrealPnl = openPositions.reduce((a, p) => a + p.unrealized_pnl, 0);
  const totalCostBasis = openPositions.reduce((a, p) => a + p.cost_basis, 0);
  const totalValue = openPositions.reduce((a, p) => a + p.value_usd, 0) + 11203.15;
  res.json({
    eth_balance: 3.45,
    eth_balance_usd: 11203.15,
    eth_price: 3247.0,
    total_portfolio_usd: totalValue,
    total_cost_basis: totalCostBasis,
    total_unrealized_pnl: totalUnrealPnl,
    total_realized_pnl: -211.5,
    open_positions: openPositions.length,
    positions: openPositions,
    closed_count: 28,
    today_pnl: 234.5,
    today_pnl_pct: 1.92,
    win_rate: 58.3,
    peak_value: totalValue * 1.045,
    current_drawdown_pct: 2.3,
  });
});

router.get("/portfolio/positions", (_req, res) => {
  res.json({ positions: openPositions });
});

router.get("/portfolio/closed", (req, res) => {
  const limit = parseInt((req.query.limit as string) || "50");
  const closed = Array.from({ length: Math.min(limit, 28) }, (_, i) => {
    const token = randomChoice(tokens);
    const entryPrice = randomBetween(0.5, 4.0);
    const exitPrice = entryPrice * (1 + randomBetween(-0.12, 0.3));
    const amount = randomBetween(50, 1500);
    const pnl = (exitPrice - entryPrice) * amount;
    return {
      id: `POS-${String(i + 1).padStart(4, "0")}`,
      token_address: tokenAddresses[token],
      token_symbol: token,
      amount,
      avg_entry: entryPrice,
      exit_price: exitPrice,
      realized_pnl: pnl,
      realized_pnl_pct: ((exitPrice - entryPrice) / entryPrice) * 100,
      opened_at: timeAgo(randomInt(2880, 10080)),
      closed_at: timeAgo(randomInt(60, 2880)),
    };
  });
  res.json({ positions: closed });
});

function generateWhaleTxns(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const token = randomChoice(tokens);
    const walletIdx = randomInt(0, walletAddresses.length);
    const action = randomChoice(["BUY", "SELL"]);
    const amountUsd = randomBetween(5000, 500000);
    return {
      id: `WTX-${String(i + 1).padStart(4, "0")}`,
      wallet_address: walletAddresses[walletIdx],
      wallet_label: walletLabels[walletIdx],
      token_address: tokenAddresses[token],
      token_symbol: token,
      action,
      amount_token: amountUsd / randomBetween(0.5, 5.0),
      amount_usd: amountUsd,
      tx_hash: `0x${Array.from({ length: 64 }, () => "0123456789abcdef"[randomInt(0, 16)]).join("")}`,
      block_number: 23456789 + randomInt(0, 10000) - i * 12,
      created_at: timeAgo(randomInt(1, 240)),
    };
  });
}

const whaleTxns = generateWhaleTxns(50);

router.get("/whale/txns", (req, res) => {
  const limit = parseInt((req.query.limit as string) || "50");
  res.json({ txns: whaleTxns.slice(0, limit) });
});

const trackedWallets = walletAddresses.map((addr, i) => ({
  address: addr,
  label: walletLabels[i],
  category: randomChoice(["smart_money", "dex", "cex", "whale"]),
  active: true,
  txns: randomInt(50, 500),
  added_at: timeAgo(randomInt(1440, 10080)),
}));

router.get("/whale/wallets", (_req, res) => {
  res.json({ wallets: trackedWallets });
});

router.post("/whale/wallets", (req, res) => {
  const { address, label, category } = req.body;
  trackedWallets.push({
    address,
    label: label || "unlabeled",
    category: category || "unknown",
    active: true,
    txns: 0,
    added_at: new Date().toISOString(),
  });
  res.json({ success: true });
});

router.delete("/whale/wallets/:address", (req, res) => {
  const idx = trackedWallets.findIndex((w) => w.address === req.params.address);
  if (idx !== -1) trackedWallets.splice(idx, 1);
  res.json({ success: true });
});

router.get("/risk", (_req, res) => {
  res.json({
    circuit_breaker: "NORMAL",
    circuit_breaker_until: null,
    total_portfolio_usd: 12450.0,
    total_exposure_usd: 4235.0,
    exposure_pct: 34.0,
    current_drawdown_pct: 2.3,
    peak_value: 12738.5,
    daily_pnl: 234.5,
    daily_pnl_pct: 1.92,
    daily_trades: 3,
    limits: {
      max_trade_usd: 500,
      max_position_pct: 20,
      max_exposure_pct: 80,
      max_drawdown_pct: 15,
      stop_loss_pct: 10,
      take_profit_pct: 25,
      max_daily_trades: 10,
    },
    risk_events: Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      time: timeAgo(i * 45 + randomInt(0, 30)),
      event: randomChoice([
        "POSITION_OPENED",
        "STOP_LOSS_ADJUSTED",
        "EXPOSURE_CHECK",
        "DAILY_LIMIT_CHECK",
        "PROFIT_TARGET_UPDATED",
      ]),
      severity: randomChoice(["INFO", "INFO", "INFO", "WARN", "CRITICAL"]),
      value: `$${randomInt(50, 500)}`,
      action: randomChoice(["LOGGED", "ADJUSTED", "BLOCKED", "ALERTED"]),
    })),
  });
});

router.post("/backtest/run", (req, res) => {
  const config = req.body;
  const totalTrades = randomInt(25, 80);
  const wins = randomInt(Math.floor(totalTrades * 0.4), Math.floor(totalTrades * 0.75));
  const losses = totalTrades - wins;
  const winRate = (wins / totalTrades) * 100;
  const avgWin = randomBetween(50, 250);
  const avgLoss = -randomBetween(30, 150);
  const totalPnl = wins * avgWin + losses * avgLoss;
  const startCapital = 10000;
  const finalCapital = startCapital + totalPnl;

  const trades = Array.from({ length: totalTrades }, (_, i) => {
    const isWin = i < wins;
    const token = randomChoice(tokens);
    const entryPrice = randomBetween(0.5, 5.0);
    const pnlPct = isWin
      ? randomBetween(5, parseFloat(config.take_profit_pct || "25"))
      : -randomBetween(3, parseFloat(config.stop_loss_pct || "10"));
    const exitPrice = entryPrice * (1 + pnlPct / 100);
    const pnlUsd = isWin ? avgWin * (0.5 + Math.random()) : avgLoss * (0.5 + Math.random());
    return {
      symbol: token,
      token_address: tokenAddresses[token],
      entry_price: entryPrice,
      exit_price: exitPrice,
      pnl_pct: pnlPct,
      pnl_usd: pnlUsd,
      score: randomInt(config.min_score || 40, 98),
      entry_time: timeAgo(randomInt(10, 1440)),
      note: isWin ? "TP hit" : "SL hit",
    };
  });

  res.json({
    name: `BT_${new Date().toISOString().slice(0, 16).replace("T", "_")}`,
    config,
    total_trades: totalTrades,
    wins,
    losses,
    win_rate: winRate,
    total_pnl: totalPnl,
    total_pnl_pct: (totalPnl / startCapital) * 100,
    max_drawdown: randomBetween(5, 18),
    sharpe_ratio: randomBetween(0.8, 2.8),
    profit_factor: randomBetween(1.1, 3.2),
    avg_win: avgWin,
    avg_loss: avgLoss,
    best_trade: Math.max(...trades.map((t) => t.pnl_usd)),
    worst_trade: Math.min(...trades.map((t) => t.pnl_usd)),
    final_capital: finalCapital,
    trades,
  });
});

const backtestHistory = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  name: `BT_2026-0${3 + i}-${28 - i}_${String(randomInt(10, 23)).padStart(2, "0")}:${String(randomInt(0, 59)).padStart(2, "0")}`,
  total_trades: randomInt(25, 80),
  win_rate: randomBetween(45, 72),
  total_pnl: randomBetween(-800, 2500),
  total_pnl_pct: randomBetween(-8, 25),
  max_drawdown: randomBetween(5, 18),
  sharpe_ratio: randomBetween(0.8, 2.8),
  profit_factor: randomBetween(1.0, 3.2),
  created_at: timeAgo(i * 1440 + randomInt(0, 720)),
}));

router.get("/backtest/history", (req, res) => {
  const limit = parseInt((req.query.limit as string) || "10");
  res.json({ history: backtestHistory.slice(0, limit) });
});

export default router;
