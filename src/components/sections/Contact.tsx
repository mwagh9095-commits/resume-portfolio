"use client";
import { motion } from "framer-motion";
import { TiltCard } from "../ui/TiltCard";
import { Github, Linkedin, Mail } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-4 max-w-4xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="bg-white/80 backdrop-blur-2xl border border-black/5 rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden shadow-2xl">
          {/* Decorative glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-cyan-accent/10 blur-[100px] pointer-events-none" />
          
          <h2 className="text-5xl md:text-6xl font-heading font-bold mb-6 text-black">
            Let&apos;s <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-accent to-purple-accent">Connect</span>
          </h2>
          <p className="text-xl text-zinc-600 mb-12 max-w-2xl mx-auto">
            Whether it&apos;s a project, an opportunity, or just a chat about technology and philosophy, I&apos;m always open to connecting.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <TiltCard spotlightColor="rgba(0, 0, 0, 0.05)" tiltAmount={20}>
              <a
                href="mailto:mwagh9095@gmail.com"
                className="flex flex-col items-center justify-center bg-white border border-black/5 shadow-sm hover:border-black/20 rounded-2xl p-6 h-full transition-all duration-300 group"
              >
                <Mail className="w-8 h-8 text-zinc-500 group-hover:text-black mb-4 transition-colors" />
                <span className="text-sm font-semibold text-zinc-600 group-hover:text-black transition-colors">Email</span>
              </a>
            </TiltCard>

            <TiltCard spotlightColor="rgba(10, 102, 194, 0.1)" tiltAmount={20}>
              <a
                href="https://www.linkedin.com/in/im-mahesh-wagh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center bg-white border border-black/5 shadow-sm hover:border-[#0A66C2]/30 rounded-2xl p-6 h-full transition-all duration-300 group"
              >
                <Linkedin className="w-8 h-8 text-zinc-500 group-hover:text-[#0A66C2] mb-4 transition-colors" />
                <span className="text-sm font-semibold text-zinc-600 group-hover:text-[#0A66C2] transition-colors">LinkedIn</span>
              </a>
            </TiltCard>

            <TiltCard spotlightColor="rgba(0, 0, 0, 0.05)" tiltAmount={20}>
              <a
                href="https://github.com/mwagh9095-commits"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center bg-white border border-black/5 shadow-sm hover:border-black/30 rounded-2xl p-6 h-full transition-all duration-300 group"
              >
                <Github className="w-8 h-8 text-zinc-500 group-hover:text-black mb-4 transition-colors" />
                <span className="text-sm font-semibold text-zinc-600 group-hover:text-black transition-colors">GitHub</span>
              </a>
            </TiltCard>


          </div>
        </div>
      </motion.div>
    </section>
  );
};
