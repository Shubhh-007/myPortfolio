import { motion } from "motion/react";
import { School, BookOpen, GraduationCap } from "lucide-react";
import { Section } from "./Section";

const items = [
  {
    icon: GraduationCap,
    title: "B.Tech — Computer Science & Engineering",
    place: "NIET, Greater Noida",
    period: "2023 — 2027",
    detail: "CGPA: 8.0",
  },
  {
    icon: BookOpen,
    title: "Senior Secondary (Class XII) — PCM, UP Board",
    place: "MG Inter College, Gorakhpur",
    period: "2021 — 2022",
    detail: "Score: 69%",
  },
  {
    icon: School,
    title: "Secondary (Class X) — CBSE",
    place: "Saraswati Shishu Mandir Sr. Sec. School",
    period: "2019 — 2020",
    detail: "Score: 92%",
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