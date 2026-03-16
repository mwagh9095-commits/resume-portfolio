import { CustomCursor } from "@/components/ui/CustomCursor";
import { BackgroundOrbs } from "@/components/ui/BackgroundOrbs";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Timeline } from "@/components/sections/Timeline";
import { Contact } from "@/components/sections/Contact";
import { ScrollParallax } from "@/components/ui/ScrollParallax";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent relative selection:bg-cyan-accent/30 selection:text-white overflow-hidden">
      <CustomCursor />
      <BackgroundOrbs />
      
      <Hero />
      <ScrollParallax intensity={0.5}><About /></ScrollParallax>
      <ScrollParallax intensity={0.5}><Skills /></ScrollParallax>
      <ScrollParallax intensity={0.5}><Projects /></ScrollParallax>
      <ScrollParallax intensity={0.5}><Timeline /></ScrollParallax>
      <ScrollParallax intensity={0.5}><Contact /></ScrollParallax>
      
      <footer className="py-8 text-center text-zinc-500 text-sm border-t border-white/5 mt-16 relative z-10">
        <p>© {new Date().getFullYear()} Mahesh Wagh. Built with Next.js, Tailwind CSS & Framer Motion.</p>
        <p className="mt-2 text-xs opacity-50">Discipline. Show Up. Build from scratch.</p>
      </footer>
    </main>
  );
}
