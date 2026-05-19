"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus, Trash2, ShoppingCart, ArrowLeft, Truck } from "lucide-react";

const modeColors: Record<string, string> = {
  standard: "bg-blue-100 text-blue-700",
  "group-buy": "bg-green-100 text-green-700",
  "split-buy": "bg-purple-100 text-purple-700",
  gifting: "bg-pink-100 text-pink-700",
};

export default function CartPage() {
  const router = useRouter();
  const { cart, updateQuantity, removeFromCart, clearCart, cartTotal } = useCart();

  const deliveryFee = cartTotal > 100 ? 0 : 5.99;
  const tax = cartTotal * 0.08;
  const total = cartTotal + deliveryFee + tax;

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
        <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-muted-foreground mb-6">Add some products to get started!</p>
        <Link href="/products">
          <Button>Browse Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link href="/products" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
            <ArrowLeft className="h-4 w-4" /> Continue Shopping
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">Shopping Cart</h1>
        </div>
        <Button variant="outline" onClick={clearCart} className="text-red-600 hover:bg-red-50">
          <Trash2 className="h-4 w-4 mr-2" /> Clear Cart
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <Card key={`${item.productId}-${item.mode}`}>
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <button onClick={() => router.push(`/products/${item.productId}`)} className="h-24 w-24 rounded-lg bg-muted overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <button onClick={() => router.push(`/products/${item.productId}`)} className="font-semibold hover:text-primary text-left">
                          {item.name}
                        </button>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={modeColors[item.mode]}>{item.mode === "standard" ? "Standard" : item.mode === "group-buy" ? "Group Buy" : item.mode === "split-buy" ? "Split Buy" : "Gifting"}</Badge>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.productId)} className="p-1 text-muted-foreground hover:text-red-600 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="h-8 w-8 rounded-md border border-border flex items-center justify-center hover:bg-accent">
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="h-8 w-8 rounded-md border border-border flex items-center justify-center hover:bg-accent">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                        {item.quantity > 1 && <p className="text-xs text-muted-foreground">${item.price} each</p>}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <div>
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Truck className="h-3 w-3" /> Delivery
                  </span>
                  <span>{deliveryFee === 0 ? <span className="text-green-600 font-medium">FREE</span> : `$${deliveryFee.toFixed(2)}`}</span>
                </div>
                {deliveryFee === 0 && <p className="text-xs text-green-600">Free shipping on orders over $100!</p>}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between font-semibold text-base">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <Link href="/checkout">
                <Button className="w-full mt-6" size="lg">
                  Proceed to Checkout
                </Button>
              </Link>
              <p className="text-xs text-muted-foreground text-center mt-3">
                Secure checkout powered by SmartCart
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
