"use client";

import { useState } from "react";
import { SplitSquareHorizontal, Clock, CheckCircle, DollarSign, Users, Plus, ArrowRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { splitBuys } from "@/lib/data";

export default function SplitBuyPage() {
  const [showCreate, setShowCreate] = useState(false);
  const [contributeAmounts, setContributeAmounts] = useState<Record<number, string>>({});

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Split Buy</h1>
          <p className="mt-2 text-muted-foreground">Crowdfund expensive items together</p>
        </div>
        <Button onClick={() => setShowCreate(!showCreate)} className="gap-2">
          <Plus className="h-4 w-4" /> Start Split Buy
        </Button>
      </div>

      {/* Info Banner */}
      <Card className="mb-8 bg-accent/50 border-accent">
        <CardContent className="p-4 flex items-start gap-3">
          <Info className="h-5 w-5 text-accent-foreground shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-accent-foreground">How Split Buy Works</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Pool money with others to buy expensive items you can share. Each contributor pays a portion and gets access to the product based on the agreed schedule.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Create Form */}
      {showCreate && (
        <Card className="mb-8">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">Start a New Split Buy</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium mb-1 block">Product</label>
                <Input placeholder="Search or paste product link" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Total Cost ($)</label>
                <Input type="number" placeholder="e.g., 299.99" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Number of Contributors</label>
                <Input type="number" placeholder="e.g., 4" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Deadline (days)</label>
                <Input type="number" placeholder="e.g., 14" />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button>Start Split Buy</Button>
              <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Active Split Buys */}
      <h2 className="text-xl font-semibold mb-4">Active Split Buys</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {splitBuys.map((sb) => {
          const progress = (sb.contributed / sb.totalCost) * 100;
          const perPerson = (sb.totalCost / sb.targetContributors).toFixed(2);

          return (
            <Card key={sb.id} className="overflow-hidden hover:shadow-md transition-shadow">
              <div className="aspect-square overflow-hidden bg-muted relative">
                <img src={sb.productImage} alt={sb.productName} className="h-full w-full object-cover" />
                <div className="absolute top-2 right-2">
                  <Badge className={sb.status === "completed" ? "bg-green-500" : sb.status === "active" ? "bg-blue-500" : "bg-gray-500"}>
                    {sb.status === "completed" ? (
                      <><CheckCircle className="h-3 w-3 mr-1" /> Completed</>
                    ) : sb.status === "active" ? (
                      <><Clock className="h-3 w-3 mr-1" /> Active</>
                    ) : sb.status}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold">{sb.productName}</h3>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-2xl font-bold">${sb.totalCost}</span>
                  <span className="text-sm text-muted-foreground">total</span>
                </div>
                <div className="text-sm text-primary font-medium mt-1">
                  ${perPerson} per person ({sb.targetContributors} contributors)
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Funding progress</span>
                    <span className="font-medium">${sb.contributed.toFixed(2)} / ${sb.totalCost}</span>
                  </div>
                  <Progress value={progress} className="h-2.5" />
                  <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {sb.deadline}
                  </div>
                </div>

                {/* Contributors */}
                <div className="mt-4">
                  <div className="text-sm font-medium mb-2 flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    Contributors ({sb.currentContributors}/{sb.targetContributors})
                  </div>
                  <div className="flex -space-x-2">
                    {sb.contributors.map((c, i) => (
                      <div
                        key={i}
                        className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium border-2 border-background"
                        title={`${c.name} - $${c.amount}`}
                      >
                        {c.avatar}
                      </div>
                    ))}
                    {sb.currentContributors < sb.targetContributors && (
                      <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-xs text-muted-foreground border-2 border-dashed border-border">
                        +{sb.targetContributors - sb.currentContributors}
                      </div>
                    )}
                  </div>
                </div>

                {sb.status === "active" && (
                  <div className="mt-4">
                    <div className="text-sm font-medium mb-2 flex items-center gap-1">
                      <DollarSign className="h-4 w-4" />
                      Your contribution
                    </div>
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        placeholder={`$${perPerson}`}
                        value={contributeAmounts[sb.id] || ""}
                        onChange={(e) => setContributeAmounts({ ...contributeAmounts, [sb.id]: e.target.value })}
                        className="flex-1"
                      />
                      <Button size="sm" className="gap-1">
                        Contribute <ArrowRight className="h-3 w-3" />
                      </Button>
                    </div>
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
