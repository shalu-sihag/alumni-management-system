import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { GlassCard, PageHeader, SearchBar } from "@/components/dashboard/DashboardShell";
import { events } from "@/lib/mockData";
import { Calendar, MapPin, Users, Clock } from "lucide-react";

export const Route = createFileRoute("/student/events/")({
  component: EventsPage,
});

function EventsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [registered, setRegistered] = useState<Set<string>>(new Set(["e3"]));

  const cats = ["All", "Reunion", "Webinar", "Workshop", "Networking"];

  const filtered = useMemo(() => {
    const query = q.toLowerCase();
    return events.filter(
      (e) =>
        (cat === "All" || e.category === cat) &&
        (query === "" || e.title.toLowerCase().includes(query) || e.host.toLowerCase().includes(query)),
    );
  }, [q, cat]);

  const toggle = (id: string) => {
    setRegistered((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <>
      <PageHeader title="Events" subtitle="Reunions, webinars, workshops and networking mixers" />

      <GlassCard className="mb-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar value={q} onChange={setQ} placeholder="Search events..." />
          <div className="flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  cat === c ? "bg-primary text-primary-foreground shadow-md" : "bg-white/60 text-foreground/75 hover:bg-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((e) => (
          <GlassCard key={e.id} className="flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent to-secondary/70 font-display text-primary-foreground">
                <Calendar className="h-6 w-6" />
              </div>
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                {e.category}
              </span>
            </div>
            <h3 className="mt-3 font-display text-lg font-bold text-primary">{e.title}</h3>
            <p className="mt-1 text-sm text-foreground/80">{e.description}</p>

            <dl className="mt-3 space-y-1.5 text-xs text-muted-foreground">
              <div className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5" /> {e.date}</div>
              <div className="flex items-center gap-2"><Clock className="h-3.5 w-3.5" /> {e.time}</div>
              <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /> {e.location}</div>
              <div className="flex items-center gap-2"><Users className="h-3.5 w-3.5" /> {e.attendees} attending · Hosted by {e.host}</div>
            </dl>

            <button
              onClick={() => toggle(e.id)}
              className={`mt-4 rounded-xl px-4 py-2 text-sm font-semibold shadow-md transition ${
                registered.has(e.id)
                  ? "bg-white/70 text-primary hover:bg-white"
                  : "bg-primary text-primary-foreground hover:bg-primary/90"
              }`}
            >
              {registered.has(e.id) ? "✓ Registered" : "Register Now"}
            </button>
          </GlassCard>
        ))}
      </div>
    </>
  );
}
