import { createFileRoute } from "@tanstack/react-router";
import { GlassCard, PageHeader } from "@/components/dashboard/DashboardShell";
import { Briefcase, MapPin, Mail, Linkedin, GraduationCap, Save } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/alumni/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name: "Priya Sharma",
    role: "Senior Software Engineer",
    company: "Google",
    location: "Bangalore, India",
    email: "priya@example.com",
    linkedin: "priya-sharma",
    batch: "2018",
    degree: "B.Tech CSE",
    bio: "Passionate about distributed systems and mentoring students from my alma mater.",
    skills: "Go, Kubernetes, System Design, Mentoring",
  });

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <>
      <PageHeader title="My Profile" subtitle="Keep your alumni profile up to date." />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <GlassCard className="lg:col-span-1">
          <div className="flex flex-col items-center text-center">
            <div className="grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary text-3xl font-bold text-primary-foreground">
              PS
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-primary">{form.name}</h2>
            <p className="text-sm text-muted-foreground">{form.role}</p>
            <p className="mt-1 text-xs text-secondary">{form.company}</p>

            <div className="mt-6 w-full space-y-2 text-left text-sm">
              <div className="flex items-center gap-2 text-foreground/80">
                <GraduationCap className="h-4 w-4 text-primary" /> {form.degree}, Batch {form.batch}
              </div>
              <div className="flex items-center gap-2 text-foreground/80">
                <Briefcase className="h-4 w-4 text-primary" /> {form.company}
              </div>
              <div className="flex items-center gap-2 text-foreground/80">
                <MapPin className="h-4 w-4 text-primary" /> {form.location}
              </div>
              <div className="flex items-center gap-2 text-foreground/80">
                <Mail className="h-4 w-4 text-primary" /> {form.email}
              </div>
              <div className="flex items-center gap-2 text-foreground/80">
                <Linkedin className="h-4 w-4 text-primary" /> /in/{form.linkedin}
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-2">
          <h3 className="mb-4 font-display text-lg font-bold text-primary">Edit Details</h3>
          <form onSubmit={handleSave} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Full name" value={form.name} onChange={update("name")} />
            <Field label="Current role" value={form.role} onChange={update("role")} />
            <Field label="Company" value={form.company} onChange={update("company")} />
            <Field label="Location" value={form.location} onChange={update("location")} />
            <Field label="Email" value={form.email} onChange={update("email")} type="email" />
            <Field label="LinkedIn username" value={form.linkedin} onChange={update("linkedin")} />
            <Field label="Batch year" value={form.batch} onChange={update("batch")} />
            <Field label="Degree" value={form.degree} onChange={update("degree")} />

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Bio
              </label>
              <textarea
                value={form.bio}
                onChange={update("bio")}
                rows={3}
                className="w-full rounded-xl border border-white/50 bg-white/70 px-4 py-2.5 text-sm shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div className="sm:col-span-2">
              <Field label="Skills (comma-separated)" value={form.skills} onChange={update("skills")} />
            </div>

            <div className="flex items-center justify-end gap-3 sm:col-span-2">
              {saved && <span className="text-sm font-semibold text-secondary">Saved!</span>}
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:brightness-110"
              >
                <Save className="h-4 w-4" /> Save changes
              </button>
            </div>
          </form>
        </GlassCard>
      </div>
    </>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-white/50 bg-white/70 px-4 py-2.5 text-sm shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
      />
    </div>
  );
}
