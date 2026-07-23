import type { ReactNode } from "react";
import { AlumniSidebar } from "./AlumniSidebar";

export function AlumniShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[var(--navy)]/20 blur-3xl" />
        <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-secondary/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-accent/25 blur-3xl" />
      </div>

      <div className="flex min-h-screen">
        <AlumniSidebar />
        <main className="min-w-0 flex-1 px-4 py-6 pt-20 lg:px-8 lg:pt-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
