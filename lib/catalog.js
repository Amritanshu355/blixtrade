// Searchable catalog of the Blix Trade open-source crypto toolkit (zero dependencies).

export const ORG = 'blixtrade';
export const HUB_URL = 'https://blixtrade.github.io';

export const TOOLS = [
  // Flagship & Multi-Chain Security
  { name: 'blixtrade', category: 'flagship', chains: ['multichain'], mcp: true, keyRequired: false, desc: 'Unified zero-dep crypto CLI & Super-MCP server: rug checks, gas, DEX screener, wallets, perps & full tool index.' },
  { name: 'multichain-rug-checker', category: 'security', chains: ['ethereum', 'base', 'bnb', 'arbitrum', 'optimism', 'polygon', 'avalanche', 'robinhood', 'solana', 'sui', 'ton'], mcp: true, keyRequired: false, desc: 'Universal 16-chain rug pull & honeypot scanner + MCP server (HTML/MD/CSV/SARIF reports, webhooks).' },
  { name: 'solana-rug-checker', category: 'security', chains: ['solana'], mcp: false, keyRequired: false, desc: 'Solana & pump.fun rug pull scanner: mint/freeze authority, top-10 concentration, Token-2022 traps, 0-100 score.' },
  { name: 'eth-rug-checker', category: 'security', chains: ['ethereum'], mcp: true, keyRequired: false, desc: 'Ethereum ERC-20 rug pull & honeypot scanner + MCP server with on-chain proxy/bytecode inspection.' },
  { name: 'base-rug-checker', category: 'security', chains: ['base'], mcp: true, keyRequired: false, desc: 'Base chain rug pull & honeypot scanner + MCP server with Clanker/Virtuals launchpad awareness.' },
  { name: 'bnb-rug-checker', category: 'security', chains: ['bnb'], mcp: true, keyRequired: false, desc: 'BNB Chain (BSC) rug pull & honeypot scanner + MCP server with Four.meme curve awareness.' },
  { name: 'robinhood-rug-checker', category: 'security', chains: ['robinhood'], mcp: true, keyRequired: false, desc: 'Robinhood Chain token security & bytecode rug scanner + MCP server.' },
  { name: 'memecoin-honeypot-checker', category: 'security', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Simulate round-trip buy/sell to detect honeypots and hidden slippage/taxes.' },
  { name: 'memecoin-safety-score', category: 'security', chains: ['solana'], mcp: false, keyRequired: true, desc: 'One 0-99 sellability and rug-safety score per token with plain-English breakdown.' },
  { name: 'memecoin-bundle-checker', category: 'security', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Detect same-block launch bundles and coordinated sniper clusters on pump.fun.' },
  { name: 'memecoin-copycat-checker', category: 'security', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Detect copycat / spoofed token launches by ticker, name, and launch timestamp.' },

  // Multi-Chain DeFi, Gas, Screener, Wallets & Perps
  { name: 'hyperliquid-mcp', category: 'perps', chains: ['hyperliquid'], mcp: true, keyRequired: false, desc: 'Hyperliquid CLI & MCP server: 230+ perp markets, funding APR scanner, L2 order book depth, whale positions & PnL.' },
  { name: 'evm-gas-tracker', category: 'defi', chains: ['ethereum', 'base', 'bnb', 'arbitrum', 'optimism', 'polygon', 'avalanche'], mcp: true, keyRequired: false, desc: '10-chain EVM EIP-1559 gas & live USD transaction cost estimator + MCP server.' },
  { name: 'multichain-token-screener', category: 'screener', chains: ['multichain'], mcp: true, keyRequired: false, desc: '15+ chain DEX token screener & MCP server: trending pairs, search, liquidity/volume/age filters.' },
  { name: 'multichain-wallet-tracker', category: 'wallet', chains: ['multichain'], mcp: true, keyRequired: false, desc: '9-chain wallet net-worth scanner & MCP server across ETH, Base, Arb, OP, Polygon, BSC, Avax, Solana & TON.' },

  // MCP Servers & SDKs
  { name: 'pump-fun-mcp', category: 'mcp', chains: ['solana'], mcp: true, keyRequired: false, desc: 'Zero-key pump.fun & Solana memecoin MCP server for Claude, Cursor, and Windsurf.' },
  { name: 'memecoin-mcp-server', category: 'mcp', chains: ['solana', 'multichain'], mcp: true, keyRequired: true, desc: 'Hosted Memecoin API stdio MCP server exposing 88 read-only crypto & memecoin endpoints.' },
  { name: 'memecoin-api', category: 'sdk', chains: ['solana', 'multichain'], mcp: false, keyRequired: true, desc: 'Zero-dependency Node.js SDK for memecoinapi.com (88 endpoints + WebSocket streaming).' },
  { name: 'memecoin-api-python', category: 'sdk', chains: ['solana', 'multichain'], mcp: false, keyRequired: true, desc: 'Zero-dependency Python SDK for memecoinapi.com with PEP 484 types.' },
  { name: 'pumpfun-api', category: 'sdk', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Zero-dependency JavaScript client for pump.fun curves, holders, bundles, devs, and live streams.' },

  // Solana & pump.fun Analytics, Trackers & Alerts
  { name: 'solana-bubble-map', category: 'analytics', chains: ['solana'], mcp: false, keyRequired: false, desc: 'Holder cluster & funding-graph bubble map analyzer for Solana tokens.' },
  { name: 'solana-wallet-tracker', category: 'wallet', chains: ['solana'], mcp: false, keyRequired: false, desc: 'Live Solana wallet swap & transfer tracker with history and alerts.' },
  { name: 'solana-whale-tracker', category: 'analytics', chains: ['solana'], mcp: false, keyRequired: false, desc: 'Track whale wallets and large token movements on Solana.' },
  { name: 'solana-pnl-tracker', category: 'wallet', chains: ['solana'], mcp: false, keyRequired: false, desc: 'FIFO realized/unrealized wallet PnL calculator with CSV/JSON exports.' },
  { name: 'solana-memecoin-screener', category: 'screener', chains: ['solana'], mcp: false, keyRequired: false, desc: 'Filter and rank Solana memecoins by liquidity, volume, age, and safety.' },
  { name: 'pump-fun-tracker', category: 'pumpfun', chains: ['solana'], mcp: false, keyRequired: false, desc: 'Real-time pump.fun launches, trades, and bonding-curve tracker.' },
  { name: 'pumpfun-new-tokens', category: 'pumpfun', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Watch newest pump.fun token launches with dev-buy and curve filters.' },
  { name: 'pumpfun-bonding-curve', category: 'pumpfun', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Inspect pump.fun bonding-curve reserves, progress %, and SOL left to graduate.' },
  { name: 'pumpfun-graduation-tracker', category: 'pumpfun', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Track pump.fun coins nearing 80%+ graduation and freshly migrated PumpSwap pools.' },
  { name: 'pumpfun-stream', category: 'pumpfun', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Live WebSocket & recent HTTP stream for pump.fun launches, graduations, and trades.' },
  { name: 'pumpfun-sniper-checker', category: 'pumpfun', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Inspect first-block buyers and early snipers on any pump.fun coin.' },
  { name: 'pumpfun-dev-checker', category: 'pumpfun', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Check if the coin creator sold, plus full deployer launch & rug history.' },
  { name: 'pumpfun-creator-fees', category: 'pumpfun', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Check unclaimed pump.fun curve & PumpSwap creator fees for any wallet.' },
  { name: 'pumpfun-sniper-alerts', category: 'alerts', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Live alerts when proven high-graduation-rate devs launch new coins.' },
  { name: 'pumpfun-discord-alerts', category: 'alerts', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Forward live pump.fun launches and graduations to Discord webhooks.' },
  { name: 'memecoin-telegram-bot', category: 'alerts', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Zero-dependency Telegram bot for coin safety, holders, curves, and bundles.' },
  { name: 'memecoin-alert-bot', category: 'alerts', chains: ['solana'], mcp: false, keyRequired: false, desc: 'Price, whale, and launch alert bot for Solana memecoins.' },
  { name: 'smart-money-tracker', category: 'wallet', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Watch smart-money wallets in real time with dust-trade filtering.' },
  { name: 'memecoin-scanner', category: 'screener', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Continuous scanner filtering new launches by top-10 concentration and red flags.' },
  { name: 'memecoin-portfolio-tracker', category: 'wallet', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Track live Solana memecoin holdings with watch mode and CSV/JSON exports.' },
  { name: 'memecoin-paper-trading', category: 'analytics', chains: ['solana'], mcp: false, keyRequired: false, desc: 'Zero-risk paper trading CLI simulator for Solana memecoins.' },
  { name: 'memecoin-trending', category: 'screener', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Trending Solana memecoins by 5m/1h/24h volume and market cap.' },
  { name: 'memecoin-holders', category: 'analytics', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Top token holders breakdown with pool/curve labels and top-10 share.' },
  { name: 'memecoin-wallet-pnl', category: 'wallet', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Per-token realized and unrealized PnL lookup for any Solana wallet.' },
  { name: 'memecoin-price', category: 'analytics', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Single and batch USD/SOL memecoin price lookup with 24h change.' },
  { name: 'memecoin-launchpad-tracker', category: 'pumpfun', chains: ['solana'], mcp: false, keyRequired: true, desc: 'Track launches across pump.fun, LetsBonk, LaunchLab, Moonshot, Bags, and Meteora.' },
];

export function filterTools({ query, category, chain, mcpOnly = false, keylessOnly = false } = {}) {
  const q = (query || '').trim().toLowerCase();
  const cat = (category || '').trim().toLowerCase();
  const ch = (chain || '').trim().toLowerCase();
  return TOOLS.filter((t) => {
    if (cat && t.category !== cat) return false;
    if (ch && !t.chains.includes(ch) && !t.chains.includes('multichain')) return false;
    if (mcpOnly && !t.mcp) return false;
    if (keylessOnly && t.keyRequired) return false;
    if (q) {
      const hay = `${t.name} ${t.category} ${t.chains.join(' ')} ${t.desc}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }).map((t) => ({
    ...t,
    repoUrl: `https://github.com/${ORG}/${t.name}`,
    docsUrl: t.name === 'blixtrade' ? HUB_URL : `${HUB_URL}/${t.name}/`,
  }));
}
