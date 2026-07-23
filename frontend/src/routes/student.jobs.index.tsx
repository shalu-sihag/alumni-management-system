import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { GlassCard, PageHeader, SearchBar } from "@/components/dashboard/DashboardShell";
import { jobs } from "@/lib/mockData";
import { Bookmark, MapPin, Briefcase, DollarSign, Clock } from "lucide-react";

export const Route = createFileRoute("/student/jobs/")({
  component: JobsPage,
});

function JobsPage() {
  const [q, setQ] = useState("");
  const [type, setType] = useState("All");
  const [saved, setSaved] = useState<Set<string>>(new Set(["j2"]));

  const types = ["All", "Full-time", "Internship", "Part-time", "Contract"];

  const filtered = useMemo(() => {
    const query = q.toLowerCase();
    return jobs.filter(
      (j) =>
        (type === "All" || j.type === type) &&
        (query === "" ||
          j.title.toLowerCase().includes(query) ||
          j.company.toLowerCase().includes(query) ||
          j.tags.some((t) => t.toLowerCase().includes(query))),
    );
  }, [q, type]);

  const toggle = (id: string) => {
    setSaved((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <>
      <PageHeader title="Jobs & Internships" subtitle="Opportunities posted by our alumni network" />

      <GlassCard className="mb-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar value={q} onChange={setQ} placeholder="Search jobs by title, company, skill..." />
          <div className="flex flex-wrap gap-2">
            {types.map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  type === t
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-white/60 text-foreground/75 hover:bg-white"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      <div className="space-y-4">
        {filtered.map((j) => (
          <GlassCard key={j.id}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-secondary/15 px-2.5 py-0.5 text-xs font-semibold text-secondary">{j.company}</span>
                  <span className="rounded-full bg-accent/40 px-2.5 py-0.5 text-xs font-semibold text-accent-foreground">{j.type}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-primary">{j.title}</h3>
                <p className="mt-1 text-sm text-foreground/80">{j.description}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {j.location}</span>
                  <span className="flex items-center gap-1"><DollarSign className="h-3.5 w-3.5" /> {j.salary}</span>
                  <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" /> Posted by {j.postedBy}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {j.postedAt}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {j.tags.map((t) => (
                    <span key={t} className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">{t}</span>
                  ))}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 sm:flex-col">
                <button className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-md transition hover:bg-primary/90">
                  Apply Now
                </button>
                <button
                  onClick={() => toggle(j.id)}
                  className={`grid h-10 w-10 place-items-center rounded-xl transition ${
                    saved.has(j.id)
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-white/60 text-primary hover:bg-white"
                  }`}
                  aria-label="Save job"
                >
                  <Bookmark className={`h-4 w-4 ${saved.has(j.id) ? "fill-current" : ""}`} />
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </>
  );
}
