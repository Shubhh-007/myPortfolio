import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Trophy, Target, Flame } from "lucide-react";
import { Section } from "./Section";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setN(Math.floor(p * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

const topics = [
  "Arrays",
  "Strings",
  "Binary Search",
  "Linked List",
  "Sliding Window",
  "Two Pointer",
  "Recursion",
  "Backtracking",
  "Sorting",
];

export function DSA() {
  return (
    <Section
      id="dsa"
      eyebrow="DSA Journey"
      title={<>Sharpening the <span className="text-gradient">algorithmic edge</span></>}
      subtitle="Consistency beats intensity. Here's my problem-solving footprint."
    >
      <div className="grid gap-5 sm:grid-cols-3">
        {[
          { icon: Target, k: 150, s: "+", label: "Problems Solved" },
          { icon: Trophy, k: 1600, s: "", label: "LeetCode Rating" },
          { icon: Flame, k: 50, s: "d+", label: "Longest Streak" },
        ].map((c) => (
          <div key={c.label} className="glass relative overflow-hidden rounded-3xl p-6">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
            <c.icon className="h-6 w-6 text-primary" />
            <div className="font-display mt-4 text-5xl font-extrabold text-gradient">
              <Counter to={c.k} suffix={c.s} />
            </div>
            <div className="mt-2 text-sm text-muted-foreground">{c.label}</div>
          </div>
        ))}
      </div>

      <div className="glass mt-6 rounded-3xl p-8">
        <h3 className="font-display text-lg font-bold">Topics Covered</h3>
        <div className="mt-5 flex flex-wrap gap-2">
          {topics.map((t, i) => (
            <motion.span
              key={t}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-foreground transition-colors hover:border-primary/50 hover:bg-primary/10"
            >
              {t}
            </motion.span>
          ))}
        </div>
      </div>
    </Section>
  );
}