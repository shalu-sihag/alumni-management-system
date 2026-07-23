import { createFileRoute } from "@tanstack/react-router";
import { GlassCard, PageHeader } from "@/components/dashboard/DashboardShell";
import { Check, X, HandHeart } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/alumni/mentorship")({
  component: MentorshipPage,
});

type Req = {
  id: string;
  student: string;
  studentDetails: string;
  topic: string;
  message: string;
  status: "Pending" | "Accepted" | "Declined";
  sentAt: string;
};

const seed: Req[] = [
  { id: "r1", student: "Aditya Kumar", studentDetails: "B.Tech CSE, Final Year", topic: "System design interview prep", message: "Hi Priya, I'm preparing for Google interviews and would love your guidance.", status: "Pending", sentAt: "2d ago" },
  { id: "r2", student: "Meera Joshi", studentDetails: "B.Tech IT, 3rd Year", topic: "Career in distributed systems", message: "I'm fascinated by your work at Google — could we chat?", status: "Pending", sentAt: "4d ago" },
  { id: "r3", student: "Rohit Sen", studentDetails: "B.Tech CSE, Final Year", topic: "Open-source contributions", message: "Looking for mentorship on breaking into OSS.", status: "Accepted", sentAt: "1w ago" },
  { id: "r4", student: "Nisha Rao", studentDetails: "B.Tech ECE, 2nd Year", topic: "Switching to software", message: "Should I switch from ECE to software?", status: "Declined", sentAt: "2w ago" },
];

function MentorshipPage() {
  const [items, setItems] = useState(seed);
  const [tab, setTab] = useState<"Pending" | "Accepted" | "Declined">("Pending");

  const update = (id: string, status: Req["status"]) =>
    setItems((all) => all.map((r) => (r.id === id ? { ...r, status } : r)));

  const filtered = items.filter((r) => r.status === tab);
  const counts = {
    Pending: items.filter((r) => r.status === "Pending").length,
    Accepted: items.filter((r) => r.status === "Accepted").length,
    Declined: items.filter((r) => r.status === "Declined").length,
  };

  return (
    <>
      <PageHeader title="Mentorship Requests" subtitle="Guide students by responding to their requests." />

      <div className="mb-4 inline-flex rounded-xl border border-white/50 bg-white/60 p-1">
        {(["Pending", "Accepted", "Declined"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              tab === t ? "bg-primary text-primary-foreground shadow" : "text-foreground/70 hover:text-primary"
            }`}
          >
            {t} <span className="ml-1 text-xs opacity-70">({counts[t]})</span>
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((r) => (
          <GlassCard key={r.id}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary text-sm font-bold text-primary-foreground">
                    {r.student.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground">{r.student}</p>
                    <p className="text-xs text-muted-foreground">{r.studentDetails}</p>
                  </div>
                </div>
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent/40 px-2.5 py-1 text-xs font-medium text-accent-foreground">
                  <HandHeart className="h-3 w-3" /> {r.topic}
                </p>
                <p className="mt-2 text-sm text-foreground/80">{r.message}</p>
                <p className="mt-2 text-[11px] uppercase tracking-wider text-muted-foreground/70">{r.sentAt}</p>
              </div>

              {r.status === "Pending" && (
                <div className="flex gap-2">
                  <button
                    onClick={() => update(r.id, "Accepted")}
                    className="inline-flex items-center gap-1 rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow hover:brightness-110"
                  >
                    <Check className="h-3.5 w-3.5" /> Accept
                  </button>
                  <button
                    onClick={() => update(r.id, "Declined")}
                    className="inline-flex items-center gap-1 rounded-xl border border-destructive/40 bg-white/60 px-3 py-2 text-xs font-semibold text-destructive hover:bg-destructive/10"
                  >
                    <X className="h-3.5 w-3.5" /> Decline
                  </button>
                </div>
              )}
              {r.status !== "Pending" && (
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  r.status === "Accepted" ? "bg-secondary/15 text-secondary" : "bg-muted text-muted-foreground"
                }`}>
                  {r.status}
                </span>
              )}
            </div>
          </GlassCard>
        ))}
        {filtered.length === 0 && (
          <GlassCard>
            <p className="py-8 text-center text-sm text-muted-foreground">No {tab.toLowerCase()} requests.</p>
          </GlassCard>
        )}
      </div>
    </>
  );
}
