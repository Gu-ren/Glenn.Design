import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
export const AboutSection = () => {
  return <SortableContainer dndKitId="7189b5a4-e073-44cc-9b58-0f70257ea1c4" containerType="regular" prevTag="motion.section" initial={{
    opacity: 0,
    y: 60
  }} whileInView={{
    opacity: 1,
    y: 0
  }} viewport={{
    once: true,
    amount: 0.3
  }} transition={{
    duration: 0.8
  }} className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="0" data-magicpath-path="AboutSection.tsx">
      <SortableContainer dndKitId="9a68004d-f930-4929-9d5c-0c10723d7bb4" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="1" data-magicpath-path="AboutSection.tsx">
        
        <SortableContainer dndKitId="bf0289a6-2c80-4d6d-95f4-3aaed01aee86" containerType="regular" prevTag="div" className="flex justify-center mb-16" data-magicpath-id="2" data-magicpath-path="AboutSection.tsx">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500" aria-hidden="true" data-magicpath-id="3" data-magicpath-path="AboutSection.tsx">
            <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="currentColor" data-magicpath-id="4" data-magicpath-path="AboutSection.tsx" />
          </svg>
        </SortableContainer>

        <SortableContainer dndKitId="55570dab-ce31-4565-99a9-1f46d900c6ae" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center" data-magicpath-id="5" data-magicpath-path="AboutSection.tsx">
          
          <SortableContainer dndKitId="af28b79f-22e8-4f42-a506-1e0d3f9eb403" containerType="regular" prevTag="div" className="space-y-8" data-magicpath-id="6" data-magicpath-path="AboutSection.tsx">
            
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1]" data-magicpath-id="7" data-magicpath-path="AboutSection.tsx">
              <span className="text-white" data-magicpath-id="8" data-magicpath-path="AboutSection.tsx">ABOUT GLENN</span>
            </h2>

            <SortableContainer dndKitId="0c035bce-6bd4-4ec6-9484-a5703767263e" containerType="regular" prevTag="div" className="space-y-6 text-neutral-300 text-base md:text-lg leading-relaxed" data-magicpath-id="9" data-magicpath-path="AboutSection.tsx">
              <p data-magicpath-id="10" data-magicpath-path="AboutSection.tsx">
                I'm Glenn, a <span className="text-white font-medium" data-magicpath-id="11" data-magicpath-path="AboutSection.tsx">Product Designer</span> dedicated to crafting intuitive, beautifully engineered digital experiences.
              </p>
              <p data-magicpath-id="12" data-magicpath-path="AboutSection.tsx">
                Based in the Philippines, I blend strategy, aesthetics, and usability to design products that don't just look exceptional — they work flawlessly.
              </p>
              <p className="mt-8" data-magicpath-id="13" data-magicpath-path="AboutSection.tsx">
                With a focus on clarity, precision, and meaningful interaction, I create interfaces that feel effortless to use and unforgettable to experience.
              </p>
            </SortableContainer>

            <SortableContainer dndKitId="ac46fc47-221c-4c94-8989-d8a7d79e0eef" containerType="regular" prevTag="button" className="group flex items-center gap-3 text-orange-500 text-lg font-medium mt-8 hover:translate-x-2 transition-transform focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="14" data-magicpath-path="AboutSection.tsx">
              <span data-magicpath-id="15" data-magicpath-path="AboutSection.tsx">About Us</span>
              <SortableContainer dndKitId="3b904f62-2f7d-44c0-b64a-a6dd653babb3" containerType="regular" prevTag="div" className="flex items-center gap-1" data-magicpath-id="16" data-magicpath-path="AboutSection.tsx">
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" data-magicpath-id="17" data-magicpath-path="AboutSection.tsx" />
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform delay-75" aria-hidden="true" data-magicpath-id="18" data-magicpath-path="AboutSection.tsx" />
              </SortableContainer>
            </SortableContainer>
          </SortableContainer>

          <SortableContainer dndKitId="cb00c358-4bfd-4ffa-82eb-15a6246213fb" containerType="regular" prevTag="div" className="relative h-[600px] lg:h-[700px]" data-magicpath-id="19" data-magicpath-path="AboutSection.tsx">
            <SortableContainer dndKitId="a1e96ec2-e8af-4e60-ac72-0e78e6e89900" containerType="regular" prevTag="div" className="relative w-full h-full rounded-3xl overflow-hidden" data-magicpath-id="20" data-magicpath-path="AboutSection.tsx">
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" data-magicpath-id="21" data-magicpath-path="AboutSection.tsx" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1287&auto=format&fit=crop" alt="Glenn - Product Designer" className="w-full h-full object-cover object-center" loading="lazy" data-magicpath-id="22" data-magicpath-path="AboutSection.tsx" />
              <div className="absolute inset-0 rounded-3xl border border-white/10" data-magicpath-id="23" data-magicpath-path="AboutSection.tsx" />
            </SortableContainer>
          </SortableContainer>

        </SortableContainer>

      </SortableContainer>
    </SortableContainer>;
};