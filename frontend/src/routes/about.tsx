import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Target, Eye, Heart } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — AlumniConnect" },
      {
        name: "description",
        content:
          "Learn about AlumniConnect's mission to unite generations of university graduates through mentorship and opportunity.",
      },
      { property: "og:title", content: "About AlumniConnect" },
      {
        property: "og:description",
        content: "Our mission, vision, and story behind the university's official alumni network.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To empower every graduate with lifelong access to opportunity, mentorship, and community.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: "A world where the bonds forged at university continue to shape careers and lives for decades.",
  },
  {
    icon: Heart,
    title: "Our Values",
    text: "Integrity, inclusion, service, and pride in the shared legacy of our institution.",
  },
];

function About() {
  return (
    <PageShell>
      <section className="px-4 pt-16 pb-12">
        <div className="mx-auto max-w-4xl">
          <div className="glass rounded-3xl p-8 text-center sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
              About us
            </p>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
              <span className="gradient-heading">Sixty years of graduates,</span>
              <br />
              <span className="text-primary">one enduring community.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
              AlumniConnect is the official alumni network of our university — a platform that turns
              a shared past into a shared future.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="glass rounded-2xl p-6">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-primary-foreground">
                <p.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-primary">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="mx-auto max-w-4xl">
          <div className="glass rounded-3xl p-8 sm:p-10">
            <h2 className="font-display text-3xl font-bold text-primary">Our story</h2>
            <div className="mt-5 space-y-4 text-muted-foreground">
              <p>
                Founded by a small group of graduates who believed the university experience
                shouldn't end at convocation, AlumniConnect began as a modest newsletter mailed to
                200 alumni in 1965.
              </p>
              <p>
                Today, it's a global platform serving more than 25,000 members across 120 chapters —
                supporting mentorship, career growth, giving, and community across every continent.
              </p>
              <p>
                We remain guided by a single idea: the strongest universities are built by their
                alumni.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
