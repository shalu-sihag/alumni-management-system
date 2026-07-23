import { createFileRoute } from "@tanstack/react-router";
import { GlassCard, PageHeader } from "@/components/dashboard/DashboardShell";
import { Bell, Lock, Eye, Trash2 } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/alumni/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const [notifs, setNotifs] = useState({
    applications: true,
    events: true,
    mentorship: true,
    newsletter: false,
  });
  const [visibility, setVisibility] = useState({
    publicProfile: true,
    showEmail: false,
    showCompany: true,
  });

  return (
    <>
      <PageHeader title="Settings" subtitle="Control your notifications, privacy, and account." />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-bold text-primary">Notifications</h3>
          </div>
          <div className="space-y-3">
            <Toggle label="New job applications" checked={notifs.applications} onChange={(v) => setNotifs((n) => ({ ...n, applications: v }))} />
            <Toggle label="Event registrations" checked={notifs.events} onChange={(v) => setNotifs((n) => ({ ...n, events: v }))} />
            <Toggle label="Mentorship requests" checked={notifs.mentorship} onChange={(v) => setNotifs((n) => ({ ...n, mentorship: v }))} />
            <Toggle label="Monthly newsletter" checked={notifs.newsletter} onChange={(v) => setNotifs((n) => ({ ...n, newsletter: v }))} />
          </div>
        </GlassCard>

        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <Eye className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-bold text-primary">Privacy</h3>
          </div>
          <div className="space-y-3">
            <Toggle label="Public profile in alumni directory" checked={visibility.publicProfile} onChange={(v) => setVisibility((s) => ({ ...s, publicProfile: v }))} />
            <Toggle label="Show email to students" checked={visibility.showEmail} onChange={(v) => setVisibility((s) => ({ ...s, showEmail: v }))} />
            <Toggle label="Show current company" checked={visibility.showCompany} onChange={(v) => setVisibility((s) => ({ ...s, showCompany: v }))} />
          </div>
        </GlassCard>

        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <Lock className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-bold text-primary">Security</h3>
          </div>
          <div className="space-y-3 text-sm">
            <button className="w-full rounded-xl border border-primary/30 bg-white/60 px-4 py-2.5 text-left font-semibold text-primary transition hover:bg-white">
              Change password
            </button>
            <button className="w-full rounded-xl border border-primary/30 bg-white/60 px-4 py-2.5 text-left font-semibold text-primary transition hover:bg-white">
              Enable two-factor authentication
            </button>
          </div>
        </GlassCard>

        <GlassCard className="border-destructive/30">
          <div className="mb-4 flex items-center gap-2">
            <Trash2 className="h-5 w-5 text-destructive" />
            <h3 className="font-display text-lg font-bold text-destructive">Danger Zone</h3>
          </div>
          <p className="mb-3 text-sm text-muted-foreground">
            Deleting your account will remove all your jobs, events, and mentorship history.
          </p>
          <button className="rounded-xl border border-destructive/40 bg-white/60 px-4 py-2.5 text-sm font-semibold text-destructive transition hover:bg-destructive/10">
            Delete my account
          </button>
        </GlassCard>
      </div>
    </>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-xl border border-white/50 bg-white/40 px-4 py-3 text-sm">
      <span className="text-foreground/85">{label}</span>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition ${checked ? "bg-primary" : "bg-muted"}`}
        aria-pressed={checked}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${checked ? "left-5" : "left-0.5"}`} />
      </button>
    </label>
  );
}
