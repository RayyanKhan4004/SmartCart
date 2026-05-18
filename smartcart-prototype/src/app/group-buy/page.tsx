"use client";

import { useState } from "react";
import { Users, Clock, CheckCircle, Plus, ArrowRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { groupBuys } from "@/lib/data";

export default function GroupBuyPage() {
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Group Buy</h1>
          <p className="mt-2 text-muted-foreground">Join groups to unlock exclusive discounts</p>
        </div>
        <Button onClick={() => setShowCreate(!showCreate)} className="gap-2">
          <Plus className="h-4 w-4" /> Create Group Buy
        </Button>
      </div>

      {/* Info Banner */}
      <Card className="mb-8 bg-accent/50 border-accent">
        <CardContent className="p-4 flex items-start gap-3">
          <Info className="h-5 w-5 text-accent-foreground shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-accent-foreground">How Group Buy Works</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Join a group or create one. When enough members join, everyone gets the product at a discounted price.
              If the group doesn&apos;t fill by the deadline, no one is charged.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Create Group Form */}
      {showCreate && (
        <Card className="mb-8">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">Create a New Group Buy</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium mb-1 block">Product</label>
                <Input placeholder="Search or paste product link" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Target Group Size</label>
                <Input type="number" placeholder="e.g., 5" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Deadline (days)</label>
                <Input type="number" placeholder="e.g., 7" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Your Message (optional)</label>
                <Input placeholder="Why should others join?" />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button>Create Group</Button>
              <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Active Groups */}
      <h2 className="text-xl font-semibold mb-4">Active Group Buys</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {groupBuys.map((gb) => (
          <Card key={gb.id} className="overflow-hidden hover:shadow-md transition-shadow">
            <div className="aspect-square overflow-hidden bg-muted relative">
              <img src={gb.productImage} alt={gb.productName} className="h-full w-full object-cover" />
              <div className="absolute top-2 right-2">
                <Badge className={gb.status === "active" ? "bg-green-500" : "bg-gray-500"}>
                  {gb.status === "active" ? (
                    <><CheckCircle className="h-3 w-3 mr-1" /> Active</>
                  ) : gb.status}
                </Badge>
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold">{gb.productName}</h3>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-primary">${gb.discountedPrice}</span>
                <span className="text-sm text-muted-foreground line-through">${gb.originalPrice}</span>
              </div>

              <div className="mt-1 text-sm text-green-600 font-medium">
                You save ${(gb.originalPrice - gb.discountedPrice).toFixed(2)} ({Math.round(((gb.originalPrice - gb.discountedPrice) / gb.originalPrice) * 100)}% off)
              </div>

              <div className="mt-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Members joined</span>
                  <span className="font-medium">{gb.currentMembers} / {gb.targetSize}</span>
                </div>
                <div className="h-2.5 rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${(gb.currentMembers / gb.targetSize) * 100}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {gb.deadline}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  Created by {gb.creator}
                </div>
              </div>

              <Button className="w-full mt-4 gap-2">
                Join This Group <ArrowRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
