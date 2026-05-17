import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const leaveHistory = [
  { id: 1, type: "Annual", startDate: "Apr 5, 2026", endDate: "Apr 6, 2026", days: 2, status: "approved", reason: "Family event" },
]

export default function DecoratorLeaveHistoryPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Leave History</h1>
        <p className="text-sm text-muted-foreground">Your past leave requests and status</p>
      </div>
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="p-4 font-medium text-muted-foreground">Type</th>
                  <th className="p-4 font-medium text-muted-foreground">Start</th>
                  <th className="p-4 font-medium text-muted-foreground">End</th>
                  <th className="p-4 font-medium text-muted-foreground">Days</th>
                  <th className="p-4 font-medium text-muted-foreground">Reason</th>
                  <th className="p-4 font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {leaveHistory.map((leave) => (
                  <tr key={leave.id} className="border-b border-border/50 last:border-0">
                    <td className="p-4 font-medium">{leave.type}</td>
                    <td className="p-4 text-muted-foreground">{leave.startDate}</td>
                    <td className="p-4 text-muted-foreground">{leave.endDate}</td>
                    <td className="p-4">{leave.days}</td>
                    <td className="p-4 text-muted-foreground">{leave.reason}</td>
                    <td className="p-4"><Badge variant="secondary" className="capitalize">{leave.status}</Badge></td>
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
