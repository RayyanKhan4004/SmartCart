"use client";

import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Shield, DollarSign, Users, Store, Truck, TrendingUp, AlertTriangle, CheckCircle, Clock, Eye, UserCog, Settings } from "lucide-react";

const stats = [
  { label: "Total Revenue", value: "$124,563", icon: DollarSign, change: "+12.5% from last month", color: "text-green-600" },
  { label: "Total Users", value: "8,432", icon: Users, change: "+234 this week", color: "text-blue-600" },
  { label: "Active Sellers", value: "156", icon: Store, change: "12 pending approval", color: "text-purple-600" },
  { label: "Active Riders", value: "89", icon: Truck, change: "5 on duty now", color: "text-orange-600" },
];

const recentApplications = [
  { id: "app-1", name: "Sarah Wilson", role: "Seller", status: "pending", date: "2024-12-20", experience: "3 years e-commerce" },
  { id: "app-2", name: "Mike Chen", role: "Rider", status: "pending", date: "2024-12-19", experience: "2 years delivery" },
  { id: "app-3", name: "Lisa Park", role: "Sub Admin", status: "pending", date: "2024-12-18", experience: "5 years operations" },
  { id: "app-4", name: "Tom Brown", role: "Seller", status: "approved", date: "2024-12-17", experience: "1 year retail" },
  { id: "app-5", name: "Amy White", role: "Admin", status: "rejected", date: "2024-12-16", experience: "None" },
];

const systemHealth = [
  { label: "Server Uptime", value: 99.9, status: "healthy" },
  { label: "Database Load", value: 45, status: "healthy" },
  { label: "API Response Time", value: 78, status: "warning" },
  { label: "Storage Usage", value: 62, status: "healthy" },
];

export default function SuperAdminPanel() {
  const { user, pendingApplications, approveApplication, rejectApplication } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Shield className="h-6 w-6 text-red-500" />
            <h1 className="text-3xl font-bold tracking-tight">Super Admin Panel</h1>
          </div>
          <p className="text-muted-foreground">Overall control & management of the entire platform</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2"><UserCog className="h-4 w-4" /> Manage Admins</Button>
          <Button variant="outline" className="gap-2"><Settings className="h-4 w-4" /> System Settings</Button>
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
        {/* Role Applications */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Role Applications</CardTitle>
            <CardDescription>Review and manage role applications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingApplications.map((app) => (
                <div key={app.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div>
                    <p className="font-medium">{app.userName}</p>
                    <p className="text-xs text-muted-foreground">
                      Applying for <span className="capitalize font-medium">{app.targetRole.replace("-", " ")}</span> • {app.appliedAt}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">{app.experience}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => approveApplication(app.id)}>
                      <CheckCircle className="h-3.5 w-3.5 mr-1" /> Approve
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50" onClick={() => rejectApplication(app.id)}>
                      <AlertTriangle className="h-3.5 w-3.5 mr-1" /> Reject
                    </Button>
                  </div>
                </div>
              ))}
              {pendingApplications.length === 0 && (
                <p className="text-center text-muted-foreground py-4">No pending applications</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* System Health */}
        <Card>
          <CardHeader>
            <CardTitle>System Health</CardTitle>
            <CardDescription>Platform infrastructure status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {systemHealth.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">{item.label}</span>
                    <span className={`font-medium ${item.status === "warning" ? "text-yellow-600" : "text-green-600"}`}>
                      {item.value}%
                    </span>
                  </div>
                  <Progress value={item.value} className={`h-2 ${item.status === "warning" ? "[&>div]:bg-yellow-500" : "[&>div]:bg-green-500"}`} />
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 rounded-lg bg-green-50 text-green-700 text-sm flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              All systems operational
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Breakdown */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Revenue Breakdown</CardTitle>
          <CardDescription>Revenue streams across the platform</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="p-4 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground">Commission (2-5%)</p>
              <p className="text-xl font-bold mt-1">$45,230</p>
              <p className="text-xs text-green-600 mt-1">36.3% of total</p>
            </div>
            <div className="p-4 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground">Delivery Fees ($2-8)</p>
              <p className="text-xl font-bold mt-1">$28,450</p>
              <p className="text-xs text-green-600 mt-1">22.8% of total</p>
            </div>
            <div className="p-4 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground">Seller Listings ($10-50/mo)</p>
              <p className="text-xl font-bold mt-1">$18,900</p>
              <p className="text-xs text-green-600 mt-1">15.2% of total</p>
            </div>
            <div className="p-4 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground">Group Margins (5-15%)</p>
              <p className="text-xl font-bold mt-1">$31,983</p>
              <p className="text-xs text-green-600 mt-1">25.7% of total</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
