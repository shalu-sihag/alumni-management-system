import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { PageShell } from "@/components/PageShell";
import { AuthField } from "@/components/AuthField";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — AlumniConnect" },
      {
        name: "description",
        content:
          "Get in touch with the AlumniConnect team for support, partnerships, or chapter inquiries.",
      },
      { property: "og:title", content: "Contact AlumniConnect" },
      {
        property: "og:description",
        content: "Reach the alumni relations office by email, phone, or message.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000),
});

function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0])] = issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setSent(true);
  };

  return (
    <PageShell>
      <section className="px-4 pt-16 pb-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
              Get in touch
            </p>
            <h1 className="mt-3 text-4xl font-bold text-primary sm:text-5xl">
              We'd love to hear from you
            </h1>
            <p className="mt-3 text-muted-foreground">
              Questions, partnerships, or chapter proposals — the alumni office is here to help.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-5">
            <div className="glass rounded-3xl p-6 lg:col-span-2">
              <h2 className="font-display text-2xl font-bold text-primary">Reach us</h2>
              <ul className="mt-6 space-y-5 text-sm">
                {[
                  { Icon: Mail, label: "Email", value: "alumni@university.edu" },
                  { Icon: Phone, label: "Phone", value: "+1 (555) 234-5678" },
                  {
                    Icon: MapPin,
                    label: "Office",
                    value: "Alumni Hall, University Campus, 15 Heritage Ave.",
                  },
                ].map(({ Icon, label, value }) => (
                  <li key={label} className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {label}
                      </div>
                      <div className="mt-0.5 font-medium text-foreground">{value}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={submit} className="glass rounded-3xl p-6 lg:col-span-3 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-primary">Send a message</h2>
              {sent ? (
                <div className="mt-6 rounded-xl border border-accent/40 bg-accent/20 p-5 text-sm font-medium text-primary">
                  Thanks — your message has been received. We'll be in touch shortly.
                </div>
              ) : (
                <div className="mt-6 space-y-4">
                  <AuthField
                    id="name"
                    label="Your name"
                    placeholder="Jane Doe"
                    value={values.name}
                    onChange={(e) => setValues({ ...values, name: e.target.value })}
                    error={errors.name}
                  />
                  <AuthField
                    id="email"
                    label="Email address"
                    type="email"
                    placeholder="jane@example.com"
                    value={values.email}
                    onChange={(e) => setValues({ ...values, email: e.target.value })}
                    error={errors.email}
                  />
                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-primary">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => setValues({ ...values, message: e.target.value })}
                      placeholder="How can we help?"
                      className="w-full rounded-xl border border-white/50 bg-white/70 px-4 py-2.5 text-sm text-foreground shadow-inner outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/30"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-destructive">{errors.message}</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:bg-primary/90"
                  >
                    Send message <Send className="h-4 w-4" />
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
