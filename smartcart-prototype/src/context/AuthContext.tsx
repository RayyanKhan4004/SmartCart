"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { useRouter } from "next/navigation";

export type Role = "super-admin" | "admin" | "sub-admin" | "seller" | "rider" | "user";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface RoleApplication {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  targetRole: Role;
  status: "pending" | "approved" | "rejected";
  appliedAt: string;
  reason: string;
  experience?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  applyForRole: (role: Role, reason: string, experience?: string) => void;
  roleApplications: RoleApplication[];
  approveApplication: (id: string) => void;
  rejectApplication: (id: string) => void;
  pendingApplications: RoleApplication[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USERS: Record<string, { password: string; user: User }> = {
  "superadmin@smartcart.com": {
    password: "demo123",
    user: { id: "1", name: "Super Admin", email: "superadmin@smartcart.com", role: "super-admin" },
  },
  "admin@smartcart.com": {
    password: "demo123",
    user: { id: "2", name: "Platform Admin", email: "admin@smartcart.com", role: "admin" },
  },
  "subadmin@smartcart.com": {
    password: "demo123",
    user: { id: "3", name: "Sub Admin", email: "subadmin@smartcart.com", role: "sub-admin" },
  },
  "seller@smartcart.com": {
    password: "demo123",
    user: { id: "4", name: "Tech Store", email: "seller@smartcart.com", role: "seller" },
  },
  "rider@smartcart.com": {
    password: "demo123",
    user: { id: "5", name: "Alex Rider", email: "rider@smartcart.com", role: "rider" },
  },
  "user@smartcart.com": {
    password: "demo123",
    user: { id: "6", name: "John Doe", email: "user@smartcart.com", role: "user" },
  },
};

const ROLE_REDIRECT: Record<Role, string> = {
  "super-admin": "/panel/super-admin",
  admin: "/panel/admin",
  "sub-admin": "/panel/sub-admin",
  seller: "/panel/seller",
  rider: "/panel/rider",
  user: "/dashboard",
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [roleApplications, setRoleApplications] = useState<RoleApplication[]>([
    {
      id: "app-1",
      userId: "10",
      userName: "Sarah Wilson",
      userEmail: "sarah@email.com",
      targetRole: "seller",
      status: "pending",
      appliedAt: "2024-12-20",
      reason: "I have 3 years of e-commerce experience selling electronics.",
      experience: "3 years",
    },
    {
      id: "app-2",
      userId: "11",
      userName: "Mike Chen",
      userEmail: "mike@email.com",
      targetRole: "rider",
      status: "pending",
      appliedAt: "2024-12-19",
      reason: "I have my own motorcycle and know the city well.",
      experience: "2 years delivery",
    },
    {
      id: "app-3",
      userId: "12",
      userName: "Lisa Park",
      userEmail: "lisa@email.com",
      targetRole: "sub-admin",
      status: "pending",
      appliedAt: "2024-12-18",
      reason: "I have managed operations for a mid-size startup.",
      experience: "5 years operations",
    },
  ]);

  const router = useRouter();

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 500));
    const entry = DEMO_USERS[email.toLowerCase()];
    if (entry && entry.password === password) {
      setUser(entry.user);
      router.push(ROLE_REDIRECT[entry.user.role]);
      return true;
    }
    return false;
  }, [router]);

  const register = useCallback(async (name: string, email: string, _password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 500));
    if (DEMO_USERS[email.toLowerCase()]) return false;
    const newUser: User = { id: String(Date.now()), name, email: email.toLowerCase(), role: "user" };
    DEMO_USERS[email.toLowerCase()] = { password: _password, user: newUser };
    setUser(newUser);
    router.push("/dashboard");
    return true;
  }, [router]);

  const logout = useCallback(() => {
    setUser(null);
    router.push("/login");
  }, [router]);

  const applyForRole = useCallback((role: Role, reason: string, experience?: string) => {
    if (!user) return;
    const newApp: RoleApplication = {
      id: `app-${Date.now()}`,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      targetRole: role,
      status: "pending",
      appliedAt: new Date().toISOString().split("T")[0],
      reason,
      experience,
    };
    setRoleApplications((prev) => [...prev, newApp]);
  }, [user]);

  const approveApplication = useCallback((id: string) => {
    setRoleApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: "approved" as const } : app))
    );
  }, []);

  const rejectApplication = useCallback((id: string) => {
    setRoleApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: "rejected" as const } : app))
    );
  }, []);

  const pendingApplications = roleApplications.filter((a) => a.status === "pending");

  return (
    <AuthContext.Provider
      value={{ user, login, register, logout, applyForRole, roleApplications, approveApplication, rejectApplication, pendingApplications }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export const ROLE_CONFIG: Record<Role, { label: string; icon: string; color: string; description: string; requirements: string[]; earnings: string }> = {
  "super-admin": {
    label: "Super Admin",
    icon: "Shield",
    color: "bg-red-500",
    description: "Overall control & management of the entire platform. Highest level of access.",
    requirements: ["Platform owner", "Full system access", "Manages all admins", "Revenue oversight"],
    earnings: "Platform revenue share",
  },
  admin: {
    label: "Admin",
    icon: "UserCog",
    color: "bg-orange-500",
    description: "Platform administration, user management, and content moderation.",
    requirements: ["Approved by Super Admin", "Manage users & sellers", "Handle disputes", "Content oversight"],
    earnings: "$2000-4000/month",
  },
  "sub-admin": {
    label: "Sub Admin",
    icon: "Settings",
    color: "bg-blue-500",
    description: "Operational assistance. Handles day-to-day platform operations and support.",
    requirements: ["Approved by Admin", "Customer support", "Order management", "Operational tasks"],
    earnings: "$1200-2500/month",
  },
  seller: {
    label: "Seller",
    icon: "Store",
    color: "bg-green-500",
    description: "Product management by vendors. List products, manage inventory, and fulfill orders.",
    requirements: ["Business verification", "Product listings", "Inventory management", "Order fulfillment"],
    earnings: "Revenue minus 2-5% commission + $10-50/mo listing fee",
  },
  rider: {
    label: "Rider / Delivery",
    icon: "Truck",
    color: "bg-purple-500",
    description: "Logistics & delivery management. Pick up and deliver orders to customers.",
    requirements: ["Valid license", "Own vehicle", "Background check", "Zone-based deliveries"],
    earnings: "$2-8 per delivery + tips",
  },
  user: {
    label: "User / Customer",
    icon: "Users",
    color: "bg-teal-500",
    description: "Customer interaction & purchasing. Shop individually, in groups, or gift.",
    requirements: ["Email verification", "Valid payment method", "Agree to terms"],
    earnings: "Save through group buys & split purchases",
  },
};

export const ROLE_HIERARCHY: { level: number; role: Role; reportsTo?: Role }[] = [
  { level: 1, role: "super-admin" },
  { level: 2, role: "admin", reportsTo: "super-admin" },
  { level: 3, role: "sub-admin", reportsTo: "admin" },
  { level: 4, role: "seller", reportsTo: "sub-admin" },
  { level: 4, role: "rider", reportsTo: "sub-admin" },
  { level: 4, role: "user", reportsTo: "sub-admin" },
];
