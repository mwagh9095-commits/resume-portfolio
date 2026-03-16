"use client";
import { motion } from "framer-motion";
import { TiltCard } from "../ui/TiltCard";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Drowsiness Detection System",
    description:
      "Real-time driver drowsiness detector using Python, OpenCV & dlib. Uses Eye Aspect Ratio (EAR) algorithm with 68-point facial landmark detection. Triggers alarm when eyes closed for 20+ consecutive frames.",
    tags: ["Python", "OpenCV", "dlib", "Machine Learning"],
  },
  {
    title: "Household Energy Audit",
    description:
      "Field project in Ambavane Village, rural Maharashtra. IoT-based energy consumption monitoring using LoRa wireless communication for rural infrastructure.",
    tags: ["IoT", "LoRa", "Hardware", "Fieldwork"],
  },
  {
    title: "STM32 + LoRa IoT Node",
    description:
      "Embedded systems project for long-range wireless data transmission as part of smart village research.",
    tags: ["STM32", "Embedded C", "LoRa", "Wireless Comm."],
  },
  {
    title: "AI Automation Pipeline",
    description:
      "Automation workflows using LLM APIs. Exploring zero-capital digital product creation and AI content systems.",
    tags: ["Groq", "OpenRouter", "Python", "Automation"],
  },

  {
    title: "Full-Stack Web Projects",
    description:
      "Multiple web applications using Node.js, PHP backends with REST APIs and responsive frontends.",
    tags: ["Node.js", "PHP", "React", "REST API"],
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-16 text-center">
          Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-accent to-purple-accent">Projects</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="h-full"
            >
              <TiltCard className="h-full" spotlightColor="rgba(168, 85, 247, 0.08)">
                <div className="bg-white/60 border border-black/5 rounded-2xl p-8 h-full flex flex-col justify-between backdrop-blur-sm group-hover:border-purple-accent/20 transition-colors shadow-lg">
                  <div>
                    <h3 className="text-2xl font-heading font-bold mb-4 text-black group-hover:text-cyan-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-zinc-600 mb-6 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-xs font-semibold px-2.5 py-1 bg-purple-accent/5 text-purple-accent rounded-md border border-purple-accent/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
