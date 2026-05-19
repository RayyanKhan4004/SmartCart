"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useGroup } from "@/context/GroupContext";
import ChatPanel from "@/components/ChatPanel";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Users,
  SplitSquareHorizontal,
  Search,
  Plus,
  Link,
  Copy,
  Check,
  ArrowRight,
  MessageSquare,
  Clock,
  DollarSign,
  UserPlus,
  Sparkles,
  ExternalLink,
  Tag,
  X,
  Gift,
} from "lucide-react";

export default function FindGroupPage() {
  const { user } = useAuth();
  const {
    groups,
    strangerRequests,
    createGroup,
    joinGroupByCode,
    createStrangerRequest,
    matchRequest,
  } = useGroup();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<
    "browse" | "strangers" | "create" | "join"
  >("browse");
  const [inviteCode, setInviteCode] = useState("");
  const [joinResult, setJoinResult] = useState<{
    success: boolean;
    groupId?: string;
    message: string;
  } | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showRequestForm, setShowRequestForm] = useState(false);

  // Create form state
  const [createForm, setCreateForm] = useState({
    type: "group-buy" as "group-buy" | "split-buy" | "gifting",
    productName: "",
    productPrice: "",
    targetSize: "",
    deadline: "",
    description: "",
    isPublic: true,
  });

  const [requestForm, setRequestForm] = useState({
    type: "group-buy" as "group-buy" | "split-buy" | "gifting",
    productName: "",
    productPrice: "",
    targetSize: "",
    budget: "",
    message: "",
  });

  const handleJoin = () => {
    if (!user || !inviteCode.trim()) return;
    const result = joinGroupByCode(inviteCode, user.id, user.name);
    if (result) {
      setJoinResult({
        success: true,
        groupId: result.id,
        message: `Joined "${result.productName}" successfully!`,
      });
    } else {
      setJoinResult({
        success: false,
        message: "Invalid code or group is full/expired.",
      });
    }
  };

  const handleCreateGroup = () => {
    if (
      !user ||
      !createForm.productName ||
      !createForm.productPrice ||
      !createForm.targetSize
    )
      return;
    const newGroup = createGroup({
      type: createForm.type,
      productName: createForm.productName,
      productImage:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
      productPrice: parseFloat(createForm.productPrice),
      discountedPrice:
        createForm.type === "group-buy"
          ? parseFloat(createForm.productPrice) * 0.7
          : undefined,
      targetSize: parseInt(createForm.targetSize),
      creatorId: user.id,
      creatorName: user.name,
      status: "open",
      deadline:
        createForm.deadline ||
        new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
      description: createForm.description,
      isPublic: createForm.isPublic,
    });
    router.push(`/group/${newGroup.id}`);
  };

  const handleCreateRequest = () => {
    if (
      !user ||
      !requestForm.productName ||
      !requestForm.productPrice ||
      !requestForm.targetSize
    )
      return;
    createStrangerRequest({
      userId: user.id,
      userName: user.name,
      userAvatar: user.name
        .split(" ")
        .map((n) => n[0])
        .join(""),
      productName: requestForm.productName,
      productImage:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
      productPrice: parseFloat(requestForm.productPrice),
      type: requestForm.type,
      targetSize: parseInt(requestForm.targetSize),
      budget: requestForm.budget,
      message: requestForm.message,
    });
    setRequestForm({
      type: "group-buy",
      productName: "",
      productPrice: "",
      targetSize: "",
      budget: "",
      message: "",
    });
    setShowRequestForm(false);
  };

  const handleMatch = (requestId: string) => {
    if (!user) return;
    const group = matchRequest(
      requestId,
      user.id,
      user.name,
      user.name
        .split(" ")
        .map((n) => n[0])
        .join(""),
    );
    if (group) {
      router.push(`/group/${group.id}`);
    }
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-2">Sign in to find groups</h1>
        <p className="text-muted-foreground mb-4">
          Create or join groups to save together.
        </p>
      </div>
    );
  }

  const myGroups = groups.filter((g) =>
    g.members.some((m) => m.id === user.id),
  );
  const openRequests = strangerRequests.filter(
    (r) => r.status === "open" && r.userId !== user.id,
  );
  const myRequests = strangerRequests.filter((r) => r.userId === user.id);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Find Groups</h1>
        <p className="mt-2 text-muted-foreground">
          Browse groups, join by invite code, or match with strangers
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { id: "browse" as const, label: "Browse Groups", icon: Users },
          { id: "strangers" as const, label: "Find Strangers", icon: Sparkles },
          { id: "create" as const, label: "Create Group", icon: Plus },
          { id: "join" as const, label: "Join by Code", icon: Link },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-accent"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* My Groups */}
      {myGroups.length > 0 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">My Active Groups</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {myGroups.map((group) => (
                <button
                  key={group.id}
                  onClick={() => router.push(`/group/${group.id}`)}
                  className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary hover:bg-accent/50 transition-colors text-left"
                >
                  <div className="h-12 w-12 rounded-lg bg-muted overflow-hidden shrink-0">
                    <img
                      src={group.productImage}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-sm truncate">
                      {group.productName}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Users className="h-3 w-3" />
                      {group.members.length}/{group.targetSize}
                      <Badge
                        variant={
                          group.status === "open" ? "default" : "secondary"
                        }
                        className="text-[10px] h-4 px-1"
                      >
                        {group.status}
                      </Badge>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Browse Groups Tab */}
      {activeTab === "browse" && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups
            .filter((g) => g.isPublic && g.status === "open")
            .map((group) => {
              const progress = (group.members.length / group.targetSize) * 100;
              return (
                <Card
                  key={group.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <div className="aspect-video overflow-hidden rounded-t-lg bg-muted">
                    <img
                      src={group.productImage}
                      alt={group.productName}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge
                        className={
                          group.type === "group-buy"
                            ? "bg-green-500"
                            : group.type === "split-buy"
                            ? "bg-purple-500"
                            : "bg-pink-500"
                        }
                      >
                        {group.type === "group-buy" ? "Group Buy" : group.type === "split-buy" ? "Split Buy" : "Gifting"}
                      </Badge>
                      {group.discountedPrice && (
                        <Badge className="bg-red-500">
                          -
                          {Math.round(
                            ((group.productPrice - group.discountedPrice) /
                              group.productPrice) *
                              100,
                          )}
                          %
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-semibold truncate">
                      {group.productName}
                    </h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-lg font-bold text-primary">
                        ${group.discountedPrice || group.productPrice}
                      </span>
                      {group.discountedPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${group.productPrice}
                        </span>
                      )}
                    </div>
                    <div className="mt-3">
                      <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>
                          {group.members.length}/{group.targetSize} members
                        </span>
                        <span>{group.deadline}</span>
                      </div>
                      <Progress value={progress} className="h-1.5" />
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Button
                        className="flex-1"
                        size="sm"
                        onClick={() => router.push(`/group/${group.id}`)}
                      >
                        <MessageSquare className="h-3.5 w-3.5 mr-1" /> View &
                        Chat
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          {groups.filter((g) => g.isPublic && g.status === "open").length ===
            0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              <p>
                No open groups available. Create one or match with strangers!
              </p>
            </div>
          )}
        </div>
      )}

      {/* Strangers Tab */}
      {activeTab === "strangers" && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-semibold">Match with Strangers</h2>
              <p className="text-sm text-muted-foreground">
                Post a request or join someone looking for the same product
              </p>
            </div>
            <Button
              onClick={() => setShowRequestForm(!showRequestForm)}
              className="gap-2"
            >
              <Plus className="h-4 w-4" /> Post Request
            </Button>
          </div>

          {/* Request Form */}
          {showRequestForm && (
            <Card className="mb-6 border-primary">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  Post a Buy Request
                </CardTitle>
                <CardDescription>
                  Others who want the same product can match with you
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium mb-1 block">
                      Type
                    </label>
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          setRequestForm({ ...requestForm, type: "group-buy" })
                        }
                        className={`flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-md text-sm font-medium border ${
                          requestForm.type === "group-buy"
                            ? "bg-primary text-primary-foreground border-primary"
                            : "border-border"
                        }`}
                      >
                        <Users className="h-3.5 w-3.5" /> Group Buy
                      </button>
                      <button
                        onClick={() =>
                          setRequestForm({ ...requestForm, type: "split-buy" })
                        }
                        className={`flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-md text-sm font-medium border ${
                          requestForm.type === "split-buy"
                            ? "bg-primary text-primary-foreground border-primary"
                            : "border-border"
                        }`}
                      >
                        <SplitSquareHorizontal className="h-3.5 w-3.5" /> Split
                        Buy
                      </button>
                      <button
                        onClick={() =>
                          setRequestForm({ ...requestForm, type: "gifting" })
                        }
                        className={`flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-md text-sm font-medium border ${
                          requestForm.type === "gifting"
                            ? "bg-primary text-primary-foreground border-primary"
                            : "border-border"
                        }`}
                      >
                        <Gift className="h-3.5 w-3.5" /> Gifting
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">
                      Product Name
                    </label>
                    <Input
                      placeholder="e.g., Wireless Headphones"
                      value={requestForm.productName}
                      onChange={(e) =>
                        setRequestForm({
                          ...requestForm,
                          productName: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">
                      Product Price ($)
                    </label>
                    <Input
                      type="number"
                      placeholder="129.99"
                      value={requestForm.productPrice}
                      onChange={(e) =>
                        setRequestForm({
                          ...requestForm,
                          productPrice: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">
                      Target Group Size
                    </label>
                    <Input
                      type="number"
                      placeholder="5"
                      value={requestForm.targetSize}
                      onChange={(e) =>
                        setRequestForm({
                          ...requestForm,
                          targetSize: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">
                      Your Budget
                    </label>
                    <Input
                      placeholder="e.g., $80 max"
                      value={requestForm.budget}
                      onChange={(e) =>
                        setRequestForm({
                          ...requestForm,
                          budget: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium mb-1 block">
                      Message
                    </label>
                    <textarea
                      className="flex min-h-[60px] w-full rounded-md border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      placeholder="Describe what you're looking for..."
                      value={requestForm.message}
                      onChange={(e) =>
                        setRequestForm({
                          ...requestForm,
                          message: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button onClick={handleCreateRequest}>Post Request</Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowRequestForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* My Requests */}
          {myRequests.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">
                Your Requests
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {myRequests.map((req) => (
                  <Card key={req.id}>
                    <CardContent className="p-3 flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-muted overflow-hidden shrink-0">
                        <img
                          src={req.productImage}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-sm truncate">
                          {req.productName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {req.budget} • {req.createdAt}
                        </p>
                      </div>
                      <Badge
                        variant={
                          req.status === "open"
                            ? "default"
                            : req.status === "matched"
                              ? "secondary"
                              : "destructive"
                        }
                        className="text-xs"
                      >
                        {req.status}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Open Requests */}
          <div className="grid gap-4 md:grid-cols-2">
            {openRequests.map((req) => (
              <Card
                key={req.id}
                className="hover:border-primary/50 transition-colors"
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary shrink-0">
                      {req.userAvatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium">{req.userName}</p>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {req.createdAt}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge
                          className={
                            req.type === "group-buy"
                              ? "bg-green-500"
                              : req.type === "split-buy"
                              ? "bg-purple-500"
                              : "bg-pink-500"
                          }
                        >
                          {req.type === "group-buy" ? "Group Buy" : req.type === "split-buy" ? "Split Buy" : "Gifting"}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          Needs {req.targetSize} people
                        </span>
                      </div>
                      <div className="mt-2 p-2 bg-muted rounded-md">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded bg-muted-foreground/10 overflow-hidden">
                            <img
                              src={req.productImage}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="text-sm font-medium truncate">
                              {req.productName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              ${req.productPrice} • Budget: {req.budget}
                            </p>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        {req.message}
                      </p>
                      <Button
                        className="w-full mt-3 gap-2"
                        onClick={() => handleMatch(req.id)}
                      >
                        <UserPlus className="h-4 w-4" /> Match & Create Group
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {openRequests.length === 0 && (
              <div className="col-span-full py-12 text-center text-muted-foreground">
                <Sparkles className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>No open requests. Be the first to post one!</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Create Group Tab */}
      {activeTab === "create" && (
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Create a New Group</CardTitle>
            <CardDescription>
              Set up a group buy or split buy and invite known members
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-sm font-medium mb-1 block">Type</label>
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      setCreateForm({ ...createForm, type: "group-buy" })
                    }
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium border-2 transition-colors ${
                      createForm.type === "group-buy"
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border"
                    }`}
                  >
                    <Users className="h-4 w-4" />
                    <div className="text-left">
                      <p className="font-semibold">Group Buy</p>
                      <p className="text-xs text-muted-foreground">
                        Buy together, get discount
                      </p>
                    </div>
                  </button>
                  <button
                    onClick={() =>
                      setCreateForm({ ...createForm, type: "split-buy" })
                    }
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium border-2 transition-colors ${
                      createForm.type === "split-buy"
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border"
                    }`}
                  >
                    <SplitSquareHorizontal className="h-4 w-4" />
                    <div className="text-left">
                      <p className="font-semibold">Split Buy</p>
                      <p className="text-xs text-muted-foreground">
                        Share cost of one item
                      </p>
                    </div>
                  </button>
                  <button
                    onClick={() =>
                      setCreateForm({ ...createForm, type: "gifting" })
                    }
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium border-2 transition-colors ${
                      createForm.type === "gifting"
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border"
                    }`}
                  >
                    <Gift className="h-4 w-4" />
                    <div className="text-left">
                      <p className="font-semibold">Gifting</p>
                      <p className="text-xs text-muted-foreground">
                        Pool money for a gift
                      </p>
                    </div>
                  </button>
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium mb-1 block">
                  Product Name
                </label>
                <Input
                  placeholder="e.g., Wireless Bluetooth Headphones"
                  value={createForm.productName}
                  onChange={(e) =>
                    setCreateForm({
                      ...createForm,
                      productName: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">
                  Product Price ($)
                </label>
                <Input
                  type="number"
                  placeholder="129.99"
                  value={createForm.productPrice}
                  onChange={(e) =>
                    setCreateForm({
                      ...createForm,
                      productPrice: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">
                  Target Members
                </label>
                <Input
                  type="number"
                  placeholder="5"
                  value={createForm.targetSize}
                  onChange={(e) =>
                    setCreateForm({ ...createForm, targetSize: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">
                  Deadline (optional)
                </label>
                <Input
                  type="date"
                  value={createForm.deadline}
                  onChange={(e) =>
                    setCreateForm({ ...createForm, deadline: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">
                  Visibility
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      setCreateForm({ ...createForm, isPublic: true })
                    }
                    className={`flex-1 px-3 py-2 rounded-md text-sm font-medium border ${createForm.isPublic ? "bg-primary text-primary-foreground border-primary" : "border-border"}`}
                  >
                    Public
                  </button>
                  <button
                    onClick={() =>
                      setCreateForm({ ...createForm, isPublic: false })
                    }
                    className={`flex-1 px-3 py-2 rounded-md text-sm font-medium border ${!createForm.isPublic ? "bg-primary text-primary-foreground border-primary" : "border-border"}`}
                  >
                    Private (Invite Only)
                  </button>
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium mb-1 block">
                  Description (optional)
                </label>
                <textarea
                  className="flex min-h-[60px] w-full rounded-md border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  placeholder="Why should others join your group?"
                  value={createForm.description}
                  onChange={(e) =>
                    setCreateForm({
                      ...createForm,
                      description: e.target.value,
                    })
                  }
                />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button
                onClick={handleCreateGroup}
                disabled={
                  !createForm.productName ||
                  !createForm.productPrice ||
                  !createForm.targetSize
                }
              >
                Create Group & Get Invite Code
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Join by Code Tab */}
      {activeTab === "join" && (
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Join by Invite Code</CardTitle>
            <CardDescription>
              Enter the code shared by the group creator
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">
                  Invite Code
                </label>
                <Input
                  placeholder="e.g., SC-HEAD-2024"
                  value={inviteCode}
                  onChange={(e) => {
                    setInviteCode(e.target.value);
                    setJoinResult(null);
                  }}
                  className="uppercase font-mono text-center text-lg tracking-widest"
                />
              </div>
              <Button
                className="w-full"
                onClick={handleJoin}
                disabled={!inviteCode.trim()}
              >
                <Link className="h-4 w-4 mr-2" /> Join Group
              </Button>
              {joinResult && (
                <div
                  className={`p-3 rounded-lg text-sm ${joinResult.success ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}
                >
                  {joinResult.message}
                  {joinResult.success && joinResult.groupId && (
                    <Button
                      size="sm"
                      className="mt-2 w-full"
                      onClick={() =>
                        router.push(`/group/${joinResult.groupId}`)
                      }
                    >
                      Go to Group <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  )}
                </div>
              )}
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground font-medium mb-1">
                  Demo codes to try:
                </p>
                <div className="flex flex-wrap gap-1">
                  {["SC-HEAD-2024", "SC-WATCH-2024", "SC-SPK-2024"].map(
                    (code) => (
                      <button
                        key={code}
                        onClick={() => {
                          setInviteCode(code);
                          setJoinResult(null);
                        }}
                        className="px-2 py-1 bg-background rounded text-xs font-mono hover:bg-accent transition-colors"
                      >
                        {code}
                      </button>
                    ),
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
