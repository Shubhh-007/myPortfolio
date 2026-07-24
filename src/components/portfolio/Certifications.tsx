import { motion } from "motion/react";
import { BadgeCheck } from "lucide-react";
import { Section } from "./Section";

const certs = [
  { title: "Full Stack Web Development", org: "Certified Program", year: "2024" },
  { title: "Data Structures & Algorithms", org: "Coding Ninjas", year: "2024" },
  { title: "MongoDB Basics", org: "MongoDB University", year: "2024" },
  { title: "React — The Complete Guide", org: "Udemy", year: "2023" },
];

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title={<>Continuous <span className="text-gradient">learning</span></>}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {certs.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -6 }}
            className="glass group relative overflow-hidden rounded-3xl p-6"
          >
            <div className="absolute inset-x-0 -top-24 h-40 bg-gradient-to-b from-primary/20 to-transparent blur-2xl" />
            <BadgeCheck className="h-6 w-6 text-primary" />
            <h3 className="font-display mt-4 text-base font-bold">{c.title}</h3>
            <div className="mt-1 text-xs text-muted-foreground">
              {c.org} • {c.year}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}