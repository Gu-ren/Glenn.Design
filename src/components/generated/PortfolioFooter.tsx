import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React from "react";
import { motion } from "framer-motion";
import { Zap, Facebook, Linkedin, Instagram } from "lucide-react";
export const PortfolioFooter = () => {
  return <SortableContainer dndKitId="ee72b4b7-5824-4488-b6e8-993db1ee32b0" containerType="regular" prevTag="motion.footer" initial={{
    opacity: 0,
    y: 30
  }} whileInView={{
    opacity: 1,
    y: 0
  }} viewport={{
    once: true,
    amount: 0.5
  }} transition={{
    duration: 0.6
  }} className="w-full relative z-10 border-t border-white/10 py-12 px-6 lg:px-12 bg-black/50" data-magicpath-id="0" data-magicpath-path="PortfolioFooter.tsx">
      <SortableContainer dndKitId="d5ac6a90-e968-4914-9a73-c9b993a3526c" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="1" data-magicpath-path="PortfolioFooter.tsx">
        
        <SortableContainer dndKitId="c479c7bd-465d-44a4-b9dd-4b41587a203d" containerType="regular" prevTag="div" className="flex flex-col md:flex-row justify-between items-center gap-8" data-magicpath-id="2" data-magicpath-path="PortfolioFooter.tsx">
          
          <SortableContainer dndKitId="da780f0d-e781-4d6a-aca6-23b29ec684a2" containerType="regular" prevTag="div" className="flex items-center gap-3" data-magicpath-id="3" data-magicpath-path="PortfolioFooter.tsx">
            <Zap className="w-5 h-5 text-orange-500 fill-orange-500" aria-hidden="true" data-magicpath-id="4" data-magicpath-path="PortfolioFooter.tsx" />
            <span className="text-white font-medium text-lg" data-magicpath-id="5" data-magicpath-path="PortfolioFooter.tsx">Glenn.Design</span>
          </SortableContainer>

          <div className="text-neutral-500 text-sm" data-magicpath-id="6" data-magicpath-path="PortfolioFooter.tsx">
            © 2025 Glenn. All rights reserved.
          </div>

          <SortableContainer dndKitId="475482c6-7737-455b-83f5-ee1a988b1efe" containerType="regular" prevTag="nav" className="flex items-center gap-4" aria-label="Footer social links" data-magicpath-id="7" data-magicpath-path="PortfolioFooter.tsx">
            <a href="https://www.facebook.com/glenn.zaballero.2025" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 rounded p-1" aria-label="Facebook" data-magicpath-id="8" data-magicpath-path="PortfolioFooter.tsx">
              <Facebook className="w-5 h-5" data-magicpath-id="9" data-magicpath-path="PortfolioFooter.tsx" />
            </a>
            <a href="https://www.linkedin.com/in/glenn-zaballero/" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 rounded p-1" aria-label="LinkedIn" data-magicpath-id="10" data-magicpath-path="PortfolioFooter.tsx">
              <Linkedin className="w-5 h-5" data-magicpath-id="11" data-magicpath-path="PortfolioFooter.tsx" />
            </a>
            <a href="https://www.instagram.com/zaballero_glenn/" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 rounded p-1" aria-label="Instagram" data-magicpath-id="12" data-magicpath-path="PortfolioFooter.tsx">
              <Instagram className="w-5 h-5" data-magicpath-id="13" data-magicpath-path="PortfolioFooter.tsx" />
            </a>
          </SortableContainer>

        </SortableContainer>

      </SortableContainer>
    </SortableContainer>;
};