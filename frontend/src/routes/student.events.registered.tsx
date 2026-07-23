import { createFileRoute, Link } from "@tanstack/react-router";
import { GlassCard, PageHeader } from "@/components/dashboard/DashboardShell";
import { events } from "@/lib/mockData";
import { Calendar, MapPin, Clock } from "lucide-react";

export const Route = createFileRoute("/student/events/registered")({
  component: RegisteredEvents,
});

function RegisteredEvents() {
  const list = events.slice(0, 2);

  return (
    <>
      <PageHeader title="Registered Events" subtitle={`You're attending ${list.length} upcoming events`} />

      <GlassCard className="mb-6 overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-primary/10 text-left text-xs font-semibold uppercase tracking-wider text-primary">
              <tr>
                <th className="px-5 py-3">Event</th>
                <th className="px-5 py-3">Date & Time</th>
                <th className="px-5 py-3">Location</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/40">
              {list.map((e) => (
                <tr key={e.id} className="transition hover:bg-white/40">
                  <td className="px-5 py-4 font-semibold text-foreground">{e.title}</td>
                  <td className="px-5 py-4 text-muted-foreground">
                    <div className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {e.date}</div>
                    <div className="mt-0.5 flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {e.time}</div>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">
                    <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {e.location}</div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-accent/40 px-2.5 py-0.5 text-xs font-semibold text-accent-foreground">
                      {e.category}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button className="rounded-lg border border-destructive/40 px-3 py-1.5 text-xs font-semibold text-destructive transition hover:bg-destructive hover:text-destructive-foreground">
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <Link to="/student/events" className="text-sm font-semibold text-secondary hover:underline">
        ← Browse more events
      </Link>
    </>
  );
}
