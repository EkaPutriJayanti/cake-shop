"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle2, XCircle } from "lucide-react"

interface LeaveReq {
  id: number
  employee: string
  role: string
  type: string
  period: string
  days: number
  reason: string
  status: "pending" | "approved" | "rejected"
}

const initialReqs: LeaveReq[] = [
  { id: 1, employee: "Komang Baker", role: "Baker", type: "Annual", period: "May 25-27", days: 3, reason: "Family ceremony in Karangasem", status: "pending" },
  { id: 2, employee: "Wayan Decorator", role: "Decorator", type: "Sick", period: "May 18", days: 1, reason: "Feeling unwell", status: "pending" },
  { id: 3, employee: "Made Baker", role: "Baker", type: "Annual", period: "Jun 1-3", days: 3, reason: "Personal trip", status: "pending" },
]

export default function OwnerLeavePage() {
  const [reqs, setReqs] = useState(initialReqs)

  const update = (id: number, status: "approved" | "rejected") => {
    setReqs(prev => prev.map(r => r.id === id ? { ...r, status } : r))
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Leave Approval</h1>
        <p className="text-sm text-muted-foreground">Approve or reject employee leave requests</p>
      </div>

      <div className="flex flex-col gap-4">
        {reqs.map((req) => (
          <Card key={req.id}>
            <CardContent className="p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">{req.employee}</h3>
                    <Badge variant="secondary">{req.role}</Badge>
                    <Badge variant="outline">{req.type}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {req.period} ({req.days} days) &mdash; {req.reason}
                  </p>
                  {req.status !== "pending" && (
                    <Badge className="mt-2 capitalize" variant={req.status === "approved" ? "secondary" : "destructive"}>
                      {req.status}
                    </Badge>
                  )}
                </div>
                {req.status === "pending" && (
                  <div className="flex items-center gap-2">
                    <Button size="sm" onClick={() => update(req.id, "approved")} className="gap-1">
                      <CheckCircle2 className="size-4" /> Approve
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => update(req.id, "rejected")} className="gap-1">
                      <XCircle className="size-4" /> Reject
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
