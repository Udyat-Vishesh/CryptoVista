import React, { useState, useEffect } from 'react';
import { 
  useGetHoldings, 
  useGetPortfolioSummary,
  useCreateHolding,
  useUpdateHolding,
  useDeleteHolding,
  getGetHoldingsQueryKey,
  getGetPortfolioSummaryQueryKey,
  useSearchCoins
} from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { useCurrency } from '@/contexts/CurrencyContext';
import { formatCurrency, formatPercentage, formatNumber, cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Wallet, TrendingUp, TrendingDown, MoreHorizontal, Search, Trash2, Edit2 } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];

const holdingSchema = z.object({
  coin_id: z.string().min(1, "Please select a coin"),
  coin_name: z.string(),
  coin_symbol: z.string(),
  coin_image: z.string(),
  quantity: z.coerce.number().positive("Quantity must be positive"),
  purchase_price: z.coerce.number().positive("Price must be positive"),
  purchase_date: z.string().optional(),
});

function AddHoldingModal({ isOpen, onOpenChange }: { isOpen: boolean, onOpenChange: (open: boolean) => void }) {
  const queryClient = useQueryClient();
  const createHolding = useCreateHolding();
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<z.infer<typeof holdingSchema>>({
    resolver: zodResolver(holdingSchema)
  });

  const selectedCoinId = watch('coin_id');
  const selectedCoinName = watch('coin_name');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const { data: searchResults } = useSearchCoins(
    { q: debouncedSearch },
    { query: { enabled: debouncedSearch.length > 1 } }
  );

  const onSubmit = (data: z.infer<typeof holdingSchema>) => {
    createHolding.mutate(
      { data },
      { 
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetHoldingsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetPortfolioSummaryQueryKey() });
          onOpenChange(false);
        }
      }
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Transaction</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-4">
          {!selectedCoinId ? (
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search for a coin..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9"
                />
              </div>
              <div className="max-h-[300px] overflow-y-auto rounded-md border border-border">
                {searchResults?.map(coin => (
                  <button
                    key={coin.id}
                    type="button"
                    className="w-full flex items-center gap-3 p-3 hover:bg-muted text-left border-b last:border-0 transition-colors"
                    onClick={() => {
                      setValue('coin_id', coin.id);
                      setValue('coin_name', coin.name);
                      setValue('coin_symbol', coin.symbol);
                      setValue('coin_image', coin.thumb);
                    }}
                  >
                    <img src={coin.thumb} alt={coin.name} className="w-6 h-6 rounded-full" />
                    <span className="font-medium text-sm">{coin.name}</span>
                    <span className="text-xs text-muted-foreground uppercase">{coin.symbol}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-muted/50 p-3 rounded-lg border">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{selectedCoinName}</span>
                </div>
                <Button type="button" variant="ghost" size="sm" onClick={() => setValue('coin_id', '')}>
                  Change
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Quantity</label>
                  <Input type="number" step="any" {...register('quantity')} placeholder="0.00" />
                  {errors.quantity && <span className="text-xs text-destructive">{errors.quantity.message}</span>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Price per coin (USD)</label>
                  <Input type="number" step="any" {...register('purchase_price')} placeholder="0.00" />
                  {errors.purchase_price && <span className="text-xs text-destructive">{errors.purchase_price.message}</span>}
                </div>
              </div>
              
              <Button type="submit" className="w-full" disabled={createHolding.isPending}>
                {createHolding.isPending ? 'Adding...' : 'Add Transaction'}
              </Button>
            </div>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function Portfolio() {
  const { formatCurrency: formatMoney } = useCurrency();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const queryClient = useQueryClient();
  
  const { data: summary, isLoading: isLoadingSummary } = useGetPortfolioSummary();
  const { data: holdings, isLoading: isLoadingHoldings } = useGetHoldings();
  const deleteHolding = useDeleteHolding();

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this transaction?')) {
      deleteHolding.mutate(
        { id },
        { 
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: getGetHoldingsQueryKey() });
            queryClient.invalidateQueries({ queryKey: getGetPortfolioSummaryQueryKey() });
          }
        }
      );
    }
  };

  const pieData = summary?.holdings
    ?.sort((a, b) => b.current_value - a.current_value)
    .slice(0, 5)
    .map(h => ({ name: h.coin_symbol.toUpperCase(), value: h.current_value }));
    
  if (summary?.holdings && summary.holdings.length > 5) {
    const otherValue = summary.holdings.slice(5).reduce((acc, h) => acc + h.current_value, 0);
    pieData?.push({ name: 'OTHER', value: otherValue });
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Portfolio Intelligence</h1>
          <p className="text-muted-foreground">Track your performance and asset allocation.</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" /> Add Transaction
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-8">
        {/* Main Stats */}
        <Card className="lg:col-span-2 bg-gradient-to-br from-card to-card/50 border-primary/10">
          <CardContent className="p-8">
            {isLoadingSummary ? (
              <div className="space-y-4">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-16 w-64" />
                <div className="flex gap-4 pt-4">
                  <Skeleton className="h-10 w-32" />
                  <Skeleton className="h-10 w-32" />
                </div>
              </div>
            ) : summary ? (
              <div className="flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-muted-foreground font-medium mb-2">Total Balance</h3>
                  <div className="text-5xl font-bold tracking-tight font-mono mb-6">
                    {formatMoney(summary.total_value)}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-border/50">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Profit/Loss</p>
                    <p className={cn(
                      "text-xl font-semibold font-mono",
                      summary.total_pnl >= 0 ? "text-success" : "text-destructive"
                    )}>
                      {summary.total_pnl >= 0 ? '+' : ''}{formatMoney(summary.total_pnl)}
                    </p>
                    <p className={cn(
                      "text-sm font-mono mt-1",
                      summary.total_pnl_percentage >= 0 ? "text-success" : "text-destructive"
                    )}>
                      {formatPercentage(summary.total_pnl_percentage)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">24h Change</p>
                    <p className={cn(
                      "text-xl font-semibold font-mono",
                      summary.day_pnl >= 0 ? "text-success" : "text-destructive"
                    )}>
                      {summary.day_pnl >= 0 ? '+' : ''}{formatMoney(summary.day_pnl)}
                    </p>
                    <p className={cn(
                      "text-sm font-mono mt-1",
                      summary.day_pnl_percentage >= 0 ? "text-success" : "text-destructive"
                    )}>
                      {formatPercentage(summary.day_pnl_percentage)}
                    </p>
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-sm text-muted-foreground mb-1">Total Invested</p>
                    <p className="text-xl font-semibold font-mono">{formatMoney(summary.total_invested)}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <Wallet className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-semibold mb-2">Your portfolio is empty</h3>
                <p className="text-muted-foreground mb-6">Add your first transaction to start tracking.</p>
                <Button onClick={() => setIsAddModalOpen(true)}>Add Transaction</Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Allocation Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Asset Allocation</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoadingSummary ? (
              <div className="h-[250px] flex items-center justify-center">
                <Skeleton className="h-48 w-48 rounded-full" />
              </div>
            ) : summary?.holdings.length ? (
              <div className="h-[250px] relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {pieData?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: number) => formatMoney(value)}
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                      itemStyle={{ color: 'hsl(var(--foreground))' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[250px] flex items-center justify-center text-muted-foreground text-sm">
                No data available
              </div>
            )}
            
            {summary?.holdings.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-2">
                {pieData?.slice(0, 4).map((entry, index) => (
                  <div key={entry.name} className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                    <span className="font-medium truncate">{entry.name}</span>
                    <span className="text-muted-foreground ml-auto">
                      {((entry.value / summary.total_value) * 100).toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <h2 className="text-xl font-bold mb-4">Your Assets</h2>
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Asset</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Holdings</TableHead>
              <TableHead className="text-right">Total Value</TableHead>
              <TableHead className="text-right">Avg Cost</TableHead>
              <TableHead className="text-right">Profit/Loss</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoadingSummary ? (
              Array(3).fill(0).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><div className="flex items-center gap-3"><Skeleton className="h-8 w-8 rounded-full" /><Skeleton className="h-4 w-20" /></div></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-4 w-16 ml-auto" /></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-4 w-16 ml-auto" /></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-4 w-20 ml-auto" /></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-4 w-16 ml-auto" /></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-4 w-20 ml-auto" /></TableCell>
                  <TableCell></TableCell>
                </TableRow>
              ))
            ) : summary?.holdings.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                  No assets in your portfolio.
                </TableCell>
              </TableRow>
            ) : (
              summary?.holdings.map((asset) => (
                <TableRow key={asset.id} className="group">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img src={asset.coin_image} alt={asset.coin_name} className="w-8 h-8 rounded-full" />
                      <div>
                        <div className="font-semibold">{asset.coin_name}</div>
                        <div className="text-xs text-muted-foreground uppercase">{asset.coin_symbol}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm font-medium">
                    {formatMoney(asset.current_price)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="font-mono text-sm font-medium">{formatNumber(asset.quantity)}</div>
                    <div className="text-xs text-muted-foreground uppercase">{asset.coin_symbol}</div>
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm font-medium">
                    {formatMoney(asset.current_value)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm text-muted-foreground">
                    {formatMoney(asset.purchase_price)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className={cn(
                      "font-mono text-sm font-medium",
                      asset.pnl >= 0 ? "text-success" : "text-destructive"
                    )}>
                      {asset.pnl >= 0 ? '+' : ''}{formatMoney(asset.pnl)}
                    </div>
                    <Badge variant="outline" className={cn(
                      "font-mono border-transparent bg-transparent justify-end px-0",
                      asset.pnl_percentage >= 0 ? "text-success" : "text-destructive"
                    )}>
                      {formatPercentage(asset.pnl_percentage)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={() => handleDelete(asset.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      <AddHoldingModal isOpen={isAddModalOpen} onOpenChange={setIsAddModalOpen} />
    </div>
  );
}
