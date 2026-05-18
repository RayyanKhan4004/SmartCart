import Link from "next/link";
import { Users, SplitSquareHorizontal, Gift, ShoppingCart, ArrowRight, TrendingUp, Truck, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { products, groupBuys, giftEvents } from "@/lib/data";

export default function Home() {
  const featuredProducts = products.filter((p) => p.mode === "group-buy").slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/30">
        <div className="container mx-auto px-4 py-24 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground">
              <TrendingUp className="h-4 w-4" />
              Collaborative E-Commerce Platform
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              SmartCart <span className="text-primary">Collective</span>
            </h1>
            <p className="mt-6 text-xl text-muted-foreground">
              Shop Together. <span className="text-primary font-semibold">Save Together.</span> Grow Together.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products">
                <Button size="lg" className="gap-2">
                  Start Shopping <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/group-buy">
                <Button variant="outline" size="lg" className="gap-2">
                  Join a Group Buy
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Four Powerful Ways to Shop</h2>
            <p className="mt-3 text-muted-foreground">Choose the purchasing mode that works best for you</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Group Buy</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Purchase in groups to unlock discounts and reduce costs. Perfect for bulk purchases.
                </p>
                <Link href="/group-buy" className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline">
                  Learn more <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <SplitSquareHorizontal className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Split Buy</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Multiple users contribute collectively to purchase expensive shared items.
                </p>
                <Link href="/split-buy" className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline">
                  Learn more <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Gift className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Birthday Gifting</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Friends pool money to gift a product. Perfect for group gifting occasions.
                </p>
                <Link href="/gifting" className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline">
                  Learn more <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <ShoppingCart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Standard Purchase</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Traditional individual buying for users who prefer solo shopping.
                </p>
                <Link href="/products" className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline">
                  Shop now <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Active Group Buys */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Active Group Buys</h2>
              <p className="mt-1 text-muted-foreground">Join these groups before they close</p>
            </div>
            <Link href="/group-buy">
              <Button variant="outline" className="gap-2">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {groupBuys.map((gb) => (
              <Card key={gb.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-square overflow-hidden bg-muted">
                  <img src={gb.productImage} alt={gb.productName} className="h-full w-full object-cover" />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold truncate">{gb.productName}</h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-lg font-bold text-primary">${gb.discountedPrice}</span>
                    <span className="text-sm text-muted-foreground line-through">${gb.originalPrice}</span>
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                      {Math.round(((gb.originalPrice - gb.discountedPrice) / gb.originalPrice) * 100)}% off
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>{gb.currentMembers} / {gb.targetSize} members</span>
                      <span>{gb.deadline}</span>
                    </div>
                    <div className="h-2 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${(gb.currentMembers / gb.targetSize) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Created by {gb.creator}</span>
                    <Button size="sm">Join Group</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight">How It Works</h2>
            <p className="mt-3 text-muted-foreground">Simple steps to start saving together</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
                1
              </div>
              <h3 className="mt-4 text-lg font-semibold">Find a Product</h3>
              <p className="mt-2 text-muted-foreground">
                Browse products available for group buying, split purchasing, or gifting.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
                2
              </div>
              <h3 className="mt-4 text-lg font-semibold">Join or Create a Group</h3>
              <p className="mt-2 text-muted-foreground">
                Join an existing group or start your own and invite friends to participate.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
                3
              </div>
              <h3 className="mt-4 text-lg font-semibold">Save & Enjoy</h3>
              <p className="mt-2 text-muted-foreground">
                Once the group is complete, everyone gets their product at a discounted price.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Why Choose SmartCart?</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardContent className="pt-6 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Save More Together</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Group discounts up to 40% off retail prices through collective purchasing power.
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Truck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Shared Delivery Costs</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Split shipping fees with your group, making delivery more affordable for everyone.
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Secure & Trusted</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Protected transactions with buyer guarantees and verified seller partnerships.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight">Ready to transform the way you shop?</h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Join thousands of smart shoppers who are saving money through collaborative purchasing.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" variant="secondary" className="gap-2">
                Start Shopping <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                My Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
