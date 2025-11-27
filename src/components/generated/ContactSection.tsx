import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
export const ContactSection = () => {
  return <SortableContainer dndKitId="1e9a414e-6047-40f8-b09e-f864ef819c12" containerType="regular" prevTag="motion.section" initial={{
    opacity: 0,
    scale: 0.95
  }} whileInView={{
    opacity: 1,
    scale: 1
  }} viewport={{
    once: true,
    amount: 0.3
  }} transition={{
    duration: 0.8
  }} id="contact-section" className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="0" data-magicpath-path="ContactSection.tsx">
      <SortableContainer dndKitId="af364de4-f26e-42a7-94a6-8008f3b7a440" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="1" data-magicpath-path="ContactSection.tsx">
        
        <SortableContainer dndKitId="19f3919a-c0f9-43e2-94c3-f13f3530293f" containerType="regular" prevTag="div" className="relative rounded-[40px] border-2 border-orange-500/50 bg-gradient-to-br from-neutral-900/50 to-black/50 backdrop-blur-sm p-16 md:p-24 overflow-hidden" data-magicpath-id="2" data-magicpath-path="ContactSection.tsx">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/10 blur-[150px] rounded-full pointer-events-none" data-magicpath-id="3" data-magicpath-path="ContactSection.tsx" />
          
          <SortableContainer dndKitId="64040528-4f47-4eac-95e5-24eab4de994b" containerType="regular" prevTag="div" className="relative z-10 text-center space-y-8" data-magicpath-id="4" data-magicpath-path="ContactSection.tsx">
            
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight" data-magicpath-id="5" data-magicpath-path="ContactSection.tsx">
              Let's work together!
            </h2>

            <SortableContainer dndKitId="03d21d32-2383-437d-9caf-ea1b277c2ae6" containerType="regular" prevTag="div" className="mt-12" data-magicpath-id="6" data-magicpath-path="ContactSection.tsx">
              <a href="mailto:zaballeroglenn052901@gmail.com" className="inline-flex items-center gap-3 px-8 py-4 bg-orange-500 hover:bg-orange-400 text-white rounded-full text-xl md:text-2xl font-medium transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-black" data-magicpath-id="7" data-magicpath-path="ContactSection.tsx">
                zaballeroglenn052901@gmail.com
                <ArrowRight className="w-5 h-5" aria-hidden="true" data-magicpath-id="8" data-magicpath-path="ContactSection.tsx" />
              </a>
            </SortableContainer>

            <div className="w-full max-w-md mx-auto h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent mt-12" data-magicpath-id="9" data-magicpath-path="ContactSection.tsx" />

          </SortableContainer>
        </SortableContainer>

      </SortableContainer>
    </SortableContainer>;
};