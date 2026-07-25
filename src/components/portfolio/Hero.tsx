import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Mail, Code2, ArrowRight, Send } from "lucide-react";
import heroAsset from "@/assets/hero.png.asset.json";

const roles = ["Software Engineer", "Problem Solver", "MERN Stack Developer", "C++ Programmer"];

function useTyping() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = roles[i];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(current.slice(0, text.length + 1));
          if (text.length + 1 === current.length) setTimeout(() => setDel(true), 1400);
        } else {
          setText(current.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDel(false);
            setI((i + 1) % roles.length);
          }
        }
      },
      del ? 40 : 80,
    );
    return () => clearTimeout(t);
  }, [text, del, i]);

  return text;
}

const floatChips = [
  { label: "React", x: "-8%", y: "6%", delay: 0 },
  { label: "Node.js", x: "78%", y: "12%", delay: 0.4 },
  { label: "MongoDB", x: "-4%", y: "58%", delay: 0.8 },
  { label: "JavaScript", x: "82%", y: "48%", delay: 1.2 },
  { label: "C++", x: "70%", y: "78%", delay: 1.6 },
  { label: "Git", x: "6%", y: "84%", delay: 2 },
  { label: "Docker", x: "40%", y: "-6%", delay: 2.4 },
];

export function Hero() {
  const typed = useTyping();
  return (
    <section id="home" className="relative min-h-screen px-5 pt-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 py-16 lg:grid-cols-[1.1fr_1fr]">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10"
        >
          <div className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Available for placements — Hi, I'm Shubh Gupta
          </div>

          <h1 className="font-display mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Full Stack
            <br />
            <span className="text-gradient">Developer</span>
          </h1>

          <div className="mt-6 flex items-center gap-2 text-lg sm:text-xl">
            <Code2 className="h-5 w-5 text-primary" />
            <span className="font-mono text-primary">{typed}</span>
            <span className="animate-caret inline-block h-6 w-[2px] bg-primary" />
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I build scalable web applications, solve Data Structures &amp; Algorithms problems, and
            love creating real-world software that makes an impact.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="glow-primary group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              Hire Me
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-primary/60 hover:text-primary"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3">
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
                className="glass grid h-11 w-11 place-items-center rounded-full text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-primary"
              >
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right */}
        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          <div className="animate-blob absolute inset-8 rounded-full bg-primary/25 blur-3xl" />
          <div
            className="animate-blob absolute inset-16 rounded-full bg-cyan-500/20 blur-3xl"
            style={{ animationDelay: "-3s" }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-full w-full"
          >
            <div className="glass absolute inset-6 rounded-[2.5rem] border-primary/20" />
            <img
              src={heroAsset.url}
              alt="3D illustration of Shubh Gupta coding on a laptop"
              width={1024}
              height={1024}
              className="animate-float-y relative z-10 h-full w-full object-contain drop-shadow-[0_20px_60px_rgba(59,130,246,0.25)]"
            />
          </motion.div>

          {floatChips.map((c, idx) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + idx * 0.08 }}
              className="glass animate-float-y absolute rounded-full px-3 py-1.5 text-xs font-medium"
              style={{ left: c.x, top: c.y, animationDelay: `${c.delay}s` }}
            >
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-primary" />
              {c.label}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}