/**
 * Rate-limited CoinGecko fetcher.
 * Free tier: ~30 req/min → 1 req / 2 s to stay well within limits.
 * Requests are queued and processed serially; in-flight deduplication
 * prevents duplicate concurrent calls to the same URL.
 */

import { cache } from './cache';

const COINGECKO_BASE = 'https://api.coingecko.com/api/v3';
const MIN_INTERVAL_MS = 2_000; // 30 req/min = 1 per 2 s

interface QueueItem {
  path: string;
  cacheKey: string;
  ttlMs: number;
  resolve: (data: any) => void;
  reject: (err: Error) => void;
}

const queue: QueueItem[] = [];
const inFlight = new Map<string, Promise<any>>();
let lastRequestTime = 0;
let processing = false;

async function processNext() {
  if (processing || queue.length === 0) return;
  processing = true;

  const item = queue.shift()!;
  const now = Date.now();
  const wait = Math.max(0, lastRequestTime + MIN_INTERVAL_MS - now);
  if (wait > 0) await delay(wait);

  lastRequestTime = Date.now();

  try {
    const url = `${COINGECKO_BASE}${item.path}`;
    const res = await fetch(url, { headers: { Accept: 'application/json' } });

    if (res.status === 429) {
      const stale = cache.getStale<any>(item.cacheKey);
      if (stale !== undefined) {
        item.resolve(stale);
      } else {
        // Back-off and retry once after 5 s
        await delay(5_000);
        const retry = await fetch(url, { headers: { Accept: 'application/json' } });
        if (!retry.ok) {
          item.reject(new Error(`CoinGecko error ${retry.status}: ${item.path}`));
        } else {
          const data = await retry.json();
          cache.set(item.cacheKey, data, item.ttlMs);
          item.resolve(data);
        }
      }
    } else if (!res.ok) {
      item.reject(new Error(`CoinGecko error ${res.status}: ${item.path}`));
    } else {
      const data = await res.json();
      cache.set(item.cacheKey, data, item.ttlMs);
      item.resolve(data);
    }
  } catch (err: any) {
    item.reject(err);
  } finally {
    inFlight.delete(item.cacheKey);
    processing = false;
    processNext();
  }
}

function delay(ms: number) {
  return new Promise(r => setTimeout(r, ms));
}

export function cgFetch(path: string, cacheKey: string, ttlMs: number): Promise<any> {
  // 1. Fresh cache hit → return immediately
  const fresh = cache.get<any>(cacheKey);
  if (fresh !== undefined) return Promise.resolve(fresh);

  // 2. Deduplicate: if this key is already in-flight, piggyback on it
  if (inFlight.has(cacheKey)) return inFlight.get(cacheKey)!;

  // 3. Queue the request
  const promise = new Promise<any>((resolve, reject) => {
    queue.push({ path, cacheKey, ttlMs, resolve, reject });
    processNext();
  });

  inFlight.set(cacheKey, promise);
  return promise;
}

export function qs(params: Record<string, any>): string {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null) p.set(k, String(v));
  }
  const str = p.toString();
  return str ? `?${str}` : '';
}
