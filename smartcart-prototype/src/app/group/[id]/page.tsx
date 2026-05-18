"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useGroup } from "@/context/GroupContext";
import { useAuth } from "@/context/AuthContext";
import ChatPanel from "@/components/ChatPanel";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Copy, Check, Share2, Users, Clock, DollarSign, Tag, ExternalLink } from "lucide-react";

export default function GroupDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { getGroupById, groups } = useGroup();
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const group = getGroupById(id);

  if (!group) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-2">Group Not Found</h1>
        <p className="text-muted-foreground mb-4">This group doesn&apos;t exist or has expired.</p>
        <Link href="/find-group">
          <Button>Find Groups</Button>
        </Link>
      </div>
    );
  }

  const progress = (group.members.length / group.targetSize) * 100;
  const savings = group.discountedPrice ? (group.productPrice - group.discountedPrice).toFixed(2) : null;

  const copyCode = () => {
    navigator.clipboard.writeText(group.inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(group.inviteLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/find-group" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to Groups
      </Link>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Group Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="aspect-video overflow-hidden rounded-t-lg bg-muted">
              <img src={group.productImage} alt={group.productName} className="h-full w-full object-cover" />
            </div>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <Badge className={`mb-2 ${group.type === "group-buy" ? "bg-green-500" : "bg-purple-500"}`}>
                    {group.type === "group-buy" ? "Group Buy" : "Split Buy"}
                  </Badge>
                  <h1 className="text-xl font-bold">{group.productName}</h1>
                </div>
                <Badge variant={group.status === "open" ? "default" : group.status === "full" ? "secondary" : "destructive"}>
                  {group.status}
                </Badge>
              </div>

              <div className="space-y-3 mt-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Original Price</span>
                  <span className="line-through text-muted-foreground">${group.productPrice}</span>
                </div>
                {group.discountedPrice && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Group Price</span>
                    <span className="text-xl font-bold text-green-600">${group.discountedPrice}</span>
                  </div>
                )}
                {savings && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">You Save</span>
                    <span className="font-semibold text-green-600">${savings} ({Math.round((parseFloat(savings) / group.productPrice) * 100)}%)</span>
                  </div>
                )}
                {group.type === "split-buy" && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Per Person</span>
                    <span className="font-semibold">${(group.productPrice / group.targetSize).toFixed(2)}</span>
                  </div>
                )}
              </div>

              <div className="mt-4 p-3 bg-muted rounded-lg">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Members</span>
                  <span className="font-medium">{group.members.length} / {group.targetSize}</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Deadline: {group.deadline}
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Created by {group.creatorName}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Invite Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Share2 className="h-4 w-4" />
                Invite Members
              </CardTitle>
              <CardDescription>Share the code or link to invite known members</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Invite Code</label>
                <div className="flex gap-2">
                  <code className="flex-1 bg-secondary px-3 py-2 rounded-md text-sm font-mono">{group.inviteCode}</code>
                  <Button size="sm" variant="outline" onClick={copyCode}>
                    {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Invite Link</label>
                <div className="flex gap-2">
                  <code className="flex-1 bg-secondary px-3 py-2 rounded-md text-sm font-mono truncate">{group.inviteLink}</code>
                  <Button size="sm" variant="outline" onClick={copyLink}>
                    {copiedLink ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Members */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Members ({group.members.length}/{group.targetSize})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {group.members.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-2 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                        {member.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{member.name}</p>
                        <p className="text-xs text-muted-foreground capitalize">{member.role}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs">{member.status}</Badge>
                  </div>
                ))}
                {Array.from({ length: Math.max(0, group.targetSize - group.members.length) }).map((_, i) => (
                  <div key={`empty-${i}`} className="flex items-center justify-between p-2 rounded-lg border border-dashed border-border">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center text-sm text-muted-foreground">
                        ?
                      </div>
                      <p className="text-sm text-muted-foreground">Open spot</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chat */}
        <div className="lg:col-span-3">
          <ChatPanel groupId={group.id} />
        </div>
      </div>
    </div>
  );
}
