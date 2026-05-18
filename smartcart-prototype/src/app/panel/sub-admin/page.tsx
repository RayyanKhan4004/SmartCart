"use client";

import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Settings, Package, Users, Truck, Clock, CheckCircle, AlertCircle, DollarSign, MessageSquare } from "lucide-react";

const stats = [
  { label: "Open Tickets", value: "23", icon: MessageSquare, change: "5 urgent", color: "text-red-600" },
  { label: "Orders Today", value: "147", icon: Package, change: "+12 from yesterday", color: "text-blue-600" },
  { label: "Active Riders", value: "34", icon: Truck, change: "8 on deliveries", color: "text-green-600" },
  { label: "Avg Response", value: "4.2 min", icon: Clock, change: "Target: < 5 min", color: "text-primary" },
];

const orders = [
  { id: "ORD-4521", customer: "John D.", items: 3, total: "$89.97", status: "processing", type: "Group Buy" },
  { id: "ORD-4520", customer: "Sarah M.", items: 1, total: "$149.99", status: "shipped", type: "Standard" },
  { id: "ORD-4519", customer: "Mike R.", items: 2, total: "$66.66", status: "pending", type: "Split Buy" },
  { id: "ORD-4518", customer: "Lisa P.", items: 1, total: "$129.99", status: "delivered", type: "Gifting" },
  { id: "ORD-4517", customer: "Tom H.", items: 5, total: "$234.50", status: "processing", type: "Group Buy" },
];

const supportTickets = [
  { id: "TK-234", user: "Alex W.", issue: "Order not received", priority: "high", status: "open" },
  { id: "TK-233", user: "Emma L.", issue: "Refund request", priority: "medium", status: "open" },
  { id: "TK-232", user: "Chris B.", issue: "Payment failed", priority: "high", status: "in-progress" },
  { id: "TK-231", user: "Diana K.", issue: "Product quality issue", priority: "low", status: "resolved" },
];

export default function SubAdminPanel() {
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Settings className="h-6 w-6 text-blue-500" />
            <h1 className="text-3xl font-bold tracking-tight">Sub Admin Panel</h1>
          </div>
          <p className="text-muted-foreground">Operational assistance - day-to-day platform operations & support</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                  </div>
                  <div className={`h-10 w-10 rounded-lg bg-secondary flex items-center justify-center ${stat.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Orders */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Orders requiring operational attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {orders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{order.id}</p>
                      <Badge variant="outline" className="text-xs">{order.type}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{order.customer} • {order.items} items • {order.total}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={`text-xs ${
                      order.status === "delivered" ? "bg-green-500" :
                      order.status === "shipped" ? "bg-blue-500" :
                      order.status === "processing" ? "bg-purple-500" :
                      "bg-yellow-500"
                    }`}>
                      {order.status}
                    </Badge>
                    <Button size="sm" variant="ghost" className="h-7 w-7 p-0"><Settings className="h-3.5 w-3.5" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Support Tickets */}
        <Card>
          <CardHeader>
            <CardTitle>Support Tickets</CardTitle>
            <CardDescription>Customer issues to resolve</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {supportTickets.map((ticket) => (
                <div key={ticket.id} className="p-3 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium">{ticket.id}</p>
                    <Badge className={`text-xs ${
                      ticket.priority === "high" ? "bg-red-500" :
                      ticket.priority === "medium" ? "bg-yellow-500" :
                      "bg-green-500"
                    }`}>
                      {ticket.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{ticket.user} - {ticket.issue}</p>
                  <div className="flex items-center justify-between mt-2">
                    <Badge variant="outline" className="text-xs capitalize">{ticket.status}</Badge>
                    <Button size="sm" variant="ghost" className="h-6 text-xs">View</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Operational Metrics */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Operational Metrics</CardTitle>
          <CardDescription>Today&apos;s performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-sm text-muted-foreground">Order Processing Rate</p>
              <p className="text-2xl font-bold mt-1">92%</p>
              <Progress value={92} className="h-2 mt-2 [&>div]:bg-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Ticket Resolution</p>
              <p className="text-2xl font-bold mt-1">87%</p>
              <Progress value={87} className="h-2 mt-2 [&>div]:bg-blue-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Rider Availability</p>
              <p className="text-2xl font-bold mt-1">76%</p>
              <Progress value={76} className="h-2 mt-2 [&>div]:bg-purple-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Customer Satisfaction</p>
              <p className="text-2xl font-bold mt-1">4.6/5</p>
              <Progress value={92} className="h-2 mt-2 [&>div]:bg-yellow-500" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
