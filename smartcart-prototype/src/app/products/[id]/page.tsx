"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useGroup } from "@/context/GroupContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft, ShoppingCart, Users, SplitSquareHorizontal, Gift,
  Copy, Check, Share2, Star, Truck, Shield, Heart, Package,
  ExternalLink, Plus, Zap
} from "lucide-react";
import { useState } from "react";
import { products } from "@/lib/data";

const modeColors: Record<string, string> = {
  standard: "bg-blue-100 text-blue-700",
  "group-buy": "bg-green-100 text-green-700",
  "split-buy": "bg-purple-100 text-purple-700",
  gifting: "bg-pink-100 text-pink-700",
};

const modeLabels: Record<string, string> = {
  standard: "Standard",
  "group-buy": "Group Buy",
  "split-buy": "Split Buy",
  gifting: "Gifting",
};

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { user } = useAuth();
  const { addToCart, cart } = useCart();
  const { groups, createGroup, joinGroupByCode } = useGroup();
  const [copied, setCopied] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-2">Product Not Found</h1>
        <Link href="/products">
          <Button>Back to Products</Button>
        </Link>
      </div>
    );
  }

  const isInCart = cart.some((c) => c.productId === product.id);
  const productGroups = groups.filter((g) => g.type === product.mode && g.productName === product.name && g.status === "open");
  const perPerson = (product.price / 3).toFixed(2);
  const giftPerPerson = (product.price / 5).toFixed(2);

  const handleAddToCart = () => {
    if (!user) { router.push("/login"); return; }
    addToCart({
      productId: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      originalPrice: product.originalPrice,
      mode: "standard",
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleCreateGroup = (mode: "group-buy" | "split-buy" | "gifting") => {
    if (!user) { router.push("/login"); return; }
    const targetSize = mode === "group-buy" ? (product.groupSize || 5) : mode === "split-buy" ? 3 : 5;
    const newGroup = createGroup({
      type: mode,
      productName: product.name,
      productImage: product.image,
      productPrice: product.originalPrice || product.price,
      discountedPrice: mode === "group-buy" ? product.price : undefined,
      targetSize,
      creatorId: user.id,
      creatorName: user.name,
      status: "open",
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      description: `${mode === "gifting" ? "Gift pool" : mode === "split-buy" ? "Split buy" : "Group buy"} for ${product.name}`,
      isPublic: true,
    });
    router.push(`/group/${newGroup.id}`);
  };

  const handleJoinGroup = (groupId: string) => {
    if (!user) { router.push("/login"); return; }
    const group = groups.find((g) => g.id === groupId);
    if (!group) return;
    const result = joinGroupByCode(group.inviteCode, user.id, user.name);
    if (result) router.push(`/group/${groupId}`);
  };

  const copyProductLink = () => {
    const url = `${window.location.origin}/products/${product.id}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/products" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to Products
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Product Image */}
        <div>
          <div className="aspect-square overflow-hidden rounded-lg bg-muted">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Badge className={modeColors[product.mode]}>{modeLabels[product.mode]}</Badge>
              {product.discount && <Badge className="bg-red-500">-{product.discount}%</Badge>}
            </div>
            <div className="flex items-center gap-2">
              <button onClick={copyProductLink} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied!" : "Copy Link"}
              </button>
              <span className="text-xs text-muted-foreground font-mono">ID: {product.id}</span>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div>
          <p className="text-sm text-muted-foreground mb-1">{product.category}</p>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <div className="flex items-center gap-2 mt-2">
            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{product.rating}</span>
            <span className="text-muted-foreground">({product.reviews} reviews)</span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-4xl font-bold">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xl text-muted-foreground line-through">${product.originalPrice}</span>
            )}
          </div>
          {product.originalPrice && (
            <p className="text-green-600 font-medium mt-1">
              You save ${(product.originalPrice - product.price).toFixed(2)} ({product.discount || Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off)
            </p>
          )}

          <p className="mt-4 text-muted-foreground">{product.description}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Truck className="h-4 w-4 text-primary" /> Free shipping over $100
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4 text-primary" /> 30-day returns
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Package className="h-4 w-4 text-primary" /> In stock
            </div>
          </div>

          {/* Add to Cart */}
          <div className="mt-8 flex gap-3">
            <Button
              size="lg"
              className="flex-1 gap-2"
              onClick={handleAddToCart}
              disabled={addedToCart}
            >
              <ShoppingCart className="h-5 w-5" />
              {addedToCart ? "✓ Added to Cart" : isInCart ? "In Cart" : "Add to Cart"}
            </Button>
            <Button size="lg" variant="outline" className="gap-2">
              <Heart className="h-5 w-5" /> Wishlist
            </Button>
          </div>

          {/* Purchase Options */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              Other Ways to Buy
            </h2>
            <div className="grid gap-4">
              {/* Group Buy Option */}
              {product.mode !== "group-buy" && (
                <Card className="border-green-200 bg-green-50/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-green-500 flex items-center justify-center">
                          <Users className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold">Group Buy</p>
                          <p className="text-sm text-muted-foreground">Join {product.groupSize || 5} people, get {(product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 30)}% off</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-green-600">${product.price}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700 flex-1" onClick={() => handleCreateGroup("group-buy")}>
                        <Plus className="h-3.5 w-3.5 mr-1" /> Create Group
                      </Button>
                      {productGroups.length > 0 && (
                        <Button size="sm" variant="outline" className="flex-1" onClick={() => handleJoinGroup(productGroups[0].id)}>
                          Join Existing Group
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Split Buy Option */}
              {product.mode !== "split-buy" && (
                <Card className="border-purple-200 bg-purple-50/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-purple-500 flex items-center justify-center">
                          <SplitSquareHorizontal className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold">Split Buy</p>
                          <p className="text-sm text-muted-foreground">Split with 3 people, ${perPerson}/person</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-purple-600">${perPerson}</p>
                        <p className="text-xs text-muted-foreground">per person</p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700 w-full" onClick={() => handleCreateGroup("split-buy")}>
                        <Plus className="h-3.5 w-3.5 mr-1" /> Create Split Buy Group
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Gifting Option */}
              {product.mode !== "gifting" && (
                <Card className="border-pink-200 bg-pink-50/50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-pink-500 flex items-center justify-center">
                          <Gift className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold">Gift Pool</p>
                          <p className="text-sm text-muted-foreground">Pool with 5 friends, ${giftPerPerson}/person</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-pink-600">${giftPerPerson}</p>
                        <p className="text-xs text-muted-foreground">per person</p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <Button size="sm" className="bg-pink-600 hover:bg-pink-700 w-full" onClick={() => handleCreateGroup("gifting")}>
                        <Plus className="h-3.5 w-3.5 mr-1" /> Create Gift Pool
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
