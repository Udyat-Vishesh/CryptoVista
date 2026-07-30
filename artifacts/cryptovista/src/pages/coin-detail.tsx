import React, { useState } from 'react';
import { useRoute } from 'wouter';
import { 
  useGetCoin, 
  useGetCoinHistory, 
  useGetCoinInsights,
  useGetWatchlist,
  useAddToWatchlist,
  useRemoveFromWatchlist,
  getGetWatchlistQueryKey
} from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { useCurrency } from '@/contexts/CurrencyContext';
import { formatCurrency, formatNumber, formatPercentage, cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Star, TrendingUp, TrendingDown, ExternalLink, Github, Twitter, 
  MessageCircle, BarChart2, Activity, Zap, Info
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  CartesianGrid, BarChart, Bar, ComposedChart
} from 'recharts';
import { format } from 'date-fns';

export default function CoinDetail() {
  const [, params] = useRoute('/coins/:id');
  const id = params?.id || '';
  const { currency, formatCurrency: formatMoney } = useCurrency();
  const queryClient = useQueryClient();

  const [days, setDays] = useState('30');
  const [chartType, setChartType] = useState<'area' | 'price'>('area');

  // Queries
  const { data: coin, isLoading: isLoadingCoin } = useGetCoin(id, { 
    query: { enabled: !!id } 
  });
  
  const { data: history, isLoading: isLoadingHistory } = useGetCoinHistory(id, days, {
    query: { enabled: !!id }
  });

  const { data: insights, isLoading: isLoadingInsights } = useGetCoinInsights(id, {
    query: { enabled: !!id }
  });

  const { data: watchlist } = useGetWatchlist();
  
  // Mutations
  const addToWatchlist = useAddToWatchlist();
  const removeFromWatchlist = useRemoveFromWatchlist();

  if (isLoadingCoin) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-24 w-full max-w-2xl mb-8" />
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Skeleton className="h-[400px] w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-48 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!coin) {
    return <div className="container mx-auto px-4 py-8 text-center">Coin not found.</div>;
  }

  const isWatchlisted = watchlist?.some(w => w.coin_id === id);
  const currentPrice = coin.market_data.current_price[currency.toLowerCase()];
  const priceChange24h = coin.market_data.price_change_percentage_24h;
  const isPositive = priceChange24h && priceChange24h >= 0;

  const handleWatchlistToggle = () => {
    if (isWatchlisted) {
      removeFromWatchlist.mutate(
        { coinId: id },
        { onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetWatchlistQueryKey() }) }
      );
    } else {
      addToWatchlist.mutate(
        { 
          data: {
            coin_id: id,
            coin_name: coin.name,
            coin_symbol: coin.symbol,
            coin_image: coin.image.small
          }
        },
        { onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetWatchlistQueryKey() }) }
      );
    }
  };

  // Format chart data
  const chartData = history?.prices.map((p, i) => ({
    time: p[0],
    date: format(new Date(p[0]), days === '1' ? 'HH:mm' : 'MMM dd'),
    price: p[1],
    volume: history.total_volumes[i]?.[1] || 0
  })) || [];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div className="flex items-center gap-4">
          <img src={coin.image.large} alt={coin.name} className="w-16 h-16 rounded-full bg-card p-1 shadow-sm" />
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight">{coin.name}</h1>
              <Badge variant="secondary" className="uppercase">{coin.symbol}</Badge>
              <Badge variant="outline" className="bg-muted text-muted-foreground">Rank #{coin.market_cap_rank}</Badge>
            </div>
            <div className="flex items-center gap-4 mt-2">
              <span className="text-3xl font-mono font-bold tracking-tight">{formatMoney(currentPrice)}</span>
              <Badge 
                variant="outline" 
                className={cn(
                  "text-base px-3 py-1 font-mono border-transparent",
                  isPositive ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"
                )}
              >
                {isPositive ? <TrendingUp className="w-4 h-4 mr-1.5" /> : <TrendingDown className="w-4 h-4 mr-1.5" />}
                {formatPercentage(priceChange24h)}
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => window.open(`https://www.tradingview.com/symbols/${coin.symbol.toUpperCase()}USD/`, '_blank', 'noopener,noreferrer')}
          >
            <BarChart2 className="w-4 h-4 mr-2" />
            TradingView
          </Button>
          <Button 
            variant={isWatchlisted ? "secondary" : "outline"} 
            onClick={handleWatchlistToggle}
            className={cn(isWatchlisted && "text-yellow-500")}
          >
            <Star className={cn("w-4 h-4 mr-2", isWatchlisted && "fill-current")} />
            {isWatchlisted ? 'Watchlisted' : 'Add to Watchlist'}
          </Button>
          <Button variant="default">
            Trade {coin.symbol.toUpperCase()}
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Chart Section */}
          <Card className="overflow-hidden">
            <div className="p-4 border-b flex flex-wrap justify-between items-center gap-4 bg-muted/20">
              <div className="flex gap-1">
                {['1', '7', '30', '90', '365', 'max'].map(d => (
                  <Button 
                    key={d}
                    variant={days === d ? "secondary" : "ghost"}
                    size="sm"
                    className="h-8 px-3 text-xs"
                    onClick={() => setDays(d)}
                  >
                    {d === '1' ? '1D' : d === '7' ? '7D' : d === '30' ? '1M' : d === '90' ? '3M' : d === '365' ? '1Y' : 'ALL'}
                  </Button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  size="icon"
                  className={cn("h-8 w-8", chartType === 'area' && "bg-muted")}
                  onClick={() => setChartType('area')}
                >
                  <Activity className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className={cn("h-8 w-8", chartType === 'price' && "bg-muted")}
                  onClick={() => setChartType('price')}
                >
                  <BarChart2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <CardContent className="p-6">
              {isLoadingHistory ? (
                <div className="h-[400px] flex items-center justify-center">
                  <Skeleton className="h-full w-full" />
                </div>
              ) : (
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={isPositive ? "hsl(var(--success))" : "hsl(var(--destructive))"} stopOpacity={0.3}/>
                          <stop offset="95%" stopColor={isPositive ? "hsl(var(--success))" : "hsl(var(--destructive))"} stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                      <XAxis 
                        dataKey="date" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                        minTickGap={30}
                      />
                      <YAxis 
                        yAxisId="price"
                        domain={['auto', 'auto']} 
                        axisLine={false} 
                        tickLine={false} 
                        tickFormatter={(val) => `$${val > 1000 ? (val/1000).toFixed(1)+'k' : val.toFixed(2)}`}
                        tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                      />
                      <YAxis 
                        yAxisId="volume" 
                        orientation="right" 
                        domain={[0, 'auto']} 
                        hide 
                      />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                        itemStyle={{ color: 'hsl(var(--foreground))' }}
                        labelStyle={{ color: 'hsl(var(--muted-foreground))', marginBottom: '8px' }}
                        formatter={(value: number, name: string) => [
                          name === 'volume' ? formatMoney(value, true) : formatMoney(value),
                          name === 'price' ? 'Price' : 'Volume'
                        ]}
                      />
                      <Bar yAxisId="volume" dataKey="volume" fill="hsl(var(--primary))" opacity={0.2} barSize={20} />
                      <Area 
                        yAxisId="price"
                        type="monotone" 
                        dataKey="price" 
                        stroke={isPositive ? "hsl(var(--success))" : "hsl(var(--destructive))"} 
                        strokeWidth={2}
                        fillOpacity={1} 
                        fill="url(#colorPrice)" 
                        isAnimationActive={false}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>

          {/* AI Insights */}
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                <CardTitle>AI Market Insights</CardTitle>
                <Badge variant="outline" className="ml-auto bg-background">Beta</Badge>
              </div>
            </CardHeader>
            <CardContent>
              {isLoadingInsights ? (
                <div className="space-y-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-20 w-full mt-4" />
                </div>
              ) : insights ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-background rounded-lg p-3 border">
                      <div className="text-xs text-muted-foreground mb-1">Sentiment</div>
                      <div className={cn(
                        "font-semibold uppercase tracking-wider text-sm",
                        insights.sentiment === 'bullish' ? 'text-success' : 
                        insights.sentiment === 'bearish' ? 'text-destructive' : 'text-primary'
                      )}>
                        {insights.sentiment}
                      </div>
                    </div>
                    <div className="bg-background rounded-lg p-3 border">
                      <div className="text-xs text-muted-foreground mb-1">Action</div>
                      <div className="font-semibold uppercase tracking-wider text-sm text-foreground">
                        {insights.suggested_action}
                      </div>
                    </div>
                    <div className="bg-background rounded-lg p-3 border">
                      <div className="text-xs text-muted-foreground mb-1">Support</div>
                      <div className="font-semibold font-mono text-sm">{formatMoney(insights.support_level)}</div>
                    </div>
                    <div className="bg-background rounded-lg p-3 border">
                      <div className="text-xs text-muted-foreground mb-1">Resistance</div>
                      <div className="font-semibold font-mono text-sm">{formatMoney(insights.resistance_level)}</div>
                    </div>
                  </div>
                  
                  <div className="bg-background rounded-lg p-4 border text-sm leading-relaxed text-muted-foreground">
                    {insights.summary}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">AI insights currently unavailable for this asset.</p>
              )}
            </CardContent>
          </Card>

          {/* About / Description */}
          <Card>
            <CardHeader>
              <CardTitle>About {coin.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div 
                className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground line-clamp-6 hover:line-clamp-none transition-all"
                dangerouslySetInnerHTML={{ __html: coin.description || 'No description available.' }}
              />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Market Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Market Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    Market Cap <Info className="w-3 h-3" />
                  </span>
                  <span className="font-mono text-sm font-medium">{formatMoney(coin.market_data.market_cap[currency.toLowerCase()])}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">Volume (24h)</span>
                  <span className="font-mono text-sm font-medium">{formatMoney(coin.market_data.total_volume[currency.toLowerCase()])}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">Circulating Supply</span>
                  <span className="font-mono text-sm font-medium">
                    {formatNumber(coin.market_data.circulating_supply, true)} {coin.symbol.toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">Max Supply</span>
                  <span className="font-mono text-sm font-medium">
                    {coin.market_data.max_supply ? formatNumber(coin.market_data.max_supply, true) : 'Infinite'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-sm text-muted-foreground">All Time High</span>
                  <div className="text-right">
                    <span className="font-mono text-sm font-medium block">
                      {formatMoney(coin.market_data.ath?.[currency.toLowerCase()])}
                    </span>
                    <span className="text-xs text-destructive font-mono">
                      {formatPercentage(coin.market_data.ath_change_percentage?.[currency.toLowerCase()])}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Links & Community */}
          <Card>
            <CardHeader>
              <CardTitle>Info & Community</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {coin.links.homepage[0] && (
                  <a href={coin.links.homepage[0]} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors border">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <ExternalLink className="w-4 h-4" /> Website
                    </div>
                    <span className="text-xs text-muted-foreground truncate max-w-[150px]">
                      {new URL(coin.links.homepage[0]).hostname}
                    </span>
                  </a>
                )}
                {coin.links.repos_url.github[0] && (
                  <a href={coin.links.repos_url.github[0]} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors border">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Github className="w-4 h-4" /> Source Code
                    </div>
                    <span className="text-xs text-muted-foreground">Github</span>
                  </a>
                )}
                {coin.links.twitter_screen_name && (
                  <a href={`https://twitter./${coin.links.twitter_screen_name}`} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors border">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Twitter className="w-4 h-4" /> Twitter
                    </div>
                    <span className="text-xs text-muted-foreground">@{coin.links.twitter_screen_name}</span>
                  </a>
                )}
                {coin.links.subreddit_url && (
                  <a href={coin.links.subreddit_url} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors border">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <MessageCircle className="w-4 h-4" /> Reddit
                    </div>
                  </a>
                )}
              </div>
            </CardContent>
          </Card>
          
          {/* Tags */}
          <Card>
            <CardHeader>
              <CardTitle>Tags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {coin.categories.filter(Boolean).map(tag => (
                  <Badge key={tag} variant="secondary" className="font-normal">{tag}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
