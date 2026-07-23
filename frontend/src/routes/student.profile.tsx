import { createFileRoute } from "@tanstack/react-router";
import { GlassCard, PageHeader } from "@/components/dashboard/DashboardShell";
import { Mail, MapPin, GraduationCap, Briefcase, Edit3, Github, Linkedin } from "lucide-react";

export const Route = createFileRoute("/student/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <>
      <PageHeader
        title="My Profile"
        subtitle="Keep your profile updated to get better matches."
        action={
          <button className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:bg-primary/90">
            <Edit3 className="h-4 w-4" /> Edit Profile
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <GlassCard className="lg:col-span-1">
          <div className="flex flex-col items-center text-center">
            <div className="grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary font-display text-3xl font-bold text-primary-foreground shadow-lg">
              AS
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-primary">Aditya Sharma</h2>
            <p className="text-sm text-muted-foreground">B.Tech CSE · Class of 2027</p>
            <div className="mt-4 flex gap-2">
              <a className="grid h-9 w-9 place-items-center rounded-lg bg-white/60 text-primary transition hover:bg-white" href="#" aria-label="LinkedIn"><Linkedin className="h-4 w-4" /></a>
              <a className="grid h-9 w-9 place-items-center rounded-lg bg-white/60 text-primary transition hover:bg-white" href="#" aria-label="GitHub"><Github className="h-4 w-4" /></a>
              <a className="grid h-9 w-9 place-items-center rounded-lg bg-white/60 text-primary transition hover:bg-white" href="#" aria-label="Email"><Mail className="h-4 w-4" /></a>
            </div>

            <dl className="mt-6 w-full space-y-3 text-left text-sm">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="truncate">aditya.sharma@university.edu</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span>Bangalore, India</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span>CGPA 8.9 · 3rd Year</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span>Open to internships</span>
              </div>
            </dl>
          </div>
        </GlassCard>

        <div className="space-y-6 lg:col-span-2">
          <GlassCard>
            <h3 className="font-display text-lg font-bold text-primary">About</h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/85">
              Third-year Computer Science student passionate about full-stack development,
              distributed systems, and building products that scale. Actively looking for
              summer 2026 internships in software engineering.
            </p>
          </GlassCard>

          <GlassCard>
            <h3 className="font-display text-lg font-bold text-primary">Skills</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {["React", "TypeScript", "Node.js", "Python", "PostgreSQL", "AWS", "System Design", "Docker"].map((s) => (
                <span key={s} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {s}
                </span>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="font-display text-lg font-bold text-primary">Experience</h3>
            <div className="mt-3 space-y-4">
              {[
                { role: "SDE Intern", org: "Razorpay", time: "May 2026 – Jul 2026", desc: "Built internal dashboards used by 200+ operations staff." },
                { role: "Open Source Contributor", org: "Chakra UI", time: "2025 – Present", desc: "Merged 12 PRs improving accessibility and docs." },
              ].map((e) => (
                <div key={e.role} className="border-l-2 border-accent pl-4">
                  <p className="font-semibold text-foreground">{e.role} · <span className="text-secondary">{e.org}</span></p>
                  <p className="text-xs text-muted-foreground">{e.time}</p>
                  <p className="mt-1 text-sm text-foreground/80">{e.desc}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </>
  );
}
