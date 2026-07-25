import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, Linkedin, Github, Send, CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { Section } from "./Section";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(1, "Message required").max(1000),
});

export function Contact() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const r = schema.safeParse(data);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    form.reset();
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={<>Let's build <span className="text-gradient">something great</span></>}
      subtitle="Open to placements, collaborations, freelance and interesting conversations."
    >
      <div className="glass relative overflow-hidden rounded-[2rem] p-6 sm:p-10">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h3 className="font-display text-2xl font-bold">Get in touch</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Prefer email? Ping me directly and I'll get back within a day.
            </p>
            <div className="mt-6 space-y-3">
              {[
                { icon: Mail, label: "shubhgupta1707@gmail.com", href: "mailto:shubhgupta1707@gmail.com" },
                { icon: Phone, label: "+91-75719-21707", href: "tel:+917571921707" },
                { icon: Linkedin, label: "linkedin.com/in/shubhh-gupta", href: "https://linkedin.com/in/shubhh-gupta" },
                { icon: Github, label: "github.com/Shubhh-007", href: "https://github.com/Shubhh-007" },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="glass group flex items-center gap-3 rounded-2xl p-3 text-sm transition-colors hover:border-primary/40"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <span className="truncate text-muted-foreground transition-colors group-hover:text-foreground">
                    {c.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid gap-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" placeholder="Your name" error={errors.name} />
              <Field label="Email" name="email" type="email" placeholder="you@example.com" error={errors.email} />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Message</label>
              <textarea
                name="message"
                rows={6}
                maxLength={1000}
                placeholder="Tell me about your project or opportunity..."
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60"
              />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
            </div>
            <button
              type="submit"
              disabled={sent}
              className="glow-primary group inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-70"
            >
              {sent ? (
                <>
                  <CheckCircle2 className="h-4 w-4" /> Message sent
                </>
              ) : (
                <>
                  Send Message <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        maxLength={type === "email" ? 255 : 100}
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}