"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useGroup } from "@/context/GroupContext";
import { SplitSquareHorizontal, Clock, CheckCircle, DollarSign, Users, Plus, ArrowRight, Info, Copy, Check, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { products } from "@/lib/data";

export default function SplitBuyPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { groups, createGroup, joinGroupByCode } = useGroup();
  const [showCreate, setShowCreate] = useState(false);
  const [joinStatus, setJoinStatus] = useState<{ id: string; success: boolean } | null>(null);
  const [copiedProduct, setCopiedProduct] = useState<string | null>(null);
  const [createForm, setCreateForm] = useState({ productName: "", productPrice: "", targetSize: "3", deadline: "14" });

  const splitBuyProducts = products.filter((p) => p.mode === "split-buy");
  const activeGroups = groups.filter((g) => g.type === "split-buy" && (g.status === "open" || g.status === "full"));

  const handleJoinGroup = (groupId: string) => {
    if (!user) { router.push("/login"); return; }
    const group = groups.find(g => g.id === groupId);
    if (!group) return;
    const result = joinGroupByCode(group.inviteCode, user.id, user.name);
    if (result) {
      setJoinStatus({ id: groupId, success: true });
      setTimeout(() => router.push(`/group/${groupId}`), 800);
    } else {
      setJoinStatus({ id: groupId, success: false });
    }
  };

  const handleCreateFromProduct = (productId: number) => {
    const product = products.find(p => p.id === productId);
    if (!product || !user) return;
    const newGroup = createGroup({
      type: "split-buy",
      productName: product.name,
      productImage: product.image,
      productPrice: product.price,
      targetSize: 3,
      creatorId: user.id,
      creatorName: user.name,
      status: "open",
      deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      description: `Split buy for ${product.name}. $${(product.price / 3).toFixed(2)} per person!`,
      isPublic: true,
    });
    router.push(`/group/${newGroup.id}`);
  };

  const copyProductLink = (productId: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const perPerson = (product.price / 3).toFixed(2);
    const text = `Join my SmartCart split buy for "${product.name}" - only $${perPerson}/person! Create your own at smartcart.com/find-group`;
    navigator.clipboard.writeText(text);
    setCopiedProduct(`product-${productId}`);
    setTimeout(() => setCopiedProduct(null), 2000);
  };

  const handleCreateGroup = () => {
    if (!user) { router.push("/login"); return; }
    const price = parseFloat(createForm.productPrice) || 99.99;
    const newGroup = createGroup({
      type: "split-buy",
      productName: createForm.productName || "Custom Split Buy",
      productImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
      productPrice: price,
      targetSize: parseInt(createForm.targetSize) || 3,
      creatorId: user.id,
      creatorName: user.name,
      status: "open",
      deadline: new Date(Date.now() + parseInt(createForm.deadline) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      description: `Split buy group. $${(price / (parseInt(createForm.targetSize) || 3)).toFixed(2)} per person.`,
      isPublic: true,
    });
    router.push(`/group/${newGroup.id}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Split Buy</h1>
          <p className="mt-2 text-muted-foreground">Crowdfund expensive items together</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.push("/find-group")} className="gap-2">
            <Users className="h-4 w-4" /> Find Groups
          </Button>
          <Button onClick={() => setShowCreate(!showCreate)} className="gap-2">
            <Plus className="h-4 w-4" /> Start Split Buy
          </Button>
        </div>
      </div>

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

      {showCreate && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Start a New Split Buy</CardTitle>
            <CardDescription>Set up a split buy and invite contributors</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium mb-1 block">Product Name</label>
                <Input placeholder="e.g., Smart Watch Pro" value={createForm.productName} onChange={(e) => setCreateForm({ ...createForm, productName: e.target.value })} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Total Cost ($)</label>
                <Input type="number" placeholder="299.99" value={createForm.productPrice} onChange={(e) => setCreateForm({ ...createForm, productPrice: e.target.value })} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Number of Contributors</label>
                <Input type="number" placeholder="3" value={createForm.targetSize} onChange={(e) => setCreateForm({ ...createForm, targetSize: e.target.value })} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Deadline (days)</label>
                <Input type="number" placeholder="14" value={createForm.deadline} onChange={(e) => setCreateForm({ ...createForm, deadline: e.target.value })} />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button onClick={handleCreateGroup}>Start Split Buy</Button>
              <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Active Split Buy Groups */}
      {activeGroups.length > 0 && (
        <>
          <h2 className="text-xl font-semibold mb-4">Active Split Buys</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-10">
            {activeGroups.map((gb) => {
              const progress = (gb.members.length / gb.targetSize) * 100;
              const perPerson = (gb.productPrice / gb.targetSize).toFixed(2);
              const isJoined = user && gb.members.some(m => m.id === user.id);
              const status = joinStatus?.id === gb.id;

              return (
                <Card key={gb.id} className="overflow-hidden hover:shadow-md transition-shadow">
                  <div className="aspect-square overflow-hidden bg-muted relative">
                    <img src={gb.productImage} alt={gb.productName} className="h-full w-full object-cover" />
                    <div className="absolute top-2 right-2">
                      <Badge className={gb.status === "full" ? "bg-blue-500" : "bg-green-500"}>
                        {gb.status === "full" ? <><CheckCircle className="h-3 w-3 mr-1" /> Full</> : <><Clock className="h-3 w-3 mr-1" /> Active</>}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold">{gb.productName}</h3>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-2xl font-bold">${gb.productPrice}</span>
                      <span className="text-sm text-muted-foreground">total</span>
                    </div>
                    <div className="text-sm text-primary font-medium mt-1">
                      ${perPerson} per person ({gb.targetSize} contributors)
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Contributors</span>
                        <span className="font-medium">{gb.members.length} / {gb.targetSize}</span>
                      </div>
                      <Progress value={progress} className="h-2.5" />
                      <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        Deadline: {gb.deadline}
                      </div>
                    </div>
                    <div className="mt-4 flex -space-x-2">
                      {gb.members.map((m, i) => (
                        <div key={m.id} className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium border-2 border-background" title={m.name}>
                          {m.avatar}
                        </div>
                      ))}
                    </div>
                    {status ? (
                      <Button className="w-full mt-4" variant={joinStatus.success ? "default" : "destructive"} disabled>
                        {joinStatus.success ? "✓ Joined! Redirecting..." : "✗ Already joined or full"}
                      </Button>
                    ) : isJoined ? (
                      <Button className="w-full mt-4" variant="outline" onClick={() => router.push(`/group/${gb.id}`)}>
                        Go to Group Chat <ArrowRight className="h-4 w-4 ml-1" />
                      </Button>
                    ) : (
                      <Button className="w-full mt-4 gap-2" onClick={() => handleJoinGroup(gb.id)} disabled={gb.status === "full"}>
                        <DollarSign className="h-4 w-4" />
                        {gb.status === "full" ? "Group Full" : `Contribute $${perPerson}`}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </>
      )}

      {/* Products Available for Split Buy */}
      <h2 className="text-xl font-semibold mb-4">Start a Split Buy for These Products</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {splitBuyProducts.map((product) => {
          const perPerson = (product.price / 3).toFixed(2);
          return (
            <Card key={product.id} className="overflow-hidden hover:shadow-md transition-shadow">
              <div className="aspect-square overflow-hidden bg-muted relative">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold truncate">{product.name}</h3>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{product.description}</p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-2xl font-bold">${product.price}</span>
                  <span className="text-sm text-muted-foreground">total</span>
                </div>
                <div className="text-sm text-primary font-medium mt-1">
                  ${perPerson}/person (3 contributors)
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  <Button className="w-full gap-2" onClick={() => handleCreateFromProduct(product.id)}>
                    <ShoppingBag className="h-4 w-4" />
                    Create Split Buy for This Product
                  </Button>
                  <Button variant="outline" className="w-full gap-2" onClick={() => copyProductLink(product.id)}>
                    {copiedProduct === `product-${product.id}` ? (
                      <><Check className="h-4 w-4 text-green-500" /> Copied to Clipboard!</>
                    ) : (
                      <><Copy className="h-4 w-4" /> Copy Invite Message</>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
