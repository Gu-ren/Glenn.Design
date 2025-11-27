import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React from "react";
import { motion } from "framer-motion";
import { Zap, Facebook, Linkedin, Instagram } from "lucide-react";
export const PortfolioFooter = () => {
  return <SortableContainer dndKitId="974a09eb-f022-4143-a349-c39f363b7b64" containerType="regular" prevTag="motion.footer" initial={{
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
      <SortableContainer dndKitId="6f87e86a-32a7-49bf-9d68-1797a3f9bc04" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="1" data-magicpath-path="PortfolioFooter.tsx">
        
        <SortableContainer dndKitId="9c2bc948-015f-488a-83dd-b57b3dcfdce3" containerType="regular" prevTag="div" className="flex flex-col md:flex-row justify-between items-center gap-8" data-magicpath-id="2" data-magicpath-path="PortfolioFooter.tsx">
          
          <SortableContainer dndKitId="60d02147-2515-479d-bc63-c70f84847b52" containerType="regular" prevTag="div" className="flex items-center gap-3" data-magicpath-id="3" data-magicpath-path="PortfolioFooter.tsx">
            <Zap className="w-5 h-5 text-orange-500 fill-orange-500" aria-hidden="true" data-magicpath-id="4" data-magicpath-path="PortfolioFooter.tsx" />
            <span className="text-white font-medium text-lg" data-magicpath-id="5" data-magicpath-path="PortfolioFooter.tsx">Glenn.Design</span>
          </SortableContainer>

          <div className="text-neutral-500 text-sm" data-magicpath-id="6" data-magicpath-path="PortfolioFooter.tsx">
            © 2025 Glenn. All rights reserved.
          </div>

          <SortableContainer dndKitId="6c557dc3-211c-4476-8f96-0f08e138d3f8" containerType="regular" prevTag="nav" className="flex items-center gap-4" aria-label="Footer social links" data-magicpath-id="7" data-magicpath-path="PortfolioFooter.tsx">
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