export declare const ORG: string;
export declare const HUB_URL: string;
export declare const SOLANA_RPC: string;
export declare const PROTOCOL_VERSION: string;

export interface ToolEntry {
  name: string;
  category: string;
  chains: string[];
  mcp: boolean;
  keyRequired: boolean;
  desc: string;
  repoUrl?: string;
  docsUrl?: string;
}

export declare const TOOLS: ToolEntry[];
export declare function filterTools(opts?: {
  query?: string;
  category?: string;
  chain?: string;
  mcpOnly?: boolean;
  keylessOnly?: boolean;
}): ToolEntry[];

export declare function resolveEvmChain(input?: string): { key: string; aliases: string[]; id: number; name: string; symbol: string; rpc: string; dexId: string } | null;
export declare function detectAddressType(address: string): 'evm' | 'solana' | 'unknown';
export declare function checkRug(address: string, opts?: { chain?: string; fetchImpl?: typeof fetch }): Promise<Record<string, unknown>>;
export declare function getGas(opts?: { chain?: string; fetchImpl?: typeof fetch }): Promise<Array<Record<string, unknown>>>;
export declare function screenTokens(opts?: { query?: string; chain?: string; minLiquidity?: number; limit?: number; fetchImpl?: typeof fetch }): Promise<Array<Record<string, unknown>>>;
export declare function checkWallet(address: string, opts?: { chain?: string; fetchImpl?: typeof fetch }): Promise<Record<string, unknown>>;
export declare function getPerps(opts?: { symbol?: string; sortBy?: 'volume' | 'funding' | 'oi'; limit?: number; fetchImpl?: typeof fetch }): Promise<Array<Record<string, unknown>>>;
export declare function buildMcpTools(opts?: { fetchImpl?: typeof fetch }): Array<{ name: string; description: string; inputSchema: Record<string, unknown>; handler: (args?: Record<string, unknown>) => Promise<unknown> }>;
export declare function handleJsonRpc(msg: unknown, opts: { serverInfo?: { name: string; version: string }; tools: ReturnType<typeof buildMcpTools> }): Promise<Record<string, unknown> | null>;
export declare function startMcpServer(opts?: { input?: NodeJS.ReadableStream; output?: NodeJS.WritableStream; serverInfo?: { name: string; version: string }; fetchImpl?: typeof fetch }): Promise<void>;
