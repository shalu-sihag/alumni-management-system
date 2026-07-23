import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Users,
  Briefcase,
  Calendar,
  HandHeart,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { GlassCard, PageHeader } from "@/components/dashboard/DashboardShell";
import { events, jobs, notifications } from "@/lib/mockData";

export const Route = createFileRoute("/student/")({
  component: DashboardHome,
});

const stats = [
  { label: "Alumni Connections", value: "128", icon: Users, trend: "+12 this week", to: "/student/alumni" },
  { label: "Job Applications", value: "7", icon: Briefcase, trend: "3 in review", to: "/student/jobs" },
  { label: "Upcoming Events", value: "4", icon: Calendar, trend: "Next: Oct 12", to: "/student/events" },
  { label: "Mentorship Requests", value: "3", icon: HandHeart, trend: "1 accepted", to: "/student/mentorship" },
] as const;

function DashboardHome() {
  const upcomingEvents = events.slice(0, 3);
  const recentJobs = jobs.slice(0, 3);
  const recentNotifs = notifications.slice(0, 3);

  return (
    <>
      <PageHeader
        title="Welcome back, Aditya 👋"
        subtitle="Here's what's happening in your alumni network today."
      />

      {/* Highlight card */}
      <GlassCard className="mb-6 bg-gradient-to-br from-primary/95 to-primary/70 text-primary-foreground">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-accent/90 px-3 py-1 text-xs font-semibold text-accent-foreground">
              <Sparkles className="h-3.5 w-3.5" /> New this week
            </div>
            <h2 className="font-display text-xl font-bold sm:text-2xl">
              5 alumni from your department joined recently
            </h2>
            <p className="mt-1 text-sm text-primary-foreground/80">
              Explore the directory to connect with mentors and expand your network.
            </p>
          </div>
          <Link
            to="/student/alumni"
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground shadow-md transition hover:brightness-105"
          >
            Browse directory <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </GlassCard>

      {/* Stat cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Link key={s.label} to={s.to}>
              <GlassCard className="transition hover:-translate-y-0.5 hover:shadow-lg">
                <div className="flex items-start justify-between">
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {s.label}
                    </p>
                    <p className="mt-2 font-display text-3xl font-bold text-primary">{s.value}</p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-secondary">
                      <TrendingUp className="h-3 w-3" /> {s.trend}
                    </p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
              </GlassCard>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Upcoming events */}
        <GlassCard className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-primary">Upcoming Events</h3>
            <Link to="/student/events" className="text-xs font-semibold text-secondary hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingEvents.map((e) => (
              <div
                key={e.id}
                className="flex items-start gap-4 rounded-xl border border-white/50 bg-white/40 p-4"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/40 text-accent-foreground">
                  <Calendar className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-foreground">{e.title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {e.date} · {e.time} · {e.location}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                  {e.category}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Recent notifications */}
        <GlassCard>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-primary">Notifications</h3>
            <Link to="/student/notifications" className="text-xs font-semibold text-secondary hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {recentNotifs.map((n) => (
              <div key={n.id} className="rounded-xl border border-white/50 bg-white/40 p-3">
                <p className="text-sm font-semibold text-foreground">{n.title}</p>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{n.message}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground/70">
                  {n.time}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Recent jobs */}
        <GlassCard className="lg:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-primary">Latest Opportunities</h3>
            <Link to="/student/jobs" className="text-xs font-semibold text-secondary hover:underline">
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {recentJobs.map((j) => (
              <div key={j.id} className="rounded-xl border border-white/50 bg-white/40 p-4">
                <p className="text-xs font-medium text-secondary">{j.company}</p>
                <p className="mt-1 font-semibold text-foreground">{j.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {j.location} · {j.type}
                </p>
                <p className="mt-2 text-sm font-semibold text-primary">{j.salary}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </>
  );
}
