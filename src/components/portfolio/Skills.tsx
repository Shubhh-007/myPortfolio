import { motion } from "motion/react";
import { Code, Layout, Server, Database, Wrench } from "lucide-react";
import { Section } from "./Section";

const groups = [
  { icon: Code, title: "Languages", items: ["C++", "JavaScript", "PHP"] },
  { icon: Layout, title: "Frontend", items: ["HTML", "CSS", "Bootstrap", "React"] },
  { icon: Server, title: "Backend", items: ["Node.js", "Express", "CodeIgniter"] },
  { icon: Database, title: "Database", items: ["MySQL", "MongoDB"] },
  { icon: Wrench, title: "Tools", items: ["Git", "GitHub", "VS Code", "Postman"] },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={<>The stack I <span className="text-gradient">build with</span></>}
      subtitle="A curated toolkit I use to ship fast, reliable, and elegant software."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, idx) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            whileHover={{ y: -6 }}
            className="glass group relative overflow-hidden rounded-3xl p-6 transition-shadow hover:shadow-[0_20px_60px_-20px_rgba(255,107,0,0.35)]"
          >
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-2xl transition-all group-hover:bg-primary/20" />
            <div className="relative">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
                <g.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-bold">{g.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <span
                    key={i}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground transition-colors group-hover:border-primary/30 group-hover:text-foreground"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}