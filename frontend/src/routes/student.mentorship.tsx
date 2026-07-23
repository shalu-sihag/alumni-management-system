import { createFileRoute } from "@tanstack/react-router";
import { GlassCard, PageHeader } from "@/components/dashboard/DashboardShell";
import { mentorshipRequests } from "@/lib/mockData";
import { HandHeart, Plus } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/student/mentorship")({
  component: MentorshipPage,
});

const statusColors: Record<string, string> = {
  Pending: "bg-accent/40 text-accent-foreground",
  Accepted: "bg-emerald-500/20 text-emerald-800",
  Declined: "bg-destructive/20 text-destructive",
  Completed: "bg-primary/15 text-primary",
};

function MentorshipPage() {
  const [tab, setTab] = useState<"All" | "Pending" | "Accepted" | "Completed">("All");
  const list = mentorshipRequests.filter((r) => tab === "All" || r.status === tab);

  return (
    <>
      <PageHeader
        title="Mentorship"
        subtitle="Learn from alumni who've walked the path"
        action={
          <button className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:bg-primary/90">
            <Plus className="h-4 w-4" /> New Request
          </button>
        }
      />

      <GlassCard className="mb-6">
        <div className="flex flex-wrap gap-2">
          {(["All", "Pending", "Accepted", "Completed"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                tab === t ? "bg-primary text-primary-foreground shadow-md" : "bg-white/60 text-foreground/75 hover:bg-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </GlassCard>

      <div className="space-y-4">
        {list.map((r) => (
          <GlassCard key={r.id}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-start gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <HandHeart className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-foreground">{r.mentor}</p>
                  <p className="text-xs text-muted-foreground">{r.mentorRole}</p>
                  <p className="mt-1.5 text-sm text-foreground/85">
                    <span className="text-muted-foreground">Topic:</span> {r.topic}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground/70">
                    Sent {r.sentAt}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColors[r.status]}`}>
                  {r.status}
                </span>
                {r.status === "Accepted" && (
                  <button className="rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90">
                    Schedule Call
                  </button>
                )}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </>
  );
}
