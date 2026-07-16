import React from 'react';
import { Link } from 'wouter';
import { ArrowRight, TrendingUp, TrendingDown, Activity, ShieldCheck, Zap } from 'lucide-react';
import { useGetTrending, useGetTopGainersLosers } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useCurrency } from '@/contexts/CurrencyContext';
import { formatPercentage, formatNumber, cn } from '@/lib/utils';
import { motion } from 'framer-motion';

function HeroSection() {
  return (
    <section className="relative pt-24 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-background z-0" />
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl opacity-50 z-0 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <Badge variant="outline" className="mb-6 border-primary/20 text-primary bg-primary/5">
            <Zap className="w-3 h-3 mr-1 fill-primary" /> Professional Grade
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            Intelligence for the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">serious crypto investor.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
            Institutional-grade analytics, portfolio tracking, and AI-driven market insights. Stop guessing and start analyzing with precision.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/markets">
              <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-base">
                Explore Markets <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-base bg-background/50 backdrop-blur">
                Track Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrendingSection() {
  const { data: trending, isLoading } = useGetTrending();
  const { formatCurrency } = useCurrency();

  return (
    <section className="py-12 border-t border-border/40 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="text-2xl font-semibold">Trending Now</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {isLoading ? (
            Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-[120px] rounded-xl" />)
          ) : trending?.slice(0, 5).map((coin, i) => (
            <motion.div
              key={coin.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/coins/${coin.id}`}>
                <Card className="hover:border-primary/50 transition-colors cursor-pointer group bg-card/50 backdrop-blur-sm h-full">
                  <CardContent className="p-5 flex flex-col justify-between h-full gap-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <img src={coin.thumb} alt={coin.name} className="w-8 h-8 rounded-full" />
                        <div>
                          <p className="font-semibold text-sm leading-none group-hover:text-primary transition-colors">{coin.name}</p>
                          <p className="text-xs text-muted-foreground mt-1 uppercase">{coin.symbol}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-[10px] px-1.5 h-5 bg-background">#{coin.market_cap_rank}</Badge>
                    </div>
                    
                    <div>
                      <p className="font-mono text-lg font-medium">
                        {coin.current_price_usd ? formatCurrency(coin.current_price_usd) : formatNumber(coin.price_btc, false)}
                      </p>
                      <p className={cn(
                        "text-xs font-medium flex items-center mt-1 font-mono",
                        coin.price_change_percentage_24h && coin.price_change_percentage_24h >= 0 ? "text-success" : "text-destructive"
                      )}>
                        {coin.price_change_percentage_24h && coin.price_change_percentage_24h >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                        {formatPercentage(coin.price_change_percentage_24h)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MarketMoversSection() {
  const { data: movers, isLoading } = useGetTopGainersLosers({ vs_currency: 'usd' });
  const { formatCurrency } = useCurrency();

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Gainers */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-success" />
              <h2 className="text-xl font-semibold">Top Gainers</h2>
            </div>
            <Card>
              <div className="divide-y divide-border/50">
                {isLoading ? (
                  Array(5).fill(0).map((_, i) => <div key={i} className="p-4"><Skeleton className="h-10 w-full" /></div>)
                ) : movers?.gainers.slice(0, 5).map((coin) => (
                  <Link key={coin.id} href={`/coins/${coin.id}`} className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors group">
                    <div className="flex items-center gap-3">
                      <span className="text-muted-foreground text-sm font-mono w-4">{coin.market_cap_rank}</span>
                      <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                      <div>
                        <p className="font-medium text-sm group-hover:text-primary transition-colors">{coin.name}</p>
                        <p className="text-xs text-muted-foreground uppercase">{coin.symbol}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm">{formatCurrency(coin.current_price)}</p>
                      <p className="text-xs font-medium text-success font-mono">
                        {formatPercentage(coin.price_change_percentage_24h)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="p-4 border-t border-border/50 bg-muted/20">
                <Link href="/markets" className="text-sm text-primary hover:underline font-medium">View all markets →</Link>
              </div>
            </Card>
          </div>

          {/* Losers */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <TrendingDown className="w-5 h-5 text-destructive" />
              <h2 className="text-xl font-semibold">Top Losers</h2>
            </div>
            <Card>
              <div className="divide-y divide-border/50">
                {isLoading ? (
                  Array(5).fill(0).map((_, i) => <div key={i} className="p-4"><Skeleton className="h-10 w-full" /></div>)
                ) : movers?.losers.slice(0, 5).map((coin) => (
                  <Link key={coin.id} href={`/coins/${coin.id}`} className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors group">
                    <div className="flex items-center gap-3">
                      <span className="text-muted-foreground text-sm font-mono w-4">{coin.market_cap_rank}</span>
                      <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                      <div>
                        <p className="font-medium text-sm group-hover:text-primary transition-colors">{coin.name}</p>
                        <p className="text-xs text-muted-foreground uppercase">{coin.symbol}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm">{formatCurrency(coin.current_price)}</p>
                      <p className="text-xs font-medium text-destructive font-mono">
                        {formatPercentage(coin.price_change_percentage_24h)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="p-4 border-t border-border/50 bg-muted/20">
                <Link href="/markets" className="text-sm text-primary hover:underline font-medium">View all markets →</Link>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureSection() {
  return (
    <section className="py-24 bg-muted/30 border-y border-border">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-4">Built for the data-obsessed</h2>
          <p className="text-muted-foreground">Everything you need to track, analyze, and manage your crypto portfolio in one unified cockpit.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="bg-card/50 backdrop-border-sm border-primary/10">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Activity className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Real-time Intelligence</CardTitle>
              <CardDescription>Millisecond-accurate price feeds, order book data, and historical charts with advanced technical indicators.</CardDescription>
            </CardHeader>
          </Card>
          
          <Card className="bg-card/50 backdrop-border-sm border-primary/10">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Portfolio Tracking</CardTitle>
              <CardDescription>Track across multiple wallets and exchanges. Understand your PnL, cost basis, and asset allocation instantly.</CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 backdrop-border-sm border-primary/10">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>AI Market Insights</CardTitle>
              <CardDescription>Our proprietary AI analyzes sentiment, on-chain metrics, and technicals to provide actionable market context.</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <TrendingSection />
      <MarketMoversSection />
      <FeatureSection />
    </div>
  );
}
