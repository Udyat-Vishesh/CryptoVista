import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { useSearchCoins } from '@workspace/api-client-react';
import { Search, Menu, Moon, Sun, Settings, TrendingUp, Wallet, Star, BarChart2, BookOpen, MessageSquare, Newspaper, X, Zap, Trophy } from 'lucide-react';
import { useTheme } from './theme-provider';
import { useCurrency } from '../contexts/CurrencyContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { cn } from '../lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';

function SearchBar() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [, setLocation] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  const { data: searchResults, isLoading } = useSearchCoins(
    { q: debouncedQuery },
    { query: { enabled: debouncedQuery.length > 1 } }
  );

  return (
    <div className="relative w-full max-w-sm">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search coins..."
          className="pl-9 bg-muted/50 border-transparent focus:border-primary w-full"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
        />
        {query && (
          <X 
            className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground cursor-pointer hover:text-foreground" 
            onClick={() => { setQuery(''); setIsOpen(false); }}
          />
        )}
      </div>

      {isOpen && query.length > 1 && (
        <div className="absolute top-full mt-2 w-full bg-card border border-border rounded-lg shadow-xl overflow-hidden z-50">
          {isLoading ? (
            <div className="p-4 text-center text-sm text-muted-foreground">Searching...</div>
          ) : searchResults && searchResults.length > 0 ? (
            <ul className="max-h-80 overflow-y-auto">
              {searchResults.map((coin) => (
                <li key={coin.id}>
                  <button
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors text-left"
                    onClick={() => {
                      setLocation(`/coins/${coin.id}`);
                      setQuery('');
                      setIsOpen(false);
                    }}
                  >
                    <img src={coin.thumb} alt={coin.name} className="w-6 h-6 rounded-full" />
                    <span className="font-medium text-sm">{coin.name}</span>
                    <span className="text-xs text-muted-foreground ml-auto uppercase">{coin.symbol}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-4 text-center text-sm text-muted-foreground">No results found</div>
          )}
        </div>
      )}
      
      {isOpen && <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)}></div>}
    </div>
  );
}

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const links = [
    { href: '/markets', label: 'Markets', icon: BarChart2 },
    { href: '/trading', label: 'Trading', icon: Zap },
    { href: '/portfolio', label: 'Portfolio', icon: Wallet },
    { href: '/watchlist', label: 'Watchlist', icon: Star },
    { href: '/compare', label: 'Compare', icon: TrendingUp },
    { href: '/news', label: 'News', icon: Newspaper },
    { href: '/ai-assistant', label: 'AI Insights', icon: MessageSquare },
    { href: '/glossary', label: 'Glossary', icon: BookOpen },
    { href: '/funded-challenges', label: 'Funded Challenges', icon: Trophy },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-primary-foreground font-bold shadow-lg group-hover:scale-105 transition-transform">
            C
          </div>
          <span className="font-bold text-lg tracking-tight hidden sm:block">CryptoVista</span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.href || location.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2",
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                )}
              >
                <Icon className="w-4 h-4" />
                {link.label}
              </Link>
            )
          })}
        </div>

        <div className="flex-1 flex justify-end max-w-sm ml-auto">
          <SearchBar />
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="hidden sm:inline-flex"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
          
          <Link href="/settings" className="hidden sm:inline-flex">
            <Button variant="ghost" size="icon">
              <Settings className="w-4 h-4" />
            </Button>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 w-full bg-background border-b border-border shadow-xl p-4 flex flex-col gap-2">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.href || location.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-3 rounded-md text-sm font-medium transition-colors flex items-center gap-3",
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Icon className="w-5 h-5" />
                {link.label}
              </Link>
            )
          })}
          <div className="h-px bg-border my-2" />
          <div className="flex items-center justify-between px-4 py-2">
            <span className="text-sm font-medium">Theme</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 mr-2" /> : <Moon className="w-4 h-4 mr-2" />}
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </Button>
          </div>
          <Link href="/settings" onClick={() => setIsMobileMenuOpen(false)}>
            <Button variant="ghost" className="w-full justify-start mt-2">
              <Settings className="w-5 h-5 mr-3" />
              Settings
            </Button>
          </Link>
        </div>
      )}
    </header>
  );
}
