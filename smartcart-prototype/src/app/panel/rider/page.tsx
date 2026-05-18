"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Truck, DollarSign, MapPin, Clock, CheckCircle, Package, Navigation, Phone, Star, TrendingUp } from "lucide-react";

const stats = [
  { label: "Today&apos;s Deliveries", value: "8", icon: Package, change: "3 completed", color: "text-blue-600" },
  { label: "Today&apos;s Earnings", value: "$42.00", icon: DollarSign, change: "8 deliveries × $2-8", color: "text-green-600" },
  { label: "Rating", value: "4.9", icon: Star, change: "127 reviews", color: "text-yellow-600" },
  { label: "On-Time Rate", value: "96%", icon: Clock, change: "Target: > 90%", color: "text-primary" },
];

const deliveries = [
  { id: "DEL-1234", customer: "John D.", address: "123 Main St, Downtown", items: 2, weight: "2.5 kg", status: "in-transit", earnings: "$5.50", distance: "3.2 km" },
  { id: "DEL-1235", customer: "Sarah M.", address: "456 Oak Ave, Midtown", items: 1, weight: "1.2 kg", status: "pending", earnings: "$3.00", distance: "1.8 km" },
  { id: "DEL-1236", customer: "Mike R.", address: "789 Pine Rd, Uptown", items: 3, weight: "4.1 kg", status: "pending", earnings: "$7.00", distance: "5.4 km" },
  { id: "DEL-1230", customer: "Lisa P.", address: "321 Elm St, Eastside", items: 1, weight: "0.8 kg", status: "delivered", earnings: "$2.50", distance: "1.2 km" },
  { id: "DEL-1229", customer: "Tom H.", address: "654 Birch Ln, Westside", items: 2, weight: "3.0 kg", status: "delivered", earnings: "$6.00", distance: "4.1 km" },
];

const weeklyEarnings = [
  { day: "Mon", amount: 35 },
  { day: "Tue", amount: 48 },
  { day: "Wed", amount: 22 },
  { day: "Thu", amount: 56 },
  { day: "Fri", amount: 42 },
  { day: "Sat", amount: 65 },
  { day: "Sun", amount: 30 },
];

export default function RiderPanel() {
  const { user } = useAuth();
  const [activeDelivery, setActiveDelivery] = useState<string | null>(null);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Truck className="h-6 w-6 text-purple-500" />
            <h1 className="text-3xl font-bold tracking-tight">Rider Panel</h1>
          </div>
          <p className="text-muted-foreground">Logistics & delivery management - Pick up and deliver orders</p>
        </div>
        <div className="flex gap-2">
          <Badge className="bg-green-500 text-sm px-3 py-1">
            <div className="h-2 w-2 rounded-full bg-white mr-2 animate-pulse" />
            Online
          </Badge>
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

      {/* Active Delivery */}
      {activeDelivery && (
        <Card className="mb-8 border-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Navigation className="h-5 w-5 text-primary" />
              Active Delivery
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Customer</p>
                <p className="font-medium">John D.</p>
                <p className="text-sm text-muted-foreground mt-2">Address</p>
                <p className="font-medium">123 Main St, Downtown</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Order Details</p>
                <p className="font-medium">2 items • 2.5 kg</p>
                <p className="text-sm text-muted-foreground mt-2">Earnings</p>
                <p className="font-medium text-green-600">$5.50</p>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button className="gap-2"><Navigation className="h-4 w-4" /> Navigate</Button>
              <Button variant="outline" className="gap-2"><Phone className="h-4 w-4" /> Call Customer</Button>
              <Button className="gap-2 bg-green-600 hover:bg-green-700"><CheckCircle className="h-4 w-4" /> Mark Delivered</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Deliveries */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Delivery Queue</CardTitle>
            <CardDescription>Upcoming and completed deliveries</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {deliveries.map((delivery) => (
                <div key={delivery.id} className={`p-3 rounded-lg border border-border ${delivery.status === "in-transit" ? "border-primary bg-accent/50" : ""}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{delivery.id}</p>
                      <Badge className={`text-xs ${
                        delivery.status === "delivered" ? "bg-green-500" :
                        delivery.status === "in-transit" ? "bg-blue-500" :
                        "bg-yellow-500"
                      }`}>
                        {delivery.status === "in-transit" ? "In Transit" : delivery.status}
                      </Badge>
                    </div>
                    <p className="text-sm font-semibold text-green-600">{delivery.earnings}</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {delivery.distance}</span>
                    <span className="flex items-center gap-1"><Package className="h-3 w-3" /> {delivery.items} items</span>
                    <span>{delivery.weight}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{delivery.customer} • {delivery.address}</p>
                  {delivery.status !== "delivered" && (
                    <div className="mt-2 flex gap-2">
                      <Button size="sm" onClick={() => setActiveDelivery(delivery.id)}>
                        {delivery.status === "pending" ? "Accept" : "View"}
                      </Button>
                      {delivery.status === "pending" && (
                        <Button size="sm" variant="outline">Skip</Button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weekly Earnings */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Earnings</CardTitle>
            <CardDescription>$2-8 per delivery + tips</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {weeklyEarnings.map((day) => (
                <div key={day.day} className="flex items-center gap-3">
                  <span className="text-sm font-medium w-8">{day.day}</span>
                  <div className="flex-1">
                    <div className="h-6 rounded-md bg-secondary overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-md transition-all"
                        style={{ width: `${(day.amount / 65) * 100}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-sm font-medium w-12 text-right">${day.amount}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 rounded-lg bg-green-50">
              <div className="flex items-center justify-between">
                <p className="text-sm text-green-600">Week Total</p>
                <p className="text-lg font-bold text-green-700">
                  ${weeklyEarnings.reduce((sum, d) => sum + d.amount, 0)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Performance Metrics</CardTitle>
          <CardDescription>Your delivery performance overview</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-sm text-muted-foreground">On-Time Delivery</p>
              <p className="text-2xl font-bold mt-1">96%</p>
              <Progress value={96} className="h-2 mt-2 [&>div]:bg-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Customer Rating</p>
              <p className="text-2xl font-bold mt-1">4.9/5</p>
              <Progress value={98} className="h-2 mt-2 [&>div]:bg-yellow-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Acceptance Rate</p>
              <p className="text-2xl font-bold mt-1">88%</p>
              <Progress value={88} className="h-2 mt-2 [&>div]:bg-blue-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Deliveries</p>
              <p className="text-2xl font-bold mt-1">127</p>
              <p className="text-xs text-muted-foreground mt-2">This month</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
