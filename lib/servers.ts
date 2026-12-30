// Everything the server list sends is hostile until parseServers has checked it.

export interface Server {
  id: string;
  name: string;
  mode: string;
  language: string;
  players: number;
  maxPlayers: number;
  address: string;
}

export interface Filters {
  query: string;
  mode: string; // '' means any
  language: string; // '' means any
  hideEmpty: boolean;
}

export interface ListState {
  status: 'loading' | 'ready' | 'stale' | 'failed';
  servers: Server[];
  updatedAt: number | null;
}

const MAX_SERVERS = 1000;
const MAX_PLAYERS = 1024;
const MAX_BODY = 2_000_000;
const TIMEOUT_MS = 10_000;

// Line breaks and text-direction marks could scramble the rows around a name.
const UNSAFE_TEXT = /[\p{Cc}\p{Zl}\p{Zp}\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/u;
// Something to see: not only spaces, joiners or the blank Hangul letters.
const VISIBLE = /[^\p{Z}\p{C}\p{M}\p{Default_Ignorable_Code_Point}]/u;
const ADDRESS = /^[A-Za-z0-9.\-\[\]:]+:(\d{1,5})$/;

function isText(value: unknown, max: number): value is string {
  return typeof value === 'string' && VISIBLE.test(value) && value.length <= max && !UNSAFE_TEXT.test(value);
}

function isCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= MAX_PLAYERS;
}

function isAddress(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > 262) return false;
  const port = Number(ADDRESS.exec(value)?.[1] ?? 0);
  return port >= 1 && port <= 65535;
}

function parseServer(entry: unknown): Server | null {
  if (typeof entry !== 'object' || entry === null) return null;
  const { id, name, mode, language, players, maxPlayers, address } = entry as Record<string, unknown>;
  if (!isText(id, 64) || !isText(name, 80) || !isText(mode, 24)) return null;
  if (typeof language !== 'string' || !/^[a-z]{2}$/.test(language)) return null;
  if (!isCount(players) || !isCount(maxPlayers) || players > maxPlayers) return null;
  if (!isAddress(address)) return null;
  return { id, name, mode, language, players, maxPlayers, address };
}

/** Null means the reply was not in the agreed shape at all. */
export function parseServers(body: unknown): Server[] | null {
  const list = (body as { servers?: unknown } | null)?.servers;
  if (!Array.isArray(list)) return null;
  const byId = new Map<string, Server>();
  for (const entry of list.slice(0, MAX_SERVERS)) {
    const server = parseServer(entry);
    if (server && !byId.has(server.id)) byId.set(server.id, server);
  }
  return [...byId.values()];
}

export function sortServers(servers: Server[]): Server[] {
  return [...servers].sort((a, b) => b.players - a.players || a.name.localeCompare(b.name, 'en'));
}

export function filterServers(servers: Server[], filters: Filters): Server[] {
  const query = filters.query.trim().toLowerCase();
  return servers.filter(server =>
    server.name.toLowerCase().includes(query)
    && (filters.mode === '' || server.mode === filters.mode)
    && (filters.language === '' || server.language === filters.language)
    && (!filters.hideEmpty || server.players > 0));
}

/** The chosen value stays in the list even when no server has it any more, so the filter does not reset itself. */
export function choices(servers: Server[], key: 'mode' | 'language', chosen: string): string[] {
  const values = new Set(servers.map(server => server[key]));
  if (chosen !== '') values.add(chosen);
  return [...values].sort((a, b) => a.localeCompare(b, 'en'));
}

export function totals(servers: Server[]): { players: number; servers: number } {
  return { players: servers.reduce((sum, server) => sum + server.players, 0), servers: servers.length };
}

/** A null result is a failed request. */
export function applyResult(state: ListState, result: Server[] | null, now: number): ListState {
  if (result) return { status: 'ready', servers: result, updatedAt: now };
  return { ...state, status: state.updatedAt === null ? 'failed' : 'stale' };
}

export async function fetchServers(fetcher: typeof fetch = fetch): Promise<Server[] | null> {
  try {
    const reply = await fetcher('/api/servers', { credentials: 'omit', signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!reply.ok) return null;
    const body = await reply.text();
    return body.length > MAX_BODY ? null : parseServers(JSON.parse(body));
  } catch {
    return null;
  }
}

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function totalsText(sum: { players: number; servers: number }): string {
  return `${count(sum.players, 'player')} on ${count(sum.servers, 'server')}`;
}

export function ageText(ms: number): string {
  const minutes = Math.floor(ms / 60_000);
  return `Last updated ${minutes < 1 ? 'less than a minute' : count(minutes, 'minute')} ago`;
}
