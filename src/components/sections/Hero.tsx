"use client";
import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative z-10 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-purple-accent/30 bg-purple-accent/10 backdrop-blur-md">
          <span className="text-sm font-semibold text-purple-accent tracking-wide uppercase">Creator & Engineer</span>
        </div>
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-black via-cyan-accent to-purple-accent leading-[1.1] pb-2">
          Mahesh<br />Wagh
        </h1>
        <p className="text-lg md:text-2xl text-zinc-600 font-sans max-w-2xl mx-auto mb-10 leading-relaxed">
          Building intelligence into hardware and software. ENTC student passionate about AI, Embedded Systems, and Web Development.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-black text-white font-semibold hover:bg-cyan-accent hover:text-white transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
          >
            Explore Projects
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded-full border border-purple-accent/50 text-black font-semibold hover:bg-purple-accent/10 transition-all duration-300 transform hover:scale-105"
          >
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
};
