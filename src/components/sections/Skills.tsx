"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface SkillItem {
  name: string;
  description: string;
}

const skillsData = [
  { 
    category: "Languages", 
    items: [
      { name: "Python", description: "Advanced proficiency. Used for AI/ML scripts, backend logic, and automation pipelines." },
      { name: "C", description: "Core systems language for Embedded programming and foundational computer science concepts." },
      { name: "JavaScript", description: "The backbone of modern web interaction. Used extensively with Next.js and React." },
      { name: "PHP", description: "Backend scripting and server-side logic for traditional web applications." },
      { name: "HTML/CSS", description: "Semantic markup and styling, deeply utilizing Tailwind CSS for modern aesthetics." }
    ] 
  },
  { 
    category: "AI/ML", 
    items: [
      { name: "Machine Learning", description: "Implementing predictive models, classification systems, and regression analysis." },
      { name: "OpenCV", description: "Computer vision library used for real-time image processing and object detection." },
      { name: "dlib", description: "Tool for machine learning and data analysis, heavily used for facial landmark detection." },
      { name: "LLM APIs", description: "Integrating Groq, OpenRouter, and OpenAI models into complex automation workflows." },
      { name: "AI Automation", description: "Building agentic systems that autonomously complete tasks and process data." }
    ] 
  },
  { 
    category: "Embedded & IoT", 
    items: [
      { name: "STM32", description: "32-bit ARM Cortex-M microcontrollers used for powerful embedded applications." },
      { name: "LoRa", description: "Long Range, low power wireless platform used for IoT sensors and rural energy audits." },
      { name: "Arduino", description: "Rapid prototyping platform for hardware projects and sensor integrations." },
      { name: "Digital Electronics", description: "Deep understanding of logic gates, microprocessors, and circuit design." },
      { name: "IoT", description: "Internet of Things architectures, connecting hardware sensors to cloud dashboards." }
    ] 
  },
  { 
    category: "Web & Tools", 
    items: [
      { name: "Node.js", description: "JavaScript runtime built on Chrome's V8 engine for scalable network applications." },
      { name: "REST APIs", description: "Designing stateless, robust architectures for client-server communication." },
      { name: "Git", description: "Version control system for tracking changes and collaborating on codebases." },
      { name: "Linux", description: "Operating system proficiency, terminal navigation, and server management." },
      { name: "DSA", description: "Data Structures and Algorithms for optimizing code efficiency and tackling complex logic." },
      { name: "System Design", description: "Architecting scalable systems from frontend UI down to database schemas." },
      { name: "Kafka", description: "Distributed event streaming platform for high-performance data pipelines." },
      { name: "Cybersecurity", description: "Understanding of system vulnerabilities, network security, and secure coding practices." }
    ] 
  },
];

export const Skills = () => {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  return (
    <section id="skills" className="py-24 px-4 max-w-5xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-16 text-center text-black">
          Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-accent to-cyan-accent">Arsenal</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
          {skillsData.map((skillGroup, i) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/60 border border-black/5 shadow-md rounded-3xl p-8 backdrop-blur-md hover:border-purple-accent/30 hover:bg-white/90 transition-all duration-500 group"
            >
              <h3 className="text-2xl font-heading font-semibold mb-6 text-black group-hover:text-cyan-accent transition-colors">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => setSelectedSkill(item)}
                    className="px-4 py-2 bg-white border border-black/10 rounded-full text-zinc-700 text-sm font-medium shadow-sm hover:border-purple-accent hover:text-purple-accent hover:bg-purple-accent/5 transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-none"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Skill Modal */}
        <AnimatePresence>
          {selectedSkill && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedSkill(null)}
                className="fixed inset-0 z-50 bg-white/40 backdrop-blur-sm cursor-none"
              />
              
              {/* Modal Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md bg-white border border-black/10 shadow-2xl rounded-3xl p-8 cursor-none"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-heading font-bold text-black bg-clip-text text-transparent bg-gradient-to-r from-purple-accent to-cyan-accent inline-block">
                    {selectedSkill.name}
                  </h3>
                  <button 
                    onClick={() => setSelectedSkill(null)}
                    className="p-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-600 rounded-full transition-colors cursor-none"
                  >
                    <X size={20} />
                  </button>
                </div>
                <p className="text-zinc-600 leading-relaxed font-sans">
                  {selectedSkill.description}
                </p>
                <div className="mt-8 pt-6 border-t border-black/5 text-center">
                  <button
                    onClick={() => setSelectedSkill(null)}
                    className="px-6 py-2 bg-black text-white text-sm font-medium rounded-full hover:bg-black/80 transition-colors cursor-none"
                  >
                    Got it
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
