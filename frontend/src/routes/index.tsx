import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Users,
  Briefcase,
  Calendar,
  MessageSquare,
  Award,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AlumniConnect — Where Graduates Meet Opportunity" },
      {
        name: "description",
        content:
          "Reconnect with classmates, mentor students, discover jobs, and celebrate a lifetime of shared learning on AlumniConnect.",
      },
      { property: "og:title", content: "AlumniConnect — Where Graduates Meet Opportunity" },
      {
        property: "og:description",
        content: "The modern alumni network for universities — mentorship, events, jobs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const features = [
  {
    icon: Users,
    title: "Alumni Directory",
    text: "Find and reconnect with graduates across batches, industries, and cities.",
  },
  {
    icon: Briefcase,
    title: "Job Board",
    text: "Post openings or discover roles curated exclusively by alumni for alumni.",
  },
  {
    icon: Calendar,
    title: "Events & Reunions",
    text: "RSVP to reunions, webinars, and homecomings hosted by your community.",
  },
  {
    icon: MessageSquare,
    title: "Mentorship",
    text: "Request 1:1 guidance from seniors or pay it forward as a mentor.",
  },
  {
    icon: Award,
    title: "Announcements",
    text: "Stay informed with official updates from the alumni relations office.",
  },
  {
    icon: Sparkles,
    title: "Success Stories",
    text: "Celebrate milestones and inspire the next generation of graduates.",
  },
];

function Landing() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="px-4 pt-16 pb-24 sm:pt-24">
        <div className="mx-auto max-w-6xl">
          <div className="glass mx-auto max-w-4xl rounded-[2rem] p-8 text-center sm:p-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/20 px-4 py-1.5 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Est. 1965 · 25,000+ alumni worldwide
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-6xl">
              <span className="gradient-heading">Where graduates meet</span>
              <br />
              <span className="text-primary">opportunity.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
              AlumniConnect brings together every generation of our university — for mentorship,
              careers, reunions, and lifelong friendship.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:translate-y-[-1px] hover:bg-primary/90"
              >
                Join the network <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-white/50 px-6 py-3 text-sm font-semibold text-primary transition hover:bg-white/80"
              >
                Learn more
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/50 pt-6">
              {[
                ["25K+", "Alumni"],
                ["120+", "Chapters"],
                ["60 yrs", "Legacy"],
              ].map(([k, v]) => (
                <div key={v}>
                  <dt className="font-display text-2xl font-bold text-primary sm:text-3xl">{k}</dt>
                  <dd className="text-xs uppercase tracking-wider text-muted-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 pb-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">
              Everything you need, in one place
            </h2>
            <p className="mt-3 text-muted-foreground">
              A modern alumni platform designed for the way graduates actually connect today.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="glass group rounded-2xl p-6 transition hover:translate-y-[-4px]"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-md">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-primary">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-8">
        <div className="mx-auto max-w-5xl">
          <div className="glass-dark relative overflow-hidden rounded-3xl p-10 text-center text-primary-foreground">
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-accent/30 blur-3xl" />
            <h2 className="relative text-3xl font-bold sm:text-4xl">
              Ready to rejoin your community?
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-primary-foreground/80">
              Create your alumni profile in minutes and unlock the full network.
            </p>
            <Link
              to="/register"
              className="relative mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-bold text-accent-foreground shadow-lg transition hover:bg-accent/90"
            >
              Create your profile <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
