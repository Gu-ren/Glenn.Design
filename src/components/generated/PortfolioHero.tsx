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
}) => <SortableContainer dndKitId="55a3ea5f-bd22-4f8f-802e-56a07048e714" containerType="regular" prevTag="div" className={`
      h-32 border border-white/10 flex items-center justify-center relative group overflow-hidden transition-all duration-300
      ${isActive ? 'border-orange-500/50' : 'hover:border-white/20'}
    `} data-magicpath-id="2" data-magicpath-path="PortfolioHero.tsx">
    {isActive && <div className="absolute inset-0 bg-gradient-to-b from-orange-500/20 to-transparent pointer-events-none" data-magicpath-id="3" data-magicpath-path="PortfolioHero.tsx" />}
    <SortableContainer dndKitId="c44f3468-724e-4882-ae93-7d3635c11365" containerType="regular" prevTag="div" className="flex items-center gap-2 z-10" data-magicpath-id="4" data-magicpath-path="PortfolioHero.tsx">
      {isActive && <SortableContainer dndKitId="02f2864a-1730-4d5c-8700-06703ff2dc87" containerType="regular" prevTag="div" className="bg-white text-black p-0.5 rounded-sm" data-magicpath-id="5" data-magicpath-path="PortfolioHero.tsx"><Check className="w-3 h-3" data-magicpath-id="6" data-magicpath-path="PortfolioHero.tsx" /></SortableContainer>}
      <span className={`text-2xl font-bold tracking-tight ${isActive ? 'text-white' : 'text-neutral-500 group-hover:text-neutral-300'}`} data-magicpath-id="7" data-magicpath-path="PortfolioHero.tsx">
        {name}
      </span>
    </SortableContainer>
  </SortableContainer>;

// @component: PortfolioHero
export const PortfolioHero = () => {
  const [isHovered, setIsHovered] = useState(false);

  // @return
  return <SortableContainer dndKitId="31ca6fcb-4764-47ac-b371-6180f86cf6c5" containerType="regular" prevTag="div" className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500 selection:text-white overflow-hidden flex flex-col relative" data-magicpath-id="8" data-magicpath-path="PortfolioHero.tsx">
      
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-red-900/20 blur-[120px] rounded-full pointer-events-none" data-magicpath-id="9" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Header */}
      <SortableContainer dndKitId="b5196aef-325b-462a-99f2-c0a65ed92bc1" containerType="regular" prevTag="header" className="w-full p-8 flex justify-between items-start z-50 relative" data-magicpath-id="10" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="a4e6c91b-3d70-4391-87df-f4e7a5b5c614" containerType="regular" prevTag="div" className="flex flex-col gap-8" data-magicpath-id="11" data-magicpath-path="PortfolioHero.tsx">
          {/* Logo Pill */}
          <SortableContainer dndKitId="270d92ba-5138-419e-956f-63f79e68c5b4" containerType="regular" prevTag="motion.div" initial={{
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
            <SortableContainer dndKitId="c0314e42-d4d9-4749-b005-aba0e745a51e" containerType="regular" prevTag="button" className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors" data-magicpath-id="15" data-magicpath-path="PortfolioHero.tsx">
              <Menu className="w-4 h-4" data-magicpath-id="16" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>

          {/* Available Badge */}
          <SortableContainer dndKitId="1641ce84-720a-4f42-9884-fea6f5ea4a8e" containerType="regular" prevTag="motion.div" initial={{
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
        <SortableContainer dndKitId="133336d0-4021-4d53-83b7-2ff68e9d94f5" containerType="regular" prevTag="div" className="hidden lg:flex flex-col items-center gap-4 fixed right-8 top-8 z-50" data-magicpath-id="20" data-magicpath-path="PortfolioHero.tsx">
           <div className="h-24 w-[1px] bg-gradient-to-b from-transparent to-white/20" data-magicpath-id="21" data-magicpath-path="PortfolioHero.tsx" />
           <span className="writing-vertical-rl text-neutral-500 text-xs tracking-widest rotate-180" style={{
          writingMode: 'vertical-rl'
        }} data-magicpath-id="22" data-magicpath-path="PortfolioHero.tsx">
             +44 20 7946 0958
           </span>
        </SortableContainer>
      </SortableContainer>

      {/* Main Hero Content */}
      <SortableContainer dndKitId="bfd4d7fc-775e-4f71-a7fd-40784fe1989a" containerType="regular" prevTag="main" className="flex-1 flex flex-col justify-center relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="23" data-magicpath-path="PortfolioHero.tsx">
        
        <SortableContainer dndKitId="c165a4b1-d924-44f9-aed3-1968fb84cd80" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full min-h-[600px]" data-magicpath-id="24" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Left Text */}
          <SortableContainer dndKitId="4363fac7-acbd-4599-81a1-3af8348b9e4a" containerType="regular" prevTag="div" className="lg:col-span-3 order-2 lg:order-1 relative z-20" data-magicpath-id="25" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="0cfa8d83-119e-44f8-ae1a-48d41bf6bc25" containerType="regular" prevTag="motion.div" initial={{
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
                London-based UI/UX Designer crafting <span className="text-white font-medium" data-magicpath-id="28" data-magicpath-path="PortfolioHero.tsx">purposeful experiences</span>
              </h1>
            </SortableContainer>
          </SortableContainer>

          {/* Center Image */}
          <SortableContainer dndKitId="c988aec9-0947-46e5-9d38-0bd706f5c815" containerType="regular" prevTag="div" className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center items-center h-[500px] lg:h-[700px]" data-magicpath-id="29" data-magicpath-path="PortfolioHero.tsx">
            {/* The Person Image */}
            <SortableContainer dndKitId="9ee73356-92d8-460a-8eda-0d02998c832f" containerType="regular" prevTag="motion.div" initial={{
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
              Deneiel
            </motion.h2>
          </SortableContainer>

          {/* Right CTA */}
          <SortableContainer dndKitId="6fa675d4-0e46-4600-ab2d-83e3a10a4045" containerType="regular" prevTag="div" className="lg:col-span-3 order-3 lg:order-3 flex flex-col items-end gap-12 relative z-20" data-magicpath-id="34" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="5802c7a5-c5ee-4ccb-ae95-b2931c4fcf06" containerType="regular" prevTag="motion.button" whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} className="group bg-orange-500 hover:bg-orange-400 text-black px-6 py-3 rounded-full flex items-center gap-3 font-medium transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)]" data-magicpath-id="35" data-magicpath-path="PortfolioHero.tsx">
              <SortableContainer dndKitId="21fd8948-8ef5-4506-960f-06e0559a957f" containerType="regular" prevTag="div" className="bg-black/10 rounded-full p-1 group-hover:bg-black/20 transition-colors" data-magicpath-id="36" data-magicpath-path="PortfolioHero.tsx">
                <ArrowRight className="w-4 h-4" data-magicpath-id="37" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>
              Let's Collaborate
            </SortableContainer>

            <SortableContainer dndKitId="87da67b4-98bf-4166-8f23-f953a5dd54a3" containerType="regular" prevTag="div" className="flex flex-col gap-4" data-magicpath-id="38" data-magicpath-path="PortfolioHero.tsx">
              <SocialIcon Icon={Facebook} data-magicpath-id="39" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Linkedin} data-magicpath-id="40" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Instagram} data-magicpath-id="41" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>

        {/* Bottom Section */}
        <SortableContainer dndKitId="d2526083-6cad-450b-95d8-47a992c5960a" containerType="regular" prevTag="div" className="w-full pb-12 mt-auto relative z-20" data-magicpath-id="42" data-magicpath-path="PortfolioHero.tsx">
          <motion.p data-magicpath-motion-tag="motion.p" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 0.8
        }} className="text-center text-neutral-500 mb-8 font-light" data-magicpath-id="43" data-magicpath-path="PortfolioHero.tsx">
            Trusted by brands across the globe
          </motion.p>
          
          <SortableContainer dndKitId="0ead3b05-fb34-4dc3-9f8d-0df73717833e" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 1,
          duration: 0.6
        }} className="grid grid-cols-2 md:grid-cols-4 w-full max-w-5xl mx-auto" data-magicpath-id="44" data-magicpath-path="PortfolioHero.tsx">
            <BrandCard name="Cairo" data-magicpath-id="45" data-magicpath-path="PortfolioHero.tsx" />
            <BrandCard name="Manila." data-magicpath-id="46" data-magicpath-path="PortfolioHero.tsx" />
            <BrandCard name="Basel" isActive={true} data-magicpath-id="47" data-magicpath-path="PortfolioHero.tsx" />
            <BrandCard name="oslo." data-magicpath-id="48" data-magicpath-path="PortfolioHero.tsx" />
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Decorative vertical lines */}
      <SortableContainer dndKitId="e075c300-68d3-46d8-8b47-b5b04231cb09" containerType="regular" prevTag="div" className="absolute inset-0 pointer-events-none flex justify-center w-full max-w-[1400px] mx-auto opacity-10" data-magicpath-id="49" data-magicpath-path="PortfolioHero.tsx">
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-1/4" data-magicpath-id="50" data-magicpath-path="PortfolioHero.tsx" />
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-3/4" data-magicpath-id="51" data-magicpath-path="PortfolioHero.tsx" />
      </SortableContainer>

    </SortableContainer>;
};