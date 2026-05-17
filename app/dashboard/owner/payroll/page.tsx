import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wallet } from "lucide-react"

const employees = [
  { name: "Komang Baker", role: "Baker", baseSalary: 4500000, deductions: 0, bonus: 500000, totalLeave: 3, unpaidLeave: 0 },
  { name: "Made Baker", role: "Baker", baseSalary: 4500000, deductions: 150000, bonus: 300000, totalLeave: 3, unpaidLeave: 1 },
  { name: "Wayan Decorator", role: "Decorator", baseSalary: 4000000, deductions: 0, bonus: 400000, totalLeave: 1, unpaidLeave: 0 },
  { name: "Putu Decorator", role: "Decorator", baseSalary: 4000000, deductions: 0, bonus: 200000, totalLeave: 2, unpaidLeave: 0 },
  { name: "Ketut Admin", role: "Admin", baseSalary: 5000000, deductions: 0, bonus: 600000, totalLeave: 0, unpaidLeave: 0 },
]

function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price)
}

export default function PayrollPage() {
  const totalPayroll = employees.reduce((s, e) => s + e.baseSalary - e.deductions + e.bonus, 0)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Payroll Management</h1>
        <p className="text-sm text-muted-foreground">Monthly payroll calculations and employee compensation</p>
      </div>

      <Card>
        <CardContent className="flex items-center gap-4 p-4">
          <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-accent">
            <Wallet className="size-5" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total Monthly Payroll</p>
            <p className="text-2xl font-bold text-foreground">{formatPrice(totalPayroll)}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Employee Payroll - May 2026</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="p-4 font-medium text-muted-foreground">Employee</th>
                  <th className="p-4 font-medium text-muted-foreground">Role</th>
                  <th className="p-4 font-medium text-muted-foreground">Base Salary</th>
                  <th className="p-4 font-medium text-muted-foreground">Deductions</th>
                  <th className="p-4 font-medium text-muted-foreground">Bonus</th>
                  <th className="p-4 font-medium text-muted-foreground">Net Pay</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => {
                  const net = emp.baseSalary - emp.deductions + emp.bonus
                  return (
                    <tr key={emp.name} className="border-b border-border/50 last:border-0">
                      <td className="p-4 font-medium">{emp.name}</td>
                      <td className="p-4"><Badge variant="secondary">{emp.role}</Badge></td>
                      <td className="p-4 text-muted-foreground">{formatPrice(emp.baseSalary)}</td>
                      <td className="p-4 text-destructive">{emp.deductions > 0 ? `-${formatPrice(emp.deductions)}` : "-"}</td>
                      <td className="p-4 text-chart-2">+{formatPrice(emp.bonus)}</td>
                      <td className="p-4 font-bold">{formatPrice(net)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
