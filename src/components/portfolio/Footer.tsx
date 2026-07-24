import { Github, Linkedin, Mail, Code2, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="glass flex flex-col items-center justify-between gap-4 rounded-3xl p-6 sm:flex-row">
          <div className="font-display text-xl font-extrabold">
            Shubh<span className="text-primary">.</span>
          </div>
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            Designed &amp; Developed by Shubh Gupta
            <Heart className="h-3.5 w-3.5 fill-primary text-primary" />
          </p>
          <div className="flex items-center gap-2">
            {[
              { icon: Github, href: "https://github.com/", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com/", label: "LinkedIn" },
              { icon: Code2, href: "https://leetcode.com/", label: "LeetCode" },
              { icon: Mail, href: "mailto:shubh@example.com", label: "Email" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}