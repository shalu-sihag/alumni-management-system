import { createFileRoute } from "@tanstack/react-router";
import { GlassCard, PageHeader } from "@/components/dashboard/DashboardShell";
import { AuthField } from "@/components/AuthField";
import { useState } from "react";

export const Route = createFileRoute("/student/settings")({
  component: SettingsPage,
});

function Toggle({ label, description, defaultOn = false }: { label: string; description: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <div className="min-w-0">
        <p className="font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <button
        onClick={() => setOn((v) => !v)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${on ? "bg-primary" : "bg-muted"}`}
        aria-pressed={on}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${
            on ? "left-[calc(100%-1.375rem)]" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}

function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your account preferences and privacy" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <nav className="lg:col-span-1">
          <GlassCard>
            <ul className="space-y-1 text-sm font-medium">
              {["Account", "Notifications", "Privacy", "Password"].map((s, i) => (
                <li key={s}>
                  <a
                    href={`#${s.toLowerCase()}`}
                    className={`block rounded-lg px-3 py-2 transition ${
                      i === 0 ? "bg-primary text-primary-foreground" : "text-foreground/75 hover:bg-white/60"
                    }`}
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </GlassCard>
        </nav>

        <div className="space-y-6 lg:col-span-2">
          <GlassCard id="account">
            <h3 className="font-display text-lg font-bold text-primary">Account Information</h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <AuthField id="fname" label="First name" defaultValue="Aditya" />
              <AuthField id="lname" label="Last name" defaultValue="Sharma" />
              <AuthField id="email" label="Email" type="email" defaultValue="aditya.sharma@university.edu" />
              <AuthField id="phone" label="Phone" defaultValue="+91 98765 43210" />
            </div>
            <button className="mt-4 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:bg-primary/90">
              Save Changes
            </button>
          </GlassCard>

          <GlassCard id="notifications">
            <h3 className="font-display text-lg font-bold text-primary">Notification Preferences</h3>
            <div className="mt-2 divide-y divide-white/40">
              <Toggle label="Email notifications" description="Get important updates via email." defaultOn />
              <Toggle label="Job alerts" description="Notify me when new jobs match my profile." defaultOn />
              <Toggle label="Event reminders" description="Remind me about registered events." defaultOn />
              <Toggle label="Weekly digest" description="Summary of network activity every Monday." />
            </div>
          </GlassCard>

          <GlassCard id="privacy">
            <h3 className="font-display text-lg font-bold text-primary">Privacy</h3>
            <div className="mt-2 divide-y divide-white/40">
              <Toggle label="Show profile in directory" description="Alumni can find you in the student directory." defaultOn />
              <Toggle label="Allow direct messages" description="Let alumni message you directly." defaultOn />
              <Toggle label="Show email on profile" description="Display your email publicly." />
            </div>
          </GlassCard>

          <GlassCard id="password">
            <h3 className="font-display text-lg font-bold text-primary">Change Password</h3>
            <div className="mt-4 space-y-4">
              <AuthField id="curpwd" label="Current password" type="password" />
              <AuthField id="newpwd" label="New password" type="password" />
              <AuthField id="confpwd" label="Confirm new password" type="password" />
            </div>
            <button className="mt-4 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:bg-primary/90">
              Update Password
            </button>
          </GlassCard>

          <GlassCard className="border border-destructive/30">
            <h3 className="font-display text-lg font-bold text-destructive">Danger Zone</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Once you delete your account, there's no going back.
            </p>
            <button className="mt-4 rounded-xl border border-destructive px-4 py-2.5 text-sm font-semibold text-destructive transition hover:bg-destructive hover:text-destructive-foreground">
              Delete Account
            </button>
          </GlassCard>
        </div>
      </div>
    </>
  );
}
