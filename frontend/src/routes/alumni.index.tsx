import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Briefcase,
  Calendar,
  HandHeart,
  Users,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Eye,
} from "lucide-react";
import { GlassCard, PageHeader } from "@/components/dashboard/DashboardShell";
import { events, jobs, mentorshipRequests } from "@/lib/mockData";

export const Route = createFileRoute("/alumni/")({
  component: AlumniHome,
});

const stats = [
  { label: "Active Job Posts", value: "8", icon: Briefcase, trend: "+2 this month", to: "/alumni/jobs" },
  { label: "Applications", value: "42", icon: Users, trend: "12 new", to: "/alumni/jobs" },
  { label: "Events Hosted", value: "5", icon: Calendar, trend: "1 upcoming", to: "/alumni/events" },
  { label: "Mentees", value: "6", icon: HandHeart, trend: "3 pending", to: "/alumni/mentorship" },
] as const;

function AlumniHome() {
  const recentJobs = jobs.slice(0, 3);
  const upcomingEvents = events.slice(0, 2);
  const pendingMentorship = mentorshipRequests.slice(0, 3);

  return (
    <>
      <PageHeader
        title="Welcome back, Priya 👋"
        subtitle="Here's how your alumni contributions are performing."
      />

      <GlassCard className="mb-6 bg-gradient-to-br from-secondary/95 to-secondary/70 text-secondary-foreground">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-accent/90 px-3 py-1 text-xs font-semibold text-accent-foreground">
              <Sparkles className="h-3.5 w-3.5" /> Give back
            </div>
            <h2 className="font-display text-xl font-bold sm:text-2xl">
              12 students applied to your latest job post
            </h2>
            <p className="mt-1 text-sm text-secondary-foreground/85">
              Review applications and shortlist candidates from your alma mater.
            </p>
          </div>
          <Link
            to="/alumni/jobs"
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground shadow-md transition hover:brightness-105"
          >
            Manage jobs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </GlassCard>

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
        <GlassCard className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-primary">Your Recent Job Posts</h3>
            <Link to="/alumni/jobs" className="text-xs font-semibold text-secondary hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {recentJobs.map((j) => (
              <div
                key={j.id}
                className="flex items-start gap-4 rounded-xl border border-white/50 bg-white/40 p-4"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-foreground">{j.title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {j.company} · {j.location} · {j.type}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent/40 px-2.5 py-1 text-xs font-medium text-accent-foreground">
                  <Eye className="h-3 w-3" /> {12 + parseInt(j.id.slice(1)) * 3}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-primary">Mentorship</h3>
            <Link to="/alumni/mentorship" className="text-xs font-semibold text-secondary hover:underline">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {pendingMentorship.map((m) => (
              <div key={m.id} className="rounded-xl border border-white/50 bg-white/40 p-3">
                <p className="text-sm font-semibold text-foreground">{m.topic}</p>
                <p className="mt-1 text-xs text-muted-foreground">from {m.mentor}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-secondary">
                  {m.status}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-primary">Upcoming Events You Host</h3>
            <Link to="/alumni/events" className="text-xs font-semibold text-secondary hover:underline">
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {upcomingEvents.map((e) => (
              <div key={e.id} className="rounded-xl border border-white/50 bg-white/40 p-4">
                <p className="text-xs font-medium text-secondary">{e.category}</p>
                <p className="mt-1 font-semibold text-foreground">{e.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {e.date} · {e.time} · {e.location}
                </p>
                <p className="mt-2 text-sm font-semibold text-primary">{e.attendees} registered</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </>
  );
}
