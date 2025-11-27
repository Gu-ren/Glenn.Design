import React from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
export const PortfolioHeader = () => {
  return <motion.header initial={{
    opacity: 0,
    y: -20
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.6
  }} className="w-full p-8 flex justify-between items-start z-50 relative">
      <div className="flex flex-col gap-8">
        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5">
          <Zap className="w-5 h-5 text-orange-500 fill-orange-500" aria-hidden="true" />
          <span className="font-medium text-sm">Glenn.Design</span>
        </div>

        <div className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5" role="status">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true" />
          <span className="text-xs text-neutral-300 uppercase tracking-wide">Available for work</span>
        </div>
      </div>

      <div className="hidden lg:flex flex-col items-center gap-4 fixed right-8 top-8 z-50">
        <div className="h-24 w-[1px] bg-gradient-to-b from-transparent to-white/20" aria-hidden="true" />
        <a href="tel:+442079460958" className="writing-vertical-rl text-neutral-500 text-xs tracking-widest rotate-180 hover:text-orange-500 transition-colors" style={{
        writingMode: 'vertical-rl'
      }}>
          +63 915 132 4807
        </a>
      </div>
    </motion.header>;
};