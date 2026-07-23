import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { GlassCard, PageHeader } from "@/components/dashboard/DashboardShell";
import { CalendarPlus } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/alumni/events/new")({
  component: NewEventPage,
});

function NewEventPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    date: "",
    time: "",
    location: "",
    category: "Webinar",
    capacity: "",
    description: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.date) errs.date = "Date is required";
    if (!form.time) errs.time = "Time is required";
    if (!form.location.trim()) errs.location = "Location is required";
    if (!form.description.trim() || form.description.length < 20)
      errs.description = "Add at least 20 characters";
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      navigate({ to: "/alumni/events" });
    }
  };

  return (
    <>
      <PageHeader title="Create an Event" subtitle="Host a reunion, webinar, workshop, or networking mixer." />

      <GlassCard>
        <form onSubmit={submit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field label="Event title" value={form.title} onChange={update("title")} error={errors.title} placeholder="e.g. AI Careers Panel 2026" />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Date</label>
            <input type="date" value={form.date} onChange={update("date")}
              className="w-full rounded-xl border border-white/50 bg-white/70 px-4 py-2.5 text-sm shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30" />
            {errors.date && <p className="mt-1 text-xs text-destructive">{errors.date}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Time</label>
            <input type="time" value={form.time} onChange={update("time")}
              className="w-full rounded-xl border border-white/50 bg-white/70 px-4 py-2.5 text-sm shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30" />
            {errors.time && <p className="mt-1 text-xs text-destructive">{errors.time}</p>}
          </div>

          <Field label="Location / link" value={form.location} onChange={update("location")} error={errors.location} placeholder="Zoom link or venue address" />

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</label>
            <select value={form.category} onChange={update("category")}
              className="w-full rounded-xl border border-white/50 bg-white/70 px-4 py-2.5 text-sm shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30">
              <option>Webinar</option>
              <option>Workshop</option>
              <option>Reunion</option>
              <option>Networking</option>
            </select>
          </div>

          <Field label="Capacity (optional)" value={form.capacity} onChange={update("capacity")} placeholder="e.g. 100" />

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Description</label>
            <textarea value={form.description} onChange={update("description")} rows={5}
              placeholder="What will attendees learn or experience?"
              className="w-full rounded-xl border border-white/50 bg-white/70 px-4 py-2.5 text-sm shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30" />
            {errors.description && <p className="mt-1 text-xs text-destructive">{errors.description}</p>}
          </div>

          <div className="flex justify-end sm:col-span-2">
            <button type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:brightness-110">
              <CalendarPlus className="h-4 w-4" /> Publish event
            </button>
          </div>
        </form>
      </GlassCard>
    </>
  );
}

function Field({
  label, value, onChange, error, placeholder,
}: {
  label: string; value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string; placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input value={value} onChange={onChange} placeholder={placeholder}
        className="w-full rounded-xl border border-white/50 bg-white/70 px-4 py-2.5 text-sm shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30" />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
