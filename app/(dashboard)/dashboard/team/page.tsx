"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Users,
  X,
  Send,
  MessageCircle,
} from "lucide-react";
import { PageTransition } from "@/components/layout/page-transition";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Member = {
  id: string;
  name: string;
  role: string;
  email: string;
  avatar: string;
};

const MEMBERS: Member[] = [
  { id: "1", name: "Alex Morgan", role: "Admin", email: "alex@example.com", avatar: "" },
  { id: "2", name: "Jordan Lee", role: "Developer", email: "jordan@example.com", avatar: "" },
  { id: "3", name: "Sam Taylor", role: "Designer", email: "sam@example.com", avatar: "" },
  { id: "4", name: "Casey Kim", role: "Developer", email: "casey@example.com", avatar: "" },
];

// Dummy chat messages for the selected member
const DUMMY_MESSAGES: Record<string, { from: "them" | "you"; text: string }[]> = {
  "1": [
    { from: "them", text: "Hey! Can we sync on the Q2 roadmap?" },
    { from: "you", text: "Sure, how about tomorrow 2pm?" },
    { from: "them", text: "Works for me. I'll send a calendar invite." },
  ],
  "2": [
    { from: "them", text: "PR is ready for review when you have time." },
    { from: "you", text: "I'll take a look this afternoon." },
  ],
  "3": [
    { from: "you", text: "Love the new dashboard mockups." },
    { from: "them", text: "Thanks! I'll push the final assets by EOD." },
  ],
  "4": [
    { from: "them", text: "Need help with the auth flow?" },
    { from: "you", text: "Yes, the redirect after login is failing." },
  ],
};

function ChatPanel({
  member,
  onClose,
}: {
  member: Member;
  onClose: () => void;
}) {
  const [input, setInput] = useState("");
  const messages = DUMMY_MESSAGES[member.id] ?? [
    { from: "them" as const, text: "Hi! How can I help?" },
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setInput("");
  };

  const initials = member.name.split(" ").map((n) => n[0]).join("");

  return (
    <motion.div
      className="fixed inset-0 z-50 flex justify-end"
      aria-modal="true"
      role="dialog"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <motion.div
        className="relative flex h-full w-full max-w-md flex-col border-l border-border bg-card shadow-xl"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
      >
        {/* Chat header */}
        <div className="flex items-center gap-3 border-b border-border bg-muted/30 px-4 py-3">
          <Avatar className="h-9 w-9 border-2 border-primary/20">
            <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-foreground">{member.name}</p>
            <p className="truncate text-xs text-muted-foreground">{member.email}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="shrink-0 rounded-full">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </Button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.from === "you" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${
                  msg.from === "you"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="border-t border-border p-3">
          <div className="flex gap-2">
            <Input
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="rounded-full border-primary/20 focus-visible:ring-primary/30"
            />
            <Button type="submit" size="icon" className="h-10 w-10 shrink-0 rounded-full">
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

export default function TeamPage() {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [chatMember, setChatMember] = useState<Member | null>(null);

  return (
    <PageTransition>
      <div className="space-y-8">
        {/* Header section */}
        <motion.div
          className="relative overflow-hidden rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/5 via-white to-violet-50/60 px-6 py-6 shadow-soft ring-1 ring-primary/5 dark:border-border dark:from-card dark:via-card dark:to-card dark:ring-0"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-primary">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15">
                  <Users className="h-5 w-5" />
                </span>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                  Team
                </h1>
              </div>
              <p className="mt-2 text-muted-foreground">
                Manage your team members and collaborate.
              </p>
            </div>
            <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 rounded-xl bg-primary shadow-sm hover:bg-primary/90 hover:shadow-md hover:shadow-primary/20">
                  <Plus className="h-4 w-4" />
                  Invite member
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md border-primary/15 dark:border-border">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
                      <Plus className="h-4 w-4" />
                    </span>
                    Invite team member
                  </DialogTitle>
                  <DialogDescription>
                    Send an email invite. They will receive a link to join the workspace.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="invite-email">Email</Label>
                    <Input
                      id="invite-email"
                      type="email"
                      placeholder="colleague@company.com"
                      className="rounded-lg border-primary/20 focus-visible:ring-primary/30"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="invite-role">Role</Label>
                    <select
                      id="invite-role"
                      className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 border-primary/20"
                    >
                      <option value="member">Member</option>
                      <option value="admin">Admin</option>
                      <option value="developer">Developer</option>
                    </select>
                  </div>
                </div>
                <DialogFooter className="gap-2 sm:gap-0">
                  <Button variant="outline" onClick={() => setInviteOpen(false)} className="rounded-lg">
                    Cancel
                  </Button>
                  <Button onClick={() => setInviteOpen(false)} className="rounded-lg">
                    Send invite
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </motion.div>

        {/* Member cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MEMBERS.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.05 + i * 0.04 }}
            >
              <Card className="overflow-hidden border-primary/10 transition-all hover:shadow-medium hover:border-primary/20 dark:border-border">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <Avatar className="h-11 w-11 shrink-0 border-2 border-primary/15">
                        <AvatarImage src={member.avatar} />
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                          {member.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <CardTitle className="truncate text-base">{member.name}</CardTitle>
                        <p className="truncate text-sm text-muted-foreground">{member.email}</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="shrink-0">
                      {member.role}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full gap-2 rounded-lg border-primary/20 hover:bg-primary/10 hover:border-primary/30 hover:text-primary"
                    onClick={() => setChatMember(member)}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Message
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Avatar stack section */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.2 }}
        >
          <Card className="border-primary/10 dark:border-border">
            <CardHeader>
              <CardTitle className="text-lg">Avatar stack</CardTitle>
              <CardDescription>
                Compact member list for headers or sidebars.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {MEMBERS.slice(0, 4).map((m) => (
                    <Avatar
                      key={m.id}
                      className="h-9 w-9 border-2 border-background cursor-pointer transition-transform hover:z-10 hover:scale-110"
                    >
                      <AvatarFallback className="text-xs bg-primary/10 text-primary font-medium">
                        {m.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-medium text-muted-foreground">
                    +2
                  </div>
                </div>
                <span className="text-sm text-muted-foreground">4 members + 2 more</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Chat panel */}
      <AnimatePresence mode="wait">
        {chatMember && (
          <ChatPanel key={chatMember.id} member={chatMember} onClose={() => setChatMember(null)} />
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
