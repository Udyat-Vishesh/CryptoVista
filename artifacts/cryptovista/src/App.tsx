import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { ThemeProvider } from '@/components/theme-provider';
import { CurrencyProvider } from '@/contexts/CurrencyContext';
import { Layout } from '@/components/layout';

import Home from '@/pages/home';
import Markets from '@/pages/markets';
import CoinDetail from '@/pages/coin-detail';
import Portfolio from '@/pages/portfolio';
import Watchlist from '@/pages/watchlist';
import Compare from '@/pages/compare';
import News from '@/pages/news';
import AIAssistant from '@/pages/ai-assistant';
import Glossary from '@/pages/glossary';
import Settings from '@/pages/settings';
import Trading from '@/pages/trading';
import FundedChallenges from '@/pages/funded-challenges';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  },
});

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/markets" component={Markets} />
        <Route path="/coins/:id" component={CoinDetail} />
        <Route path="/portfolio" component={Portfolio} />
        <Route path="/watchlist" component={Watchlist} />
        <Route path="/compare" component={Compare} />
        <Route path="/news" component={News} />
        <Route path="/ai-assistant" component={AIAssistant} />
        <Route path="/glossary" component={Glossary} />
        <Route path="/trading" component={Trading} />
        <Route path="/funded-challenges" component={FundedChallenges} />
        <Route path="/settings" component={Settings} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark" storageKey="cryptovista-theme">
        <CurrencyProvider>
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
              <Router />
            </WouterRouter>
            <Toaster />
          </TooltipProvider>
        </CurrencyProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
