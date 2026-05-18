"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Store, Package, DollarSign, TrendingUp, Plus, Edit, Trash2, Eye, ShoppingCart, Star } from "lucide-react";

const stats = [
  { label: "Total Revenue", value: "$12,450", icon: DollarSign, change: "+15% this month", color: "text-green-600" },
  { label: "Active Listings", value: "47", icon: Package, change: "3 pending review", color: "text-blue-600" },
  { label: "Total Orders", value: "234", icon: ShoppingCart, change: "+23 this week", color: "text-purple-600" },
  { label: "Avg Rating", value: "4.8", icon: Star, change: "156 reviews", color: "text-yellow-600" },
];

const products = [
  { id: 1, name: "Wireless Bluetooth Headphones", price: 79.99, stock: 45, sales: 89, status: "active", category: "Electronics" },
  { id: 2, name: "Smart Watch Pro", price: 199.99, stock: 12, sales: 56, status: "active", category: "Electronics" },
  { id: 3, name: "Portable Bluetooth Speaker", price: 39.99, stock: 0, sales: 134, status: "out-of-stock", category: "Electronics" },
  { id: 4, name: "Mechanical Gaming Keyboard", price: 149.99, stock: 28, sales: 67, status: "active", category: "Electronics" },
  { id: 5, name: "USB-C Hub Adapter", price: 29.99, stock: 8, sales: 23, status: "low-stock", category: "Accessories" },
];

const recentOrders = [
  { id: "ORD-4521", product: "Wireless Headphones", qty: 2, total: "$159.98", status: "shipped", type: "Group Buy" },
  { id: "ORD-4518", product: "Smart Watch Pro", qty: 1, total: "$199.99", status: "processing", type: "Standard" },
  { id: "ORD-4515", product: "Gaming Keyboard", qty: 1, total: "$149.99", status: "delivered", type: "Gifting" },
];

export default function SellerPanel() {
  const { user } = useAuth();
  const [showAddProduct, setShowAddProduct] = useState(false);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Store className="h-6 w-6 text-green-500" />
            <h1 className="text-3xl font-bold tracking-tight">Seller Panel</h1>
          </div>
          <p className="text-muted-foreground">Product management, inventory & order fulfillment</p>
        </div>
        <Button onClick={() => setShowAddProduct(!showAddProduct)} className="gap-2">
          <Plus className="h-4 w-4" /> Add Product
        </Button>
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

      {/* Add Product Form */}
      {showAddProduct && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Add New Product</CardTitle>
            <CardDescription>List a new product on the marketplace</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium mb-1 block">Product Name</label>
                <Input placeholder="Enter product name" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Category</label>
                <Input placeholder="e.g., Electronics" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Price ($)</label>
                <Input type="number" placeholder="0.00" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Stock Quantity</label>
                <Input type="number" placeholder="0" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium mb-1 block">Description</label>
                <textarea
                  className="flex min-h-[80px] w-full rounded-md border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  placeholder="Describe your product..."
                />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button>List Product</Button>
              <Button variant="outline" onClick={() => setShowAddProduct(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Products */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>My Products</CardTitle>
            <CardDescription>Manage your product listings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {products.map((product) => (
                <div key={product.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.category} • ${product.price}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                      <p className="text-sm font-medium">{product.stock} in stock</p>
                      <p className="text-xs text-muted-foreground">{product.sales} sold</p>
                    </div>
                    <Badge className={`text-xs ${
                      product.status === "active" ? "bg-green-500" :
                      product.status === "low-stock" ? "bg-yellow-500" :
                      "bg-red-500"
                    }`}>
                      {product.status}
                    </Badge>
                    <div className="flex gap-1">
                      <Button size="sm" variant="ghost" className="h-7 w-7 p-0"><Eye className="h-3.5 w-3.5" /></Button>
                      <Button size="sm" variant="ghost" className="h-7 w-7 p-0"><Edit className="h-3.5 w-3.5" /></Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Orders to fulfill</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="p-3 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium">{order.id}</p>
                    <Badge variant="outline" className="text-xs">{order.type}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{order.product} • Qty: {order.qty}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-sm font-semibold">{order.total}</p>
                    <Badge className={`text-xs ${
                      order.status === "delivered" ? "bg-green-500" :
                      order.status === "shipped" ? "bg-blue-500" :
                      "bg-yellow-500"
                    }`}>
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Earnings */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Earnings Overview</CardTitle>
          <CardDescription>Revenue minus platform fees (2-5% commission)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="p-4 rounded-lg bg-green-50">
              <p className="text-sm text-green-600">Gross Revenue</p>
              <p className="text-2xl font-bold text-green-700">$12,450</p>
            </div>
            <div className="p-4 rounded-lg bg-red-50">
              <p className="text-sm text-red-600">Platform Fees (3%)</p>
              <p className="text-2xl font-bold text-red-700">-$373.50</p>
            </div>
            <div className="p-4 rounded-lg bg-primary/5">
              <p className="text-sm text-primary">Net Earnings</p>
              <p className="text-2xl font-bold text-primary">$12,076.50</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
