import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
interface Project {
  title: string;
  category: string;
  imageUrl: string;
  mpid?: string;
}
const projects: Project[] = [{
  title: "E-Commerce Platform",
  category: "Web Design",
  imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
  mpid: "45977cfb-a456-4497-9ddf-41483c24511b"
}, {
  title: "Mobile Banking App",
  category: "UI/UX Design",
  imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2074&auto=format&fit=crop",
  mpid: "7e3f683c-18b9-4a84-9c12-ddfbb210a220"
}, {
  title: "Brand Identity System",
  category: "Branding",
  imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
  mpid: "22bae77e-eafc-405f-a3aa-9f27992c4137"
}, {
  title: "SaaS Dashboard",
  category: "Product Design",
  imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
  mpid: "697c10d0-a0a1-499f-ac57-1a909b73be44"
}, {
  title: "Wellness & Fitness App",
  category: "Mobile Design",
  imageUrl: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
  mpid: "9f77e91b-2e1d-4052-a139-592cd9bdb60b"
}, {
  title: "Creative Portfolio",
  category: "Web Development",
  imageUrl: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2070&auto=format&fit=crop",
  mpid: "3ae486b7-20d1-4252-8b15-1a29886ab905"
}];
export const PortfolioSection = () => {
  return <SortableContainer dndKitId="e3de2414-c1ab-4f85-84c6-71713f2f2005" containerType="regular" prevTag="motion.section" initial={{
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
      <SortableContainer dndKitId="0225606f-afbf-4fa3-9f98-03222b0bbc25" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="1" data-magicpath-path="PortfolioSection.tsx">
        
        <SortableContainer dndKitId="0ad698fb-8f38-4e59-a18b-3b47619037d1" containerType="regular" prevTag="div" className="mb-16" data-magicpath-id="2" data-magicpath-path="PortfolioSection.tsx">
          <SortableContainer dndKitId="42b48798-be8f-4ad2-89b9-ac3a13972370" containerType="regular" prevTag="div" className="flex items-center gap-3 mb-6" data-magicpath-id="3" data-magicpath-path="PortfolioSection.tsx">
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

        <SortableContainer dndKitId="60ee7bc8-7fa4-4fd0-9f50-392490cbd500" containerType="collection" prevTag="div" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-magicpath-id="9" data-magicpath-path="PortfolioSection.tsx">
          {projects.map(project => <ProjectCard key={project.title} {...project} data-magicpath-uuid={(project as any)["mpid"] ?? "unsafe"} data-magicpath-id="10" data-magicpath-path="PortfolioSection.tsx" />)}
        </SortableContainer>

        <SortableContainer dndKitId="1a376e91-851d-4f75-b589-2951f98d2525" containerType="regular" prevTag="div" className="flex justify-center mt-16" data-magicpath-id="11" data-magicpath-path="PortfolioSection.tsx">
          <SortableContainer dndKitId="6c2e67b8-a50b-402b-9a65-30f1c976a6d0" containerType="regular" prevTag="button" className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-orange-500/50 text-white px-8 py-4 rounded-full flex items-center gap-3 font-medium transition-all focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" style={{
          display: "none"
        }} data-magicpath-id="12" data-magicpath-path="PortfolioSection.tsx">
            View All Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" data-magicpath-id="13" data-magicpath-path="PortfolioSection.tsx" />
          </SortableContainer>
        </SortableContainer>

      </SortableContainer>
    </SortableContainer>;
};