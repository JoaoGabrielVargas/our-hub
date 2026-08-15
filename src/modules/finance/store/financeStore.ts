import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Transaction } from "../types";

type FinanceState = {
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  removeTransaction: (id: string) => void;
};

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      transactions: [],

      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [...state.transactions, transaction],
        })),

      removeTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter(
            (transaction) => transaction.id !== id,
          ),
        })),
    }),
    {
      name: "our-hub-finance",
    },
  ),
);