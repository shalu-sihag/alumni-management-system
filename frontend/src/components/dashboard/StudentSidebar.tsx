import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  User,
  Users,
  Briefcase,
  Bookmark,
  Calendar,
  CalendarCheck,
  HandHeart,
  Bell,
  Settings,
  GraduationCap,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/student", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/student/profile", label: "My Profile", icon: User },
  { to: "/student/alumni", label: "Alumni Directory", icon: Users },
  { to: "/student/jobs", label: "Jobs & Internships", icon: Briefcase },
  { to: "/student/jobs/saved", label: "Saved Jobs", icon: Bookmark },
  { to: "/student/events", label: "Events", icon: Calendar },
  { to: "/student/events/registered", label: "Registered Events", icon: CalendarCheck },
  { to: "/student/mentorship", label: "Mentorship", icon: HandHeart },
  { to: "/student/notifications", label: "Notifications", icon: Bell },
  { to: "/student/settings", label: "Settings", icon: Settings },
] as const;

export function StudentSidebar() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const isActive = (to: string, exact?: boolean) =>
    exact ? pathname === to : pathname === to || pathname.startsWith(to + "/");

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="glass fixed left-4 top-4 z-50 grid h-11 w-11 place-items-center rounded-xl text-primary lg:hidden"
        aria-label="Toggle sidebar"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/30 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={cn(
          "glass fixed inset-y-0 left-0 z-40 flex w-72 flex-col p-4 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <Link
          to="/student"
          onClick={() => setOpen(false)}
          className="mb-6 flex items-center gap-2 px-2 pt-2"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-lg font-bold text-primary">
              AlumniConnect
            </span>
            <span className="block text-xs text-muted-foreground">Student Portal</span>
          </span>
        </Link>

        <nav className="flex-1 space-y-1 overflow-y-auto">
          {nav.map((item) => {
            const active = isActive(item.to, "exact" in item ? item.exact : false);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                  active
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-foreground/75 hover:bg-white/60 hover:text-primary",
                )}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <Link
          to="/login"
          className="mt-4 flex items-center gap-3 rounded-xl border border-white/50 px-3 py-2.5 text-sm font-medium text-foreground/80 transition hover:bg-white/60 hover:text-secondary"
        >
          <LogOut className="h-4.5 w-4.5" />
          <span>Sign out</span>
        </Link>
      </aside>
    </>
  );
}
