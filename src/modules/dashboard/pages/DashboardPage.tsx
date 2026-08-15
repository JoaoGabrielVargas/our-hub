import { ArrowDown, ArrowUp, CalendarDays, ShoppingCart, Wallet } from "lucide-react";

const dashboardData = {
  financial: {
    balance: 3240,
    income: 6500,
    expenses: 3260,
  },
  upcomingBills: [
    { description: "Internet", amount: 120, dueDate: "12 ago" },
    { description: "Energia", amount: 180, dueDate: "15 ago" },
    { description: "Netflix", amount: 55, dueDate: "18 ago" },
  ],
  shopping: {
    totalItems: 8,
    items: ["Leite", "Café", "Arroz"],
  },
  entertainment: {
    movies: 12,
    series: 3,
  },
};

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function DashboardPage() {
  return (
    <main className="space-y-6 p-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">
          Bom dia
        </h1>

        <p className="text-muted-foreground">
          Segunda-feira, 10 de agosto
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border bg-card p-5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Wallet className="size-4" />
            Saldo do mês
          </div>

          <p className="mt-3 text-2xl font-semibold">
            {currencyFormatter.format(dashboardData.financial.balance)}
          </p>
        </div>

        <div className="rounded-lg border bg-card p-5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ArrowUp className="size-4" />
            Entradas
          </div>

          <p className="mt-3 text-2xl font-semibold text-emerald-500">
            {currencyFormatter.format(dashboardData.financial.income)}
          </p>
        </div>

        <div className="rounded-lg border bg-card p-5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ArrowDown className="size-4" />
            Saídas
          </div>

          <p className="mt-3 text-2xl font-semibold text-destructive">
            {currencyFormatter.format(dashboardData.financial.expenses)}
          </p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border bg-card">
          <div className="border-b p-5">
            <h2 className="font-medium">Próximas contas</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Contas previstas para os próximos dias
            </p>
          </div>

          <div className="divide-y">
            {dashboardData.upcomingBills.map((bill) => (
              <div
                key={bill.description}
                className="flex items-center justify-between p-4"
              >
                <div>
                  <p className="text-sm font-medium">{bill.description}</p>

                  <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                    <CalendarDays className="size-3" />
                    {bill.dueDate}
                  </p>
                </div>

                <span className="text-sm font-medium">
                  {currencyFormatter.format(bill.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border bg-card">
          <div className="border-b p-5">
            <h2 className="font-medium">Lista de compras</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {dashboardData.shopping.totalItems} itens na lista
            </p>
          </div>

          <div className="p-5">
            <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
              <ShoppingCart className="size-4" />
              Próximos itens
            </div>

            <ul className="space-y-3">
              {dashboardData.shopping.items.map((item) => (
                <li key={item} className="text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="rounded-lg border bg-card p-5">
        <h2 className="font-medium">Entretenimento</h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground">
              Filmes para assistir
            </p>

            <p className="mt-1 text-2xl font-semibold">
              {dashboardData.entertainment.movies}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Séries em andamento
            </p>

            <p className="mt-1 text-2xl font-semibold">
              {dashboardData.entertainment.series}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}