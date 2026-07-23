import { createFileRoute, Link } from "@tanstack/react-router";
import { GlassCard, PageHeader, SearchBar } from "@/components/dashboard/DashboardShell";
import { jobs as initial } from "@/lib/mockData";
import { Briefcase, Eye, Pencil, PlusCircle, Trash2, Users } from "lucide-react";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/alumni/jobs/")({
  component: ManageJobsPage,
});

function ManageJobsPage() {
  const [items, setItems] = useState(initial);
  const [q, setQ] = useState("");

  const filtered = useMemo(
    () =>
      items.filter(
        (j) =>
          j.title.toLowerCase().includes(q.toLowerCase()) ||
          j.company.toLowerCase().includes(q.toLowerCase()),
      ),
    [items, q],
  );

  const remove = (id: string) => setItems((all) => all.filter((j) => j.id !== id));

  return (
    <>
      <PageHeader
        title="Manage Jobs"
        subtitle={`${items.length} active postings`}
        action={
          <Link
            to="/alumni/jobs/new"
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:brightness-110"
          >
            <PlusCircle className="h-4 w-4" /> New job
          </Link>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <SearchBar value={q} onChange={setQ} placeholder="Search by title or company" />
      </div>

      <GlassCard className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-white/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Applicants</th>
                <th className="px-5 py-3">Views</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((j) => (
                <tr key={j.id} className="border-t border-white/50 transition hover:bg-white/40">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                        <Briefcase className="h-4.5 w-4.5" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-foreground">{j.title}</p>
                        <p className="truncate text-xs text-muted-foreground">
                          {j.company} · {j.location}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-accent/40 px-2.5 py-1 text-xs font-medium text-accent-foreground">
                      {j.type}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1 text-foreground/80">
                      <Users className="h-3.5 w-3.5" /> {8 + parseInt(j.id.slice(1)) * 2}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1 text-foreground/80">
                      <Eye className="h-3.5 w-3.5" /> {45 + parseInt(j.id.slice(1)) * 12}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button className="grid h-8 w-8 place-items-center rounded-lg text-primary hover:bg-primary/10" title="Edit">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => remove(j.id)}
                        className="grid h-8 w-8 place-items-center rounded-lg text-destructive hover:bg-destructive/10"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-sm text-muted-foreground">
                    No jobs match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </>
  );
}
