import { useState, useEffect, useCallback } from 'react';

export interface PaperTrade {
  id: string;
  coin_id: string;
  coin_name: string;
  coin_symbol: string;
  coin_image: string;
  type: 'buy' | 'sell';
  quantity: number;
  price: number;
  total: number;
  timestamp: number;
}

export interface PaperPosition {
  coin_id: string;
  coin_name: string;
  coin_symbol: string;
  coin_image: string;
  quantity: number;
  avg_buy_price: number;
  total_invested: number;
}

interface PaperTradingState {
  balance: number;
  positions: Record<string, PaperPosition>;
  trades: PaperTrade[];
}

const STORAGE_KEY = 'cryptovista_paper_trading';
const STARTING_BALANCE = 10_000;

function loadState(): PaperTradingState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { balance: STARTING_BALANCE, positions: {}, trades: [] };
}

function saveState(state: PaperTradingState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function usePaperTrading() {
  const [state, setState] = useState<PaperTradingState>(loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const buy = useCallback((
    coin_id: string,
    coin_name: string,
    coin_symbol: string,
    coin_image: string,
    usdAmount: number,
    currentPrice: number
  ): { ok: boolean; error?: string } => {
    if (usdAmount <= 0) return { ok: false, error: 'Amount must be greater than 0' };
    if (currentPrice <= 0) return { ok: false, error: 'Invalid price' };

    setState(prev => {
      if (prev.balance < usdAmount) return prev; // guard (caller checks too)
      const quantity = usdAmount / currentPrice;
      const existing = prev.positions[coin_id];
      const newPosition: PaperPosition = existing
        ? {
            ...existing,
            quantity: existing.quantity + quantity,
            avg_buy_price:
              (existing.total_invested + usdAmount) /
              (existing.quantity + quantity),
            total_invested: existing.total_invested + usdAmount,
          }
        : {
            coin_id,
            coin_name,
            coin_symbol,
            coin_image,
            quantity,
            avg_buy_price: currentPrice,
            total_invested: usdAmount,
          };

      const trade: PaperTrade = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        coin_id,
        coin_name,
        coin_symbol,
        coin_image,
        type: 'buy',
        quantity,
        price: currentPrice,
        total: usdAmount,
        timestamp: Date.now(),
      };

      return {
        balance: prev.balance - usdAmount,
        positions: { ...prev.positions, [coin_id]: newPosition },
        trades: [trade, ...prev.trades],
      };
    });
    return { ok: true };
  }, []);

  const sell = useCallback((
    coin_id: string,
    sellQuantity: number,
    currentPrice: number
  ): { ok: boolean; error?: string } => {
    setState(prev => {
      const pos = prev.positions[coin_id];
      if (!pos || pos.quantity < sellQuantity) return prev;

      const proceeds = sellQuantity * currentPrice;
      const remaining = pos.quantity - sellQuantity;

      const trade: PaperTrade = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        coin_id,
        coin_name: pos.coin_name,
        coin_symbol: pos.coin_symbol,
        coin_image: pos.coin_image,
        type: 'sell',
        quantity: sellQuantity,
        price: currentPrice,
        total: proceeds,
        timestamp: Date.now(),
      };

      const newPositions = { ...prev.positions };
      if (remaining < 1e-10) {
        delete newPositions[coin_id];
      } else {
        newPositions[coin_id] = {
          ...pos,
          quantity: remaining,
          total_invested: pos.avg_buy_price * remaining,
        };
      }

      return {
        balance: prev.balance + proceeds,
        positions: newPositions,
        trades: [trade, ...prev.trades],
      };
    });
    return { ok: true };
  }, []);

  const reset = useCallback(() => {
    const fresh: PaperTradingState = {
      balance: STARTING_BALANCE,
      positions: {},
      trades: [],
    };
    setState(fresh);
    saveState(fresh);
  }, []);

  return {
    balance: state.balance,
    positions: state.positions,
    trades: state.trades,
    buy,
    sell,
    reset,
  };
}
