import { createFileRoute, Link } from "@tanstack/react-router";
import { GlassCard, PageHeader } from "@/components/dashboard/DashboardShell";
import { jobs } from "@/lib/mockData";
import { Bookmark, MapPin, DollarSign, Trash2 } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/student/jobs/saved")({
  component: SavedJobs,
});

function SavedJobs() {
  const [savedIds, setSavedIds] = useState<string[]>(["j2", "j4", "j5"]);
  const list = jobs.filter((j) => savedIds.includes(j.id));

  return (
    <>
      <PageHeader title="Saved Jobs" subtitle={`${list.length} jobs bookmarked for later`} />

      {list.length === 0 ? (
        <GlassCard className="text-center">
          <Bookmark className="mx-auto h-10 w-10 text-muted-foreground" />
          <p className="mt-3 font-semibold text-primary">No saved jobs yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Bookmark jobs from the listings page to keep track of them here.
          </p>
          <Link
            to="/student/jobs"
            className="mt-4 inline-block rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Browse Jobs
          </Link>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {list.map((j) => (
            <GlassCard key={j.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-secondary">{j.company}</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-primary">{j.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {j.location}</span>
                    <span className="flex items-center gap-1"><DollarSign className="h-3.5 w-3.5" /> {j.salary}</span>
                  </div>
                </div>
                <button
                  onClick={() => setSavedIds((s) => s.filter((id) => id !== j.id))}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/60 text-destructive transition hover:bg-destructive hover:text-destructive-foreground"
                  aria-label="Remove"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <button className="mt-4 w-full rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-md transition hover:bg-primary/90">
                Apply Now
              </button>
            </GlassCard>
          ))}
        </div>
      )}
    </>
  );
}
