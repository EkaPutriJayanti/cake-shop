import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package } from "lucide-react"

const ingredients = [
  { name: "Wheat Flour", needed: "6 kg", inStock: "15 kg", status: "sufficient" },
  { name: "Eggs", needed: "100 pcs", inStock: "200 pcs", status: "sufficient" },
  { name: "Granulated Sugar", needed: "3 kg", inStock: "8 kg", status: "sufficient" },
  { name: "Butter", needed: "4 kg", inStock: "5 kg", status: "low" },
  { name: "Cream Cheese", needed: "2 kg", inStock: "2.5 kg", status: "low" },
  { name: "Cocoa Powder", needed: "1 kg", inStock: "3 kg", status: "sufficient" },
  { name: "Vanilla Extract", needed: "200ml", inStock: "500ml", status: "sufficient" },
  { name: "Red Food Color", needed: "50ml", inStock: "30ml", status: "critical" },
  { name: "Cake Boxes (20cm)", needed: "20 pcs", inStock: "45 pcs", status: "sufficient" },
  { name: "Fondant White", needed: "2 kg", inStock: "1 kg", status: "critical" },
]

const statusColors: Record<string, string> = {
  sufficient: "text-chart-2",
  low: "text-chart-4",
  critical: "text-destructive",
}

export default function IngredientsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Ingredient Needs</h1>
        <p className="text-sm text-muted-foreground">{"Today's production ingredient requirements"}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Package className="size-5 text-accent" />
            Required Ingredients
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="p-4 font-medium text-muted-foreground">Ingredient</th>
                  <th className="p-4 font-medium text-muted-foreground">Needed</th>
                  <th className="p-4 font-medium text-muted-foreground">In Stock</th>
                  <th className="p-4 font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {ingredients.map((item) => (
                  <tr key={item.name} className="border-b border-border/50 last:border-0">
                    <td className="p-4 font-medium text-foreground">{item.name}</td>
                    <td className="p-4 text-muted-foreground">{item.needed}</td>
                    <td className="p-4 text-muted-foreground">{item.inStock}</td>
                    <td className={`p-4 font-medium capitalize ${statusColors[item.status]}`}>{item.status}</td>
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
