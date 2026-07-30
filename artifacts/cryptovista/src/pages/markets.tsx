import React, { useState } from 'react';
import { Link } from 'wouter';
import { useGetCoinsMarkets } from '@workspace/api-client-react';
import { useCurrency } from '@/contexts/CurrencyContext';
import { formatCurrency, formatNumber, formatPercentage, cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, ChevronLeft, ChevronRight, TrendingUp, TrendingDown, Filter } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, YAxis } from 'recharts';

function SparklineChart({ data, isPositive }: { data: number[], isPositive: boolean }) {
  if (!data || data.length === 0) return <div className="w-24 h-8 bg-muted/50 rounded" />;
  
  const chartData = data.map((price, i) => ({ value: price, index: i }));
  const color = isPositive ? 'hsl(var(--success))' : 'hsl(var(--destructive))';

  return (
    <div className="w-24 h-10">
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

export default function Markets() {
  const { currency, formatCurrency: formatMoney } = useCurrency();
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState('50');
  const [category, setCategory] = useState<string>('all');
  const [search, setSearch] = useState('');

  const { data: markets, isLoading, isError, dataUpdatedAt } = useGetCoinsMarkets(
    { 
      vs_currency: currency.toLowerCase(),
      page,
      per_page: parseInt(perPage),
      category: category === 'all' ? undefined : category,
      sparkline: true
    },
    { 
      query: { 
        keepPreviousData: true,
        refetchOnWindowFocus: false,
        refetchInterval: 30_000
      } 
    }
  );

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'layer-1', label: 'Layer 1' },
    { value: 'decentralized-finance-defi', label: 'DeFi' },
    { value: 'non-fungible-tokens-nft', label: 'NFT' },
    { value: 'gaming', label: 'Gaming' },
    { value: 'artificial-intelligence', label: 'AI' }
  ];

  const filteredMarkets = search 
    ? markets?.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.symbol.toLowerCase().includes(search.toLowerCase()))
    : markets;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Cryptocurrency Markets</h1>
          <p className="text-muted-foreground">Real-time prices, volume, and market capitalization.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Filter table..." 
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <Select value={category} onValueChange={(v) => { setCategory(v); setPage(1); }}>
            <SelectTrigger className="w-[180px]">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <SelectValue placeholder="Category" />
              </div>
            </SelectTrigger>
            <SelectContent>
              {categories.map(c => (
                <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-lg border bg-card shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="w-[60px] text-center">#</TableHead>
              <TableHead>Asset</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">1h %</TableHead>
              <TableHead className="text-right">24h %</TableHead>
              <TableHead className="text-right">7d %</TableHead>
              <TableHead className="text-right hidden md:table-cell">Market Cap</TableHead>
              <TableHead className="text-right hidden lg:table-cell">Volume (24h)</TableHead>
              <TableHead className="text-right w-[140px] pr-8">
                <span className="flex items-center justify-end gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
                  </span>
                  Live · 7D
                </span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array(20).fill(0).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-5 w-5 mx-auto" /></TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-8 w-8 rounded-full" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-3 w-12" />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right"><Skeleton className="h-5 w-16 ml-auto" /></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-5 w-12 ml-auto" /></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-5 w-12 ml-auto" /></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-5 w-12 ml-auto" /></TableCell>
                  <TableCell className="text-right hidden md:table-cell"><Skeleton className="h-5 w-20 ml-auto" /></TableCell>
                  <TableCell className="text-right hidden lg:table-cell"><Skeleton className="h-5 w-20 ml-auto" /></TableCell>
                  <TableCell className="pr-8"><Skeleton className="h-10 w-24 ml-auto" /></TableCell>
                </TableRow>
              ))
            ) : isError ? (
              <TableRow>
                <TableCell colSpan={9} className="h-32 text-center text-muted-foreground">
                  Failed to load market data. Please try again.
                </TableCell>
              </TableRow>
            ) : filteredMarkets?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="h-32 text-center text-muted-foreground">
                  No coins found matching your criteria.
                </TableCell>
              </TableRow>
            ) : (
              filteredMarkets?.map((coin) => (
                <TableRow key={coin.id} className="group">
                  <TableCell className="text-center font-mono text-muted-foreground text-sm">
                    {coin.market_cap_rank}
                  </TableCell>
                  <TableCell>
                    <Link href={`/coins/${coin.id}`} className="flex items-center gap-3 hover:opacity-80 transition-opacity w-fit">
                      <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full bg-muted" loading="lazy" />
                      <div>
                        <div className="font-semibold text-sm">{coin.name}</div>
                        <div className="text-xs text-muted-foreground uppercase">{coin.symbol}</div>
                      </div>
                    </Link>
                  </TableCell>
                  <TableCell className="text-right font-mono font-medium">
                    {formatMoney(coin.current_price)}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline" className={cn(
                      "font-mono border-transparent bg-transparent justify-end w-[70px]",
                      coin.price_change_percentage_1h_in_currency && coin.price_change_percentage_1h_in_currency >= 0 ? "text-success" : "text-destructive"
                    )}>
                      {formatPercentage(coin.price_change_percentage_1h_in_currency)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline" className={cn(
                      "font-mono border-transparent justify-end w-[70px]",
                      coin.price_change_percentage_24h && coin.price_change_percentage_24h >= 0 
                        ? "bg-success/10 text-success" 
                        : "bg-destructive/10 text-destructive"
                    )}>
                      {formatPercentage(coin.price_change_percentage_24h)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline" className={cn(
                      "font-mono border-transparent bg-transparent justify-end w-[70px]",
                      coin.price_change_percentage_7d_in_currency && coin.price_change_percentage_7d_in_currency >= 0 ? "text-success" : "text-destructive"
                    )}>
                      {formatPercentage(coin.price_change_percentage_7d_in_currency)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right hidden md:table-cell font-mono text-sm">
                    {formatMoney(coin.market_cap, true)}
                  </TableCell>
                  <TableCell className="text-right hidden lg:table-cell font-mono text-sm text-muted-foreground">
                    {formatMoney(coin.total_volume, true)}
                  </TableCell>
                  <TableCell className="pr-8">
                    <div className="flex justify-end">
                      <SparklineChart 
                        data={coin.sparkline_in_7d?.price || []} 
                        isPositive={(coin.price_change_percentage_7d_in_currency || 0) >= 0}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        
        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t bg-muted/20">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Show</span>
            <Select value={perPage} onValueChange={(v) => { setPerPage(v); setPage(1); }}>
              <SelectTrigger className="w-[70px] h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="20">20</SelectItem>
                <SelectItem value="50">50</SelectItem>
                <SelectItem value="100">100</SelectItem>
              </SelectContent>
            </Select>
            <span>rows</span>
          </div>
          
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1 || isLoading}
            >
              <ChevronLeft className="w-4 h-4 mr-1" /> Prev
            </Button>
            <div className="text-sm font-medium w-10 text-center">{page}</div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setPage(p => p + 1)}
              disabled={!markets || markets.length < parseInt(perPage) || isLoading}
            >
              Next <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
