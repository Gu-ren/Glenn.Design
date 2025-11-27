import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
export const PortfolioHeader = () => {
  return <SortableContainer dndKitId="4c7f4c87-ff9c-4f92-b3eb-a9dbcfe6945d" containerType="regular" prevTag="motion.header" initial={{
    opacity: 0,
    y: -20
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.6
  }} className="w-full p-8 flex justify-between items-start z-50 relative" data-magicpath-id="0" data-magicpath-path="PortfolioHeader.tsx">
      <SortableContainer dndKitId="8805a3c7-057c-462d-90dd-c070fa41b444" containerType="regular" prevTag="div" className="flex flex-col gap-8" data-magicpath-id="1" data-magicpath-path="PortfolioHeader.tsx">
        <SortableContainer dndKitId="d6c0f94e-08f1-4c89-ae7b-ed3a2456f077" containerType="regular" prevTag="div" className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5" data-magicpath-id="2" data-magicpath-path="PortfolioHeader.tsx">
          <Zap className="w-5 h-5 text-orange-500 fill-orange-500" aria-hidden="true" data-magicpath-id="3" data-magicpath-path="PortfolioHeader.tsx" />
          <span className="font-medium text-sm" data-magicpath-id="4" data-magicpath-path="PortfolioHeader.tsx">Glenn.Design</span>
        </SortableContainer>

        <SortableContainer dndKitId="75583f2a-bdac-48a5-9d27-b70324e8380b" containerType="regular" prevTag="div" className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5" role="status" data-magicpath-id="5" data-magicpath-path="PortfolioHeader.tsx">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true" data-magicpath-id="6" data-magicpath-path="PortfolioHeader.tsx" />
          <span className="text-xs text-neutral-300 uppercase tracking-wide" data-magicpath-id="7" data-magicpath-path="PortfolioHeader.tsx">Available for work</span>
        </SortableContainer>
      </SortableContainer>

      <SortableContainer dndKitId="39375b3c-788a-44a9-b4cf-1743b7fef746" containerType="regular" prevTag="div" className="hidden lg:flex flex-col items-center gap-4 fixed right-8 top-8 z-50" data-magicpath-id="8" data-magicpath-path="PortfolioHeader.tsx">
        <div className="h-24 w-[1px] bg-gradient-to-b from-transparent to-white/20" aria-hidden="true" data-magicpath-id="9" data-magicpath-path="PortfolioHeader.tsx" />
        <a href="tel:+442079460958" className="writing-vertical-rl text-neutral-500 text-xs tracking-widest rotate-180 hover:text-orange-500 transition-colors" style={{
        writingMode: 'vertical-rl'
      }} data-magicpath-id="10" data-magicpath-path="PortfolioHeader.tsx">
          +63 915 132 4807
        </a>
      </SortableContainer>
    </SortableContainer>;
};