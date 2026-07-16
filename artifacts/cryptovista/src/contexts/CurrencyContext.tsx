import React, { createContext, useContext, useState, useEffect } from 'react';

type Currency = 'USD' | 'EUR' | 'GBP' | 'INR';

type CurrencyContextType = {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  formatCurrency: (value: number | null | undefined, compact?: boolean) => string;
};

const CurrencyRates: Record<Currency, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
  INR: { symbol: '₹', rate: 83.12 },
};

const CurrencyContext = createContext<CurrencyContextType>({
  currency: 'USD',
  setCurrency: () => {},
  formatCurrency: () => '',
});

export const CurrencyProvider = ({ children }: { children: React.ReactNode }) => {
  const [currency, setCurrencyState] = useState<Currency>(() => {
    return (localStorage.getItem('cryptovista-currency') as Currency) || 'USD';
  });

  const setCurrency = (c: Currency) => {
    localStorage.setItem('cryptovista-currency', c);
    setCurrencyState(c);
  };

  const formatCurrency = (value: number | null | undefined, compact = false) => {
    if (value === null || value === undefined) return '-';
    
    const { symbol, rate } = CurrencyRates[currency];
    const converted = value * rate;
    
    if (compact) {
      if (converted >= 1e12) return `${symbol}${(converted / 1e12).toFixed(2)}T`;
      if (converted >= 1e9) return `${symbol}${(converted / 1e9).toFixed(2)}B`;
      if (converted >= 1e6) return `${symbol}${(converted / 1e6).toFixed(2)}M`;
      if (converted >= 1e3) return `${symbol}${(converted / 1e3).toFixed(2)}K`;
    }
    
    // For small numbers or non-compact
    if (converted < 0.01) {
      return `${symbol}${converted.toPrecision(4)}`;
    }
    
    return `${symbol}${converted.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);
