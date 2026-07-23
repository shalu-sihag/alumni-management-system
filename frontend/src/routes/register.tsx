import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { PageShell } from "@/components/PageShell";
import { AuthField } from "@/components/AuthField";
import { UserPlus } from "lucide-react";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Register — AlumniConnect" },
      { name: "description", content: "Create your AlumniConnect profile and join a global network of graduates." },
      { property: "og:title", content: "Join AlumniConnect" },
      { property: "og:description", content: "Sign up to reconnect with classmates, discover jobs, and mentor students." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Register,
});

const schema = z
  .object({
    name: z.string().trim().min(2, "Enter your full name").max(100),
    email: z.string().trim().email("Enter a valid email").max(255),
    gradYear: z
      .string()
      .regex(/^(19|20)\d{2}$/u, "Enter a valid graduation year"),
    password: z.string().min(8, "Password must be at least 8 characters").max(128),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });

function Register() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    gradYear: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
  };

  return (
    <PageShell>
      <section className="grid place-items-center px-4 py-16">
        <div className="glass w-full max-w-lg rounded-3xl p-8">
          <div className="text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-lg">
              <UserPlus className="h-6 w-6" />
            </div>
            <h1 className="mt-5 font-display text-3xl font-bold text-primary">Join AlumniConnect</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Reconnect, mentor, and grow with your alma mater
            </p>
          </div>

          <form onSubmit={submit} className="mt-8 space-y-4">
            <AuthField
              id="name"
              label="Full name"
              placeholder="Jane Doe"
              value={values.name}
              onChange={(e) => setValues({ ...values, name: e.target.value })}
              error={errors.name}
              autoComplete="name"
            />
            <AuthField
              id="email"
              label="Email"
              type="email"
              placeholder="you@university.edu"
              value={values.email}
              onChange={(e) => setValues({ ...values, email: e.target.value })}
              error={errors.email}
              autoComplete="email"
            />
            <AuthField
              id="gradYear"
              label="Graduation year"
              inputMode="numeric"
              placeholder="2018"
              value={values.gradYear}
              onChange={(e) => setValues({ ...values, gradYear: e.target.value })}
              error={errors.gradYear}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <AuthField
                id="password"
                label="Password"
                type="password"
                placeholder="••••••••"
                value={values.password}
                onChange={(e) => setValues({ ...values, password: e.target.value })}
                error={errors.password}
                autoComplete="new-password"
              />
              <AuthField
                id="confirm"
                label="Confirm"
                type="password"
                placeholder="••••••••"
                value={values.confirm}
                onChange={(e) => setValues({ ...values, confirm: e.target.value })}
                error={errors.confirm}
                autoComplete="new-password"
              />
            </div>

            <label className="flex items-start gap-2 text-xs text-muted-foreground">
              <input type="checkbox" className="mt-0.5 rounded border-primary/30" />
              I agree to the alumni association's terms and privacy policy.
            </label>

            <button
              type="submit"
              className="w-full rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:bg-primary/90"
            >
              Create account
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already a member?{" "}
            <Link to="/login" className="font-semibold text-primary hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
