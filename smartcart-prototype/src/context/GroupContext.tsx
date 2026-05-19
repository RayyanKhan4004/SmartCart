"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export interface ChatMessage {
  id: string;
  groupId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  type: "text" | "system";
}

export interface GroupMember {
  id: string;
  name: string;
  avatar: string;
  role: "creator" | "member";
  joinedAt: string;
  contribution?: number;
  status: "active" | "left";
}

export interface Group {
  id: string;
  type: "group-buy" | "split-buy" | "gifting";
  productName: string;
  productImage: string;
  productPrice: number;
  discountedPrice?: number;
  targetSize: number;
  creatorId: string;
  creatorName: string;
  members: GroupMember[];
  messages: ChatMessage[];
  inviteCode: string;
  inviteLink: string;
  status: "open" | "full" | "completed" | "expired";
  createdAt: string;
  deadline: string;
  description?: string;
  isPublic: boolean;
}

export interface StrangerRequest {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  productName: string;
  productImage: string;
  productPrice: number;
  type: "group-buy" | "split-buy" | "gifting";
  targetSize: number;
  budget: string;
  message: string;
  createdAt: string;
  status: "open" | "matched" | "expired";
  matchedWith?: string;
}

interface GroupContextType {
  groups: Group[];
  strangerRequests: StrangerRequest[];
  createGroup: (data: Omit<Group, "id" | "inviteCode" | "inviteLink" | "messages" | "createdAt" | "members">) => Group;
  joinGroupByCode: (code: string, userId: string, userName: string) => Group | null;
  sendMessage: (groupId: string, senderId: string, senderName: string, senderAvatar: string, text: string) => void;
  createStrangerRequest: (data: Omit<StrangerRequest, "id" | "createdAt" | "status" | "matchedWith">) => StrangerRequest;
  matchRequest: (requestId: string, userId: string, userName: string, userAvatar: string) => Group | null;
  getGroupById: (id: string) => Group | undefined;
}

const GroupContext = createContext<GroupContextType | undefined>(undefined);

const DEMO_MESSAGES: ChatMessage[] = [
  { id: "m1", groupId: "g1", senderId: "u2", senderName: "Sarah K.", senderAvatar: "SK", text: "Hey everyone! Excited to get these headphones at a discount 🎧", timestamp: "10:30 AM", type: "text" },
  { id: "m2", groupId: "g1", senderId: "u3", senderName: "Mike R.", senderAvatar: "MR", text: "Same! The noise cancellation on these is supposed to be amazing", timestamp: "10:32 AM", type: "text" },
  { id: "m3", groupId: "g1", senderId: "u1", senderName: "Alex M.", senderAvatar: "AM", text: "I've been waiting for a group buy on these. Only need 2 more people!", timestamp: "10:35 AM", type: "text" },
  { id: "m4", groupId: "g1", senderId: "system", senderName: "System", senderAvatar: "S", text: "Group is now 3/5 members. 2 spots remaining!", timestamp: "10:36 AM", type: "system" },
  { id: "m5", groupId: "g1", senderId: "u4", senderName: "Emma L.", senderAvatar: "EL", text: "Just joined! Can't wait 😊", timestamp: "10:40 AM", type: "text" },
  { id: "m6", groupId: "g1", senderId: "u2", senderName: "Sarah K.", senderAvatar: "SK", text: "Great! One more and we all get the 38% discount!", timestamp: "10:42 AM", type: "text" },
];

const DEMO_SPLIT_MESSAGES: ChatMessage[] = [
  { id: "m1", groupId: "g2", senderId: "u5", senderName: "John D.", senderAvatar: "JD", text: "I'll cover my share of $66.66 right away", timestamp: "9:15 AM", type: "text" },
  { id: "m2", groupId: "g2", senderId: "u6", senderName: "Lisa P.", senderAvatar: "LP", text: "Perfect! How are we going to split the usage schedule?", timestamp: "9:20 AM", type: "text" },
  { id: "m3", groupId: "g2", senderId: "system", senderName: "System", senderAvatar: "S", text: "2/3 contributions received. Waiting for 1 more.", timestamp: "9:25 AM", type: "system" },
  { id: "m4", groupId: "g2", senderId: "u1", senderName: "You", senderAvatar: "Y", text: "I'll contribute by tomorrow. Let me know the payment link.", timestamp: "9:30 AM", type: "text" },
];

const DEMO_GROUPS: Group[] = [
  {
    id: "g1",
    type: "group-buy",
    productName: "Wireless Bluetooth Headphones",
    productImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    productPrice: 129.99,
    discountedPrice: 79.99,
    targetSize: 5,
    creatorId: "u1",
    creatorName: "Alex M.",
    members: [
      { id: "u1", name: "Alex M.", avatar: "AM", role: "creator", joinedAt: "2024-12-18", status: "active" },
      { id: "u2", name: "Sarah K.", avatar: "SK", role: "member", joinedAt: "2024-12-19", status: "active" },
      { id: "u3", name: "Mike R.", avatar: "MR", role: "member", joinedAt: "2024-12-19", status: "active" },
      { id: "u4", name: "Emma L.", avatar: "EL", role: "member", joinedAt: "2024-12-20", status: "active" },
    ],
    messages: DEMO_MESSAGES,
    inviteCode: "SC-HEAD-2024",
    inviteLink: "smartcart.com/group/g1",
    status: "open",
    createdAt: "2024-12-18",
    deadline: "2024-12-22",
    description: "Premium noise-cancelling headphones. Need 1 more to unlock 38% discount!",
    isPublic: true,
  },
  {
    id: "g2",
    type: "split-buy",
    productName: "Smart Watch Pro",
    productImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    productPrice: 199.99,
    targetSize: 3,
    creatorId: "u5",
    creatorName: "John D.",
    members: [
      { id: "u5", name: "John D.", avatar: "JD", role: "creator", joinedAt: "2024-12-17", contribution: 66.66, status: "active" },
      { id: "u6", name: "Lisa P.", avatar: "LP", role: "member", joinedAt: "2024-12-18", contribution: 66.66, status: "active" },
      { id: "u1", name: "You", avatar: "Y", role: "member", joinedAt: "2024-12-19", contribution: 66.67, status: "active" },
    ],
    messages: DEMO_SPLIT_MESSAGES,
    inviteCode: "SC-WATCH-2024",
    inviteLink: "smartcart.com/group/g2",
    status: "full",
    createdAt: "2024-12-17",
    deadline: "2024-12-24",
    description: "Splitting the Smart Watch Pro 3 ways. $66.66 each.",
    isPublic: false,
  },
  {
    id: "g3",
    type: "group-buy",
    productName: "Portable Bluetooth Speaker",
    productImage: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    productPrice: 59.99,
    discountedPrice: 39.99,
    targetSize: 6,
    creatorId: "u7",
    creatorName: "Tom H.",
    members: [
      { id: "u7", name: "Tom H.", avatar: "TH", role: "creator", joinedAt: "2024-12-19", status: "active" },
      { id: "u8", name: "Amy W.", avatar: "AW", role: "member", joinedAt: "2024-12-19", status: "active" },
      { id: "u9", name: "Chris B.", avatar: "CB", role: "member", joinedAt: "2024-12-20", status: "active" },
      { id: "u10", name: "Diana K.", avatar: "DK", role: "member", joinedAt: "2024-12-20", status: "active" },
    ],
    messages: [],
    inviteCode: "SC-SPK-2024",
    inviteLink: "smartcart.com/group/g3",
    status: "open",
    createdAt: "2024-12-19",
    deadline: "2024-12-21",
    description: "Waterproof speaker with 20hr battery. 2 more needed!",
    isPublic: true,
  },
];

const DEMO_REQUESTS: StrangerRequest[] = [
  {
    id: "req-1",
    userId: "u11",
    userName: "Rachel G.",
    userAvatar: "RG",
    productName: "Wireless Bluetooth Headphones",
    productImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    productPrice: 129.99,
    type: "group-buy",
    targetSize: 5,
    budget: "$80 max",
    message: "Looking for 4 more people to get the discount on these headphones. Serious buyers only!",
    createdAt: "2 hours ago",
    status: "open",
  },
  {
    id: "req-2",
    userId: "u12",
    userName: "David L.",
    userAvatar: "DL",
    productName: "Smart Watch Pro",
    productImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    productPrice: 199.99,
    type: "split-buy",
    targetSize: 3,
    budget: "$70 max per person",
    message: "Want to split a Smart Watch Pro with 2 others. We can share usage schedule.",
    createdAt: "5 hours ago",
    status: "open",
  },
  {
    id: "req-3",
    userId: "u13",
    userName: "Nina P.",
    userAvatar: "NP",
    productName: "4K Action Camera",
    productImage: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop",
    productPrice: 249.99,
    type: "split-buy",
    targetSize: 4,
    budget: "$65 max per person",
    message: "Need 3 people to split an action camera. Great for travel content creators!",
    createdAt: "1 day ago",
    status: "open",
  },
  {
    id: "req-4",
    userId: "u14",
    userName: "Kevin M.",
    userAvatar: "KM",
    productName: "Running Shoes Pro",
    productImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    productPrice: 159.99,
    type: "group-buy",
    targetSize: 3,
    budget: "$120 max",
    message: "Looking for 2 runners to join a group buy. Same size not needed, just need 3 people total.",
    createdAt: "3 hours ago",
    status: "open",
  },
  {
    id: "req-5",
    userId: "u15",
    userName: "Olivia S.",
    userAvatar: "OS",
    productName: "Espresso Machine",
    productImage: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop",
    productPrice: 199.99,
    type: "split-buy",
    targetSize: 2,
    budget: "$100 max per person",
    message: "Split an espresso machine with someone. We can alternate weeks for usage.",
    createdAt: "6 hours ago",
    status: "open",
  },
];

export function GroupProvider({ children }: { children: ReactNode }) {
  const [groups, setGroups] = useState<Group[]>(DEMO_GROUPS);
  const [strangerRequests, setStrangerRequests] = useState<StrangerRequest[]>(DEMO_REQUESTS);

  const generateCode = () => `SC-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

  const createGroup = useCallback((data: Omit<Group, "id" | "inviteCode" | "inviteLink" | "messages" | "createdAt" | "members">) => {
    const id = `g-${Date.now()}`;
    const inviteCode = generateCode();
    const newGroup: Group = {
      ...data,
      id,
      inviteCode,
      inviteLink: `smartcart.com/group/${id}`,
      messages: [{
        id: `m-${Date.now()}`,
        groupId: id,
        senderId: "system",
        senderName: "System",
        senderAvatar: "S",
        text: `Group created! Share the invite code: ${inviteCode}`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        type: "system" as const,
      }],
      createdAt: new Date().toISOString().split("T")[0],
      members: [{
        id: data.creatorId,
        name: data.creatorName,
        avatar: data.creatorName.split(" ").map(n => n[0]).join(""),
        role: "creator" as const,
        joinedAt: new Date().toISOString().split("T")[0],
        status: "active" as const,
      }],
    } satisfies Group;
    setGroups((prev) => [newGroup, ...prev]);
    return newGroup;
  }, []);

  const joinGroupByCode = useCallback((code: string, userId: string, userName: string) => {
    let updatedGroup: Group | null = null;
    setGroups((prev) =>
      prev.map((g) => {
        if (g.inviteCode.toUpperCase() === code.toUpperCase() && g.status === "open") {
          if (g.members.some((m) => m.id === userId)) return g;
          const newMember: GroupMember = {
            id: userId,
            name: userName,
            avatar: userName.split(" ").map(n => n[0]).join(""),
            role: "member",
            joinedAt: new Date().toISOString().split("T")[0],
            status: "active",
          };
          const updated = {
            ...g,
            members: [...g.members, newMember],
            messages: [...g.messages, {
              id: `m-${Date.now()}`,
              groupId: g.id,
              senderId: "system",
              senderName: "System",
              senderAvatar: "S",
              text: `${userName} joined the group! (${g.members.length + 1}/${g.targetSize})`,
              timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              type: "system" as const,
            }],
            status: g.members.length + 1 >= g.targetSize ? "full" as const : "open" as const,
          } satisfies Group;
          updatedGroup = updated;
          return updated;
        }
        return g;
      })
    );
    return updatedGroup;
  }, []);

  const sendMessage = useCallback((groupId: string, senderId: string, senderName: string, senderAvatar: string, text: string) => {
    setGroups((prev) =>
      prev.map((g) => {
        if (g.id === groupId) {
          return {
            ...g,
            messages: [...g.messages, {
              id: `m-${Date.now()}`,
              groupId,
              senderId,
              senderName,
              senderAvatar,
              text,
              timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              type: "text" as const,
            }],
          } satisfies Group;
        }
        return g;
      })
    );
  }, []);

  const createStrangerRequest = useCallback((data: Omit<StrangerRequest, "id" | "createdAt" | "status" | "matchedWith">) => {
    const id = `req-${Date.now()}`;
    const newRequest: StrangerRequest = {
      ...data,
      id,
      createdAt: "Just now",
      status: "open",
    };
    setStrangerRequests((prev) => [newRequest, ...prev]);
    return newRequest;
  }, []);

  const matchRequest = useCallback((requestId: string, userId: string, userName: string, userAvatar: string) => {
    let createdGroup: Group | null = null;
    setStrangerRequests((prev) =>
      prev.map((r) => {
        if (r.id === requestId && r.status === "open") {
          const groupId = `g-${Date.now()}`;
          const inviteCode = generateCode();
          const type = r.type;
          createdGroup = {
            id: groupId,
            type,
            productName: r.productName,
            productImage: r.productImage,
            productPrice: r.productPrice,
            discountedPrice: type === "group-buy" ? r.productPrice * 0.7 : undefined,
            targetSize: r.targetSize,
            creatorId: r.userId,
            creatorName: r.userName,
            members: [
              { id: r.userId, name: r.userName, avatar: r.userAvatar, role: "creator" as const, joinedAt: new Date().toISOString().split("T")[0], status: "active" as const },
              { id: userId, name: userName, avatar: userAvatar, role: "member" as const, joinedAt: new Date().toISOString().split("T")[0], status: "active" as const },
            ],
            messages: [
              {
                id: `m-${Date.now()}-1`,
                groupId,
                senderId: "system",
                senderName: "System",
                senderAvatar: "S",
                text: `🎉 Group created! ${r.userName} and ${userName} matched on "${r.productName}"`,
                timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                type: "system" as const,
              },
              {
                id: `m-${Date.now()}-2`,
                groupId,
                senderId: "system",
                senderName: "System",
                senderAvatar: "S",
                text: `Invite code: ${inviteCode}. Share with others to fill remaining spots!`,
                timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                type: "system" as const,
              },
            ],
            inviteCode,
            inviteLink: `smartcart.com/group/${groupId}`,
            status: "open" as const,
            createdAt: new Date().toISOString().split("T")[0],
            deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
            description: `Matched group for ${r.productName}`,
            isPublic: true,
          } satisfies Group;
          return { ...r, status: "matched" as const, matchedWith: userId };
        }
        return r;
      })
    );
    if (createdGroup) {
      setGroups((prev) => [createdGroup!, ...prev]);
    }
    return createdGroup;
  }, []);

  const getGroupById = useCallback((id: string) => groups.find((g) => g.id === id), [groups]);

  return (
    <GroupContext.Provider
      value={{ groups, strangerRequests, createGroup, joinGroupByCode, sendMessage, createStrangerRequest, matchRequest, getGroupById }}
    >
      {children}
    </GroupContext.Provider>
  );
}

export function useGroup() {
  const ctx = useContext(GroupContext);
  if (!ctx) throw new Error("useGroup must be used within GroupProvider");
  return ctx;
}
