import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Users } from "lucide-react"

const users = [
  { name: "Ketut Admin", email: "admin@luckyland.com", role: "Admin", status: "active", joined: "Jan 2025" },
  { name: "Komang Baker", email: "komang@luckyland.com", role: "Baker", status: "active", joined: "Mar 2025" },
  { name: "Made Baker", email: "made@luckyland.com", role: "Baker", status: "active", joined: "Mar 2025" },
  { name: "Wayan Decorator", email: "wayan@luckyland.com", role: "Decorator", status: "active", joined: "Apr 2025" },
  { name: "Putu Decorator", email: "putu@luckyland.com", role: "Decorator", status: "active", joined: "Jun 2025" },
  { name: "Owner", email: "owner@luckyland.com", role: "Owner", status: "active", joined: "Jan 2025" },
]

const roleColors: Record<string, string> = {
  Owner: "bg-primary text-primary-foreground",
  Admin: "bg-accent text-accent-foreground",
  Baker: "bg-chart-2 text-accent-foreground",
  Decorator: "bg-chart-5 text-accent-foreground",
}

export default function UserManagementPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">User Management</h1>
        <p className="text-sm text-muted-foreground">Manage team members and their roles</p>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="p-4 font-medium text-muted-foreground">User</th>
                  <th className="p-4 font-medium text-muted-foreground">Email</th>
                  <th className="p-4 font-medium text-muted-foreground">Role</th>
                  <th className="p-4 font-medium text-muted-foreground">Status</th>
                  <th className="p-4 font-medium text-muted-foreground">Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.email} className="border-b border-border/50 last:border-0">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-8">
                          <AvatarFallback className="bg-secondary text-xs">{user.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{user.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-muted-foreground">{user.email}</td>
                    <td className="p-4">
                      <Badge className={roleColors[user.role]}>{user.role}</Badge>
                    </td>
                    <td className="p-4">
                      <Badge variant="secondary" className="capitalize">{user.status}</Badge>
                    </td>
                    <td className="p-4 text-muted-foreground">{user.joined}</td>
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
