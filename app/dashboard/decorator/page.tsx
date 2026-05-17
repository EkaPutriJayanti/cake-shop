"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Palette, CheckCircle2, Clock, ChevronRight } from "lucide-react"

type DecStatus = "waiting" | "in_progress" | "finished"

interface DecTask {
  id: string
  orderId: string
  cake: string
  customer: string
  dueDate: string
  status: DecStatus
  design: string
}

const tasks: DecTask[] = [
  { id: "DT-001", orderId: "BCH-001", cake: "Custom Birthday Cake 20cm", customer: "Made Ayu", dueDate: "May 20", status: "in_progress", design: "Pink buttercream with fresh flowers" },
  { id: "DT-002", orderId: "BCH-006", cake: "Bento Cake - Minimalist", customer: "Wayan Suci", dueDate: "May 19", status: "in_progress", design: "Simple cream with heart" },
  { id: "DT-003", orderId: "BCH-007", cake: "Floral Birthday Cake 24cm", customer: "Kadek Rai", dueDate: "May 21", status: "waiting", design: "Pastel colors, buttercream flowers, rainbow sprinkles" },
  { id: "DT-004", orderId: "BCH-004", cake: "Chocolate Fudge Cake 20cm", customer: "Gede Arta", dueDate: "May 18", status: "finished", design: "Chocolate ganache drip, gold leaf accents" },
]

const statusCfg: Record<DecStatus, { label: string; variant: "default" | "secondary" | "outline"; progress: number; next?: DecStatus; nextLabel?: string }> = {
  waiting: { label: "Waiting for Baker", variant: "outline", progress: 0, next: "in_progress", nextLabel: "Start Decorating" },
  in_progress: { label: "Decorating", variant: "default", progress: 50, next: "finished", nextLabel: "Mark Finished" },
  finished: { label: "Finished", variant: "secondary", progress: 100 },
}

export default function DecoratorDashboardPage() {
  const [taskList, setTaskList] = useState(tasks)

  const updateTask = (taskId: string, newStatus: DecStatus) => {
    setTaskList(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t))
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Decoration Schedule</h1>
        <p className="text-sm text-muted-foreground">Your decoration tasks and design assignments</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
              <Clock className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Waiting</p>
              <p className="text-xl font-bold">{taskList.filter(t => t.status === "waiting").length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-accent">
              <Palette className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Decorating</p>
              <p className="text-xl font-bold">{taskList.filter(t => t.status === "in_progress").length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-chart-2">
              <CheckCircle2 className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Finished</p>
              <p className="text-xl font-bold">{taskList.filter(t => t.status === "finished").length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-4">
        {taskList.map((task) => {
          const sc = statusCfg[task.status]
          return (
            <Card key={task.id}>
              <CardContent className="p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-foreground">{task.cake}</h3>
                      <Badge variant={sc.variant}>{sc.label}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {task.customer} &middot; Due: {task.dueDate}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Design: {task.design}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <Progress value={sc.progress} className="h-2 w-32" />
                      <span className="text-xs text-muted-foreground">{sc.progress}%</span>
                    </div>
                  </div>
                  {sc.next && (
                    <Button size="sm" onClick={() => updateTask(task.id, sc.next!)}>
                      {sc.nextLabel} <ChevronRight className="ml-1 size-3" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
