"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, CheckCircle2, XCircle, Clock } from "lucide-react"

interface LeaveRequest {
  id: number
  employee: string
  role: string
  type: string
  startDate: string
  endDate: string
  days: number
  reason: string
  status: "pending" | "approved" | "rejected"
}

const initialRequests: LeaveRequest[] = [
  { id: 1, employee: "Komang Baker", role: "Baker", type: "Annual", startDate: "May 25", endDate: "May 27", days: 3, reason: "Family ceremony", status: "pending" },
  { id: 2, employee: "Wayan Decorator", role: "Decorator", type: "Sick", startDate: "May 18", endDate: "May 18", days: 1, reason: "Feeling unwell", status: "pending" },
  { id: 3, employee: "Made Baker", role: "Baker", type: "Annual", startDate: "May 10", endDate: "May 12", days: 3, reason: "Vacation", status: "approved" },
]

export default function AdminLeavePage() {
  const [requests, setRequests] = useState(initialRequests)

  const updateStatus = (id: number, status: "approved" | "rejected") => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r))
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Leave Requests</h1>
        <p className="text-sm text-muted-foreground">Review and manage employee leave requests</p>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="p-4 font-medium text-muted-foreground">Employee</th>
                  <th className="p-4 font-medium text-muted-foreground">Role</th>
                  <th className="p-4 font-medium text-muted-foreground">Type</th>
                  <th className="p-4 font-medium text-muted-foreground">Period</th>
                  <th className="p-4 font-medium text-muted-foreground">Days</th>
                  <th className="p-4 font-medium text-muted-foreground">Reason</th>
                  <th className="p-4 font-medium text-muted-foreground">Status</th>
                  <th className="p-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((req) => (
                  <tr key={req.id} className="border-b border-border/50 last:border-0">
                    <td className="p-4 font-medium">{req.employee}</td>
                    <td className="p-4 text-muted-foreground">{req.role}</td>
                    <td className="p-4">{req.type}</td>
                    <td className="p-4 text-muted-foreground">{req.startDate} - {req.endDate}</td>
                    <td className="p-4">{req.days}</td>
                    <td className="p-4 text-muted-foreground">{req.reason}</td>
                    <td className="p-4">
                      <Badge variant={req.status === "approved" ? "secondary" : req.status === "rejected" ? "destructive" : "outline"} className="capitalize">
                        {req.status}
                      </Badge>
                    </td>
                    <td className="p-4">
                      {req.status === "pending" && (
                        <div className="flex items-center gap-1">
                          <Button size="icon" variant="ghost" className="text-chart-2" onClick={() => updateStatus(req.id, "approved")} aria-label="Approve">
                            <CheckCircle2 className="size-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="text-destructive" onClick={() => updateStatus(req.id, "rejected")} aria-label="Reject">
                            <XCircle className="size-4" />
                          </Button>
                        </div>
                      )}
                    </td>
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
