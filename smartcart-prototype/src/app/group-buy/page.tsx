"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useGroup } from "@/context/GroupContext";
import { Users, Clock, CheckCircle, Plus, ArrowRight, Info, Copy, Check, Link, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { products } from "@/lib/data";

export default function GroupBuyPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { groups, createGroup, joinGroupByCode } = useGroup();
  const [showCreate, setShowCreate] = useState(false);
  const [showProductCreate, setShowProductCreate] = useState<string | null>(null);
  const [copiedProduct, setCopiedProduct] = useState<string | null>(null);
  const [joinStatus, setJoinStatus] = useState<{ id: string; success: boolean } | null>(null);
  const [createForm, setCreateForm] = useState({ targetSize: "5", deadline: "7", message: "" });

  const groupBuyProducts = products.filter((p) => p.mode === "group-buy");
  const activeGroups = groups.filter((g) => g.type === "group-buy" && g.status === "open");

  const handleJoinGroup = (groupId: string) => {
    if (!user) { router.push("/login"); return; }
    const result = joinGroupByCode(groups.find(g => g.id === groupId)?.inviteCode || "", user.id, user.name);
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
      type: "group-buy",
      productName: product.name,
      productImage: product.image,
      productPrice: product.originalPrice || product.price,
      discountedPrice: product.price,
      targetSize: product.groupSize || 5,
      creatorId: user.id,
      creatorName: user.name,
      status: "open",
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      description: `Group buy for ${product.name}. Join to get ${product.discount || 30}% off!`,
      isPublic: true,
    });
    router.push(`/group/${newGroup.id}`);
  };

  const copyProductLink = (productId: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const text = `Join my SmartCart group buy for "${product.name}" at $${product.price} (${product.discount || 30}% off)! Create your own group or find mine at smartcart.com/find-group`;
    navigator.clipboard.writeText(text);
    setCopiedProduct(`product-${productId}`);
    setTimeout(() => setCopiedProduct(null), 2000);
  };

  const handleCreateGroup = () => {
    if (!user) { router.push("/login"); return; }
    const newGroup = createGroup({
      type: "group-buy",
      productName: "Custom Group Buy",
      productImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
      productPrice: 99.99,
      discountedPrice: 69.99,
      targetSize: parseInt(createForm.targetSize) || 5,
      creatorId: user.id,
      creatorName: user.name,
      status: "open",
      deadline: new Date(Date.now() + parseInt(createForm.deadline) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      description: createForm.message,
      isPublic: true,
    });
    router.push(`/group/${newGroup.id}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Group Buy</h1>
          <p className="mt-2 text-muted-foreground">Join groups to unlock exclusive discounts</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.push("/find-group")} className="gap-2">
            <Users className="h-4 w-4" /> Find Groups
          </Button>
          <Button onClick={() => setShowCreate(!showCreate)} className="gap-2">
            <Plus className="h-4 w-4" /> Create Group
          </Button>
        </div>
      </div>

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
          <CardHeader>
            <CardTitle>Create a New Group Buy</CardTitle>
            <CardDescription>Set up a group and invite others to join</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium mb-1 block">Target Group Size</label>
                <Input type="number" placeholder="5" value={createForm.targetSize} onChange={(e) => setCreateForm({ ...createForm, targetSize: e.target.value })} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Deadline (days)</label>
                <Input type="number" placeholder="7" value={createForm.deadline} onChange={(e) => setCreateForm({ ...createForm, deadline: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium mb-1 block">Your Message (optional)</label>
                <Input placeholder="Why should others join?" value={createForm.message} onChange={(e) => setCreateForm({ ...createForm, message: e.target.value })} />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button onClick={handleCreateGroup}>Create Group</Button>
              <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Active Groups from Context */}
      {activeGroups.length > 0 && (
        <>
          <h2 className="text-xl font-semibold mb-4">Active Group Buys</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-10">
            {activeGroups.map((gb) => {
              const progress = (gb.members.length / gb.targetSize) * 100;
              const isJoined = user && gb.members.some(m => m.id === user.id);
              const status = joinStatus?.id === gb.id;

              return (
                <Card key={gb.id} className="overflow-hidden hover:shadow-md transition-shadow">
                  <div className="aspect-square overflow-hidden bg-muted relative">
                    <img src={gb.productImage} alt={gb.productName} className="h-full w-full object-cover" />
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-green-500"><CheckCircle className="h-3 w-3 mr-1" /> Active</Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold truncate">{gb.productName}</h3>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-primary">${gb.discountedPrice}</span>
                      <span className="text-sm text-muted-foreground line-through">${gb.productPrice}</span>
                    </div>
                    <div className="mt-1 text-sm text-green-600 font-medium">
                      You save ${(gb.productPrice - (gb.discountedPrice || 0)).toFixed(2)}
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Members joined</span>
                        <span className="font-medium">{gb.members.length} / {gb.targetSize}</span>
                      </div>
                      <Progress value={progress} className="h-2.5" />
                      <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        Deadline: {gb.deadline}
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">By {gb.creatorName}</span>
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
                      <Button className="w-full mt-4 gap-2" onClick={() => handleJoinGroup(gb.id)}>
                        Join This Group <ArrowRight className="h-4 w-4" />
                      </Button>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </>
      )}

      {/* Products Available for Group Buy */}
      <h2 className="text-xl font-semibold mb-4">Start a Group Buy for These Products</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {groupBuyProducts.map((product) => (
          <Card key={product.id} className="overflow-hidden hover:shadow-md transition-shadow">
            <div className="aspect-square overflow-hidden bg-muted relative">
              <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              {product.discount && (
                <div className="absolute top-2 right-2">
                  <Badge className="bg-red-500">-{product.discount}%</Badge>
                </div>
              )}
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold truncate">{product.name}</h3>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{product.description}</p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-primary">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                )}
              </div>
              <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
                <Users className="h-3 w-3" />
                Target: {product.groupSize || 5} members
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <Button className="w-full gap-2" onClick={() => handleCreateFromProduct(product.id)}>
                  <ShoppingBag className="h-4 w-4" />
                  Create Group for This Product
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
        ))}
      </div>
    </div>
  );
}
