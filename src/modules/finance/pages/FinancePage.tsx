import { Plus } from "lucide-react";
import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { TransactionForm } from "../components/TransactionForm";
import { useFinanceStore } from "../store/financeStore";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function FinancePage() {
  const [isTransactionDialogOpen, setIsTransactionDialogOpen] =
    useState(false);

  const transactions = useFinanceStore(
    (state) => state.transactions,
  );

  const addTransaction = useFinanceStore(
    (state) => state.addTransaction,
  );

  const incomeTransactions = transactions.filter(
    (transaction) => transaction.type === "income",
  );

  const expenseTransactions = transactions.filter(
    (transaction) => transaction.type === "expense",
  );

  const income = incomeTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0,
  );

  const expenses = expenseTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0,
  );

  const balance = income - expenses;

  return (
    <main className="space-y-6 p-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Financeiro
          </h1>

          <p className="mt-1 text-muted-foreground">
            Acompanhe as entradas e saídas do casal.
          </p>
        </div>

        <div className="text-right">
          <p className="text-sm text-muted-foreground">
            Saldo
          </p>

          <p className="text-2xl font-semibold">
            {currencyFormatter.format(balance)}
          </p>
        </div>
      </header>

      <section className="grid lg:grid-cols-2">
        {/* Entradas */}
        <div className="pb-6 lg:pr-8">
          <div className="mb-5">
            <p className="text-sm font-medium">
              Entradas
            </p>

            <p className="mt-2 text-2xl font-semibold text-emerald-500">
              {currencyFormatter.format(income)}
            </p>
          </div>

          <div className="divide-y">
            {incomeTransactions.length === 0 ? (
              <div className="p-8 text-center text-sm text-muted-foreground">
                Nenhuma entrada registrada.
              </div>
            ) : (
              incomeTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between gap-4 p-4"
                >
                  <div>
                    <p className="text-sm font-medium">
                      {transaction.description}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {transaction.date}
                    </p>
                  </div>

                  <p className="shrink-0 text-sm font-medium text-emerald-500">
                    + {currencyFormatter.format(transaction.amount)}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Saídas */}
        <div className="border-t pt-6 lg:border-t-0 lg:border-l lg:pl-8">
          <div className="mb-5">
            <p className="text-sm font-medium">
              Saídas
            </p>

            <p className="mt-2 text-2xl font-semibold text-destructive">
              {currencyFormatter.format(expenses)}
            </p>
          </div>

          <div className="divide-y">
            {expenseTransactions.length === 0 ? (
              <div className="p-8 text-center text-sm text-muted-foreground">
                Nenhuma saída registrada.
              </div>
            ) : (
              expenseTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between gap-4 p-4"
                >
                  <div>
                    <p className="text-sm font-medium">
                      {transaction.description}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {transaction.date}
                    </p>
                  </div>

                  <p className="shrink-0 text-sm font-medium text-destructive">
                    - {currencyFormatter.format(transaction.amount)}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <div className="flex justify-end">
        <Button
          type="button"
          onClick={() => setIsTransactionDialogOpen(true)}
        >
          <Plus />
          Nova transação
        </Button>
      </div>

      <Dialog
        open={isTransactionDialogOpen}
        onOpenChange={setIsTransactionDialogOpen}
      >
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Nova transação</DialogTitle>

            <DialogDescription>
              Adicione uma entrada ou saída financeira.
            </DialogDescription>
          </DialogHeader>

          <TransactionForm
            onSubmit={(transaction) => {
              addTransaction({
                id: crypto.randomUUID(),
                ...transaction,
              });

              setIsTransactionDialogOpen(false);
            }}
            onCancel={() =>
              setIsTransactionDialogOpen(false)
            }
          />
        </DialogContent>
      </Dialog>
    </main>
  );
}