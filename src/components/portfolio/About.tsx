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
            I'm a Computer Science student specialising in <span className="text-foreground">Data Science</span> at
            <span className="text-foreground"> NIET Greater Noida</span>. I love turning ideas into
            production-ready software — from full-stack web apps in the <span className="text-foreground">MERN</span> stack
            to systems programming in <span className="text-foreground">C++</span>.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Outside of shipping projects, I sharpen my problem-solving muscles by grinding
            <span className="text-primary"> DSA</span> daily, contributing to open source, and
            competing in hackathons.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { icon: Sparkles, k: "3+", v: "Years coding" },
              { icon: Zap, k: "10+", v: "Projects shipped" },
              { icon: GraduationCap, k: "8.5", v: "CGPA" },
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
                year: "2022 — 2026",
                title: "B.Tech CSE (Data Science)",
                place: "NIET Greater Noida",
              },
              { year: "2020 — 2022", title: "Intermediate", place: "CBSE" },
              { year: "2020", title: "High School", place: "CBSE" },
            ].map((e, i) => (
              <div key={i} className="relative pl-8">
                <div className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-primary shadow-[0_0_12px_2px_rgba(255,107,0,0.6)]" />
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