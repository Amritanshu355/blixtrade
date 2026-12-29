#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { filterTools, HUB_URL } from '../lib/catalog.js';
import { checkRug, checkWallet, getGas, getPerps, screenTokens, usd } from '../lib/tools.js';
import { startMcpServer } from '../lib/mcp.js';

const HELP = `blixtrade — All-in-one zero-dependency crypto CLI & unified MCP server

Usage:
  blixtrade rug <address> [--chain <name>] [--json]          Scan EVM or Solana token for rug/honeypot risks
  blixtrade gas [chain] [--json|--csv]                       Live EIP-1559 gas across 7 EVM chains
  blixtrade screen [query] [--chain <name>] [--min-liq <n>] [--json|--csv]  Screen trending/matching DEX pairs (15+ chains)
  blixtrade wallet <address> [--chain <name>] [--json]       Check native balances across 7 EVM chains or Solana
  blixtrade perps [symbol] [--sort volume|funding|oi] [--json|--csv]  Hyperliquid perp markets & annualized funding APR
  blixtrade tools [query] [--category <cat>] [--mcp] [--json|--csv]  Search all 45+ Blix Trade open-source tools
  blixtrade mcp                                              Start zero-key unified MCP stdio server

Options:
  --json                 Structured JSON output
  --csv                  CSV output (gas, screen, perps, tools; cannot combine with --json)
  --limit <n>            Max rows for screen / perps
  --min-liq <usd>        Minimum liquidity filter for screen
  --category <name>      Filter tools by category (security, defi, perps, screener, wallet, mcp, sdk, pumpfun, analytics, alerts)
  --mcp                  Only show native MCP servers (with 'tools')
  --keyless              Only show zero-API-key tools (with 'tools')
  --version, -v          Show version
  --help, -h             Show this help

Catalog & live browser tools: ${HUB_URL}
GitHub org: https://github.com/blixtrade
`;

export function parseArgs(argv) {
  const out = { _: [] };
  const bools = new Set(['json', 'csv', 'help', 'h', 'version', 'v', 'mcp', 'keyless']);
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const eq = a.indexOf('=');
      if (eq > 2) {
        out[a.slice(2, eq)] = a.slice(eq + 1);
      } else {
        const k = a.slice(2);
        if (bools.has(k)) out[k] = true;
        else if (i + 1 < argv.length && !argv[i + 1].startsWith('--')) out[k] = argv[++i];
        else out[k] = true;
      }
    } else if (a === '-h') out.help = true;
    else if (a === '-v') out.version = true;
    else out._.push(a);
  }
  return out;
}

export function toCsv(headers, rows) {
  const esc = (v) => {
    const text = String(v ?? '');
    return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  };
  return [headers, ...rows].map((r) => r.map(esc).join(',')).join('\r\n');
}

function padTable(headers, rows) {
  const widths = headers.map((h, i) => Math.max(h.length, ...rows.map((r) => String(r[i] ?? '').length)));
  const fmt = (r) => r.map((v, i) => String(v ?? '').padEnd(widths[i])).join('  ').trimEnd();
  return [fmt(headers), fmt(widths.map((w) => '-'.repeat(w))), ...rows.map(fmt)].join('\n');
}

export async function run(argv, { fetchImpl = globalThis.fetch, log = console.log, mcpStarter = startMcpServer } = {}) {
  const args = parseArgs(argv);
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

  if (args.version || args.v) {
    log(pkg.version);
    return { version: pkg.version };
  }
  const cmd = args._[0];
  if (!cmd || args.help || args.h || cmd === 'help') {
    log(HELP);
    return null;
  }

  if (args.json && args.csv) throw new Error('Use either --json or --csv, not both.');

  if (cmd === 'mcp') {
    await mcpStarter({ serverInfo: { name: 'blixtrade', version: pkg.version }, fetchImpl });
    return null;
  }

  if (cmd === 'tools') {
    const query = args._.slice(1).join(' ');
    const list = filterTools({ query, category: args.category, chain: args.chain, mcpOnly: Boolean(args.mcp), keylessOnly: Boolean(args.keyless) });
    if (args.json) log(JSON.stringify(list, null, 2));
    else if (args.csv) log(toCsv(
      ['TOOL', 'CATEGORY', 'MCP', 'KEY', 'DESCRIPTION'],
      list.map((t) => [t.name, t.category, t.mcp ? 'yes' : '-', t.keyRequired ? 'free-key' : 'none', t.desc])
    ));
    else if (!list.length) log('No matching tools found.');
    else {
      log(padTable(
        ['TOOL', 'CATEGORY', 'MCP', 'KEY', 'DESCRIPTION'],
        list.map((t) => [t.name, t.category, t.mcp ? 'yes' : '-', t.keyRequired ? 'free-key' : 'none', t.desc.slice(0, 72)])
      ));
      log(`\n${list.length} tools · https://github.com/blixtrade · ${HUB_URL}`);
    }
    return list;
  }

  if (cmd === 'rug') {
    const addr = args._[1];
    if (!addr) throw new Error('Usage: blixtrade rug <address> [--chain <name>] [--json]');
    const res = await checkRug(addr, { chain: args.chain, fetchImpl });
    if (args.json) log(JSON.stringify(res, null, 2));
    else {
      log(`${res.name} (${res.symbol}) [${res.chain}]  ${res.address}`);
      log(`Score: ${res.score}/100  ${res.verdict}  |  Liq: ${usd(res.liquidityUsd)}  |  MCap: ${usd(res.marketCapUsd)}`);
      if (res.flags.length) for (const f of res.flags) log(`  - ${f}`);
      else log('  - No major red flags detected');
    }
    return res;
  }

  if (cmd === 'gas') {
    const rows = await getGas({ chain: args._[1] || args.chain, fetchImpl });
    if (args.json) log(JSON.stringify(rows, null, 2));
    else if (args.csv) log(toCsv(
      ['CHAIN', 'SYMBOL', 'GWEI', 'STATUS'],
      rows.map((r) => [r.name, r.symbol, r.gwei != null ? r.gwei : '-', r.ok ? 'ok' : r.error])
    ));
    else {
      log(padTable(
        ['CHAIN', 'SYMBOL', 'GWEI', 'STATUS'],
        rows.map((r) => [r.name, r.symbol, r.gwei != null ? String(r.gwei) : '-', r.ok ? 'ok' : r.error])
      ));
    }
    return rows;
  }

  if (cmd === 'screen') {
    const query = args._.slice(1).join(' ');
    const rows = await screenTokens({
      query,
      chain: args.chain,
      minLiquidity: args['min-liq'] !== undefined ? Number(args['min-liq']) : 0,
      limit: args.limit !== undefined ? Number(args.limit) : 15,
      fetchImpl,
    });
    if (args.json) log(JSON.stringify(rows, null, 2));
    else if (args.csv) log(toCsv(
      ['SYMBOL', 'CHAIN', 'PRICE', '24H VOL', 'LIQUIDITY', 'MCAP'],
      rows.map((r) => [r.symbol, r.chain, r.priceUsd ?? '-', r.volume24hUsd ?? '-', r.liquidityUsd ?? '-', r.marketCapUsd ?? '-'])
    ));
    else if (!rows.length) log('No matching token pairs found.');
    else {
      log(padTable(
        ['SYMBOL', 'CHAIN', 'PRICE', '24H VOL', 'LIQUIDITY', 'MCAP'],
        rows.map((r) => [r.symbol, r.chain, r.priceUsd != null ? usd(r.priceUsd) : '-', usd(r.volume24hUsd), usd(r.liquidityUsd), usd(r.marketCapUsd)])
      ));
    }
    return rows;
  }

  if (cmd === 'wallet') {
    const addr = args._[1];
    if (!addr) throw new Error('Usage: blixtrade wallet <address> [--chain <name>] [--json]');
    const res = await checkWallet(addr, { chain: args.chain, fetchImpl });
    if (args.json) log(JSON.stringify(res, null, 2));
    else {
      log(`Wallet ${res.address} (${res.type})`);
      log(padTable(
        ['CHAIN', 'BALANCE', 'SYMBOL', 'STATUS'],
        res.balances.map((b) => [b.name || b.chain, b.balance != null ? String(b.balance) : '-', b.symbol, b.ok ? 'ok' : b.error])
      ));
    }
    return res;
  }

  if (cmd === 'perps') {
    const rows = await getPerps({
      symbol: args._[1],
      sortBy: args.sort || 'volume',
      limit: args.limit !== undefined ? Number(args.limit) : 15,
      fetchImpl,
    });
    if (args.json) log(JSON.stringify(rows, null, 2));
    else if (args.csv) log(toCsv(
      ['SYMBOL', 'MARK', '24H %', '24H VOL', 'OPEN INT', 'FUNDING APR'],
      rows.map((r) => [r.symbol, r.markPx ?? '-', r.change24hPct ?? '-', r.volume24hUsd ?? '-', r.openInterestUsd ?? '-', r.fundingAprPct ?? '-'])
    ));
    else if (!rows.length) log('No matching Hyperliquid markets found.');
    else {
      log(padTable(
        ['SYMBOL', 'MARK', '24H %', '24H VOL', 'OPEN INT', 'FUNDING APR'],
        rows.map((r) => [r.symbol, usd(r.markPx), r.change24hPct != null ? `${r.change24hPct}%` : '-', usd(r.volume24hUsd), usd(r.openInterestUsd), `${r.fundingAprPct}%`])
      ));
    }
    return rows;
  }

  throw new Error(`Unknown command "${cmd}". Run "blixtrade --help" for usage.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  run(process.argv.slice(2)).catch((e) => {
    console.error(`Error: ${e.message}`);
    process.exitCode = 1;
  });
}
