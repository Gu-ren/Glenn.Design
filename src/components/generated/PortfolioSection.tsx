import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
interface Project {
  title: string;
  category: string;
  imageUrl: string;
  link?: string;
}
const projects: Project[] = [{
  title: "E-Commerce Platform",
  category: "Web Design",
  imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
  link: "https://www.figma.com/proto/Yr7ZJEEXeZELWkqZ8YHCOG/SpeedFulfill-Brand-Guidelines?node-id=51-854&p=f&t=osx0KF5Mi1JJQLPN-0&scaling=min-zoom&content-scaling=fixed&page-id=51%3A2"
}, {
  title: "Mobile Banking App",
  category: "UI/UX Design",
  imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2074&auto=format&fit=crop"
}, {
  title: "Brand Identity System",
  category: "Branding",
  imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop"
}, {
  title: "SaaS Dashboard",
  category: "Product Design",
  imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
}, {
  title: "Wellness & Fitness App",
  category: "Mobile Design",
  imageUrl: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
}, {
  title: "Creative Portfolio",
  category: "Web Development",
  imageUrl: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2070&auto=format&fit=crop"
}];
export const PortfolioSection = () => {
  return <motion.section initial={{
    opacity: 0,
    y: 60
  }} whileInView={{
    opacity: 1,
    y: 0
  }} viewport={{
    once: true,
    amount: 0.2
  }} transition={{
    duration: 0.8
  }} className="w-full relative z-10 bg-gradient-to-b from-transparent to-black/50 py-24">
      <div className="w-full max-w-[1400px] mx-auto px-6 lg:px-12">
        
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-orange-500" aria-hidden="true" />
            <span className="text-orange-500 text-sm uppercase tracking-widest">Selected Work</span>
          </div>
          <h2 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6">
            Featured <span className="text-neutral-500">Projects</span>
          </h2>
          <p className="text-neutral-400 text-lg max-w-2xl">
            Explore a curated selection of my recent design work, from web applications to brand experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => <ProjectCard key={project.title} {...project} />)}
        </div>

        <div className="flex justify-center mt-16">
          <button className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-orange-500/50 text-white px-8 py-4 rounded-full flex items-center gap-3 font-medium transition-all focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" style={{
          display: "none"
        }}>
            View All Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </button>
        </div>

      </div>
    </motion.section>;
};