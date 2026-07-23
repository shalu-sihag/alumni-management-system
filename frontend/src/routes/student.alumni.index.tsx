import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { GlassCard, PageHeader, SearchBar } from "@/components/dashboard/DashboardShell";
import { alumni } from "@/lib/mockData";
import { Briefcase, MapPin, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/student/alumni/")({
  component: AlumniDirectory,
});

function AlumniDirectory() {
  const [q, setQ] = useState("");
  const [industry, setIndustry] = useState("All");
  const [batch, setBatch] = useState("All");

  const industries = ["All", ...Array.from(new Set(alumni.map((a) => a.industry)))];
  const batches = ["All", ...Array.from(new Set(alumni.map((a) => String(a.batch)))).sort()];

  const filtered = useMemo(() => {
    const query = q.toLowerCase();
    return alumni.filter(
      (a) =>
        (industry === "All" || a.industry === industry) &&
        (batch === "All" || String(a.batch) === batch) &&
        (query === "" ||
          a.name.toLowerCase().includes(query) ||
          a.company.toLowerCase().includes(query) ||
          a.role.toLowerCase().includes(query)),
    );
  }, [q, industry, batch]);

  return (
    <>
      <PageHeader
        title="Alumni Directory"
        subtitle={`${filtered.length} alumni found in our network`}
      />

      <GlassCard className="mb-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar value={q} onChange={setQ} placeholder="Search by name, company, role..." />
          <div className="flex flex-wrap gap-2">
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="rounded-xl border border-white/50 bg-white/70 px-3 py-2 text-sm shadow-inner outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
            >
              {industries.map((i) => (
                <option key={i} value={i}>Industry: {i}</option>
              ))}
            </select>
            <select
              value={batch}
              onChange={(e) => setBatch(e.target.value)}
              className="rounded-xl border border-white/50 bg-white/70 px-3 py-2 text-sm shadow-inner outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
            >
              {batches.map((b) => (
                <option key={b} value={b}>Batch: {b}</option>
              ))}
            </select>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((a) => (
          <GlassCard key={a.id} className="flex flex-col">
            <div className="flex items-start gap-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary font-display text-lg font-bold text-primary-foreground">
                {a.avatar}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-foreground">{a.name}</p>
                <p className="truncate text-xs text-muted-foreground">{a.degree} · Batch {a.batch}</p>
                <span className="mt-1 inline-block rounded-full bg-accent/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-foreground">
                  {a.industry}
                </span>
              </div>
            </div>
            <div className="mt-4 space-y-1.5 text-sm">
              <p className="flex items-center gap-2 text-foreground/85">
                <Briefcase className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <span className="truncate">{a.role} at {a.company}</span>
              </p>
              <p className="flex items-center gap-2 text-foreground/85">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <span className="truncate">{a.location}</span>
              </p>
            </div>
            <Link
              to="/student/alumni/$id"
              params={{ id: a.id }}
              className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary/10 px-3 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
            >
              View profile <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </GlassCard>
        ))}
      </div>

      {filtered.length === 0 && (
        <GlassCard className="mt-6 text-center text-sm text-muted-foreground">
          No alumni match your filters.
        </GlassCard>
      )}
    </>
  );
}
