import { motion } from "motion/react";
import { School, BookOpen, GraduationCap } from "lucide-react";
import { Section } from "./Section";

const items = [
  {
    icon: GraduationCap,
    title: "B.Tech — CSE (Data Science)",
    place: "NIET Greater Noida",
    period: "2022 — 2026",
    detail: "Coursework in DSA, DBMS, OS, ML, and full-stack web development.",
  },
  {
    icon: BookOpen,
    title: "Intermediate (12th)",
    place: "CBSE",
    period: "2020 — 2022",
    detail: "Physics, Chemistry, Mathematics with Computer Science.",
  },
  {
    icon: School,
    title: "High School (10th)",
    place: "CBSE",
    period: "2020",
    detail: "Foundation years — first taste of programming.",
  },
];

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title={<>Academic <span className="text-gradient">foundation</span></>}
    >
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="glass relative overflow-hidden rounded-3xl p-6"
          >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
            <it.icon className="h-6 w-6 text-primary" />
            <div className="mt-4 text-xs font-medium uppercase tracking-wider text-primary">
              {it.period}
            </div>
            <h3 className="font-display mt-2 text-lg font-bold">{it.title}</h3>
            <div className="text-sm text-muted-foreground">{it.place}</div>
            <p className="mt-3 text-sm text-muted-foreground">{it.detail}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}