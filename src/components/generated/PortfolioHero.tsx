import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Menu, Facebook, Linkedin, Instagram, Check, Zap } from "lucide-react";

// Helper components for the design
const SocialIcon = ({
  Icon
}: {
  Icon: React.ElementType;
}) => <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors backdrop-blur-sm" data-magicpath-id="0" data-magicpath-path="PortfolioHero.tsx">
    <Icon className="w-4 h-4 text-white" data-magicpath-id="1" data-magicpath-path="PortfolioHero.tsx" />
  </a>;
const BrandCard = ({
  name,
  isActive = false
}: {
  name: string;
  isActive?: boolean;
}) => <SortableContainer dndKitId="f6dab40b-9cc7-425d-97f1-241b5a7dc035" containerType="regular" prevTag="div" className={`
      h-32 border border-white/10 flex items-center justify-center relative group overflow-hidden transition-all duration-300
      ${isActive ? 'border-orange-500/50' : 'hover:border-white/20'}
    `} data-magicpath-id="2" data-magicpath-path="PortfolioHero.tsx">
    {isActive && <div className="absolute inset-0 bg-gradient-to-b from-orange-500/20 to-transparent pointer-events-none" data-magicpath-id="3" data-magicpath-path="PortfolioHero.tsx" />}
    <SortableContainer dndKitId="8a464b17-8f1d-44f1-873c-9ff3d5e73ffd" containerType="regular" prevTag="div" className="flex items-center gap-2 z-10" data-magicpath-id="4" data-magicpath-path="PortfolioHero.tsx">
      {isActive && <SortableContainer dndKitId="4d61474b-bcd5-4b21-8761-66c3b089d6f9" containerType="regular" prevTag="div" className="bg-white text-black p-0.5 rounded-sm" data-magicpath-id="5" data-magicpath-path="PortfolioHero.tsx"><Check className="w-3 h-3" data-magicpath-id="6" data-magicpath-path="PortfolioHero.tsx" /></SortableContainer>}
      <span className={`text-2xl font-bold tracking-tight ${isActive ? 'text-white' : 'text-neutral-500 group-hover:text-neutral-300'}`} data-magicpath-id="7" data-magicpath-path="PortfolioHero.tsx">
        {name}
      </span>
    </SortableContainer>
  </SortableContainer>;

// @component: PortfolioHero
export const PortfolioHero = () => {
  const [isHovered, setIsHovered] = useState(false);

  // @return
  return <SortableContainer dndKitId="081d1be5-44ac-4226-adfd-e699653a6d63" containerType="regular" prevTag="div" className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500 selection:text-white overflow-hidden flex flex-col relative" data-magicpath-id="8" data-magicpath-path="PortfolioHero.tsx">
      
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-red-900/20 blur-[120px] rounded-full pointer-events-none" data-magicpath-id="9" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Header */}
      <SortableContainer dndKitId="324955cb-a168-4640-982e-cf27572bae35" containerType="regular" prevTag="header" className="w-full p-8 flex justify-between items-start z-50 relative" data-magicpath-id="10" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="ccfb14a4-5825-474b-ab96-b53181067161" containerType="regular" prevTag="div" className="flex flex-col gap-8" data-magicpath-id="11" data-magicpath-path="PortfolioHero.tsx">
          {/* Logo Pill */}
          <SortableContainer dndKitId="36a6edb6-b42a-4eaa-b193-9f882872d78f" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: -20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} className="flex items-center gap-3 bg-white/10 backdrop-blur-md pl-4 pr-2 py-2 rounded-full w-fit border border-white/5" data-magicpath-id="12" data-magicpath-path="PortfolioHero.tsx">
            <Zap className="w-5 h-5 text-orange-500 fill-orange-500" data-magicpath-id="13" data-magicpath-path="PortfolioHero.tsx" />
            <span className="font-medium text-sm mr-4" data-magicpath-id="14" data-magicpath-path="PortfolioHero.tsx">Logo Ipsum</span>
            <SortableContainer dndKitId="2e76470f-1b37-4069-92c1-60e17305276a" containerType="regular" prevTag="button" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors" data-magicpath-id="15" data-magicpath-path="PortfolioHero.tsx">
              <Menu className="w-4 h-4" data-magicpath-id="16" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>

          {/* Available Badge */}
          <SortableContainer dndKitId="1ff8609d-2c88-4d0b-987d-88f1f42d09fd" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          x: -20
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          delay: 0.2,
          duration: 0.6
        }} className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5" data-magicpath-id="17" data-magicpath-path="PortfolioHero.tsx">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" data-magicpath-id="18" data-magicpath-path="PortfolioHero.tsx" />
            <span className="text-xs text-neutral-300 uppercase tracking-wide" data-magicpath-id="19" data-magicpath-path="PortfolioHero.tsx">Available for work</span>
          </SortableContainer>
        </SortableContainer>

        {/* Vertical Phone Number */}
        <SortableContainer dndKitId="0ced165b-3fa3-4aac-89dd-c90448388370" containerType="regular" prevTag="div" className="hidden lg:flex flex-col items-center gap-4 fixed right-8 top-8 z-50" data-magicpath-id="20" data-magicpath-path="PortfolioHero.tsx">
           <div className="h-24 w-[1px] bg-gradient-to-b from-transparent to-white/20" data-magicpath-id="21" data-magicpath-path="PortfolioHero.tsx" />
           <span className="writing-vertical-rl text-neutral-500 text-xs tracking-widest rotate-180" style={{
          writingMode: 'vertical-rl'
        }} data-magicpath-id="22" data-magicpath-path="PortfolioHero.tsx">
             +44 20 7946 0958
           </span>
        </SortableContainer>
      </SortableContainer>

      {/* Main Hero Content */}
      <SortableContainer dndKitId="cfabdea2-91fa-4597-ae2b-10b6e28e3175" containerType="regular" prevTag="main" className="flex-1 flex flex-col justify-center relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="23" data-magicpath-path="PortfolioHero.tsx">
        
        <SortableContainer dndKitId="c16f4b77-a780-439e-9d5a-a743e6560e09" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full min-h-[600px]" data-magicpath-id="24" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Left Text */}
          <SortableContainer dndKitId="e9c0ec68-5c31-48a6-82a6-a69dcaa1c114" containerType="regular" prevTag="div" className="lg:col-span-3 order-2 lg:order-1 relative z-20" data-magicpath-id="25" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="3ac02005-2a8f-4922-8cdb-e6da29d85d5d" containerType="regular" prevTag="motion.div" initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.4,
            duration: 0.6
          }} data-magicpath-id="26" data-magicpath-path="PortfolioHero.tsx">
              <h1 className="text-2xl lg:text-3xl font-light leading-snug text-neutral-200 max-w-xs" data-magicpath-id="27" data-magicpath-path="PortfolioHero.tsx">
                Product Designer shaping <span className="text-white font-medium" data-magicpath-id="28" data-magicpath-path="PortfolioHero.tsx">digital experiences</span> that users love
              </h1>
            </SortableContainer>
          </SortableContainer>

          {/* Center Image */}
          <SortableContainer dndKitId="02a7bf9f-f615-4641-833a-7e9892f8c11d" containerType="regular" prevTag="div" className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center items-center h-[500px] lg:h-[700px]" data-magicpath-id="29" data-magicpath-path="PortfolioHero.tsx">
            {/* The Person Image */}
            <SortableContainer dndKitId="c65a4472-4bcd-4a23-8bb4-65289cbd9a26" containerType="regular" prevTag="motion.div" initial={{
            opacity: 0,
            scale: 0.95
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            duration: 0.8,
            ease: "easeOut"
          }} className="relative z-10 w-full h-full max-w-md mx-auto" data-magicpath-id="30" data-magicpath-path="PortfolioHero.tsx">
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-20" data-magicpath-id="31" data-magicpath-path="PortfolioHero.tsx" />
              <img src="https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?q=80&w=1364&auto=format&fit=crop" alt="Portrait of Designer" className="w-full h-full object-cover object-top rounded-t-full opacity-90 mask-image-b" style={{
              maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'
            }} data-magicpath-id="32" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>

            {/* Giant Name Text Behind/In Front */}
            <motion.h2 data-magicpath-motion-tag="motion.h2" initial={{
            opacity: 0,
            y: 40
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.3,
            duration: 0.8
          }} className="absolute bottom-20 lg:bottom-1/4 left-1/2 -translate-x-1/2 text-[18vw] lg:text-[12rem] font-bold tracking-tighter text-white leading-none z-20 mix-blend-overlay opacity-90 select-none pointer-events-none" data-magicpath-id="33" data-magicpath-path="PortfolioHero.tsx">
              Glenn
            </motion.h2>
          </SortableContainer>

          {/* Right CTA */}
          <SortableContainer dndKitId="a3fc55d3-f443-4ff9-ad08-60a5b612820a" containerType="regular" prevTag="div" className="lg:col-span-3 order-3 lg:order-3 flex flex-col items-end gap-12 relative z-20" data-magicpath-id="34" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="7ac3361f-4486-49cc-81d2-35334f100036" containerType="regular" prevTag="motion.button" whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} className="group bg-orange-500 hover:bg-orange-400 text-black px-6 py-3 rounded-full flex items-center gap-3 font-medium transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)]" data-magicpath-id="35" data-magicpath-path="PortfolioHero.tsx">
              <SortableContainer dndKitId="8598cbd2-1ed2-4fd2-bbc7-6b54bf57c89d" containerType="regular" prevTag="div" className="bg-black/10 rounded-full p-1 group-hover:bg-black/20 transition-colors" data-magicpath-id="36" data-magicpath-path="PortfolioHero.tsx">
                <ArrowRight className="w-4 h-4" data-magicpath-id="37" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>
              Let's Collaborate
            </SortableContainer>

            <SortableContainer dndKitId="0834d759-4544-4f4d-8816-c5d8a24e267f" containerType="regular" prevTag="div" className="flex flex-col gap-4" data-magicpath-id="38" data-magicpath-path="PortfolioHero.tsx">
              <SocialIcon Icon={Facebook} data-magicpath-id="39" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Linkedin} data-magicpath-id="40" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Instagram} data-magicpath-id="41" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>

        {/* Bottom Section */}
        <SortableContainer dndKitId="37050080-96d1-40ce-8290-75d7f0bed619" containerType="regular" prevTag="div" className="w-full pb-12 mt-auto relative z-20" data-magicpath-id="42" data-magicpath-path="PortfolioHero.tsx">
          <motion.p data-magicpath-motion-tag="motion.p" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 0.8
        }} className="text-center text-neutral-500 mb-8 font-light" data-magicpath-id="43" data-magicpath-path="PortfolioHero.tsx">
            Tools I use to craft exceptional digital experiences
          </motion.p>
          
          <SortableContainer dndKitId="bda2eafa-ae80-4720-a05d-b9f0f4172404" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 1,
          duration: 0.6
        }} className="grid grid-cols-2 md:grid-cols-4 w-full max-w-5xl mx-auto" data-magicpath-id="44" data-magicpath-path="PortfolioHero.tsx">
            <BrandCard name="FIGMA" data-magicpath-id="45" data-magicpath-path="PortfolioHero.tsx" />
            <BrandCard name="MAGICPATH" data-magicpath-id="46" data-magicpath-path="PortfolioHero.tsx" />
            <BrandCard name="v0" isActive={true} data-magicpath-id="47" data-magicpath-path="PortfolioHero.tsx" />
            <BrandCard name="magicpatterns" data-magicpath-id="48" data-magicpath-path="PortfolioHero.tsx" />
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Decorative vertical lines */}
      <SortableContainer dndKitId="96350c61-7c21-4e33-915e-f06e1c3d4234" containerType="regular" prevTag="div" className="absolute inset-0 pointer-events-none flex justify-center w-full max-w-[1400px] mx-auto opacity-10" data-magicpath-id="49" data-magicpath-path="PortfolioHero.tsx">
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-1/4" data-magicpath-id="50" data-magicpath-path="PortfolioHero.tsx" />
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-3/4" data-magicpath-id="51" data-magicpath-path="PortfolioHero.tsx" />
      </SortableContainer>

    </SortableContainer>;
};