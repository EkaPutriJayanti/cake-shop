import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { FileText, TrendingUp, Star, Clock } from "lucide-react"

const kpis = [
  { name: "Order Completion Rate", value: 94, target: 95, unit: "%", status: "On Track" },
  { name: "Average Production Time", value: 4.2, target: 4, unit: "hours", status: "Needs Improvement" },
  { name: "Customer Satisfaction", value: 4.8, target: 4.5, unit: "/5", status: "Exceeding" },
  { name: "On-Time Delivery", value: 91, target: 90, unit: "%", status: "On Track" },
  { name: "Inventory Accuracy", value: 88, target: 95, unit: "%", status: "Below Target" },
  { name: "Revenue Growth (MoM)", value: 12, target: 10, unit: "%", status: "Exceeding" },
]

export default function KPIPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">KPI Reports</h1>
        <p className="text-sm text-muted-foreground">Key Performance Indicators for May 2026</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {kpis.map((kpi) => {
          const progress = Math.min((kpi.value / kpi.target) * 100, 100)
          const isGood = kpi.status === "Exceeding" || kpi.status === "On Track"
          return (
            <Card key={kpi.name}>
              <CardContent className="p-4">
                <p className="text-sm font-medium text-foreground">{kpi.name}</p>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-foreground">{kpi.value}</span>
                  <span className="text-sm text-muted-foreground">{kpi.unit}</span>
                </div>
                <Progress value={progress} className="mt-3 h-2" />
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Target: {kpi.target}{kpi.unit}</span>
                  <span className={isGood ? "text-chart-2" : "text-destructive"}>{kpi.status}</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
