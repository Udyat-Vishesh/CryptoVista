interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

class TtlCache {
  private store = new Map<string, CacheEntry<any>>();

  get<T>(key: string): T | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return undefined;
    }
    return entry.data as T;
  }

  /** Returns stale data even if expired — used as a 429 fallback */
  getStale<T>(key: string): T | undefined {
    return this.store.get(key)?.data as T | undefined;
  }

  set<T>(key: string, data: T, ttlMs: number): void {
    this.store.set(key, { data, expiresAt: Date.now() + ttlMs });
  }
}

export const cache = new TtlCache();

export const TTL = {
  GLOBAL: 3 * 60 * 1000,      // 3 min  — ticker bar
  TRENDING: 10 * 60 * 1000,   // 10 min
  MARKETS: 90 * 1000,         // 90 s   — market table
  COIN: 2 * 60 * 1000,        // 2 min  — coin detail
  HISTORY_1D: 5 * 60 * 1000,  // 5 min  — intraday chart
  HISTORY: 10 * 60 * 1000,    // 10 min — longer timeframes
  SEARCH: 5 * 60 * 1000,      // 5 min
  GAINERS: 3 * 60 * 1000,     // 3 min
  OHLC: 10 * 60 * 1000,       // 10 min
} as const;
