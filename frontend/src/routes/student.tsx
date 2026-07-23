import { createFileRoute, Outlet } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const Route = createFileRoute("/student")({
  head: () => ({
    meta: [
      { title: "Student Dashboard — AlumniConnect" },
      { name: "description", content: "Your personal dashboard to connect with alumni, discover jobs, events, and mentorship." },
      { property: "og:title", content: "Student Dashboard — AlumniConnect" },
      { property: "og:description", content: "Your personal dashboard to connect with alumni, discover jobs, events, and mentorship." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <DashboardShell>
      <Outlet />
    </DashboardShell>
  ),
});
