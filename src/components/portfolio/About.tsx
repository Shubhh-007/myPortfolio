import { motion } from "motion/react";
import { GraduationCap, Sparkles, Zap } from "lucide-react";
import { Section } from "./Section";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title={
        <>
          Engineer at heart, <span className="text-gradient">builder by craft.</span>
        </>
      }
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-8"
        >
          <p className="text-lg leading-relaxed text-muted-foreground">
            <span className="text-foreground">Passionate Software Engineer</span> with strong problem-solving skills and a deep interest in building efficient and scalable systems.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Experienced in competitive programming, data structures, algorithms, and backend development, with a focus on writing optimized and reliable code.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { icon: Sparkles, k: "3+", v: "Years coding" },
              { icon: Zap, k: "10+", v: "Projects shipped" },
              { icon: GraduationCap, k: "8.0", v: "CGPA" },
            ].map((s) => (
              <div key={s.v} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <s.icon className="h-5 w-5 text-primary" />
                <div className="font-display mt-2 text-2xl font-bold">{s.k}</div>
                <div className="text-xs text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass relative rounded-3xl p-8"
        >
          <h3 className="font-display text-xl font-bold">Education Timeline</h3>
          <div className="mt-6 space-y-6">
            {[
              {
                year: "2023 — 2027",
                title: "B.Tech CSE",
                place: "NIET, Greater Noida",
              },
              { year: "2021 — 2022", title: "Class XII", place: "MG Inter College, Gorakhpur" },
              { year: "2019 — 2020", title: "Class X", place: "Saraswati Shishu Mandir" },
            ].map((e, i) => (
              <div key={i} className="relative pl-8">
                <div className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-primary shadow-[0_0_12px_2px_rgba(59,130,246,0.6)]" />
                <div className="absolute left-[5px] top-4 h-full w-px bg-gradient-to-b from-primary/40 to-transparent" />
                <div className="text-xs font-medium uppercase tracking-wider text-primary">
                  {e.year}
                </div>
                <div className="mt-1 font-semibold text-foreground">{e.title}</div>
                <div className="text-sm text-muted-foreground">{e.place}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}