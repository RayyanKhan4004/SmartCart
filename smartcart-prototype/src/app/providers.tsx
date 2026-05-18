"use client";

import { AuthProvider } from "@/context/AuthContext";
import { GroupProvider } from "@/context/GroupContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <GroupProvider>{children}</GroupProvider>
    </AuthProvider>
  );
}
