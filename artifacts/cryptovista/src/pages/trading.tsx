import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link } from 'wouter';
import { useGetCoinsMarkets } from '@workspace/api-client-react';
import { useCurrency } from '@/contexts/CurrencyContext';
import { formatCurrency, formatNumber, formatPercentage, cn } from '@/lib/utils';
import { usePaperTrading } from '@/hooks/usePaperTrading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import {
  TrendingUp, TrendingDown, Search, RefreshCw, AlertTriangle,
  ChevronDown, ArrowUpRight, ArrowDownRight, Clock, Wallet,
  RotateCcw, X
} from 'lucide-react';
import { format } from 'date-fns';

/* ─────────────────────────────────────────────
   Coin selector dropdown
───────────────────────────────────────────── */
interface CoinOption {
  id: string;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number | null;
}

function CoinSelector({
  coins,
  selected,
  onSelect,
}: {
  coins: CoinOption[];
  selected: CoinOption | null;
  onSelect: (c: CoinOption) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const filtered = useMemo(
    () =>
      query.trim()
        ? coins.filter(
            c =>
              c.name.toLowerCase().includes(query.toLowerCase()) ||
              c.symbol.toLowerCase().includes(query.toLowerCase())
          )
        : coins,
    [coins, query]
  );

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-colors text-left"
      >
        {selected ? (
          <>
            <img src={selected.image} alt={selected.name} className="w-6 h-6 rounded-full" />
            <div className="flex-1 min-w-0">
              <span className="font-semibold text-sm">{selected.name}</span>
              <span className="text-xs text-muted-foreground ml-2 uppercase">{selected.symbol}</span>
            </div>
            <span className="font-mono text-sm font-medium">
              ${selected.current_price.toLocaleString('en-US', { maximumFractionDigits: selected.current_price < 1 ? 6 : 2 })}
            </span>
          </>
        ) : (
          <span className="text-muted-foreground text-sm flex-1">Select a coin…</span>
        )}
        <ChevronDown className={cn('w-4 h-4 text-muted-foreground transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <div className="absolute top-full mt-1 w-full bg-card border border-border rounded-lg shadow-2xl z-50 overflow-hidden">
          <div className="p-2 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                autoFocus
                placeholder="Search coins…"
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="pl-9 h-9 bg-muted/30"
              />
              {query && (
                <X className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground cursor-pointer" onClick={() => setQuery('')} />
              )}
            </div>
          </div>
          <ul className="max-h-72 overflow-y-auto">
            {filtered.length === 0 ? (
              <li className="px-4 py-6 text-center text-sm text-muted-foreground">No coins found</li>
            ) : (
              filtered.map(coin => (
                <li key={coin.id}>
                  <button
                    type="button"
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-muted/50 transition-colors"
                    onClick={() => { onSelect(coin); setOpen(false); setQuery(''); }}
                  >
                    <img src={coin.image} alt={coin.name} className="w-6 h-6 rounded-full flex-shrink-0" />
                    <div className="flex-1 min-w-0 text-left">
                      <span className="font-medium text-sm">{coin.name}</span>
                      <span className="text-xs text-muted-foreground ml-2 uppercase">{coin.symbol}</span>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="font-mono text-sm">
                        ${coin.current_price.toLocaleString('en-US', { maximumFractionDigits: coin.current_price < 1 ? 6 : 2 })}
                      </div>
                      <div className={cn('text-xs font-mono', (coin.price_change_percentage_24h ?? 0) >= 0 ? 'text-green-500' : 'text-red-500')}>
                        {formatPercentage(coin.price_change_percentage_24h)}
                      </div>
                    </div>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main page
───────────────────────────────────────────── */
export default function Trading() {
  const { currency } = useCurrency();
  const { balance, positions, trades, buy, sell, reset } = usePaperTrading();

  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const [selectedCoin, setSelectedCoin] = useState<CoinOption | null>(null);
  const [usdInput, setUsdInput] = useState('');
  const [qtyInput, setQtyInput] = useState('');
  const [sellQtyInput, setSellQtyInput] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  // Fetch live prices — refresh every 30s
  const { data: markets, isLoading: loadingMarkets, dataUpdatedAt } = useGetCoinsMarkets(
    { vs_currency: 'usd', page: 1, per_page: 100, sparkline: false },
    { query: { refetchInterval: 30_000, refetchOnWindowFocus: true } }
  );

  const coinOptions: CoinOption[] = useMemo(
    () =>
      (markets ?? []).map(m => ({
        id: m.id,
        name: m.name,
        symbol: m.symbol,
        image: m.image,
        current_price: m.current_price ?? 0,
        price_change_percentage_24h: m.price_change_percentage_24h ?? null,
      })),
    [markets]
  );

  // Keep selected coin price up to date
  const liveSelected = selectedCoin
    ? coinOptions.find(c => c.id === selectedCoin.id) ?? selectedCoin
    : null;

  // Sync usd ↔ qty when price changes
  const handleUsdChange = (val: string) => {
    setUsdInput(val);
    if (liveSelected && liveSelected.current_price > 0 && val !== '') {
      const usd = parseFloat(val);
      setQtyInput(isNaN(usd) ? '' : (usd / liveSelected.current_price).toPrecision(6));
    } else {
      setQtyInput('');
    }
  };

  const handleQtyChange = (val: string) => {
    setQtyInput(val);
    if (liveSelected && liveSelected.current_price > 0 && val !== '') {
      const qty = parseFloat(val);
      setUsdInput(isNaN(qty) ? '' : (qty * liveSelected.current_price).toFixed(2));
    } else {
      setUsdInput('');
    }
  };

  // Quick-fill percentages for buy
  const quickFill = (pct: number) => {
    const usd = ((balance * pct) / 100).toFixed(2);
    handleUsdChange(usd);
  };

  const handleBuy = () => {
    if (!liveSelected) return;
    const usd = parseFloat(usdInput);
    if (isNaN(usd) || usd <= 0) { toast.error('Enter a valid USD amount'); return; }
    if (usd > balance) { toast.error('Insufficient balance'); return; }
    const result = buy(
      liveSelected.id,
      liveSelected.name,
      liveSelected.symbol,
      liveSelected.image,
      usd,
      liveSelected.current_price
    );
    if (result.ok) {
      const qty = usd / liveSelected.current_price;
      toast.success(`Bought ${qty.toPrecision(4)} ${liveSelected.symbol.toUpperCase()} for $${usd.toLocaleString()}`);
      setUsdInput('');
      setQtyInput('');
    } else {
      toast.error(result.error ?? 'Trade failed');
    }
  };

  const handleSell = () => {
    if (!liveSelected) return;
    const pos = positions[liveSelected.id];
    if (!pos) { toast.error('You have no position in this coin'); return; }
    const qty = parseFloat(sellQtyInput);
    if (isNaN(qty) || qty <= 0) { toast.error('Enter a valid quantity'); return; }
    if (qty > pos.quantity) { toast.error('Quantity exceeds your holdings'); return; }
    const proceeds = qty * liveSelected.current_price;
    const result = sell(liveSelected.id, qty, liveSelected.current_price);
    if (result.ok) {
      toast.success(`Sold ${qty.toPrecision(4)} ${liveSelected.symbol.toUpperCase()} for $${proceeds.toLocaleString('en-US', { maximumFractionDigits: 2 })}`);
      setSellQtyInput('');
    } else {
      toast.error(result.error ?? 'Trade failed');
    }
  };

  // Portfolio stats
  const positionList = Object.values(positions);
  const totalPositionValue = positionList.reduce((sum, pos) => {
    const live = coinOptions.find(c => c.id === pos.coin_id);
    return sum + pos.quantity * (live?.current_price ?? pos.avg_buy_price);
  }, 0);
  const totalInvested = positionList.reduce((s, p) => s + p.total_invested, 0);
  const totalPnl = totalPositionValue - totalInvested;
  const totalPnlPct = totalInvested > 0 ? (totalPnl / totalInvested) * 100 : 0;
  const totalPortfolioValue = balance + totalPositionValue;

  const lastUpdated = dataUpdatedAt ? format(new Date(dataUpdatedAt), 'HH:mm:ss') : '—';

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-3xl font-bold tracking-tight">Paper Trading</h1>
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 text-xs">SIMULATED</Badge>
          </div>
          <p className="text-muted-foreground">Practice trading with $10,000 virtual money. Zero risk, real market prices.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Prices updated at {lastUpdated}</span>
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card className="bg-card">
          <CardContent className="pt-5 pb-4">
            <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1"><Wallet className="w-3.5 h-3.5" /> Cash Balance</div>
            <div className="text-2xl font-mono font-bold">${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
          </CardContent>
        </Card>
        <Card className="bg-card">
          <CardContent className="pt-5 pb-4">
            <div className="text-xs text-muted-foreground mb-1">Holdings Value</div>
            <div className="text-2xl font-mono font-bold">${totalPositionValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
          </CardContent>
        </Card>
        <Card className="bg-card">
          <CardContent className="pt-5 pb-4">
            <div className="text-xs text-muted-foreground mb-1">Total Portfolio</div>
            <div className="text-2xl font-mono font-bold">${totalPortfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
          </CardContent>
        </Card>
        <Card className={cn('bg-card border', totalPnl >= 0 ? 'border-green-500/30' : 'border-red-500/30')}>
          <CardContent className="pt-5 pb-4">
            <div className="text-xs text-muted-foreground mb-1">Unrealized P&amp;L</div>
            <div className={cn('text-2xl font-mono font-bold', totalPnl >= 0 ? 'text-green-500' : 'text-red-500')}>
              {totalPnl >= 0 ? '+' : ''}${Math.abs(totalPnl).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className={cn('text-xs font-mono', totalPnl >= 0 ? 'text-green-500' : 'text-red-500')}>
              {totalPnlPct >= 0 ? '+' : ''}{totalPnlPct.toFixed(2)}%
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* ── Trade Panel ── */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Place Order</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Buy / Sell toggle */}
              <div className="flex rounded-lg overflow-hidden border border-border">
                <button
                  type="button"
                  onClick={() => setSide('buy')}
                  className={cn(
                    'flex-1 py-2.5 text-sm font-semibold transition-colors',
                    side === 'buy' ? 'bg-green-500 text-white' : 'hover:bg-muted/50 text-muted-foreground'
                  )}
                >
                  Buy
                </button>
                <button
                  type="button"
                  onClick={() => setSide('sell')}
                  className={cn(
                    'flex-1 py-2.5 text-sm font-semibold transition-colors',
                    side === 'sell' ? 'bg-red-500 text-white' : 'hover:bg-muted/50 text-muted-foreground'
                  )}
                >
                  Sell
                </button>
              </div>

              {/* Coin selector */}
              {loadingMarkets ? (
                <Skeleton className="h-12 w-full" />
              ) : (
                <CoinSelector
                  coins={coinOptions}
                  selected={liveSelected}
                  onSelect={c => { setSelectedCoin(c); setUsdInput(''); setQtyInput(''); setSellQtyInput(''); }}
                />
              )}

              {/* BUY form */}
              {side === 'buy' && (
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">Amount (USD)</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">$</span>
                      <Input
                        type="number"
                        min="0"
                        placeholder="0.00"
                        value={usdInput}
                        onChange={e => handleUsdChange(e.target.value)}
                        className="pl-7 font-mono"
                      />
                    </div>
                  </div>

                  {/* Quick pct buttons */}
                  <div className="flex gap-2">
                    {[25, 50, 75, 100].map(pct => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => quickFill(pct)}
                        className="flex-1 text-xs py-1.5 rounded border border-border hover:bg-muted/50 transition-colors text-muted-foreground hover:text-foreground"
                      >
                        {pct}%
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">
                      Quantity {liveSelected ? `(${liveSelected.symbol.toUpperCase()})` : ''}
                    </label>
                    <Input
                      type="number"
                      min="0"
                      placeholder="0.000000"
                      value={qtyInput}
                      onChange={e => handleQtyChange(e.target.value)}
                      className="font-mono"
                    />
                  </div>

                  {liveSelected && usdInput && (
                    <div className="bg-muted/30 rounded-lg p-3 space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Price</span>
                        <span className="font-mono">${liveSelected.current_price.toLocaleString('en-US', { maximumFractionDigits: liveSelected.current_price < 1 ? 6 : 2 })}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">You'll receive</span>
                        <span className="font-mono font-medium">{qtyInput || '—'} {liveSelected.symbol.toUpperCase()}</span>
                      </div>
                      <div className="flex justify-between border-t border-border pt-1 mt-1">
                        <span className="text-muted-foreground">Balance after</span>
                        <span className={cn('font-mono', (balance - parseFloat(usdInput || '0')) < 0 ? 'text-red-500' : '')}>
                          ${(balance - parseFloat(usdInput || '0')).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </div>
                  )}

                  <Button
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold"
                    disabled={!liveSelected || !usdInput || parseFloat(usdInput) <= 0 || parseFloat(usdInput) > balance}
                    onClick={handleBuy}
                  >
                    Buy {liveSelected?.symbol.toUpperCase() ?? 'Coin'}
                  </Button>

                  {liveSelected && parseFloat(usdInput || '0') > balance && (
                    <p className="text-xs text-red-500 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> Insufficient balance
                    </p>
                  )}
                </div>
              )}

              {/* SELL form */}
              {side === 'sell' && (
                <div className="space-y-3">
                  {liveSelected && positions[liveSelected.id] ? (
                    <>
                      <div className="bg-muted/30 rounded-lg p-3 text-xs space-y-1">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Holdings</span>
                          <span className="font-mono font-medium">{positions[liveSelected.id].quantity.toPrecision(6)} {liveSelected.symbol.toUpperCase()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Avg buy price</span>
                          <span className="font-mono">${positions[liveSelected.id].avg_buy_price.toLocaleString('en-US', { maximumFractionDigits: liveSelected.current_price < 1 ? 6 : 2 })}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Current price</span>
                          <span className="font-mono">${liveSelected.current_price.toLocaleString('en-US', { maximumFractionDigits: liveSelected.current_price < 1 ? 6 : 2 })}</span>
                        </div>
                      </div>

                      <div>
                        <label className="text-xs text-muted-foreground mb-1.5 block">
                          Quantity to sell ({liveSelected.symbol.toUpperCase()})
                        </label>
                        <Input
                          type="number"
                          min="0"
                          max={positions[liveSelected.id].quantity}
                          placeholder="0.000000"
                          value={sellQtyInput}
                          onChange={e => setSellQtyInput(e.target.value)}
                          className="font-mono"
                        />
                      </div>

                      {/* Quick sell pcts */}
                      <div className="flex gap-2">
                        {[25, 50, 75, 100].map(pct => (
                          <button
                            key={pct}
                            type="button"
                            onClick={() => setSellQtyInput(((positions[liveSelected.id].quantity * pct) / 100).toPrecision(6))}
                            className="flex-1 text-xs py-1.5 rounded border border-border hover:bg-muted/50 transition-colors text-muted-foreground hover:text-foreground"
                          >
                            {pct}%
                          </button>
                        ))}
                      </div>

                      {sellQtyInput && !isNaN(parseFloat(sellQtyInput)) && (
                        <div className="bg-muted/30 rounded-lg p-3 space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Proceeds</span>
                            <span className="font-mono font-medium">
                              ${(parseFloat(sellQtyInput) * liveSelected.current_price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">P&L on this sale</span>
                            {(() => {
                              const pnl = parseFloat(sellQtyInput) * (liveSelected.current_price - positions[liveSelected.id].avg_buy_price);
                              return (
                                <span className={cn('font-mono', pnl >= 0 ? 'text-green-500' : 'text-red-500')}>
                                  {pnl >= 0 ? '+' : ''}${pnl.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </span>
                              );
                            })()}
                          </div>
                        </div>
                      )}

                      <Button
                        className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold"
                        disabled={
                          !sellQtyInput ||
                          parseFloat(sellQtyInput) <= 0 ||
                          parseFloat(sellQtyInput) > positions[liveSelected.id].quantity
                        }
                        onClick={handleSell}
                      >
                        Sell {liveSelected.symbol.toUpperCase()}
                      </Button>
                    </>
                  ) : (
                    <div className="py-6 text-center text-sm text-muted-foreground">
                      {liveSelected
                        ? `You have no ${liveSelected.symbol.toUpperCase()} position to sell.`
                        : 'Select a coin to sell.'}
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Reset account */}
          <Card className="border-dashed border-muted-foreground/30">
            <CardContent className="pt-4 pb-4">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="w-full flex items-center justify-center gap-2 text-xs text-muted-foreground hover:text-destructive transition-colors py-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset account to $10,000
                </button>
              ) : (
                <div className="text-center space-y-3">
                  <p className="text-xs text-muted-foreground">This will wipe all trades and positions. Are you sure?</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="destructive" className="flex-1" onClick={() => { reset(); setConfirmReset(false); toast.success('Account reset to $10,000'); }}>
                      Reset
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1" onClick={() => setConfirmReset(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* ── Right panel: Positions + History ── */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="positions">
            <TabsList className="mb-4">
              <TabsTrigger value="positions">
                Positions
                {positionList.length > 0 && (
                  <Badge variant="secondary" className="ml-2 text-xs h-5 px-1.5">{positionList.length}</Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="history">
                Trade History
                {trades.length > 0 && (
                  <Badge variant="secondary" className="ml-2 text-xs h-5 px-1.5">{trades.length}</Badge>
                )}
              </TabsTrigger>
            </TabsList>

            {/* Positions */}
            <TabsContent value="positions">
              {positionList.length === 0 ? (
                <Card>
                  <CardContent className="py-16 text-center">
                    <TrendingUp className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground font-medium mb-1">No open positions</p>
                    <p className="text-sm text-muted-foreground">Use the order form to buy your first coin.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-3">
                  {positionList.map(pos => {
                    const live = coinOptions.find(c => c.id === pos.coin_id);
                    const currentPrice = live?.current_price ?? pos.avg_buy_price;
                    const currentValue = pos.quantity * currentPrice;
                    const pnl = currentValue - pos.total_invested;
                    const pnlPct = (pnl / pos.total_invested) * 100;
                    const isUp = pnl >= 0;

                    return (
                      <Card key={pos.coin_id} className="hover:border-primary/30 transition-colors">
                        <CardContent className="py-4">
                          <div className="flex flex-wrap items-center gap-4">
                            <div className="flex items-center gap-3 flex-1 min-w-0">
                              <img src={pos.coin_image} alt={pos.coin_name} className="w-10 h-10 rounded-full flex-shrink-0" />
                              <div className="min-w-0">
                                <Link href={`/coins/${pos.coin_id}`} className="font-semibold hover:text-primary transition-colors block truncate">
                                  {pos.coin_name}
                                </Link>
                                <div className="text-xs text-muted-foreground uppercase">{pos.coin_symbol}</div>
                              </div>
                            </div>

                            <div className="text-right hidden sm:block">
                              <div className="text-xs text-muted-foreground mb-0.5">Holdings</div>
                              <div className="font-mono text-sm font-medium">{pos.quantity.toPrecision(5)}</div>
                              <div className="font-mono text-xs text-muted-foreground">{pos.coin_symbol.toUpperCase()}</div>
                            </div>

                            <div className="text-right hidden sm:block">
                              <div className="text-xs text-muted-foreground mb-0.5">Avg Price</div>
                              <div className="font-mono text-sm">${pos.avg_buy_price.toLocaleString('en-US', { maximumFractionDigits: pos.avg_buy_price < 1 ? 6 : 2 })}</div>
                            </div>

                            <div className="text-right hidden md:block">
                              <div className="text-xs text-muted-foreground mb-0.5">Current Price</div>
                              <div className="font-mono text-sm">${currentPrice.toLocaleString('en-US', { maximumFractionDigits: currentPrice < 1 ? 6 : 2 })}</div>
                            </div>

                            <div className="text-right">
                              <div className="text-xs text-muted-foreground mb-0.5">Value</div>
                              <div className="font-mono text-sm font-medium">${currentValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                              <div className={cn('text-xs font-mono flex items-center justify-end gap-0.5', isUp ? 'text-green-500' : 'text-red-500')}>
                                {isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                {isUp ? '+' : ''}${Math.abs(pnl).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                &nbsp;({isUp ? '+' : ''}{pnlPct.toFixed(2)}%)
                              </div>
                            </div>

                            <Button
                              size="sm"
                              variant="outline"
                              className="text-red-500 border-red-500/30 hover:bg-red-500/10 hover:text-red-500 flex-shrink-0"
                              onClick={() => {
                                setSelectedCoin(live ?? { id: pos.coin_id, name: pos.coin_name, symbol: pos.coin_symbol, image: pos.coin_image, current_price: currentPrice, price_change_percentage_24h: null });
                                setSide('sell');
                                setSellQtyInput(pos.quantity.toPrecision(6));
                              }}
                            >
                              Sell
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </TabsContent>

            {/* History */}
            <TabsContent value="history">
              {trades.length === 0 ? (
                <Card>
                  <CardContent className="py-16 text-center">
                    <Clock className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground font-medium mb-1">No trades yet</p>
                    <p className="text-sm text-muted-foreground">Your trade history will appear here.</p>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <div className="divide-y divide-border">
                    {trades.map(trade => (
                      <div key={trade.id} className="flex flex-wrap items-center gap-4 px-5 py-3.5 hover:bg-muted/20 transition-colors">
                        <div className={cn(
                          'flex-shrink-0 w-16 text-center py-1 rounded text-xs font-bold uppercase',
                          trade.type === 'buy' ? 'bg-green-500/15 text-green-500' : 'bg-red-500/15 text-red-500'
                        )}>
                          {trade.type}
                        </div>

                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <img src={trade.coin_image} alt={trade.coin_name} className="w-7 h-7 rounded-full flex-shrink-0" />
                          <div>
                            <div className="font-medium text-sm">{trade.coin_name}</div>
                            <div className="text-xs text-muted-foreground uppercase">{trade.coin_symbol}</div>
                          </div>
                        </div>

                        <div className="text-right hidden sm:block">
                          <div className="text-xs text-muted-foreground">Quantity</div>
                          <div className="font-mono text-sm">{trade.quantity.toPrecision(4)} {trade.coin_symbol.toUpperCase()}</div>
                        </div>

                        <div className="text-right hidden sm:block">
                          <div className="text-xs text-muted-foreground">Price</div>
                          <div className="font-mono text-sm">${trade.price.toLocaleString('en-US', { maximumFractionDigits: trade.price < 1 ? 6 : 2 })}</div>
                        </div>

                        <div className="text-right">
                          <div className="text-xs text-muted-foreground">Total</div>
                          <div className="font-mono text-sm font-medium">${trade.total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                        </div>

                        <div className="text-right text-xs text-muted-foreground w-24 flex-shrink-0">
                          {format(new Date(trade.timestamp), 'MMM d, HH:mm')}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
