import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { GlassCard, PageHeader } from "@/components/dashboard/DashboardShell";
import { PlusCircle } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/alumni/jobs/new")({
  component: NewJobPage,
});

function NewJobPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    type: "Full-time",
    salary: "",
    tags: "",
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
    if (!form.company.trim()) errs.company = "Company is required";
    if (!form.location.trim()) errs.location = "Location is required";
    if (!form.description.trim() || form.description.length < 20)
      errs.description = "Add at least 20 characters";
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      navigate({ to: "/alumni/jobs" });
    }
  };

  return (
    <>
      <PageHeader title="Post a Job or Internship" subtitle="Share opportunities with students and fellow alumni." />

      <GlassCard>
        <form onSubmit={submit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField label="Job title" value={form.title} onChange={update("title")} error={errors.title} placeholder="e.g. Software Engineer Intern" />
          <TextField label="Company" value={form.company} onChange={update("company")} error={errors.company} placeholder="e.g. Google" />
          <TextField label="Location" value={form.location} onChange={update("location")} error={errors.location} placeholder="e.g. Bangalore or Remote" />

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Employment type
            </label>
            <select
              value={form.type}
              onChange={update("type")}
              className="w-full rounded-xl border border-white/50 bg-white/70 px-4 py-2.5 text-sm shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
            >
              <option>Full-time</option>
              <option>Internship</option>
              <option>Part-time</option>
              <option>Contract</option>
            </select>
          </div>

          <TextField label="Salary / stipend" value={form.salary} onChange={update("salary")} placeholder="e.g. ₹80k/mo" />
          <TextField label="Skills (comma-separated)" value={form.tags} onChange={update("tags")} placeholder="React, Node.js" />

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={update("description")}
              rows={5}
              placeholder="Describe the role, responsibilities, and what you're looking for..."
              className="w-full rounded-xl border border-white/50 bg-white/70 px-4 py-2.5 text-sm shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
            {errors.description && <p className="mt-1 text-xs text-destructive">{errors.description}</p>}
          </div>

          <div className="flex justify-end sm:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:brightness-110"
            >
              <PlusCircle className="h-4 w-4" /> Publish job
            </button>
          </div>
        </form>
      </GlassCard>
    </>
  );
}

function TextField({
  label,
  value,
  onChange,
  error,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/50 bg-white/70 px-4 py-2.5 text-sm shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
