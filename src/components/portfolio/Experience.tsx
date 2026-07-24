import { motion } from "motion/react";
import { Briefcase, GraduationCap, Trophy, GitBranch } from "lucide-react";
import { Section } from "./Section";

const items = [
  {
    icon: Briefcase,
    title: "Full Stack Intern",
    org: "Tech Startup",
    period: "2025",
    desc: "Shipped features for a customer dashboard using React, Node.js and MongoDB in an agile team.",
  },
  {
    icon: GraduationCap,
    title: "MERN Training",
    org: "Certified Program",
    period: "2024",
    desc: "Deep-dived MongoDB, Express, React and Node with hands-on production-style projects.",
  },
  {
    icon: Trophy,
    title: "Hackathons",
    org: "Multiple events",
    period: "2023 — Present",
    desc: "Built prototypes under 24-48 hours, winning recognition for creativity and execution.",
  },
  {
    icon: GitBranch,
    title: "Open Source",
    org: "GitHub Contributions",
    period: "Ongoing",
    desc: "Contributor to public repositories — bug fixes, docs, and small features.",
  },
];

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={<>A timeline of <span className="text-gradient">making things</span></>}
    >
      <div className="relative">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent md:left-1/2" />
        <div className="space-y-8">
          {items.map((it, i) => {
            const left = i % 2 === 0;
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative grid md:grid-cols-2 md:gap-16"
              >
                <div
                  className={`pl-12 md:pl-0 ${
                    left ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"
                  }`}
                >
                  <div className="glass inline-block rounded-3xl p-6 text-left">
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                        <it.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-display text-lg font-bold">{it.title}</div>
                        <div className="text-xs text-muted-foreground">
                          {it.org} • {it.period}
                        </div>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">{it.desc}</p>
                  </div>
                </div>
                <div className="absolute left-4 top-6 h-4 w-4 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_14px_3px_rgba(255,107,0,0.6)] md:left-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}