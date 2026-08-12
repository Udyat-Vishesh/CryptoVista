import React from 'react';
import { Navbar } from './nav';
import { useGetGlobalMarket } from '@workspace/api-client-react';
import { useCurrency } from '../contexts/CurrencyContext';
import { formatPercentage } from '../lib/utils';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

function GlobalStatsBar() {
  const { data: global, isLoading } = useGetGlobalMarket();
  const { formatCurrency } = useCurrency();

  if (isLoading || !global) return <div className="h-8 bg-muted/30 border-b border-border/40" />;

  const isPositive = (global.market_cap_change_percentage_24h ?? 0) >= 0;

  return (
    <div className="bg-card border-b border-border/40 text-xs py-1.5 overflow-x-auto hide-scrollbar whitespace-nowrap">
      <div className="container mx-auto px-4 flex items-center gap-6 text-muted-foreground">
        <div className="flex items-center gap-2">
          <span>Coins:</span>
          <span className="text-foreground font-mono">{global.active_cryptocurrencies?.toLocaleString() ?? '-'}</span>
        </div>
        <div className="flex items-center gap-2">
          <span>Market Cap:</span>
          <span className="text-foreground font-mono">{global.total_market_cap_usd ? formatCurrency(global.total_market_cap_usd, true) : '-'}</span>
          <span className={`flex items-center ${isPositive ? 'text-success' : 'text-destructive'} font-mono`}>
            {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {global.market_cap_change_percentage_24h != null ? formatPercentage(global.market_cap_change_percentage_24h) : '-'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span>24h Vol:</span>
          <span className="text-foreground font-mono">{global.total_volume_usd ? formatCurrency(global.total_volume_usd, true) : '-'}</span>
        </div>
        <div className="flex items-center gap-2">
          <span>Dominance:</span>
          <span className="text-foreground font-mono">BTC {global.btc_dominance?.toFixed(1) ?? '-'}%</span>
          <span className="text-foreground font-mono">ETH {global.eth_dominance?.toFixed(1) ?? '-'}%</span>
        </div>
      </div>
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground selection:bg-primary/30">
      <GlobalStatsBar />
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <footer className="border-t border-border mt-20 py-8 bg-card text-center text-sm text-muted-foreground">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-primary-foreground font-bold text-xs">
              C
            </div>
            <span className="font-semibold text-foreground">CryptoVista</span>
          </div>
          <p>© {new Date().getFullYear()} CryptoVista. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
