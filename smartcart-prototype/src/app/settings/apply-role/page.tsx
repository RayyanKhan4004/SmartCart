"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth, ROLE_CONFIG, type Role } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Shield, UserCog, Settings, Store, Truck, Users, ArrowLeft, CheckCircle, XCircle, Clock, ExternalLink } from "lucide-react";

const ROLE_ICONS: Record<string, React.ElementType> = {
  Shield,
  UserCog,
  Settings,
  Store,
  Truck,
  Users,
};

const roleOrder: Role[] = ["super-admin", "admin", "sub-admin", "seller", "rider"];

export default function ApplyRolePage() {
  const { user, applyForRole, roleApplications } = useAuth();
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [reason, setReason] = useState("");
  const [experience, setExperience] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p className="text-muted-foreground">Please sign in to apply for roles.</p>
        <Link href="/login">
          <Button className="mt-4">Sign In</Button>
        </Link>
      </div>
    );
  }

  const handleApply = () => {
    if (!selectedRole || !reason.trim()) return;
    applyForRole(selectedRole, reason, experience);
    setSubmitted(true);
  };

  const myApplications = roleApplications.filter((a) => a.userId === user.id);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">Settings & Role Applications</h1>
        <p className="mt-2 text-muted-foreground">Manage your account and apply for platform roles</p>
      </div>

      {/* Current Role */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold">{user.name}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
            <Badge className="capitalize text-sm px-3 py-1">
              {user.role.replace("-", " ")}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* My Applications */}
      {myApplications.length > 0 && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>My Applications</CardTitle>
            <CardDescription>Status of your role applications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {myApplications.map((app) => (
                <div key={app.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div className="flex items-center gap-3">
                    {(() => {
                      const Icon = ROLE_ICONS[ROLE_CONFIG[app.targetRole].icon];
                      return Icon ? <Icon className="h-5 w-5 text-primary" /> : null;
                    })()}
                    <div>
                      <p className="font-medium capitalize">{app.targetRole.replace("-", " ")}</p>
                      <p className="text-xs text-muted-foreground">Applied: {app.appliedAt}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {app.status === "pending" && <><Clock className="h-4 w-4 text-yellow-500" /><span className="text-sm text-yellow-600">Pending</span></>}
                    {app.status === "approved" && <><CheckCircle className="h-4 w-4 text-green-500" /><span className="text-sm text-green-600">Approved</span></>}
                    {app.status === "rejected" && <><XCircle className="h-4 w-4 text-red-500" /><span className="text-sm text-red-600">Rejected</span></>}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Role Cards */}
      <h2 className="text-xl font-semibold mb-4">Available Roles</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        {roleOrder.map((role) => {
          const config = ROLE_CONFIG[role];
          const Icon = ROLE_ICONS[config.icon];
          const isCurrentRole = user.role === role;
          const hasApplied = myApplications.some((a) => a.targetRole === role && a.status === "pending");
          const isApproved = myApplications.some((a) => a.targetRole === role && a.status === "approved");

          return (
            <Card key={role} className={`hover:shadow-md transition-shadow ${isCurrentRole ? "border-primary" : ""}`}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className={`h-10 w-10 rounded-lg ${config.color} flex items-center justify-center`}>
                    {Icon && <Icon className="h-5 w-5 text-white" />}
                  </div>
                  <div className="flex gap-1">
                    {isCurrentRole && <Badge className="bg-primary">Current</Badge>}
                    {hasApplied && <Badge className="bg-yellow-500">Applied</Badge>}
                    {isApproved && <Badge className="bg-green-500">Approved</Badge>}
                  </div>
                </div>
                <h3 className="font-semibold text-lg">{config.label}</h3>
                <p className="text-sm text-muted-foreground mt-1">{config.description}</p>
                <div className="mt-3">
                  <p className="text-xs font-medium text-primary">{config.earnings}</p>
                </div>
                <div className="mt-3 space-y-1">
                  {config.requirements.slice(0, 3).map((req, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle className="h-3 w-3 text-green-500 shrink-0" />
                      {req}
                    </div>
                  ))}
                </div>
                {!isCurrentRole && !hasApplied && (
                  <Button
                    className="w-full mt-4"
                    variant={selectedRole === role ? "default" : "outline"}
                    onClick={() => setSelectedRole(selectedRole === role ? null : role)}
                  >
                    Apply for this Role
                  </Button>
                )}
                {hasApplied && (
                  <Button className="w-full mt-4" variant="outline" disabled>
                    Application Pending
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Application Form */}
      {selectedRole && !submitted && (
        <Card className="mb-8 border-primary">
          <CardHeader>
            <CardTitle>Apply for {ROLE_CONFIG[selectedRole].label}</CardTitle>
            <CardDescription>Tell us why you&apos;d be a great fit for this role</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Why do you want this role? *</label>
                <textarea
                  className="flex min-h-[100px] w-full rounded-md border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  placeholder="Describe your motivation and relevant experience..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Relevant Experience (optional)</label>
                <Input
                  placeholder="e.g., 3 years e-commerce, 2 years delivery"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleApply} disabled={!reason.trim()}>
                  Submit Application
                </Button>
                <Button variant="outline" onClick={() => setSelectedRole(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {submitted && (
        <Card className="mb-8 border-green-500 bg-green-50">
          <CardContent className="p-6 text-center">
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-green-700">Application Submitted!</h3>
            <p className="text-sm text-green-600 mt-1">
              Your application for {ROLE_CONFIG[selectedRole!].label} has been submitted. An admin will review it shortly.
            </p>
            <Button className="mt-4" variant="outline" onClick={() => { setSubmitted(false); setSelectedRole(null); setReason(""); setExperience(""); }}>
              Apply for Another Role
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
