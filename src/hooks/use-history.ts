'use client';

import { useState, useEffect, useCallback } from 'react';

const BROWSING_HISTORY_KEY = 'browsingHistory';
const PURCHASE_HISTORY_KEY = 'purchaseHistory';

type HistoryHook = {
  browsingHistory: string[];
  purchaseHistory: string[];
  addBrowsingHistory: (productId: string) => void;
  addPurchaseHistory: (productIds: string[]) => void;
};

const getStoredHistory = (key: string): string[] => {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const stored = window.localStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error(`Failed to parse ${key} from localStorage`, error);
    return [];
  }
};

export function useHistory(): HistoryHook {
  const [browsingHistory, setBrowsingHistory] = useState<string[]>([]);
  const [purchaseHistory, setPurchaseHistory] = useState<string[]>([]);

  useEffect(() => {
    setBrowsingHistory(getStoredHistory(BROWSING_HISTORY_KEY));
    setPurchaseHistory(getStoredHistory(PURCHASE_HISTORY_KEY));
  }, []);

  const addBrowsingHistory = useCallback((productId: string) => {
    setBrowsingHistory((prev) => {
      const newHistory = [...new Set([productId, ...prev])].slice(0, 20); // Keep last 20 unique items
      localStorage.setItem(BROWSING_HISTORY_KEY, JSON.stringify(newHistory));
      return newHistory;
    });
  }, []);

  const addPurchaseHistory = useCallback((productIds: string[]) => {
    setPurchaseHistory((prev) => {
      const newHistory = [...new Set([...productIds, ...prev])].slice(0, 50); // Keep last 50 unique items
      localStorage.setItem(PURCHASE_HISTORY_KEY, JSON.stringify(newHistory));
      return newHistory;
    });
  }, []);

  return { browsingHistory, purchaseHistory, addBrowsingHistory, addPurchaseHistory };
}
