import { createFileRoute, Link } from "@tanstack/react-router";
import { GlassCard, PageHeader, SearchBar } from "@/components/dashboard/DashboardShell";
import { events as initial } from "@/lib/mockData";
import { CalendarPlus, MapPin, Pencil, Trash2, Users } from "lucide-react";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/alumni/events/")({
  component: ManageEventsPage,
});

function ManageEventsPage() {
  const [items, setItems] = useState(initial);
  const [q, setQ] = useState("");

  const filtered = useMemo(
    () => items.filter((e) => e.title.toLowerCase().includes(q.toLowerCase())),
    [items, q],
  );

  const remove = (id: string) => setItems((all) => all.filter((e) => e.id !== id));

  return (
    <>
      <PageHeader
        title="Manage Events"
        subtitle={`${items.length} events created`}
        action={
          <Link
            to="/alumni/events/new"
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:brightness-110"
          >
            <CalendarPlus className="h-4 w-4" /> New event
          </Link>
        }
      />

      <div className="mb-4">
        <SearchBar value={q} onChange={setQ} placeholder="Search events" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((e) => (
          <GlassCard key={e.id}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <span className="inline-block rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                  {e.category}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-foreground">{e.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {e.date} · {e.time}
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" /> {e.location}
                </p>
                <p className="mt-3 line-clamp-2 text-sm text-foreground/80">{e.description}</p>
                <div className="mt-3 flex items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1 rounded-full bg-secondary/15 px-2.5 py-1 font-medium text-secondary">
                    <Users className="h-3 w-3" /> {e.attendees} registered
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <button className="grid h-8 w-8 place-items-center rounded-lg text-primary hover:bg-primary/10" title="Edit">
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => remove(e.id)}
                  className="grid h-8 w-8 place-items-center rounded-lg text-destructive hover:bg-destructive/10"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
        {filtered.length === 0 && (
          <GlassCard className="md:col-span-2">
            <p className="py-8 text-center text-sm text-muted-foreground">No events match your search.</p>
          </GlassCard>
        )}
      </div>
    </>
  );
}
