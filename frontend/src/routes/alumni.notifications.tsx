import { createFileRoute } from "@tanstack/react-router";
import { GlassCard, PageHeader } from "@/components/dashboard/DashboardShell";
import { Briefcase, Calendar, HandHeart, Bell, CheckCheck } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/alumni/notifications")({
  component: NotificationsPage,
});

type N = { id: string; title: string; message: string; time: string; read: boolean; type: "job" | "event" | "mentorship" | "system" };

const seed: N[] = [
  { id: "n1", title: "New application received", message: "Aditya Kumar applied to your Frontend Developer post.", time: "1h ago", read: false, type: "job" },
  { id: "n2", title: "Event registration milestone", message: "Your AI Careers Panel just crossed 100 registrations.", time: "3h ago", read: false, type: "event" },
  { id: "n3", title: "New mentorship request", message: "Meera Joshi requested mentorship on distributed systems.", time: "6h ago", read: false, type: "mentorship" },
  { id: "n4", title: "Weekly summary", message: "Your posts got 240 views this week.", time: "2d ago", read: true, type: "system" },
];

const iconMap = { job: Briefcase, event: Calendar, mentorship: HandHeart, system: Bell };

function NotificationsPage() {
  const [items, setItems] = useState(seed);
  const unread = items.filter((n) => !n.read).length;

  const markAll = () => setItems((all) => all.map((n) => ({ ...n, read: true })));
  const toggle = (id: string) => setItems((all) => all.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));

  return (
    <>
      <PageHeader
        title="Notifications"
        subtitle={`${unread} unread of ${items.length} total`}
        action={
          <button onClick={markAll}
            className="inline-flex items-center gap-1.5 rounded-xl border border-primary/30 bg-white/60 px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-white">
            <CheckCheck className="h-4 w-4" /> Mark all read
          </button>
        }
      />

      <div className="space-y-3">
        {items.map((n) => {
          const Icon = iconMap[n.type];
          return (
            <GlassCard key={n.id} className={`cursor-pointer transition ${!n.read ? "ring-2 ring-primary/20" : ""}`}>
              <div className="flex items-start gap-4" onClick={() => toggle(n.id)}>
                <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
                  n.type === "job" ? "bg-primary/10 text-primary" :
                  n.type === "event" ? "bg-accent/40 text-accent-foreground" :
                  n.type === "mentorship" ? "bg-secondary/20 text-secondary" :
                  "bg-muted text-muted-foreground"
                }`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-foreground">{n.title}</p>
                    {!n.read && <span className="h-2 w-2 rounded-full bg-secondary" />}
                  </div>
                  <p className="mt-0.5 text-sm text-foreground/80">{n.message}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground/70">{n.time}</p>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </>
  );
}
