"use client";

import { useState, useRef, useEffect } from "react";
import { useGroup } from "@/context/GroupContext";
import { Send, Users, Copy, Check, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface ChatPanelProps {
  groupId: string;
  compact?: boolean;
}

export default function ChatPanel({ groupId, compact = false }: ChatPanelProps) {
  const { groups, sendMessage } = useGroup();
  const [newMessage, setNewMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const group = groups.find((g) => g.id === groupId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [group?.messages.length]);

  if (!group) return null;

  const handleSend = () => {
    if (!newMessage.trim()) return;
    sendMessage(groupId, "u1", "You", "Y", newMessage.trim());
    setNewMessage("");
  };

  const copyInviteCode = () => {
    navigator.clipboard.writeText(group.inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex flex-col ${compact ? "h-[500px]" : "h-[600px]"} border border-border rounded-lg bg-background`}>
      {/* Header */}
      <div className="p-4 border-b border-border bg-muted/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <MessageSquare className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">{group.productName}</h3>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Users className="h-3 w-3" />
                {group.members.length}/{group.targetSize} members
                <Badge variant={group.status === "open" ? "default" : "secondary"} className="text-[10px] h-4 px-1.5">
                  {group.status}
                </Badge>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-medium">Invite Code</p>
              <div className="flex items-center gap-1">
                <code className="text-xs bg-secondary px-1.5 py-0.5 rounded">{group.inviteCode}</code>
                <button onClick={copyInviteCode} className="p-1 hover:bg-secondary rounded">
                  {copied ? <Check className="h-3 w-3 text-green-500" /> : <Copy className="h-3 w-3" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Members */}
      <div className="px-4 py-2 border-b border-border bg-muted/30">
        <div className="flex -space-x-2 overflow-hidden">
          {group.members.map((m) => (
            <div
              key={m.id}
              className="h-7 w-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold border-2 border-background"
              title={`${m.name} (${m.role})`}
            >
              {m.avatar}
            </div>
          ))}
          {Array.from({ length: Math.max(0, group.targetSize - group.members.length) }).map((_, i) => (
            <div
              key={`empty-${i}`}
              className="h-7 w-7 rounded-full bg-secondary flex items-center justify-center text-[10px] text-muted-foreground border-2 border-dashed border-border"
            >
              ?
            </div>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {group.messages.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No messages yet. Start the conversation!</p>
          </div>
        )}
        {group.messages.map((msg) => {
          const isSystem = msg.type === "system";
          const isMe = msg.senderId === "u1";

          if (isSystem) {
            return (
              <div key={msg.id} className="flex justify-center">
                <span className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">
                  {msg.text}
                </span>
              </div>
            );
          }

          return (
            <div key={msg.id} className={`flex gap-2 ${isMe ? "justify-end" : ""}`}>
              {!isMe && (
                <div className="h-7 w-7 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary shrink-0 mt-1">
                  {msg.senderAvatar}
                </div>
              )}
              <div className={`max-w-[75%] ${isMe ? "order-first" : ""}`}>
                {!isMe && <p className="text-[10px] text-muted-foreground mb-0.5">{msg.senderName}</p>}
                <div
                  className={`px-3 py-2 rounded-lg text-sm ${
                    isMe
                      ? "bg-primary text-primary-foreground rounded-tr-none"
                      : "bg-muted rounded-tl-none"
                  }`}
                >
                  {msg.text}
                </div>
                <p className={`text-[10px] text-muted-foreground mt-0.5 ${isMe ? "text-right" : ""}`}>
                  {msg.timestamp}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-border">
        <div className="flex gap-2">
          <Input
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1"
          />
          <Button size="icon" onClick={handleSend} disabled={!newMessage.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
