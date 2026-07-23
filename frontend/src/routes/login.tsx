import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { PageShell } from "@/components/PageShell";
import { AuthField } from "@/components/AuthField";
import { LogIn } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — AlumniConnect" },
      { name: "description", content: "Sign in to your AlumniConnect account to reconnect, mentor, and grow." },
      { property: "og:title", content: "Log in to AlumniConnect" },
      { property: "og:description", content: "Access your alumni profile, events, and mentorship dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Login,
});

const schema = z.object({
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

function Login() {
  const [values, setValues] = useState({ email: "", password: "" });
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
        <div className="glass w-full max-w-md rounded-3xl p-8">
          <div className="text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-lg">
              <LogIn className="h-6 w-6" />
            </div>
            <h1 className="mt-5 font-display text-3xl font-bold text-primary">Welcome back</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Sign in to your alumni account
            </p>
          </div>

          <form onSubmit={submit} className="mt-8 space-y-4">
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
              id="password"
              label="Password"
              type="password"
              placeholder="••••••••"
              value={values.password}
              onChange={(e) => setValues({ ...values, password: e.target.value })}
              error={errors.password}
              autoComplete="current-password"
            />

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-muted-foreground">
                <input type="checkbox" className="rounded border-primary/30" />
                Remember me
              </label>
              <a href="#" className="font-semibold text-secondary hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:bg-primary/90"
            >
              Sign in
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New here?{" "}
            <Link to="/register" className="font-semibold text-primary hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
