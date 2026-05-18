"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Filter, Star, ShoppingCart, Users, SplitSquareHorizontal, Gift, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { products } from "@/lib/data";

const categories = ["All", "Electronics", "Home & Kitchen", "Sports & Fitness", "Fashion", "Smart Home"];
const modes = [
  { value: "all", label: "All Modes", icon: null },
  { value: "standard", label: "Standard", icon: ShoppingCart },
  { value: "group-buy", label: "Group Buy", icon: Users },
  { value: "split-buy", label: "Split Buy", icon: SplitSquareHorizontal },
  { value: "gifting", label: "Gifting", icon: Gift },
];

const modeColors: Record<string, string> = {
  "standard": "bg-blue-100 text-blue-700",
  "group-buy": "bg-green-100 text-green-700",
  "split-buy": "bg-purple-100 text-purple-700",
  "gifting": "bg-pink-100 text-pink-700",
};

const modeLabels: Record<string, string> = {
  "standard": "Standard",
  "group-buy": "Group Buy",
  "split-buy": "Split Buy",
  "gifting": "Gifting",
};

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [mode, setMode] = useState("all");

  const filtered = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    const matchesMode = mode === "all" || p.mode === mode;
    return matchesSearch && matchesCategory && matchesMode;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Products</h1>
        <p className="mt-2 text-muted-foreground">Browse products across all purchasing modes</p>
      </div>

      {/* Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="gap-2 sm:w-auto">
            <Filter className="h-4 w-4" /> Filters
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                category === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-accent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {modes.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.value}
                onClick={() => setMode(m.value)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  mode === m.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-accent"
                }`}
              >
                {Icon && <Icon className="h-3.5 w-3.5" />}
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product) => (
          <Card key={product.id} className="overflow-hidden hover:shadow-md transition-shadow group">
            <div className="relative aspect-square overflow-hidden bg-muted">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 left-2">
                <Badge className={modeColors[product.mode]}>
                  {modeLabels[product.mode]}
                </Badge>
              </div>
              {product.discount && (
                <div className="absolute top-2 right-2">
                  <Badge className="bg-red-500 text-white">-{product.discount}%</Badge>
                </div>
              )}
            </div>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
              <h3 className="font-semibold truncate">{product.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{product.description}</p>

              <div className="mt-3 flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">{product.rating}</span>
                <span className="text-xs text-muted-foreground">({product.reviews})</span>
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-lg font-bold">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                )}
              </div>

              {product.mode === "group-buy" && product.groupSize && (
                <div className="mt-2">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>{product.currentMembers}/{product.groupSize} joined</span>
                    <span>{product.deadline}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${((product.currentMembers || 0) / product.groupSize) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="mt-4 flex gap-2">
                <Button className="flex-1" size="sm">
                  {product.mode === "group-buy" ? "Join Group" : product.mode === "split-buy" ? "Contribute" : product.mode === "gifting" ? "Gift" : "Add to Cart"}
                </Button>
                {product.mode === "group-buy" && (
                  <Link href="/group-buy">
                    <Button variant="outline" size="sm">
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-muted-foreground">No products found matching your filters.</p>
        </div>
      )}
    </div>
  );
}
