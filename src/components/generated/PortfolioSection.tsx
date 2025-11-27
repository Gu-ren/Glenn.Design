import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
import Ecom from '../../img/ecom.png'
import Zenith from '../../img/CompanyProfile.png'
import Clinic from '../../img/clinic.png'
interface Project {
  title: string;
  category: string;
  imageUrl: string;
  link?: string;
}
const projects: Project[] = [{
  title: "E-Commerce Platform",
  category: "Web Design",
  imageUrl: Ecom,
  link: "https://www.figma.com/proto/Yr7ZJEEXeZELWkqZ8YHCOG/SpeedFulfill-Brand-Guidelines?node-id=51-854&p=f&t=osx0KF5Mi1JJQLPN-0&scaling=min-zoom&content-scaling=fixed&page-id=51%3A2"
}, {
  title: "Company Landing Page",
  category: "UI/UX Design",
  imageUrl: Zenith,
  link:"https://www.zenith-tech.dev/"
}, {
  title: "Patient Portal",
  category: "Clinic Dashboard",
  imageUrl: Clinic,
  link:'https://patient-portal.vercel.app/'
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