# blixtrade

**All-in-one zero-dependency crypto CLI & unified MCP server** — the single entry point to the [Blix Trade](https://github.com/blixtrade) open-source toolkit (45+ zero-dep tools across Ethereum, Base, BNB Chain, Arbitrum, Optimism, Polygon, Avalanche, Robinhood Chain, Hyperliquid, Solana, Sui & TON).

- **Zero runtime dependencies** (pure Node 18+ `fetch`)
- **Zero API keys required** for rug checks, EVM gas, DEX screening, multi-chain wallet balances, Hyperliquid perps, and the unified MCP server
- **One MCP server** for Claude Desktop, Cursor, and Windsurf exposing 6 live multi-chain crypto tools

---

## Quick Start

```bash
# Run without cloning (once published) or directly from GitHub:
npx blixtrade rug 0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82 --chain bnb
npx blixtrade gas
npx blixtrade screen PEPE --min-liq 50000
npx blixtrade wallet 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045
npx blixtrade perps --sort funding --limit 10
npx blixtrade tools --mcp
```

Or run locally:

```bash
git clone https://github.com/blixtrade/blixtrade.git
cd blixtrade
node bin/blixtrade.js --help
npm test
```

## Unified MCP Server (Claude Desktop / Cursor / Windsurf)

Add one block to give your AI agent live rug scanning, EVM gas tracking, DEX screening, multi-chain wallet inspection, Hyperliquid funding/perps, and searchable access to all 45+ Blix Trade tools:

```json
{
  "mcpServers": {
    "blixtrade": {
      "command": "npx",
      "args": ["-y", "blixtrade", "mcp"]
    }
  }
}
```

### Included MCP Tools
| Tool | Description |
|---|---|
| `check_token_rug` | Scan any EVM or Solana token for honeypots, mint/freeze authorities, taxes, and liquidity risks |
| `get_evm_gas` | Live EIP-1559 gas prices (Gwei) across 7 EVM chains in parallel |
| `screen_tokens` | Screen trending or matching DEX pairs across 15+ chains |
| `check_wallet_balance` | Check native balances across 7 EVM chains or Solana |
| `hyperliquid_perps` | Hyperliquid perp mark prices, 24h volume, open interest & annualized funding APR |
| `list_blixtrade_tools` | Search all 45+ open-source CLIs, SDKs, and MCP servers under `github.com/blixtrade` |

## Ecosystem Links

- **Live 16-Chain Browser Rug Checker & Tool Hub:** https://blixtrade.github.io
- **All 45+ Open-Source Repos:** https://github.com/blixtrade
- **88-Endpoint Memecoin & Crypto Data API:** https://memecoinapi.com
- **BLIX Zero-Fee Memecoin Terminal:** https://blixvip.com

## Contributing

Every repo in `blixtrade` is zero-dependency and ships with offline unit tests (`npm test`). Check open `good first issue` tickets and read [CONTRIBUTING.md](https://github.com/blixtrade/.github/blob/main/CONTRIBUTING.md).

## License

MIT
