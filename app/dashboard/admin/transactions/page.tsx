import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, TrendingUp, CreditCard, Receipt } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const transactions = [
  { id: "TRX-001", order: "BCH-001", customer: "Made Ayu", amount: 350000, type: "income", method: "Transfer", date: "May 17, 2026", status: "verified" },
  { id: "TRX-002", order: "BCH-005", customer: "Ni Luh Dewi", amount: 180000, type: "income", method: "Cash", date: "May 17, 2026", status: "verified" },
  { id: "TRX-003", order: "BCH-006", customer: "Wayan Suci", amount: 85000, type: "income", method: "Transfer", date: "May 17, 2026", status: "verified" },
  { id: "TRX-004", order: "-", customer: "Supplier: Flour Co.", amount: 500000, type: "expense", method: "Transfer", date: "May 16, 2026", status: "verified" },
  { id: "TRX-005", order: "-", customer: "Supplier: Egg Farm", amount: 200000, type: "expense", method: "Cash", date: "May 16, 2026", status: "verified" },
]

function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price)
}

export default function TransactionsPage() {
  const totalIncome = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0)
  const totalExpense = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Transactions</h1>
        <p className="text-sm text-muted-foreground">Financial records and daily reports</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-chart-2">
              <TrendingUp className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Income</p>
              <p className="text-xl font-bold text-foreground">{formatPrice(totalIncome)}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-destructive">
              <CreditCard className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Expenses</p>
              <p className="text-xl font-bold text-foreground">{formatPrice(totalExpense)}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-accent">
              <DollarSign className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Net Profit</p>
              <p className="text-xl font-bold text-foreground">{formatPrice(totalIncome - totalExpense)}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Transaction History</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="p-4 font-medium text-muted-foreground">ID</th>
                  <th className="p-4 font-medium text-muted-foreground">Order</th>
                  <th className="p-4 font-medium text-muted-foreground">Party</th>
                  <th className="p-4 font-medium text-muted-foreground">Amount</th>
                  <th className="p-4 font-medium text-muted-foreground">Type</th>
                  <th className="p-4 font-medium text-muted-foreground">Method</th>
                  <th className="p-4 font-medium text-muted-foreground">Date</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr key={t.id} className="border-b border-border/50 last:border-0">
                    <td className="p-4 font-mono text-xs">{t.id}</td>
                    <td className="p-4 text-muted-foreground">{t.order}</td>
                    <td className="p-4 font-medium">{t.customer}</td>
                    <td className={`p-4 font-medium ${t.type === "income" ? "text-chart-2" : "text-destructive"}`}>
                      {t.type === "income" ? "+" : "-"}{formatPrice(t.amount)}
                    </td>
                    <td className="p-4">
                      <Badge variant={t.type === "income" ? "secondary" : "outline"}>
                        {t.type === "income" ? "Income" : "Expense"}
                      </Badge>
                    </td>
                    <td className="p-4 text-muted-foreground">{t.method}</td>
                    <td className="p-4 text-muted-foreground">{t.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
