import React from "react";
import { motion } from "framer-motion";
const traits = ['Passionate', 'Problem Solver', 'Trendy', 'Designer'];
export const IntroductionSection = () => {
  return <motion.section initial={{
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
  }} className="w-full relative z-10 py-32 px-6 lg:px-12">
      <div className="w-full max-w-[1400px] mx-auto">
        
        <div className="flex justify-center mb-12">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500" aria-hidden="true">
            <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="currentColor" />
          </svg>
        </div>

        <div className="text-center mb-16">
          <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-neutral-300 max-w-5xl mx-auto">
            I'm Glenn — a Product Designer specializing in elegant, intuitive, and performance-driven digital experiences.
            Currently based in the Philippines, partnering with visionary founders and global teams.
          </p>
          <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-neutral-300 max-w-5xl mx-auto mt-8">
            My work blends strategy, aesthetics, and precision to create products that feel effortless to use and impossible to ignore.
            From early concepts to polished interfaces, I shape digital experiences that elevate brands and move businesses forward.
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
          {traits.map(trait => <div key={trait} className="flex items-center gap-3">
              <div className="w-2 h-2 bg-neutral-600 rounded-sm" aria-hidden="true" />
              <span className="text-neutral-400 text-lg md:text-xl font-light tracking-wide">
                {trait}
              </span>
            </div>)}
        </div>

      </div>
    </motion.section>;
};