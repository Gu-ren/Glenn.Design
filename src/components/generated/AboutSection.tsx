import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
export const AboutSection = () => {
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
        
        <div className="flex justify-center mb-16">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500" aria-hidden="true">
            <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="currentColor" />
          </svg>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8">
            
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1]">
              <span className="text-white">ABOUT GLENN</span>
            </h2>

            <div className="space-y-6 text-neutral-300 text-base md:text-lg leading-relaxed">
              <p>
                I'm Glenn, a <span className="text-white font-medium">Product Designer</span> dedicated to crafting intuitive, beautifully engineered digital experiences.
              </p>
              <p>
                Based in the Philippines, I blend strategy, aesthetics, and usability to design products that don't just look exceptional — they work flawlessly.
              </p>
              <p className="mt-8">
                With a focus on clarity, precision, and meaningful interaction, I create interfaces that feel effortless to use and unforgettable to experience.
              </p>
            </div>

            <button className="group flex items-center gap-3 text-orange-500 text-lg font-medium mt-8 hover:translate-x-2 transition-transform focus:outline-none focus:ring-2 focus:ring-orange-500 rounded">
              <span>About Us</span>
              <div className="flex items-center gap-1">
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform delay-75" aria-hidden="true" />
              </div>
            </button>
          </div>

          <div className="relative h-[600px] lg:h-[700px]">
            <div className="relative w-full h-full rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1287&auto=format&fit=crop" alt="Glenn - Product Designer" className="w-full h-full object-cover object-center" loading="lazy" />
              <div className="absolute inset-0 rounded-3xl border border-white/10" />
            </div>
          </div>

        </div>

      </div>
    </motion.section>;
};