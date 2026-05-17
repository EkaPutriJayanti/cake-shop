import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, AlertTriangle, Package, Cake } from "lucide-react"

const predictions = {
  date: "Tomorrow - May 18, 2026",
  isWeekend: false,
  specialEvent: null,
  bakerOnLeave: false,
  decoratorOnLeave: false,
  products: [
    { name: "Custom Cake", predicted: 8, trend: "+2 from avg", confidence: "High" },
    { name: "Bento Cake", predicted: 15, trend: "+5 from avg", confidence: "High" },
  ],
  ingredients: [
    { name: "Wheat Flour", needed: "6 kg", inStock: "15 kg", status: "ok" },
    { name: "Eggs", needed: "100 pcs", inStock: "200 pcs", status: "ok" },
    { name: "Granulated Sugar", needed: "3 kg", inStock: "8 kg", status: "ok" },
    { name: "Butter", needed: "4 kg", inStock: "5 kg", status: "low" },
    { name: "Cake Boxes", needed: "20 pcs", inStock: "45 pcs", status: "ok" },
    { name: "Fondant White", needed: "2 kg", inStock: "1 kg", status: "critical" },
  ],
  capacityAdjustment: "100% (No adjustments)",
  formula: "Sales Trend x Weekend Multiplier (1.0) x Seasonal Multiplier (1.0) x Capacity (100%)",
}

export default function PredictionPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Production Prediction</h1>
        <p className="text-sm text-muted-foreground">AI-powered production forecasting based on sales data</p>
      </div>

      <Card className="border-accent/30 bg-accent/5">
        <CardContent className="p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Prediction for: {predictions.date}</p>
              <p className="text-xs text-muted-foreground">Generated at 8:00 PM WITA</p>
            </div>
            <div className="text-xs text-muted-foreground">
              <p>Weekend: {predictions.isWeekend ? "Yes (2x multiplier)" : "No"}</p>
              <p>Capacity: {predictions.capacityAdjustment}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Cake className="size-5 text-accent" />
              Production Recommendation
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {predictions.products.map((product) => (
              <div key={product.name} className="flex items-center justify-between rounded-lg bg-secondary p-4">
                <div>
                  <p className="font-semibold text-foreground">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.trend}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-accent">{product.predicted}</p>
                  <Badge variant="secondary">{product.confidence}</Badge>
                </div>
              </div>
            ))}
            <p className="text-xs text-muted-foreground">
              Formula: {predictions.formula}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Package className="size-5 text-accent" />
              Ingredient Requirements
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="p-3 font-medium text-muted-foreground">Ingredient</th>
                  <th className="p-3 font-medium text-muted-foreground">Needed</th>
                  <th className="p-3 font-medium text-muted-foreground">In Stock</th>
                  <th className="p-3 font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {predictions.ingredients.map((item) => (
                  <tr key={item.name} className={`border-b border-border/50 last:border-0 ${item.status === "critical" ? "bg-destructive/5" : ""}`}>
                    <td className="p-3 font-medium">{item.name}</td>
                    <td className="p-3 text-muted-foreground">{item.needed}</td>
                    <td className="p-3 text-muted-foreground">{item.inStock}</td>
                    <td className="p-3">
                      {item.status === "ok" && <Badge variant="secondary">OK</Badge>}
                      {item.status === "low" && <Badge variant="outline">Low</Badge>}
                      {item.status === "critical" && <Badge variant="destructive">Order Now</Badge>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Prediction Flow</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {["Sales History", "Prediction Engine", "Production Plan", "Ingredient Calc", "Inventory Check", "Purchase Alert"].map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-md bg-secondary px-3 py-1.5 font-medium text-foreground">{step}</span>
                {i < 5 && <span className="text-muted-foreground">{"-->"}</span>}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
