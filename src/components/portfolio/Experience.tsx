import { motion } from "motion/react";
import { Briefcase, GraduationCap, Trophy, GitBranch } from "lucide-react";
import { Section } from "./Section";

const items = [
  {
    icon: Briefcase,
    title: "Python Intern",
    org: "YBI Foundation",
    period: "Aug 2024 (2 Weeks)",
    desc: "Developed Python scripts to solve logic-based problems, implemented core data structures, worked with file handling, and optimized programs for reliability.",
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
                <div className="absolute left-4 top-6 h-4 w-4 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_14px_3px_rgba(59,130,246,0.6)] md:left-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}