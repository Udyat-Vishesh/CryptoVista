import React from 'react';
import { Link } from 'wouter';
import { useGetWatchlist, useRemoveFromWatchlist, getGetWatchlistQueryKey, useGetCoinsMarkets } from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { useCurrency } from '@/contexts/CurrencyContext';
import { formatCurrency, formatPercentage, cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Star, TrendingUp, TrendingDown, Trash2 } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, YAxis } from 'recharts';

function SparklineChart({ data, isPositive }: { data: number[], isPositive: boolean }) {
  if (!data || data.length === 0) return <div className="w-16 h-6 bg-muted/50 rounded" />;
  
  const chartData = data.map((price, i) => ({ value: price, index: i }));
  const color = isPositive ? 'hsl(var(--success))' : 'hsl(var(--destructive))';

  return (
    <div className="w-16 h-8 opacity-60">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <YAxis domain={['dataMin', 'dataMax']} hide />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={color} 
            strokeWidth={1.5} 
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function Watchlist() {
  const { currency } = useCurrency();
  const queryClient = useQueryClient();
  
  const { data: watchlist, isLoading: isWatchlistLoading } = useGetWatchlist();
  const removeFromWatchlist = useRemoveFromWatchlist();

  // Fetch live market data for watchlisted coins
  const coinIds = watchlist?.map(w => w.coin_id).join(',') || '';
  
  const { data: markets, isLoading: isMarketsLoading } = useGetCoinsMarkets(
    { vs_currency: currency.toLowerCase(), sparkline: true },
    { query: { enabled: !!coinIds } }
  );

  const isLoading = isWatchlistLoading || (coinIds.length > 0 && isMarketsLoading);

  // Map watchlist items to their market data
  const watchlistedCoins = watchlist?.map(item => {
    const marketData = markets?.find(m => m.id === item.coin_id);
    return { ...item, marketData };
  });

  const handleDelete = (e: React.MouseEvent, coinId: string) => {
    e.preventDefault();
    e.stopPropagation();
    removeFromWatchlist.mutate(
      { coinId },
      { onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetWatchlistQueryKey() }) }
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Star className="w-8 h-8 text-primary fill-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Watchlist</h1>
          <p className="text-muted-foreground">Keep track of your favorite assets.</p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array(8).fill(0).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Skeleton className="w-10 h-10 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-3 w-12" />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-8 w-32" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : watchlistedCoins?.length === 0 ? (
        <div className="text-center py-20 bg-muted/20 rounded-lg border border-dashed">
          <Star className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-30" />
          <h3 className="text-xl font-semibold mb-2">Watchlist is empty</h3>
          <p className="text-muted-foreground mb-6">Star your favorite coins on the markets page to track them here.</p>
          <Link href="/markets">
            <Button>Explore Markets</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {watchlistedCoins?.map((coin) => {
            const m = coin.marketData;
            const isPositive = m?.price_change_percentage_24h && m.price_change_percentage_24h >= 0;
            
            return (
              <Link key={coin.id} href={`/coins/${coin.coin_id}`}>
                <Card className="hover:border-primary/50 transition-all cursor-pointer group h-full relative overflow-hidden bg-card/50 backdrop-blur-sm">
                  <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <Button 
                      variant="secondary" 
                      size="icon" 
                      className="w-8 h-8 rounded-full bg-background/80 hover:bg-destructive hover:text-destructive-foreground shadow-sm"
                      onClick={(e) => handleDelete(e, coin.coin_id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <CardContent className="p-5 flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <img src={coin.coin_image} alt={coin.coin_name} className="w-10 h-10 rounded-full bg-background p-0.5" />
                      <div>
                        <h3 className="font-semibold leading-none group-hover:text-primary transition-colors">{coin.coin_name}</h3>
                        <p className="text-xs text-muted-foreground uppercase mt-1">{coin.coin_symbol}</p>
                      </div>
                    </div>
                    
                    <div className="mt-auto">
                      {m ? (
                        <>
                          <div className="font-mono text-2xl font-bold tracking-tight mb-1">
                            {formatCurrency(m.current_price)}
                          </div>
                          <div className="flex items-center justify-between">
                            <Badge variant="outline" className={cn(
                              "font-mono border-transparent px-0 font-medium",
                              isPositive ? "text-success" : "text-destructive"
                            )}>
                              {isPositive ? <TrendingUp className="w-3.5 h-3.5 mr-1" /> : <TrendingDown className="w-3.5 h-3.5 mr-1" />}
                              {formatPercentage(m.price_change_percentage_24h)}
                            </Badge>
                            
                            {m.sparkline_in_7d?.price && (
                              <SparklineChart 
                                data={m.sparkline_in_7d.price} 
                                isPositive={isPositive}
                              />
                            )}
                          </div>
                        </>
                      ) : (
                        <div className="py-2 text-sm text-muted-foreground">Price data unavailable</div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  );
}
