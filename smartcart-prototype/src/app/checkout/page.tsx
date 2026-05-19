"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  CreditCard, MapPin, Truck, CheckCircle, Clock, Package,
  ArrowLeft, Shield, Lock, Phone, Navigation
} from "lucide-react";

const checkoutSteps = [
  { id: "shipping", label: "Shipping", icon: MapPin },
  { id: "payment", label: "Payment", icon: CreditCard },
  { id: "confirmation", label: "Confirmation", icon: CheckCircle },
  { id: "tracking", label: "Tracking", icon: Truck },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { cart, cartTotal, placeOrder, lastOrder } = useCart();
  const [step, setStep] = useState<"shipping" | "payment" | "confirmation" | "tracking">("shipping");
  const [processing, setProcessing] = useState(false);
  const [shipping, setShipping] = useState({ name: user?.name || "", address: "", city: "", zip: "", phone: "" });
  const [payment, setPayment] = useState({ method: "card", cardNumber: "", expiry: "", cvv: "" });

  if (!user) { router.push("/login"); return null; }
  if (cart.length === 0 && step !== "tracking") { router.push("/cart"); return null; }

  const deliveryFee = cartTotal > 100 ? 0 : 5.99;
  const tax = cartTotal * 0.08;
  const total = cartTotal + deliveryFee + tax;

  const handlePlaceOrder = () => {
    setProcessing(true);
    setTimeout(() => {
      const order = placeOrder(`${shipping.address}, ${shipping.city} ${shipping.zip}`, payment.method);
      setProcessing(false);
      setStep("tracking");
    }, 2000);
  };

  const currentStepIndex = checkoutSteps.findIndex((s) => s.id === step);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Steps */}
      <div className="flex items-center justify-between mb-8">
        {checkoutSteps.map((s, i) => {
          const Icon = s.icon;
          const isActive = i === currentStepIndex;
          const isComplete = i < currentStepIndex;
          return (
            <div key={s.id} className="flex items-center flex-1">
              <div className={`flex items-center gap-2 ${i > 0 ? "flex-1" : ""}`}>
                <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                  isComplete ? "bg-green-500 text-white" : isActive ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                }`}>
                  {isComplete ? <CheckCircle className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                </div>
                <span className={`text-sm font-medium hidden sm:inline ${isActive ? "text-primary" : isComplete ? "text-green-600" : "text-muted-foreground"}`}>
                  {s.label}
                </span>
              </div>
              {i < checkoutSteps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 ${isComplete ? "bg-green-500" : "bg-secondary"}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Shipping Step */}
      {step === "shipping" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><MapPin className="h-5 w-5" /> Shipping Address</CardTitle>
            <CardDescription>Where should we deliver your order?</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-sm font-medium mb-1 block">Full Name</label>
                <Input value={shipping.name} onChange={(e) => setShipping({ ...shipping, name: e.target.value })} placeholder="John Doe" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium mb-1 block">Street Address</label>
                <Input value={shipping.address} onChange={(e) => setShipping({ ...shipping, address: e.target.value })} placeholder="123 Main Street" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">City</label>
                <Input value={shipping.city} onChange={(e) => setShipping({ ...shipping, city: e.target.value })} placeholder="New York" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">ZIP Code</label>
                <Input value={shipping.zip} onChange={(e) => setShipping({ ...shipping, zip: e.target.value })} placeholder="10001" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium mb-1 block">Phone</label>
                <Input value={shipping.phone} onChange={(e) => setShipping({ ...shipping, phone: e.target.value })} placeholder="+1-555-0123" />
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <Button onClick={() => setStep("payment")} disabled={!shipping.address || !shipping.city || !shipping.phone} className="flex-1">
                Continue to Payment
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Payment Step */}
      {step === "payment" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><CreditCard className="h-5 w-5" /> Payment Method</CardTitle>
                <CardDescription>All transactions are secure and encrypted</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2 mb-6">
                  {["card", "cod", "wallet"].map((method) => (
                    <button
                      key={method}
                      onClick={() => setPayment({ ...payment, method })}
                      className={`flex-1 p-3 rounded-lg border-2 text-center transition-colors ${
                        payment.method === method ? "border-primary bg-primary/5" : "border-border"
                      }`}
                    >
                      {method === "card" && <CreditCard className="h-5 w-5 mx-auto mb-1" />}
                      {method === "cod" && <Truck className="h-5 w-5 mx-auto mb-1" />}
                      {method === "wallet" && <Lock className="h-5 w-5 mx-auto mb-1" />}
                      <p className="text-xs font-medium capitalize">{method === "cod" ? "Cash on Delivery" : method === "wallet" ? "Digital Wallet" : "Credit Card"}</p>
                    </button>
                  ))}
                </div>

                {payment.method === "card" && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">Card Number</label>
                      <Input value={payment.cardNumber} onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })} placeholder="4242 4242 4242 4242" maxLength={19} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-1 block">Expiry</label>
                        <Input value={payment.expiry} onChange={(e) => setPayment({ ...payment, expiry: e.target.value })} placeholder="MM/YY" maxLength={5} />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">CVV</label>
                        <Input value={payment.cvv} onChange={(e) => setPayment({ ...payment, cvv: e.target.value })} placeholder="123" maxLength={4} type="password" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Shield className="h-3 w-3" /> Your payment info is encrypted and secure
                    </div>
                  </div>
                )}

                {payment.method === "cod" && (
                  <div className="p-4 bg-muted rounded-lg text-center">
                    <Truck className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Pay when your order is delivered</p>
                    <p className="text-xs text-muted-foreground mt-1">Additional $1 COD fee may apply</p>
                  </div>
                )}

                {payment.method === "wallet" && (
                  <div className="p-4 bg-muted rounded-lg text-center">
                    <Lock className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Pay using your SmartCart Wallet</p>
                    <p className="text-lg font-bold mt-1">Wallet Balance: $250.00</p>
                  </div>
                )}

                <div className="mt-6 flex gap-3">
                  <Button variant="outline" onClick={() => setStep("shipping")}>Back</Button>
                  <Button onClick={handlePlaceOrder} disabled={processing} className="flex-1">
                    {processing ? (
                      <span className="flex items-center gap-2">
                        <Clock className="h-4 w-4 animate-spin" /> Processing...
                      </span>
                    ) : (
                      `Pay $${total.toFixed(2)}`
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {cart.map((item) => (
                  <div key={item.productId} className="flex gap-3">
                    <div className="h-12 w-12 rounded bg-muted overflow-hidden shrink-0">
                      <img src={item.image} alt="" className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-border mt-4 pt-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>{deliveryFee === 0 ? "FREE" : `$${deliveryFee.toFixed(2)}`}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Tax</span><span>${tax.toFixed(2)}</span></div>
                <div className="flex justify-between font-semibold text-base border-t border-border pt-2"><span>Total</span><span>${total.toFixed(2)}</span></div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tracking Step */}
      {step === "tracking" && lastOrder && (
        <div className="space-y-6">
          <Card className="border-green-200 bg-green-50/50">
            <CardContent className="p-6 text-center">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-3" />
              <h2 className="text-2xl font-bold text-green-700">Order Confirmed!</h2>
              <p className="text-green-600 mt-1">Order #{lastOrder.id} has been placed successfully</p>
              <p className="text-sm text-muted-foreground mt-2">Estimated delivery: {lastOrder.estimatedDelivery}</p>
            </CardContent>
          </Card>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Map */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><MapPin className="h-5 w-5" /> Live Tracking</CardTitle>
                <CardDescription>Track your rider in real-time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gradient-to-br from-green-100 via-blue-50 to-green-50 rounded-lg relative overflow-hidden">
                  {/* Simulated map */}
                  <div className="absolute inset-0">
                    <div className="absolute top-1/4 left-1/4 w-32 h-2 bg-muted-foreground/20 rounded rotate-12" />
                    <div className="absolute top-1/3 right-1/4 w-48 h-2 bg-muted-foreground/20 rounded -rotate-6" />
                    <div className="absolute bottom-1/3 left-1/3 w-24 h-2 bg-muted-foreground/20 rounded rotate-45" />
                    <div className="absolute top-1/2 left-1/2 w-40 h-2 bg-muted-foreground/20 rounded -rotate-12" />
                    {/* Store location */}
                    <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2">
                      <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <Package className="h-4 w-4 text-primary" />
                      </div>
                      <p className="text-[10px] font-medium text-center mt-1">Store</p>
                    </div>
                    {/* Rider location */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse">
                      <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center shadow-lg">
                        <Navigation className="h-5 w-5 text-white" />
                      </div>
                      <p className="text-[10px] font-medium text-center mt-1">Rider</p>
                    </div>
                    {/* Destination */}
                    <div className="absolute bottom-1/4 right-1/4 -translate-x-1/2 -translate-y-1/2">
                      <div className="h-8 w-8 rounded-full bg-green-500/20 flex items-center justify-center">
                        <MapPin className="h-4 w-4 text-green-600" />
                      </div>
                      <p className="text-[10px] font-medium text-center mt-1">You</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Truck className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{lastOrder.riderName}</p>
                      <p className="text-xs text-muted-foreground">Your rider</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="gap-2">
                    <Phone className="h-4 w-4" /> Call Rider
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Order Status */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Order Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { label: "Order Confirmed", time: "Just now", done: true },
                    { label: "Preparing", time: "~5 min", done: false },
                    { label: "Picked Up", time: "~15 min", done: false },
                    { label: "In Transit", time: "~30 min", done: false },
                    { label: "Delivered", time: "~45 min", done: false },
                  ].map((s, i) => (
                    <div key={s.label} className="flex items-start gap-3">
                      <div className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 ${s.done ? "bg-green-500" : i === 0 ? "bg-primary" : "bg-secondary"}`}>
                        {s.done ? <CheckCircle className="h-4 w-4 text-white" /> : <div className={`h-2 w-2 rounded-full ${i === 0 ? "bg-primary-foreground" : "bg-muted-foreground"}`} />}
                      </div>
                      <div className={i > 0 ? "ml-0" : ""}>
                        <p className={`text-sm font-medium ${s.done ? "text-green-600" : ""}`}>{s.label}</p>
                        <p className="text-xs text-muted-foreground">{s.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Progress value={20} className="h-2 mt-4 [&>div]:bg-primary" />
                <div className="mt-4 p-3 bg-muted rounded-lg">
                  <p className="text-xs text-muted-foreground">Delivery Address</p>
                  <p className="text-sm font-medium">{lastOrder.address}</p>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={() => router.push("/dashboard")}>
                    Go to Dashboard
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => router.push("/products")}>
                    Continue Shopping
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
