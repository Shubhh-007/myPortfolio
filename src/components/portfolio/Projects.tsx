import { motion } from "motion/react";
import { Github, ExternalLink, UtensilsCrossed, PenLine, Leaf, ListTodo } from "lucide-react";
import { Section } from "./Section";

const projects = [
  {
    icon: UtensilsCrossed,
    title: "Food Donation Web App",
    tag: "React + Node.js",
    desc: "Developed a web application connecting food donors with NGOs and volunteers for efficient food distribution.",
    stack: ["React", "Node.js", "JavaScript", "MongoDB"],
    gradient: "from-blue-500/40 to-cyan-500/10",
    github: "https://github.com/Shubhh-007/Food-Bridge",
    live: "https://food-bridge-drab.vercel.app/",
    image: "/food-bridge.jpg", // Add your screenshot as food-bridge.jpg in the public folder
  },
  {
    icon: ListTodo,
    title: "Habit Tracker",
    tag: "MERN Stack",
    desc: "A comprehensive habit tracking application built with the MERN stack to help users monitor and achieve their goals.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    gradient: "from-emerald-500/40 to-teal-500/10",
    github: "https://github.com/Shubhh-007/habit-tracker-mern",
    live: "https://habit-tracker-mern-mu.vercel.app/login",
    image: "/habit-tracker.jpg", // Add your screenshot as habit-tracker.jpg in the public folder
  },
  {
    icon: PenLine,
    title: "AI Symptoms Pro",
    tag: "AI Healthcare",
    desc: "An AI-powered application to analyze user symptoms and provide preliminary health insights.",
    stack: ["React", "Python", "AI", "Node.js"],
    gradient: "from-cyan-500/40 to-blue-600/10",
    github: "https://github.com/Shubhh-007/ai-symptom-pro",
    live: "https://ai-symptom-pro.vercel.app/",
    image: "/ai-symptom.jpg", // Add your screenshot as ai-symptom.jpg in the public folder
  },
  {
    icon: Leaf,
    title: "FinTrac",
    tag: "Finance Tracker",
    desc: "A comprehensive financial tracking platform for managing personal expenses and budgets effectively.",
    stack: ["React", "Node.js", "MongoDB", "Express"],
    gradient: "from-blue-600/40 to-indigo-500/10",
    github: "https://github.com/Shubhh-007/fintrac",
    live: "https://fintrac-z2lw.vercel.app/",
    image: "/fintrac.jpg", // Add your screenshot as fintrac.jpg in the public folder
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Featured Projects"
      title={<>Selected <span className="text-gradient">work</span></>}
      subtitle="A few things I've designed, engineered and shipped end-to-end."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -8 }}
            className="glass group relative flex flex-col overflow-hidden rounded-3xl"
          >
            <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${p.gradient}`}>
              {p.image ? (
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.35),transparent_60%)]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="glass grid h-24 w-24 place-items-center rounded-3xl border-primary/30">
                      <p.icon className="h-10 w-10 text-primary" />
                    </div>
                  </div>
                </>
              )}
              <div className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-foreground backdrop-blur">
                {p.tag}
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-xl font-bold transition-colors group-hover:text-primary">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex gap-2">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Github className="h-4 w-4" /> Code
                </a>
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
                >
                  <ExternalLink className="h-4 w-4" /> Live Demo
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}