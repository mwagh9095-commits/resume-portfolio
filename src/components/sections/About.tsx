"use client";
import { motion } from "framer-motion";
import { TiltCard } from "../ui/TiltCard";

export const About = () => {
  return (
    <section id="about" className="py-24 px-4 max-w-5xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-12 text-center">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-accent to-purple-accent">About</span> Me
        </h2>
        <TiltCard spotlightColor="rgba(6, 182, 212, 0.08)">
          <div className="bg-white/60 backdrop-blur-xl border border-black/5 rounded-[2.5rem] p-8 md:p-14 shadow-xl relative overflow-hidden">
            {/* Decorative background blur inside card */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-accent/10 blur-[80px] rounded-full pointer-events-none" />
            
            <p className="text-lg md:text-xl text-zinc-700 leading-relaxed font-sans mb-8 relative z-10">
              I am a 2nd-year B.Tech ENTC student at Sinhgad Institute of Technology, Lonavala. My core passion lies at the intersection of <span className="text-cyan-accent font-semibold">Artificial Intelligence</span>, <span className="text-purple-accent font-semibold">Embedded Systems</span>, and modern <span className="text-cyan-accent font-semibold">Web Development</span>. I am constantly exploring the latest technologies to build intelligent hardware and software solutions.
            </p>
            <p className="text-lg md:text-xl text-zinc-700 leading-relaxed font-sans mb-8 relative z-10">
              Alongside engineering, I focus deeply on software architecture, systems design, and full-stack engineering, driven by an ambition to create robust and scalable digital products.
            </p>
            <p className="text-xl md:text-2xl text-black font-heading font-bold leading-relaxed relative z-10 border-l-4 border-cyan-accent pl-6 mt-10">
              &quot;I believe in discipline, showing up every day, and building from scratch.&quot;
            </p>
          </div>
        </TiltCard>
      </motion.div>
    </section>
  );
};
