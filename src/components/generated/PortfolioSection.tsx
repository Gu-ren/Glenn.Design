import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
interface Project {
  title: string;
  category: string;
  imageUrl: string;
  link?: string;
  mpid?: string;
}
const projects: Project[] = [{
  title: "E-Commerce Platform",
  category: "Web Design",
  imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
  link: "https://www.figma.com/proto/Yr7ZJEEXeZELWkqZ8YHCOG/SpeedFulfill-Brand-Guidelines?node-id=51-854&p=f&t=osx0KF5Mi1JJQLPN-0&scaling=min-zoom&content-scaling=fixed&page-id=51%3A2",
  mpid: "388a14e3-3530-40a3-b7bd-908a8b49dd57"
}, {
  title: "Mobile Banking App",
  category: "UI/UX Design",
  imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2074&auto=format&fit=crop",
  mpid: "fcd074cf-79fd-423f-8efc-e8f3faeb84aa"
}, {
  title: "Brand Identity System",
  category: "Branding",
  imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
  mpid: "ed0a52cf-db6e-41ce-acbf-9927f8502a07"
}, {
  title: "SaaS Dashboard",
  category: "Product Design",
  imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
  mpid: "5f08a052-9675-40ac-9e45-225cd197b1b3"
}, {
  title: "Wellness & Fitness App",
  category: "Mobile Design",
  imageUrl: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
  mpid: "1e82e12a-522c-4398-b83a-60c99a5cc95c"
}, {
  title: "Creative Portfolio",
  category: "Web Development",
  imageUrl: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2070&auto=format&fit=crop",
  mpid: "c33974a6-aa18-402f-8296-be4a4c3a5e34"
}];
export const PortfolioSection = () => {
  return <SortableContainer dndKitId="c0508e6d-00af-4f87-9e0d-180923346ebf" containerType="regular" prevTag="motion.section" initial={{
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
  }} className="w-full relative z-10 bg-gradient-to-b from-transparent to-black/50 py-24" data-magicpath-id="0" data-magicpath-path="PortfolioSection.tsx">
      <SortableContainer dndKitId="b978eb8e-8147-4b3e-a425-dfac15219667" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="1" data-magicpath-path="PortfolioSection.tsx">
        
        <SortableContainer dndKitId="d6bde6ea-1fc5-4152-85c5-d3d227f7024a" containerType="regular" prevTag="div" className="mb-16" data-magicpath-id="2" data-magicpath-path="PortfolioSection.tsx">
          <SortableContainer dndKitId="58a5b730-ceac-4ebb-a963-1b08c8f55867" containerType="regular" prevTag="div" className="flex items-center gap-3 mb-6" data-magicpath-id="3" data-magicpath-path="PortfolioSection.tsx">
            <div className="h-[1px] w-12 bg-orange-500" aria-hidden="true" data-magicpath-id="4" data-magicpath-path="PortfolioSection.tsx" />
            <span className="text-orange-500 text-sm uppercase tracking-widest" data-magicpath-id="5" data-magicpath-path="PortfolioSection.tsx">Selected Work</span>
          </SortableContainer>
          <h2 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6" data-magicpath-id="6" data-magicpath-path="PortfolioSection.tsx">
            Featured <span className="text-neutral-500" data-magicpath-id="7" data-magicpath-path="PortfolioSection.tsx">Projects</span>
          </h2>
          <p className="text-neutral-400 text-lg max-w-2xl" data-magicpath-id="8" data-magicpath-path="PortfolioSection.tsx">
            Explore a curated selection of my recent design work, from web applications to brand experiences.
          </p>
        </SortableContainer>

        <SortableContainer dndKitId="a8564f6c-bb4d-4c9d-a57e-fb1fc59aad42" containerType="collection" prevTag="div" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-magicpath-id="9" data-magicpath-path="PortfolioSection.tsx">
          {projects.map(project => <ProjectCard key={project.title} {...project} data-magicpath-uuid={(project as any)["mpid"] ?? "unsafe"} data-magicpath-id="10" data-magicpath-path="PortfolioSection.tsx" />)}
        </SortableContainer>

        <SortableContainer dndKitId="f7a279e2-b6c4-4661-b17e-d2e57e350738" containerType="regular" prevTag="div" className="flex justify-center mt-16" data-magicpath-id="11" data-magicpath-path="PortfolioSection.tsx">
          <SortableContainer dndKitId="c68ff6bf-05ae-46bd-a1fd-63f7cf417335" containerType="regular" prevTag="button" className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-orange-500/50 text-white px-8 py-4 rounded-full flex items-center gap-3 font-medium transition-all focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" style={{
          display: "none"
        }} data-magicpath-id="12" data-magicpath-path="PortfolioSection.tsx">
            View All Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" data-magicpath-id="13" data-magicpath-path="PortfolioSection.tsx" />
          </SortableContainer>
        </SortableContainer>

      </SortableContainer>
    </SortableContainer>;
};