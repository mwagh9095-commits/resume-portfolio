"use client";
import { motion } from "framer-motion";

const timelineData = [
  {
    title: "B.Tech ENTC",
    subtitle: "Sinhgad Institute of Technology, Lonavala",
    date: "2024–2028",
    description:
      "Pursuing Bachelor of Technology in Electronics & Telecommunication Engineering. Building core foundation in electronics, programming, and AI.",
  },
  {
    title: "Independent Developer",
    subtitle: "AI & Full-Stack Projects",
    date: "2024–Present",
    description:
      "Architecting and developing full-stack applications. Building real-time AI solutions, computer vision projects like Drowsiness Detection, and LLM automation pipelines.",
  },
  {
    title: "Embedded Systems Researcher",
    subtitle: "IoT & Hardware Development",
    date: "2023–Present",
    description:
      "Working on long-range hardware data transmission using STM32, Arduino, and LoRa. Implementing real-world applications like household energy audits in rural areas.",
  }
];

export const Timeline = () => {
  return (
    <section id="experience" className="py-24 px-4 max-w-4xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-16 text-center text-black">
          Experience & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-accent to-cyan-accent">Education</span>
        </h2>

        <div className="relative border-l border-zinc-200 ml-4 md:ml-8">
          {timelineData.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="mb-12 ml-8 relative"
            >
              {/* Timeline Dot */}
              <div className="absolute w-4 h-4 bg-cyan-accent rounded-full -left-[41px] top-6 shadow-[0_0_10px_rgba(14,165,233,0.5)]" />
              
              <div className="bg-white/60 border border-black/5 shadow-md rounded-2xl p-6 md:p-8 backdrop-blur-sm hover:border-cyan-accent/30 hover:bg-white/80 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <h3 className="text-2xl font-heading font-bold text-black mb-1 md:mb-0">
                    {item.title}
                  </h3>
                  <span className="text-purple-accent font-medium text-sm md:text-base border border-purple-accent/20 bg-purple-accent/10 py-1 px-3 rounded-full inline-block w-max">
                    {item.date}
                  </span>
                </div>
                <h4 className="text-lg text-zinc-600 font-medium mb-4 italic">
                  {item.subtitle}
                </h4>
                <p className="text-zinc-500 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
