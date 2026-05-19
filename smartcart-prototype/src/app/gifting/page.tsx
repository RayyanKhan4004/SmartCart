"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useGroup } from "@/context/GroupContext";
import { Gift, Calendar, Users, Heart, Plus, ArrowRight, Info, PartyPopper, Copy, Check, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { products } from "@/lib/data";

export default function GiftingPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { groups, createGroup, joinGroupByCode } = useGroup();
  const [showCreate, setShowCreate] = useState(false);
  const [copiedProduct, setCopiedProduct] = useState<string | null>(null);
  const [joinStatus, setJoinStatus] = useState<{ id: string; success: boolean } | null>(null);
  const [createForm, setCreateForm] = useState({ recipientName: "", occasion: "Birthday", date: "", productName: "", productPrice: "", targetContributors: "5" });

  const giftingProducts = products.filter((p) => p.mode === "gifting");
  const activeGroups = groups.filter((g) => g.type === "gifting" && g.status === "open");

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
      type: "gifting",
      productName: product.name,
      productImage: product.image,
      productPrice: product.price,
      targetSize: 5,
      creatorId: user.id,
      creatorName: user.name,
      status: "open",
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      description: `Gift pool for ${product.name}. $${(product.price / 5).toFixed(2)} per person!`,
      isPublic: false,
    });
    router.push(`/group/${newGroup.id}`);
  };

  const copyProductLink = (productId: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const perPerson = (product.price / 5).toFixed(2);
    const text = `Help me gift "${product.name}"! Only $${perPerson}/person. Join the gift pool at smartcart.com/find-group`;
    navigator.clipboard.writeText(text);
    setCopiedProduct(`product-${productId}`);
    setTimeout(() => setCopiedProduct(null), 2000);
  };

  const handleCreateGift = () => {
    if (!user) { router.push("/login"); return; }
    const price = parseFloat(createForm.productPrice) || 149.99;
    const targets = parseInt(createForm.targetContributors) || 5;
    const newGroup = createGroup({
      type: "gifting",
      productName: createForm.productName || "Birthday Gift",
      productImage: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop",
      productPrice: price,
      targetSize: targets,
      creatorId: user.id,
      creatorName: user.name,
      status: "open",
      deadline: createForm.date || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      description: `Gift for ${createForm.recipientName || "someone special"}. $${(price / targets).toFixed(2)} per person!`,
      isPublic: false,
    });
    router.push(`/group/${newGroup.id}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Birthday Gifting</h1>
          <p className="mt-2 text-muted-foreground">Pool money with friends to surprise someone special</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.push("/find-group")} className="gap-2">
            <Users className="h-4 w-4" /> Find Groups
          </Button>
          <Button onClick={() => setShowCreate(!showCreate)} className="gap-2">
            <Plus className="h-4 w-4" /> Create Gift Event
          </Button>
        </div>
      </div>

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

      {showCreate && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PartyPopper className="h-5 w-5 text-primary" />
              Create a New Gift Event
            </CardTitle>
            <CardDescription>Set up a gift pool and invite contributors</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium mb-1 block">Recipient Name</label>
                <Input placeholder="Who is this for?" value={createForm.recipientName} onChange={(e) => setCreateForm({ ...createForm, recipientName: e.target.value })} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Occasion</label>
                <Input placeholder="e.g., Birthday" value={createForm.occasion} onChange={(e) => setCreateForm({ ...createForm, occasion: e.target.value })} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Date</label>
                <Input type="date" value={createForm.date} onChange={(e) => setCreateForm({ ...createForm, date: e.target.value })} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Product Name</label>
                <Input placeholder="What gift?" value={createForm.productName} onChange={(e) => setCreateForm({ ...createForm, productName: e.target.value })} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Target Amount ($)</label>
                <Input type="number" placeholder="149.99" value={createForm.productPrice} onChange={(e) => setCreateForm({ ...createForm, productPrice: e.target.value })} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Target Contributors</label>
                <Input type="number" placeholder="5" value={createForm.targetContributors} onChange={(e) => setCreateForm({ ...createForm, targetContributors: e.target.value })} />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button onClick={handleCreateGift}>Create Gift Event</Button>
              <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Active Gift Groups */}
      {activeGroups.length > 0 && (
        <>
          <h2 className="text-xl font-semibold mb-4">Active Gift Events</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-10">
            {activeGroups.map((ge) => {
              const progress = (ge.members.length / ge.targetSize) * 100;
              const isJoined = user && ge.members.some(m => m.id === user.id);
              const status = joinStatus?.id === ge.id;

              return (
                <Card key={ge.id} className="overflow-hidden hover:shadow-md transition-shadow">
                  <div className="aspect-square overflow-hidden bg-muted relative">
                    <img src={ge.productImage} alt={ge.productName} className="h-full w-full object-cover" />
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-pink-500"><Heart className="h-3 w-3 mr-1" /> Active</Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold">{ge.productName}</h3>
                    <div className="mt-1 text-lg font-bold">${ge.productPrice}</div>
                    <div className="mt-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Contributors</span>
                        <span className="font-medium">{ge.members.length} / {ge.targetSize}</span>
                      </div>
                      <Progress value={progress} className="h-2.5" />
                      <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        Deadline: {ge.deadline}
                      </div>
                    </div>
                    <div className="mt-4 flex -space-x-2">
                      {ge.members.map((m) => (
                        <div key={m.id} className="h-8 w-8 rounded-full bg-pink-500 text-white flex items-center justify-center text-xs font-medium border-2 border-background" title={m.name}>
                          {m.avatar}
                        </div>
                      ))}
                    </div>
                    {status ? (
                      <Button className="w-full mt-4" variant={joinStatus.success ? "default" : "destructive"} disabled>
                        {joinStatus.success ? "✓ Joined! Redirecting..." : "✗ Already joined or full"}
                      </Button>
                    ) : isJoined ? (
                      <Button className="w-full mt-4" variant="outline" onClick={() => router.push(`/group/${ge.id}`)}>
                        Go to Group Chat <ArrowRight className="h-4 w-4 ml-1" />
                      </Button>
                    ) : (
                      <Button className="w-full mt-4 gap-2" onClick={() => handleJoinGroup(ge.id)}>
                        <Gift className="h-4 w-4" /> Contribute to Gift
                      </Button>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </>
      )}

      {/* Products Available for Gifting */}
      <h2 className="text-xl font-semibold mb-4">Start a Gift Pool for These Products</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {giftingProducts.map((product) => {
          const perPerson = (product.price / 5).toFixed(2);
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
                <div className="text-sm text-pink-600 font-medium mt-1">
                  ${perPerson}/person (5 contributors)
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  <Button className="w-full gap-2" onClick={() => handleCreateFromProduct(product.id)}>
                    <ShoppingBag className="h-4 w-4" />
                    Create Gift Pool for This Product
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
