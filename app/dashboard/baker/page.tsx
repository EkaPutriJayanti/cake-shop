"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Clock, CheckCircle2, AlertTriangle, ChevronRight } from "lucide-react"

type TaskStatus = "pending" | "dough_ready" | "decorating" | "finished"

interface ProductionTask {
  id: string
  orderId: string
  cake: string
  customer: string
  dueDate: string
  priority: "high" | "normal" | "low"
  bakerStatus: TaskStatus
  notes: string
}

const tasks: ProductionTask[] = [
  { id: "PT-001", orderId: "BCH-001", cake: "Custom Birthday Cake 20cm", customer: "Made Ayu", dueDate: "May 20", priority: "high", bakerStatus: "dough_ready", notes: "Pink theme" },
  { id: "PT-002", orderId: "BCH-008", cake: "Red Velvet Cake 16cm", customer: "Nyoman Ari", dueDate: "May 20", priority: "high", bakerStatus: "pending", notes: "Cream cheese frosting" },
  { id: "PT-003", orderId: "BCH-006", cake: "Bento Cake - Minimalist", customer: "Wayan Suci", dueDate: "May 19", priority: "normal", bakerStatus: "decorating", notes: "Simple cream with heart" },
  { id: "PT-004", orderId: "BCH-007", cake: "Floral Birthday Cake 24cm", customer: "Kadek Rai", dueDate: "May 21", priority: "normal", bakerStatus: "pending", notes: "Buttercream flowers" },
  { id: "PT-005", orderId: "BCH-004", cake: "Chocolate Fudge Cake 20cm", customer: "Gede Arta", dueDate: "May 18", priority: "low", bakerStatus: "finished", notes: "Extra ganache" },
]

const statusConfig: Record<TaskStatus, { label: string; variant: "default" | "secondary" | "outline"; progress: number; next?: TaskStatus; nextLabel?: string }> = {
  pending: { label: "Pending", variant: "outline", progress: 0, next: "dough_ready", nextLabel: "Dough Ready" },
  dough_ready: { label: "Dough Ready", variant: "secondary", progress: 33, next: "decorating", nextLabel: "Start Decorating" },
  decorating: { label: "Decorating", variant: "default", progress: 66, next: "finished", nextLabel: "Mark Finished" },
  finished: { label: "Finished", variant: "outline", progress: 100 },
}

const priorityConfig: Record<string, { label: string; color: string }> = {
  high: { label: "Urgent", color: "bg-destructive text-destructive-foreground" },
  normal: { label: "Normal", color: "bg-secondary text-secondary-foreground" },
  low: { label: "Low", color: "bg-muted text-muted-foreground" },
}

export default function BakerDashboardPage() {
  const [taskList, setTaskList] = useState(tasks)

  const updateTask = (taskId: string, newStatus: TaskStatus) => {
    setTaskList(prev => prev.map(t => t.id === taskId ? { ...t, bakerStatus: newStatus } : t))
  }

  const pendingCount = taskList.filter(t => t.bakerStatus === "pending").length
  const inProgressCount = taskList.filter(t => t.bakerStatus === "dough_ready" || t.bakerStatus === "decorating").length
  const finishedCount = taskList.filter(t => t.bakerStatus === "finished").length

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Production Schedule</h1>
        <p className="text-sm text-muted-foreground">Your daily baking tasks and progress</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
              <Clock className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Pending</p>
              <p className="text-xl font-bold">{pendingCount}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-accent">
              <AlertTriangle className="size-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">In Progress</p>
              <p className="text-xl font-bold">{inProgressCount}</p>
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
              <p className="text-xl font-bold">{finishedCount}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-4">
        {taskList.map((task) => {
          const sc = statusConfig[task.bakerStatus]
          const pc = priorityConfig[task.priority]
          return (
            <Card key={task.id}>
              <CardContent className="p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-foreground">{task.cake}</h3>
                      <Badge className={pc.color}>{pc.label}</Badge>
                      <Badge variant={sc.variant}>{sc.label}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {task.customer} &middot; Due: {task.dueDate} &middot; {task.notes}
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
