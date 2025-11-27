import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
export const ContactSection = () => {
  return <motion.section initial={{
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
  }} id="contact-section" className="w-full relative z-10 py-32 px-6 lg:px-12">
      <div className="w-full max-w-[1400px] mx-auto">
        
        <div className="relative rounded-[40px] border-2 border-orange-500/50 bg-gradient-to-br from-neutral-900/50 to-black/50 backdrop-blur-sm p-16 md:p-24 overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/10 blur-[150px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 text-center space-y-8">
            
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight">
              Let's work together!
            </h2>

            <div className="mt-12">
              <a href="mailto:zaballeroglenn052901@gmail.com" className="inline-flex items-center gap-3 px-8 py-4 bg-orange-500 hover:bg-orange-400 text-white rounded-full text-xl md:text-2xl font-medium transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-black">
                zaballeroglenn052901@gmail.com
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>

            <div className="w-full max-w-md mx-auto h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent mt-12" />

          </div>
        </div>

      </div>
    </motion.section>;
};