"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"
import { Calendar, Send } from "lucide-react"

export default function BakerLeavePage() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Leave Request</h1>
        </div>
        <Card>
          <CardContent className="py-12 text-center">
            <Calendar className="mx-auto mb-4 size-12 text-accent" />
            <h2 className="text-lg font-semibold text-foreground">Request Submitted</h2>
            <p className="mt-2 text-sm text-muted-foreground">Your leave request has been submitted and is pending owner approval.</p>
            <Button variant="outline" className="mt-4" onClick={() => setSubmitted(false)}>Submit Another</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Leave Request</h1>
        <p className="text-sm text-muted-foreground">Submit a leave request for approval</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-xs text-muted-foreground">Annual Leave</p>
            <p className="text-2xl font-bold text-foreground">9 <span className="text-sm font-normal text-muted-foreground">/ 12 days</span></p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-xs text-muted-foreground">Sick Leave</p>
            <p className="text-2xl font-bold text-foreground">8 <span className="text-sm font-normal text-muted-foreground">/ 10 days</span></p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-xs text-muted-foreground">Emergency Leave</p>
            <p className="text-2xl font-bold text-foreground">3 <span className="text-sm font-normal text-muted-foreground">/ 3 days</span></p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">New Leave Request</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label>Leave Type</Label>
                <Select required>
                  <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="annual">Annual Leave</SelectItem>
                    <SelectItem value="sick">Sick Leave</SelectItem>
                    <SelectItem value="emergency">Emergency Leave</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Duration</Label>
                <Select required>
                  <SelectTrigger><SelectValue placeholder="Select duration" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 day</SelectItem>
                    <SelectItem value="2">2 days</SelectItem>
                    <SelectItem value="3">3 days</SelectItem>
                    <SelectItem value="5">5 days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="start">Start Date</Label>
                <Input id="start" type="date" required />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="end">End Date</Label>
                <Input id="end" type="date" required />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="reason">Reason</Label>
              <Textarea id="reason" placeholder="Describe your reason for leave..." rows={3} required />
            </div>
            <Button type="submit" className="w-fit">
              <Send className="mr-2 size-4" /> Submit Request
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
