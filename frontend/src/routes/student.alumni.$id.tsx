import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { GlassCard, PageHeader } from "@/components/dashboard/DashboardShell";
import { alumni } from "@/lib/mockData";
import { ArrowLeft, Briefcase, MapPin, Mail, Linkedin, HandHeart, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/student/alumni/$id")({
  loader: ({ params }) => {
    const person = alumni.find((a) => a.id === params.id);
    if (!person) throw notFound();
    return { person };
  },
  component: AlumniDetail,
  notFoundComponent: () => (
    <div className="py-10 text-center">
      <p className="text-lg font-semibold text-primary">Alumni not found.</p>
      <Link to="/student/alumni" className="mt-3 inline-block text-sm text-secondary hover:underline">
        ← Back to directory
      </Link>
    </div>
  ),
});

function AlumniDetail() {
  const { person } = Route.useLoaderData();

  return (
    <>
      <Link
        to="/student/alumni"
        className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to directory
      </Link>

      <PageHeader title={person.name} subtitle={`${person.role} at ${person.company}`} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <GlassCard className="lg:col-span-1">
          <div className="flex flex-col items-center text-center">
            <div className="grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary font-display text-3xl font-bold text-primary-foreground shadow-lg">
              {person.avatar}
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-primary">{person.name}</h2>
            <p className="text-sm text-muted-foreground">{person.degree} · Class of {person.batch}</p>

            <div className="mt-5 w-full space-y-2 text-left text-sm">
              <p className="flex items-center gap-2"><Briefcase className="h-4 w-4 text-muted-foreground" /> {person.role} at {person.company}</p>
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-muted-foreground" /> {person.location}</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-muted-foreground" /> <span className="truncate">{person.email}</span></p>
              <p className="flex items-center gap-2"><Linkedin className="h-4 w-4 text-muted-foreground" /> linkedin.com/in/{person.linkedin}</p>
            </div>

            <div className="mt-6 flex w-full flex-col gap-2">
              <Link
                to="/student/mentorship"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:bg-primary/90"
              >
                <HandHeart className="h-4 w-4" /> Request Mentorship
              </Link>
              <button className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-primary/30 bg-white/60 px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-white">
                <MessageSquare className="h-4 w-4" /> Send Message
              </button>
            </div>
          </div>
        </GlassCard>

        <div className="space-y-6 lg:col-span-2">
          <GlassCard>
            <h3 className="font-display text-lg font-bold text-primary">About</h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/85">{person.bio}</p>
          </GlassCard>

          <GlassCard>
            <h3 className="font-display text-lg font-bold text-primary">Expertise</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {person.skills.map((s: string) => (
                <span key={s} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{s}</span>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="font-display text-lg font-bold text-primary">Career Timeline</h3>
            <div className="mt-3 space-y-4">
              <div className="border-l-2 border-accent pl-4">
                <p className="font-semibold text-foreground">{person.role} · <span className="text-secondary">{person.company}</span></p>
                <p className="text-xs text-muted-foreground">2022 – Present</p>
              </div>
              <div className="border-l-2 border-accent/50 pl-4">
                <p className="font-semibold text-foreground">B.Tech Graduate · <span className="text-secondary">University</span></p>
                <p className="text-xs text-muted-foreground">Class of {person.batch}</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </>
  );
}
