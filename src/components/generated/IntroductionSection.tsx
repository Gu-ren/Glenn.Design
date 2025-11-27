import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React from "react";
import { motion } from "framer-motion";
const traits = ['Passionate', 'Problem Solver', 'Trendy', 'Designer'];
export const IntroductionSection = () => {
  return <SortableContainer dndKitId="c6c6ffbb-4010-4b39-b5c2-8136bafcb151" containerType="regular" prevTag="motion.section" initial={{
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
  }} className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="0" data-magicpath-path="IntroductionSection.tsx">
      <SortableContainer dndKitId="a963f080-aa30-45da-80e4-fffe08391e9f" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="1" data-magicpath-path="IntroductionSection.tsx">
        
        <SortableContainer dndKitId="16fa3b96-b9e1-4ed8-b1f8-5389327643d2" containerType="regular" prevTag="div" className="flex justify-center mb-12" data-magicpath-id="2" data-magicpath-path="IntroductionSection.tsx">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500" aria-hidden="true" data-magicpath-id="3" data-magicpath-path="IntroductionSection.tsx">
            <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="currentColor" data-magicpath-id="4" data-magicpath-path="IntroductionSection.tsx" />
          </svg>
        </SortableContainer>

        <SortableContainer dndKitId="744bf60e-fea6-408e-9af8-45fd3dde5c0f" containerType="regular" prevTag="div" className="text-center mb-16" data-magicpath-id="5" data-magicpath-path="IntroductionSection.tsx">
          <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-neutral-300 max-w-5xl mx-auto" data-magicpath-id="6" data-magicpath-path="IntroductionSection.tsx">
            I'm Glenn — a Product Designer specializing in elegant, intuitive, and performance-driven digital experiences.
            Currently based in the Philippines, partnering with visionary founders and global teams.
          </p>
          <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-neutral-300 max-w-5xl mx-auto mt-8" data-magicpath-id="7" data-magicpath-path="IntroductionSection.tsx">
            My work blends strategy, aesthetics, and precision to create products that feel effortless to use and impossible to ignore.
            From early concepts to polished interfaces, I shape digital experiences that elevate brands and move businesses forward.
          </p>
        </SortableContainer>

        <SortableContainer dndKitId="2aa3d661-f6e8-4a18-8e3c-83de409beb1a" containerType="collection" prevTag="div" className="flex flex-wrap justify-center items-center gap-6 md:gap-8" data-magicpath-id="8" data-magicpath-path="IntroductionSection.tsx">
          {traits.map(trait => <div key={trait} className="flex items-center gap-3" data-magicpath-uuid={(trait as any)["mpid"] ?? "unsafe"} data-magicpath-id="9" data-magicpath-path="IntroductionSection.tsx">
              <div className="w-2 h-2 bg-neutral-600 rounded-sm" aria-hidden="true" data-magicpath-uuid={(trait as any)["mpid"] ?? "unsafe"} data-magicpath-id="10" data-magicpath-path="IntroductionSection.tsx" />
              <span className="text-neutral-400 text-lg md:text-xl font-light tracking-wide" data-magicpath-uuid={(trait as any)["mpid"] ?? "unsafe"} data-magicpath-id="11" data-magicpath-path="IntroductionSection.tsx">
                {trait}
              </span>
            </div>)}
        </SortableContainer>

      </SortableContainer>
    </SortableContainer>;
};