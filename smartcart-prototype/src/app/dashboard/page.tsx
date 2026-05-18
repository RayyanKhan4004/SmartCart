"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  SplitSquareHorizontal,
  Gift,
  Package,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  Bell,
  Settings,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { groupBuys, splitBuys, giftEvents } from "@/lib/data";

const stats = [
  { label: "Total Orders", value: "12", icon: Package, change: "+2 this week", color: "text-blue-600" },
  { label: "Active Groups", value: "3", icon: Users, change: "1 ending soon", color: "text-green-600" },
  { label: "Total Saved", value: "$156.40", icon: DollarSign, change: "Across all orders", color: "text-primary" },
  { label: "Contributions", value: "$89.97", icon: TrendingUp, change: "In split buys & gifts", color: "text-purple-600" },
];

const recentActivity = [
  { id: 1, type: "group-buy", text: "Joined Wireless Headphones group buy", time: "2 hours ago", icon: Users },
  { id: 2, type: "split-buy", text: "Contributed $66.66 to Smart Watch Pro", time: "1 day ago", icon: SplitSquareHorizontal },
  { id: 3, type: "gift", text: "Added $30 to Sarah&apos;s birthday gift", time: "2 days ago", icon: Gift },
  { id: 4, type: "order", text: "Standard order: Organic Coffee Maker", time: "3 days ago", icon: ShoppingCart },
  { id: 5, type: "complete", text: "Split Buy completed: Espresso Machine", time: "5 days ago", icon: CheckCircle },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="mt-2 text-muted-foreground">Welcome back! Here&apos;s your shopping overview.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Bell className="h-4 w-4" /> Notifications
          </Button>
          <Button variant="outline" className="gap-2">
            <Settings className="h-4 w-4" /> Settings
          </Button>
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
        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
                    <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center shrink-0">
                      <Icon className="h-4 w-4 text-accent-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">{activity.text}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                        <Clock className="h-3 w-3" />
                        {activity.time}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start gap-2" variant="outline">
              <ShoppingCart className="h-4 w-4" /> Browse Products
            </Button>
            <Button className="w-full justify-start gap-2" variant="outline">
              <Users className="h-4 w-4" /> Join Group Buy
            </Button>
            <Button className="w-full justify-start gap-2" variant="outline">
              <SplitSquareHorizontal className="h-4 w-4" /> Start Split Buy
            </Button>
            <Button className="w-full justify-start gap-2" variant="outline">
              <Gift className="h-4 w-4" /> Create Gift Event
            </Button>
            <Button className="w-full justify-start gap-2" variant="outline">
              <User className="h-4 w-4" /> Edit Profile
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Active Participations */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Your Active Participations</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Group Buy */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <Badge className="bg-green-100 text-green-700">Group Buy</Badge>
                <Badge variant="outline" className="text-xs">Active</Badge>
              </div>
              <h3 className="font-semibold">Wireless Bluetooth Headphones</h3>
              <div className="mt-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Group progress</span>
                  <span className="font-medium">3/5 members</span>
                </div>
                <Progress value={60} className="h-2" />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-bold text-primary">$79.99</span>
                <span className="text-xs text-muted-foreground">2 days left</span>
              </div>
            </CardContent>
          </Card>

          {/* Split Buy */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <Badge className="bg-purple-100 text-purple-700">Split Buy</Badge>
                <Badge variant="outline" className="text-xs">Active</Badge>
              </div>
              <h3 className="font-semibold">Smart Watch Pro</h3>
              <div className="mt-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Funding progress</span>
                  <span className="font-medium">$133.32 / $199.99</span>
                </div>
                <Progress value={67} className="h-2" />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-bold">$66.66</span>
                <span className="text-xs text-muted-foreground">Your share</span>
              </div>
            </CardContent>
          </Card>

          {/* Gift */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <Badge className="bg-pink-100 text-pink-700">Gifting</Badge>
                <Badge variant="outline" className="text-xs">Active</Badge>
              </div>
              <h3 className="font-semibold">Sarah&apos;s Birthday Gift</h3>
              <div className="mt-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Collected</span>
                  <span className="font-medium">$89.99 / $149.99</span>
                </div>
                <Progress value={60} className="h-2" />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-bold">$30.00</span>
                <span className="text-xs text-muted-foreground">Your contribution</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
