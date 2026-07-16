import React, { useState } from 'react';
import { useGetCoinsMarkets, useSearchCoins } from '@workspace/api-client-react';
import { useCurrency } from '@/contexts/CurrencyContext';
import { formatCurrency, formatPercentage, formatNumber, cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Search, Plus, X, ArrowRightLeft, TrendingUp, TrendingDown } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, ReferenceLine } from 'recharts';

function CoinSelector({ onSelect, excludeIds }: { onSelect: (id: string) => void, excludeIds: string[] }) {
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  
  const { data: results, isLoading } = useSearchCoins(
    { q: search },
    { query: { enabled: search.length > 1 } }
  );

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-full h-24 border-dashed bg-muted/10 hover:bg-muted/30 flex flex-col items-center justify-center gap-2">
          <Plus className="w-6 h-6 text-muted-foreground" />
          <span className="text-muted-foreground font-medium">Add Coin to Compare</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="p-0 w-[300px]" align="start">
        <div className="p-3 border-b">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search coin..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9"
              autoFocus
            />
          </div>
        </div>
        <div className="max-h-[300px] overflow-y-auto">
          {isLoading ? (
            <div className="p-4 text-center text-sm text-muted-foreground">Searching...</div>
          ) : results ? (
            results.filter(c => !excludeIds.includes(c.id)).map(coin => (
              <button
                key={coin.id}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted text-left border-b last:border-0 transition-colors"
                onClick={() => {
                  onSelect(coin.id);
                  setIsOpen(false);
                  setSearch('');
                }}
              >
                <img src={coin.thumb} alt={coin.name} className="w-6 h-6 rounded-full" />
                <span className="font-medium text-sm">{coin.name}</span>
                <span className="text-xs text-muted-foreground uppercase">{coin.symbol}</span>
              </button>
            ))
          ) : (
            <div className="p-4 text-center text-sm text-muted-foreground">
              Type to search for a coin
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default function Compare() {
  const { currency } = useCurrency();
  const [selectedIds, setSelectedIds] = useState<string[]>(['bitcoin', 'ethereum']);

  const { data: markets, isLoading } = useGetCoinsMarkets(
    { vs_currency: currency.toLowerCase() },
    { query: { enabled: selectedIds.length > 0 } }
  );

  const selectedCoins = selectedIds
    .map(id => markets?.find(m => m.id === id))
    .filter(Boolean) as NonNullable<typeof markets>[0][];

  const handleRemove = (id: string) => {
    setSelectedIds(prev => prev.filter(i => i !== id));
  };

  const handleAdd = (id: string) => {
    if (selectedIds.length < 4) {
      setSelectedIds(prev => [...prev, id]);
    }
  };

  // Prepare chart data
  const marketCapData = selectedCoins.map(c => ({
    name: c.symbol.toUpperCase(),
    value: c.market_cap || 0,
    fill: c.id === 'bitcoin' ? '#F7931A' : c.id === 'ethereum' ? '#627EEA' : 'hsl(var(--primary))'
  }));

  const performanceData = selectedCoins.map(c => ({
    name: c.symbol.toUpperCase(),
    '24h': c.price_change_percentage_24h || 0,
    '7d': c.price_change_percentage_7d_in_currency || 0,
    '30d': c.price_change_percentage_30d_in_currency || 0,
  }));

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <ArrowRightLeft className="w-8 h-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Compare Assets</h1>
          <p className="text-muted-foreground">Side-by-side comparison of fundamentals and performance.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {selectedCoins.map(coin => (
          <Card key={coin.id} className="relative overflow-hidden group bg-card/50 backdrop-blur-sm">
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 hover:bg-destructive hover:text-destructive-foreground"
              onClick={() => handleRemove(coin.id)}
            >
              <X className="w-3 h-3" />
            </Button>
            <CardContent className="p-6 text-center flex flex-col items-center">
              <img src={coin.image} alt={coin.name} className="w-16 h-16 rounded-full mb-4 bg-muted p-1" />
              <h3 className="font-bold text-lg">{coin.name}</h3>
              <Badge variant="secondary" className="uppercase mt-1 mb-4">{coin.symbol}</Badge>
              <div className="font-mono text-2xl font-bold mb-1">{formatCurrency(coin.current_price)}</div>
              <div className={cn(
                "text-sm font-medium font-mono flex items-center",
                (coin.price_change_percentage_24h || 0) >= 0 ? "text-success" : "text-destructive"
              )}>
                {(coin.price_change_percentage_24h || 0) >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                {formatPercentage(coin.price_change_percentage_24h)}
              </div>
            </CardContent>
          </Card>
        ))}
        
        {selectedIds.length < 4 && (
          <div className="flex items-center justify-center h-full min-h-[220px]">
            <CoinSelector onSelect={handleAdd} excludeIds={selectedIds} />
          </div>
        )}
      </div>

      {selectedCoins.length > 0 && (
        <div className="space-y-8">
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/20">
                    <th className="p-4 text-left font-medium text-muted-foreground w-48">Metric</th>
                    {selectedCoins.map(coin => (
                      <th key={coin.id} className="p-4 text-center font-semibold text-foreground min-w-[150px]">
                        <div className="flex items-center justify-center gap-2">
                          <img src={coin.image} alt={coin.name} className="w-5 h-5 rounded-full" />
                          {coin.symbol.toUpperCase()}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  <tr className="hover:bg-muted/10 transition-colors">
                    <td className="p-4 font-medium text-muted-foreground">Market Cap</td>
                    {selectedCoins.map(coin => (
                      <td key={coin.id} className="p-4 text-center font-mono font-medium">
                        {formatCurrency(coin.market_cap, true)}
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-muted/10 transition-colors">
                    <td className="p-4 font-medium text-muted-foreground">Volume (24h)</td>
                    {selectedCoins.map(coin => (
                      <td key={coin.id} className="p-4 text-center font-mono">
                        {formatCurrency(coin.total_volume, true)}
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-muted/10 transition-colors">
                    <td className="p-4 font-medium text-muted-foreground">Circulating Supply</td>
                    {selectedCoins.map(coin => (
                      <td key={coin.id} className="p-4 text-center font-mono text-muted-foreground">
                        {formatNumber(coin.circulating_supply, true)}
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-muted/10 transition-colors">
                    <td className="p-4 font-medium text-muted-foreground">All Time High</td>
                    {selectedCoins.map(coin => (
                      <td key={coin.id} className="p-4 text-center font-mono">
                        <div>{formatCurrency(coin.ath)}</div>
                        <div className="text-xs text-destructive mt-1">{formatPercentage(coin.ath_change_percentage)}</div>
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-muted/10 transition-colors bg-muted/5">
                    <td className="p-4 font-bold">1h Performance</td>
                    {selectedCoins.map(coin => {
                      const val = coin.price_change_percentage_1h_in_currency || 0;
                      return (
                        <td key={coin.id} className={cn("p-4 text-center font-mono font-medium", val >= 0 ? "text-success" : "text-destructive")}>
                          {formatPercentage(val)}
                        </td>
                      )
                    })}
                  </tr>
                  <tr className="hover:bg-muted/10 transition-colors bg-muted/5">
                    <td className="p-4 font-bold">24h Performance</td>
                    {selectedCoins.map(coin => {
                      const val = coin.price_change_percentage_24h || 0;
                      return (
                        <td key={coin.id} className={cn("p-4 text-center font-mono font-medium", val >= 0 ? "text-success" : "text-destructive")}>
                          {formatPercentage(val)}
                        </td>
                      )
                    })}
                  </tr>
                  <tr className="hover:bg-muted/10 transition-colors bg-muted/5">
                    <td className="p-4 font-bold">7d Performance</td>
                    {selectedCoins.map(coin => {
                      const val = coin.price_change_percentage_7d_in_currency || 0;
                      return (
                        <td key={coin.id} className={cn("p-4 text-center font-mono font-medium", val >= 0 ? "text-success" : "text-destructive")}>
                          {formatPercentage(val)}
                        </td>
                      )
                    })}
                  </tr>
                  <tr className="hover:bg-muted/10 transition-colors bg-muted/5">
                    <td className="p-4 font-bold">30d Performance</td>
                    {selectedCoins.map(coin => {
                      const val = coin.price_change_percentage_30d_in_currency || 0;
                      return (
                        <td key={coin.id} className={cn("p-4 text-center font-mono font-medium", val >= 0 ? "text-success" : "text-destructive")}>
                          {formatPercentage(val)}
                        </td>
                      )
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Market Cap Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={marketCapData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} />
                      <YAxis hide />
                      <Tooltip 
                        formatter={(val: number) => formatCurrency(val, true)}
                        cursor={{fill: 'hsl(var(--muted))', opacity: 0.2}}
                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                      />
                      <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                        {marketCapData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={performanceData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                      <ReferenceLine y={0} stroke="hsl(var(--border))" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} />
                      <YAxis 
                        tickFormatter={val => `${val}%`} 
                        axisLine={false} 
                        tickLine={false}
                        tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}}
                      />
                      <Tooltip 
                        formatter={(val: number) => formatPercentage(val)}
                        cursor={{fill: 'hsl(var(--muted))', opacity: 0.2}}
                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                      />
                      <Bar dataKey="7d" name="7 Days" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
                      <Bar dataKey="30d" name="30 Days" fill="hsl(var(--secondary))" radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
