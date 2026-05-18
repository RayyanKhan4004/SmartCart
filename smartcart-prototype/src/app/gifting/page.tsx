"use client";

import { useState } from "react";
import { Gift, Calendar, Users, Heart, Plus, ArrowRight, Info, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { giftEvents } from "@/lib/data";

export default function GiftingPage() {
  const [showCreate, setShowCreate] = useState(false);
  const [giftAmounts, setGiftAmounts] = useState<Record<number, string>>({});

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Birthday Gifting</h1>
          <p className="mt-2 text-muted-foreground">Pool money with friends to surprise someone special</p>
        </div>
        <Button onClick={() => setShowCreate(!showCreate)} className="gap-2">
          <Plus className="h-4 w-4" /> Create Gift Event
        </Button>
      </div>

      {/* Info Banner */}
      <Card className="mb-8 bg-accent/50 border-accent">
        <CardContent className="p-4 flex items-start gap-3">
          <Info className="h-5 w-5 text-accent-foreground shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-accent-foreground">How Birthday Gifting Works</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Create a gift event for a friend&apos;s birthday. Contributors pool money towards a gift. The recipient stays surprised until the goal is reached and the gift is delivered!
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Create Form */}
      {showCreate && (
        <Card className="mb-8">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <PartyPopper className="h-5 w-5 text-primary" />
              Create a New Gift Event
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium mb-1 block">Recipient Name</label>
                <Input placeholder="Who is this for?" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Occasion</label>
                <Input placeholder="e.g., Birthday, Anniversary" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Date</label>
                <Input type="date" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Gift/Product</label>
                <Input placeholder="Search or paste product link" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Target Amount ($)</label>
                <Input type="number" placeholder="e.g., 149.99" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Target Contributors</label>
                <Input type="number" placeholder="e.g., 5" />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button>Create Gift Event</Button>
              <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Active Gift Events */}
      <h2 className="text-xl font-semibold mb-4">Active Gift Events</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {giftEvents.map((ge) => {
          const progress = (ge.collected / ge.productPrice) * 100;

          return (
            <Card key={ge.id} className="overflow-hidden hover:shadow-md transition-shadow">
              <div className="aspect-square overflow-hidden bg-muted relative">
                <img src={ge.productImage} alt={ge.productName} className="h-full w-full object-cover" />
                <div className="absolute top-2 right-2">
                  <Badge className={ge.status === "surprised" ? "bg-green-500" : "bg-pink-500"}>
                    {ge.status === "surprised" ? (
                      <><PartyPopper className="h-3 w-3 mr-1" /> Surprised!</>
                    ) : (
                      <><Heart className="h-3 w-3 mr-1" /> Active</>
                    )}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                    {ge.recipientAvatar}
                  </div>
                  <div>
                    <h3 className="font-semibold">{ge.recipientName}</h3>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {ge.occasion} - {ge.date}
                    </div>
                  </div>
                </div>

                <h4 className="text-sm font-medium">{ge.productName}</h4>
                <div className="mt-1 text-lg font-bold">${ge.productPrice}</div>

                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Collected</span>
                    <span className="font-medium">${ge.collected.toFixed(2)} / ${ge.productPrice}</span>
                  </div>
                  <Progress value={progress} className="h-2.5" />
                  <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" />
                    {ge.contributors} / {ge.targetContributors} contributors
                  </div>
                </div>

                {ge.status === "active" && (
                  <div className="mt-4">
                    <div className="text-sm font-medium mb-2 flex items-center gap-1">
                      <Gift className="h-4 w-4" />
                      Your contribution
                    </div>
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        placeholder={`$${(ge.productPrice / ge.targetContributors).toFixed(2)}`}
                        value={giftAmounts[ge.id] || ""}
                        onChange={(e) => setGiftAmounts({ ...giftAmounts, [ge.id]: e.target.value })}
                        className="flex-1"
                      />
                      <Button size="sm" className="gap-1">
                        Contribute <ArrowRight className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                )}

                {ge.status === "surprised" && (
                  <div className="mt-4 p-3 bg-green-50 rounded-lg text-center">
                    <PartyPopper className="h-6 w-6 text-green-600 mx-auto mb-1" />
                    <p className="text-sm font-medium text-green-700">Gift delivered! 🎉</p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
