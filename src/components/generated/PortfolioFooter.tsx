import React from "react";
import { motion } from "framer-motion";
import { Zap, Facebook, Linkedin, Instagram } from "lucide-react";
export const PortfolioFooter = () => {
  return <motion.footer initial={{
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
  }} className="w-full relative z-10 border-t border-white/10 py-12 px-6 lg:px-12 bg-black/50">
      <div className="w-full max-w-[1400px] mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="flex items-center gap-3">
            <Zap className="w-5 h-5 text-orange-500 fill-orange-500" aria-hidden="true" />
            <span className="text-white font-medium text-lg">Glenn.Design</span>
          </div>

          <div className="text-neutral-500 text-sm">
            © 2025 Glenn. All rights reserved.
          </div>

          <nav className="flex items-center gap-4" aria-label="Footer social links">
            <a href="https://www.facebook.com/glenn.zaballero.2025" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 rounded p-1" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/glenn-zaballero/" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 rounded p-1" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/zaballero_glenn/" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 rounded p-1" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
          </nav>

        </div>

      </div>
    </motion.footer>;
};