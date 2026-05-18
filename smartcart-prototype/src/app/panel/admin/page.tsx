"use client";

import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { UserCog, Users, Store, Package, AlertTriangle, CheckCircle, XCircle, Clock, DollarSign, TrendingUp } from "lucide-react";

const stats = [
  { label: "Total Users", value: "8,432", icon: Users, change: "+234 this week", color: "text-blue-600" },
  { label: "Active Sellers", value: "156", icon: Store, change: "12 pending", color: "text-purple-600" },
  { label: "Total Orders", value: "12,847", icon: Package, change: "+1,234 this month", color: "text-green-600" },
  { label: "Revenue This Month", value: "$42,563", icon: DollarSign, change: "+8.2% from last month", color: "text-primary" },
];

const pendingReviews = [
  { id: "r-1", type: "Seller", name: "TechWorld Store", detail: "Electronics vendor, 50+ products", status: "pending" },
  { id: "r-2", type: "Dispute", name: "Order #4521", detail: "Customer claims item not received", status: "pending" },
  { id: "r-3", type: "Content", name: "Product listing flagged", detail: "Inappropriate image in listing #892", status: "pending" },
  { id: "r-4", type: "Rider", name: "Alex Johnson", detail: "Background check completed", status: "approved" },
];

const topSellers = [
  { name: "TechWorld Store", revenue: "$12,450", orders: 234, rating: 4.8 },
  { name: "Fashion Hub", revenue: "$8,920", orders: 189, rating: 4.6 },
  { name: "Home Essentials", revenue: "$6,340", orders: 156, rating: 4.5 },
  { name: "Sports Direct", revenue: "$4,210", orders: 98, rating: 4.7 },
];

export default function AdminPanel() {
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <UserCog className="h-6 w-6 text-orange-500" />
            <h1 className="text-3xl font-bold tracking-tight">Admin Panel</h1>
          </div>
          <p className="text-muted-foreground">Platform administration, user management & content moderation</p>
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
        {/* Pending Reviews */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Pending Reviews</CardTitle>
            <CardDescription>Items requiring admin attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingReviews.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div className="flex items-start gap-3">
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
                      item.type === "Seller" ? "bg-purple-100" : item.type === "Dispute" ? "bg-red-100" : item.type === "Content" ? "bg-yellow-100" : "bg-blue-100"
                    }`}>
                      {item.type === "Seller" ? <Store className="h-4 w-4 text-purple-600" /> :
                       item.type === "Dispute" ? <AlertTriangle className="h-4 w-4 text-red-600" /> :
                       item.type === "Content" ? <Package className="h-4 w-4 text-yellow-600" /> :
                       <Users className="h-4 w-4 text-blue-600" />}
                    </div>
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.detail}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={item.status === "approved" ? "default" : item.status === "pending" ? "secondary" : "destructive"} className="capitalize">
                      {item.status}
                    </Badge>
                    {item.status === "pending" && (
                      <div className="flex gap-1">
                        <Button size="sm" className="h-7 w-7 p-0 bg-green-600 hover:bg-green-700"><CheckCircle className="h-3.5 w-3.5" /></Button>
                        <Button size="sm" variant="outline" className="h-7 w-7 p-0 text-red-600"><XCircle className="h-3.5 w-3.5" /></Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Sellers */}
        <Card>
          <CardHeader>
            <CardTitle>Top Sellers</CardTitle>
            <CardDescription>By revenue this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topSellers.map((seller, i) => (
                <div key={seller.name} className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{seller.name}</p>
                    <p className="text-xs text-muted-foreground">{seller.orders} orders • ⭐ {seller.rating}</p>
                  </div>
                  <p className="text-sm font-semibold">{seller.revenue}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Platform Metrics */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Platform Metrics</CardTitle>
          <CardDescription>Key performance indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-sm text-muted-foreground">Group Buy Success Rate</p>
              <p className="text-2xl font-bold mt-1">78%</p>
              <Progress value={78} className="h-2 mt-2" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg Delivery Time</p>
              <p className="text-2xl font-bold mt-1">2.4 days</p>
              <Progress value={65} className="h-2 mt-2 [&>div]:bg-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">User Retention</p>
              <p className="text-2xl font-bold mt-1">85%</p>
              <Progress value={85} className="h-2 mt-2 [&>div]:bg-blue-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Dispute Resolution</p>
              <p className="text-2xl font-bold mt-1">94%</p>
              <Progress value={94} className="h-2 mt-2 [&>div]:bg-purple-500" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
