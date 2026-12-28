// Zero-dependency stdio JSON-RPC 2.0 MCP server for Blix Trade.

import { filterTools } from './catalog.js';
import { checkRug, checkWallet, getGas, getPerps, screenTokens } from './tools.js';

export const PROTOCOL_VERSION = '2024-11-05';

export function buildMcpTools({ fetchImpl = globalThis.fetch } = {}) {
  return [
    {
      name: 'check_token_rug',
      description: 'Scan any EVM (Ethereum, Base, BNB, Arbitrum, Optimism, Polygon, Avalanche) or Solana token for rug pulls, honeypots, mint/freeze authorities, taxes, and liquidity risks. Zero API key.',
      inputSchema: {
        type: 'object',
        properties: {
          address: { type: 'string', description: 'Token contract address (0x... or Solana base58).' },
          chain: { type: 'string', description: 'Optional chain hint (ethereum, base, bnb, arbitrum, optimism, polygon, avalanche, solana).' },
        },
        required: ['address'],
      },
      handler: ({ address, chain }) => checkRug(address, { chain, fetchImpl }),
    },
    {
      name: 'get_evm_gas',
      description: 'Get live EVM gas prices (Gwei) across Ethereum, Base, BNB Chain, Arbitrum, Optimism, Polygon, and Avalanche.',
      inputSchema: {
        type: 'object',
        properties: {
          chain: { type: 'string', description: 'Optional single chain name/alias; omit for all 7 chains.' },
        },
      },
      handler: ({ chain } = {}) => getGas({ chain, fetchImpl }),
    },
    {
      name: 'screen_tokens',
      description: 'Screen trending or matching DEX token pairs across 15+ chains with liquidity filtering.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Optional token symbol, name, or address query.' },
          chain: { type: 'string', description: 'Optional chain filter (solana, base, ethereum, bsc, arbitrum, etc.).' },
          minLiquidity: { type: 'number', description: 'Minimum pool liquidity in USD.' },
          limit: { type: 'number', description: 'Max rows to return (1-50, default 15).' },
        },
      },
      handler: (args = {}) => screenTokens({ ...args, fetchImpl }),
    },
    {
      name: 'check_wallet_balance',
      description: 'Check native token balances for any EVM address across 7 chains in parallel, or SOL balance for a Solana wallet.',
      inputSchema: {
        type: 'object',
        properties: {
          address: { type: 'string', description: 'Wallet address (0x... or Solana base58).' },
          chain: { type: 'string', description: 'Optional EVM chain override.' },
        },
        required: ['address'],
      },
      handler: ({ address, chain }) => checkWallet(address, { chain, fetchImpl }),
    },
    {
      name: 'hyperliquid_perps',
      description: 'Fetch live Hyperliquid perpetual futures markets, mark prices, 24h volume, open interest, and annualized funding APR.',
      inputSchema: {
        type: 'object',
        properties: {
          symbol: { type: 'string', description: 'Optional ticker filter (e.g. BTC, ETH, SOL, HYPE).' },
          sortBy: { type: 'string', enum: ['volume', 'funding', 'oi'], description: 'Sort order (default volume).' },
          limit: { type: 'number', description: 'Max markets to return (1-100, default 15).' },
        },
      },
      handler: (args = {}) => getPerps({ ...args, fetchImpl }),
    },
    {
      name: 'list_blixtrade_tools',
      description: 'Search the catalog of 45+ free zero-dependency open-source crypto CLIs, SDKs, and MCP servers at github.com/blixtrade.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Optional search term (e.g. rug, pumpfun, wallet, gas, python, mcp).' },
          category: { type: 'string', description: 'Optional category (security, defi, perps, screener, wallet, mcp, sdk, pumpfun, analytics, alerts).' },
          mcpOnly: { type: 'boolean', description: 'Only return native MCP servers.' },
          keylessOnly: { type: 'boolean', description: 'Only return tools that require zero API keys.' },
        },
      },
      handler: async (args = {}) => filterTools(args),
    },
  ];
}

export async function handleJsonRpc(msg, { serverInfo = { name: 'blixtrade', version: '1.0.0' }, tools }) {
  if (!msg || typeof msg !== 'object' || Array.isArray(msg)) {
    return { jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Invalid Request' } };
  }
  const { id, method, params } = msg;
  if (method === 'notifications/initialized' || (id === undefined && String(method || '').startsWith('notifications/'))) {
    return null;
  }
  if (method === 'ping') return { jsonrpc: '2.0', id, result: {} };
  if (method === 'initialize') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: {} },
        serverInfo,
      },
    };
  }
  if (method === 'tools/list') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        tools: tools.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })),
      },
    };
  }
  if (method === 'tools/call') {
    const tool = tools.find((t) => t.name === params?.name);
    if (!tool) {
      return { jsonrpc: '2.0', id, error: { code: -32602, message: `Unknown tool: ${params?.name}` } };
    }
    try {
      const data = await tool.handler(params?.arguments || {});
      return {
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] },
      };
    } catch (e) {
      return {
        jsonrpc: '2.0',
        id,
        result: { isError: true, content: [{ type: 'text', text: `Error: ${e.message}` }] },
      };
    }
  }
  return { jsonrpc: '2.0', id: id ?? null, error: { code: -32601, message: `Method not found: ${method}` } };
}

export async function startMcpServer({ input = process.stdin, output = process.stdout, serverInfo, fetchImpl = globalThis.fetch } = {}) {
  const tools = buildMcpTools({ fetchImpl });
  let buf = '';
  input.setEncoding?.('utf8');
  const processLine = async (line) => {
    if (!line) return;
    let parsed;
    try {
      parsed = JSON.parse(line);
    } catch {
      output.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }) + '\n');
      return;
    }
    const reply = await handleJsonRpc(parsed, { serverInfo, tools });
    if (reply) output.write(JSON.stringify(reply) + '\n');
  };
  for await (const chunk of input) {
    buf += chunk;
    let idx;
    while ((idx = buf.indexOf('\n')) >= 0) {
      await processLine(buf.slice(0, idx).trim());
      buf = buf.slice(idx + 1);
    }
  }
  await processLine(buf.trim());
}
