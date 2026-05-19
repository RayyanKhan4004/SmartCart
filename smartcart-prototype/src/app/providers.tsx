"use client";

import { AuthProvider } from "@/context/AuthContext";
import { GroupProvider } from "@/context/GroupContext";
import { CartProvider } from "@/context/CartContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <GroupProvider>
        <CartProvider>{children}</CartProvider>
      </GroupProvider>
    </AuthProvider>
  );
}
