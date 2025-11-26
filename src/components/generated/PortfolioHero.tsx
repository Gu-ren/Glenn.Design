import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Menu, Facebook, Linkedin, Instagram, Check, Zap, ExternalLink } from "lucide-react";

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
}) => <SortableContainer dndKitId="f02ef1dd-4399-4155-97a5-d953986ac831" containerType="regular" prevTag="div" className={`
      h-32 border border-white/10 flex items-center justify-center relative group overflow-hidden transition-all duration-300
      ${isActive ? 'border-orange-500/50' : 'hover:border-white/20'}
    `} data-magicpath-id="2" data-magicpath-path="PortfolioHero.tsx">
    {isActive && <div className="absolute inset-0 bg-gradient-to-b from-orange-500/20 to-transparent pointer-events-none" data-magicpath-id="3" data-magicpath-path="PortfolioHero.tsx" />}
    <SortableContainer dndKitId="7e87bd2e-3528-4789-9e68-05fa348385ca" containerType="regular" prevTag="div" className="flex items-center gap-2 z-10" data-magicpath-id="4" data-magicpath-path="PortfolioHero.tsx">
      {isActive && <SortableContainer dndKitId="693ead52-4676-48cc-97da-429ba82b0429" containerType="regular" prevTag="div" className="bg-white text-black p-0.5 rounded-sm" data-magicpath-id="5" data-magicpath-path="PortfolioHero.tsx"><Check className="w-3 h-3" data-magicpath-id="6" data-magicpath-path="PortfolioHero.tsx" /></SortableContainer>}
      <span className={`text-2xl font-bold tracking-tight ${isActive ? 'text-white' : 'text-neutral-500 group-hover:text-neutral-300'}`} data-magicpath-id="7" data-magicpath-path="PortfolioHero.tsx">
        {name}
      </span>
    </SortableContainer>
  </SortableContainer>;
const ProjectCard = ({
  title,
  category,
  imageUrl
}: {
  title: string;
  category: string;
  imageUrl: string;
}) => <SortableContainer dndKitId="fbb1bb0d-db7c-408b-ab29-386c5f45db24" containerType="regular" prevTag="motion.div" whileHover={{
  y: -8
}} className="group relative overflow-hidden cursor-pointer bg-white/5 backdrop-blur-sm border border-white/10 hover:border-orange-500/50 transition-all duration-300" data-magicpath-id="8" data-magicpath-path="PortfolioHero.tsx">
    <SortableContainer dndKitId="6d4967f5-3021-42c2-a125-17052fdc9e81" containerType="regular" prevTag="div" className="aspect-[4/3] overflow-hidden" data-magicpath-id="9" data-magicpath-path="PortfolioHero.tsx">
      <img src={imageUrl} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-magicpath-id="10" data-magicpath-path="PortfolioHero.tsx" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" data-magicpath-id="11" data-magicpath-path="PortfolioHero.tsx" />
    </SortableContainer>
    <SortableContainer dndKitId="8c11887e-7837-48f3-9bbb-0e95766978e7" containerType="regular" prevTag="div" className="absolute bottom-0 left-0 right-0 p-6 z-10" data-magicpath-id="12" data-magicpath-path="PortfolioHero.tsx">
      <SortableContainer dndKitId="c91f6962-f97c-4a44-b56f-43c23eda4e81" containerType="regular" prevTag="div" className="flex items-start justify-between" data-magicpath-id="13" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="e42b3eb0-1f89-4f58-9ebf-7dfb9d8bbcf4" containerType="regular" prevTag="div" data-magicpath-id="14" data-magicpath-path="PortfolioHero.tsx">
          <p className="text-orange-500 text-xs uppercase tracking-wider mb-2" data-magicpath-id="15" data-magicpath-path="PortfolioHero.tsx">{category}</p>
          <h3 className="text-white text-xl font-semibold" data-magicpath-id="16" data-magicpath-path="PortfolioHero.tsx">{title}</h3>
        </SortableContainer>
        <SortableContainer dndKitId="a145a8eb-6bb1-4fa2-8d13-96c4583db09f" containerType="regular" prevTag="div" className="bg-white/10 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" data-magicpath-id="17" data-magicpath-path="PortfolioHero.tsx">
          <ExternalLink className="w-4 h-4 text-white" data-magicpath-id="18" data-magicpath-path="PortfolioHero.tsx" />
        </SortableContainer>
      </SortableContainer>
    </SortableContainer>
  </SortableContainer>;

// @component: PortfolioHero
export const PortfolioHero = () => {
  const [isHovered, setIsHovered] = useState(false);

  // @return
  return <SortableContainer dndKitId="c82f6eb6-665f-43e7-a0f6-d1cd02f287e3" containerType="regular" prevTag="div" className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500 selection:text-white overflow-hidden flex flex-col relative" data-magicpath-id="19" data-magicpath-path="PortfolioHero.tsx">
      
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-red-900/20 blur-[120px] rounded-full pointer-events-none" data-magicpath-id="20" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Header */}
      <SortableContainer dndKitId="ea675b0c-63ee-4601-b345-63dc6e87b52e" containerType="regular" prevTag="header" className="w-full p-8 flex justify-between items-start z-50 relative" data-magicpath-id="21" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="b7a6038b-bb73-4fe4-a301-a41ae7aa2faa" containerType="regular" prevTag="div" className="flex flex-col gap-8" data-magicpath-id="22" data-magicpath-path="PortfolioHero.tsx">
          {/* Logo Pill */}
          <SortableContainer dndKitId="3491f40d-9b75-478f-9f63-9bb36d3f30c4" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: -20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5" data-magicpath-id="23" data-magicpath-path="PortfolioHero.tsx">
            <Zap className="w-5 h-5 text-orange-500 fill-orange-500" data-magicpath-id="24" data-magicpath-path="PortfolioHero.tsx" />
            <span className="font-medium text-sm" data-magicpath-id="25" data-magicpath-path="PortfolioHero.tsx">Glenn.Design</span>
          </SortableContainer>

          {/* Available Badge */}
          <SortableContainer dndKitId="82e4b2fc-ccd6-4f2c-bcee-e010379b5c6f" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          x: -20
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          delay: 0.2,
          duration: 0.6
        }} className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5" data-magicpath-id="26" data-magicpath-path="PortfolioHero.tsx">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" data-magicpath-id="27" data-magicpath-path="PortfolioHero.tsx" />
            <span className="text-xs text-neutral-300 uppercase tracking-wide" data-magicpath-id="28" data-magicpath-path="PortfolioHero.tsx">Available for work</span>
          </SortableContainer>
        </SortableContainer>

        {/* Vertical Phone Number */}
        <SortableContainer dndKitId="8535147a-24ca-43a1-b2a6-8000d019e6c3" containerType="regular" prevTag="div" className="hidden lg:flex flex-col items-center gap-4 fixed right-8 top-8 z-50" data-magicpath-id="29" data-magicpath-path="PortfolioHero.tsx">
           <div className="h-24 w-[1px] bg-gradient-to-b from-transparent to-white/20" data-magicpath-id="30" data-magicpath-path="PortfolioHero.tsx" />
           <span className="writing-vertical-rl text-neutral-500 text-xs tracking-widest rotate-180" style={{
          writingMode: 'vertical-rl'
        }} data-magicpath-id="31" data-magicpath-path="PortfolioHero.tsx">
             +44 20 7946 0958
           </span>
        </SortableContainer>
      </SortableContainer>

      {/* Main Hero Content */}
      <SortableContainer dndKitId="f20c44b5-6130-4b26-a1d6-6f9f17985df4" containerType="regular" prevTag="main" className="flex-1 flex flex-col justify-center relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="32" data-magicpath-path="PortfolioHero.tsx">
        
        <SortableContainer dndKitId="6d5bcb8f-6a6e-4d8f-b9bb-4a1394e5c5ba" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full min-h-[600px]" data-magicpath-id="33" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Left Text */}
          <SortableContainer dndKitId="f953dc1f-855c-40ae-9bad-11a7ca8fa4ca" containerType="regular" prevTag="div" className="lg:col-span-3 order-2 lg:order-1 relative z-20" data-magicpath-id="34" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="809da2b0-fc72-41ec-ba1e-533adfbbb13d" containerType="regular" prevTag="motion.div" initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.4,
            duration: 0.6
          }} data-magicpath-id="35" data-magicpath-path="PortfolioHero.tsx">
              <h1 className="text-2xl lg:text-3xl font-light leading-snug text-neutral-200 max-w-xs" data-magicpath-id="36" data-magicpath-path="PortfolioHero.tsx">
                Product Designer shaping <span className="text-white font-medium" data-magicpath-id="37" data-magicpath-path="PortfolioHero.tsx">digital experiences</span> that users love
              </h1>
            </SortableContainer>
          </SortableContainer>

          {/* Center Image */}
          <SortableContainer dndKitId="7832a6b3-619d-406d-b4b1-d8e4fe5107bf" containerType="regular" prevTag="div" className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center items-center h-[500px] lg:h-[700px]" data-magicpath-id="38" data-magicpath-path="PortfolioHero.tsx">
            {/* The Person Image */}
            <SortableContainer dndKitId="64f764ce-ed0d-43eb-99da-77e9635d47b9" containerType="regular" prevTag="motion.div" initial={{
            opacity: 0,
            scale: 0.95
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            duration: 0.8,
            ease: "easeOut"
          }} className="relative z-10 w-full h-full max-w-md mx-auto" data-magicpath-id="39" data-magicpath-path="PortfolioHero.tsx">
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-20" data-magicpath-id="40" data-magicpath-path="PortfolioHero.tsx" />
              <img src="https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?q=80&w=1364&auto=format&fit=crop" alt="Portrait of Designer" className="w-full h-full object-cover object-top rounded-t-full opacity-90 mask-image-b" style={{
              maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'
            }} data-magicpath-id="41" data-magicpath-path="PortfolioHero.tsx" />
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
          }} className="absolute bottom-20 lg:bottom-1/4 left-1/2 -translate-x-1/2 text-[18vw] lg:text-[12rem] font-bold tracking-tighter text-white leading-none z-20 mix-blend-overlay opacity-90 select-none pointer-events-none" data-magicpath-id="42" data-magicpath-path="PortfolioHero.tsx">
              Glenn
            </motion.h2>
          </SortableContainer>

          {/* Right CTA */}
          <SortableContainer dndKitId="185a6cd7-9b0e-49b8-a34a-4b464d599e34" containerType="regular" prevTag="div" className="lg:col-span-3 order-3 lg:order-3 flex flex-col items-end gap-12 relative z-20" data-magicpath-id="43" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="97724cfa-13cf-4f40-8296-f7f8281f7c04" containerType="regular" prevTag="motion.button" whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} className="group bg-orange-500 hover:bg-orange-400 text-black px-6 py-3 rounded-full flex items-center gap-3 font-medium transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)]" data-magicpath-id="44" data-magicpath-path="PortfolioHero.tsx">
              <SortableContainer dndKitId="17723c11-eccc-4b06-aac1-5252478824a0" containerType="regular" prevTag="div" className="bg-black/10 rounded-full p-1 group-hover:bg-black/20 transition-colors" data-magicpath-id="45" data-magicpath-path="PortfolioHero.tsx">
                <ArrowRight className="w-4 h-4" data-magicpath-id="46" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>
              Let's Collaborate
            </SortableContainer>

            <SortableContainer dndKitId="a53e1683-0c76-4e79-b53e-215d7e6c6397" containerType="regular" prevTag="div" className="flex flex-col gap-4" data-magicpath-id="47" data-magicpath-path="PortfolioHero.tsx">
              <SocialIcon Icon={Facebook} data-magicpath-id="48" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Linkedin} data-magicpath-id="49" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Instagram} data-magicpath-id="50" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>

        {/* Bottom Section */}
        <SortableContainer dndKitId="b41e9f1b-f24e-4df6-8be2-6f6bb5330e86" containerType="regular" prevTag="div" className="w-full pb-12 mt-auto relative z-20" data-magicpath-id="51" data-magicpath-path="PortfolioHero.tsx">
          <motion.p data-magicpath-motion-tag="motion.p" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 0.8
        }} className="text-center text-neutral-500 mb-8 font-light" data-magicpath-id="52" data-magicpath-path="PortfolioHero.tsx">
            Tools I use to craft exceptional digital experiences
          </motion.p>
          
          <SortableContainer dndKitId="b13d6b22-88b7-41e6-be00-e008067e2b06" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 1,
          duration: 0.6
        }} className="grid grid-cols-2 md:grid-cols-4 w-full max-w-5xl mx-auto" data-magicpath-id="53" data-magicpath-path="PortfolioHero.tsx">
            <BrandCard name="FIGMA" data-magicpath-id="54" data-magicpath-path="PortfolioHero.tsx" />
            <BrandCard name="MAGICPATH" data-magicpath-id="55" data-magicpath-path="PortfolioHero.tsx" />
            <BrandCard name="v0" isActive={true} data-magicpath-id="56" data-magicpath-path="PortfolioHero.tsx" />
            <BrandCard name="magicpatterns" data-magicpath-id="57" data-magicpath-path="PortfolioHero.tsx" />
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Introduction Section */}
      <SortableContainer dndKitId="062b8eac-15af-4513-9d54-11b46894eeba" containerType="regular" prevTag="section" className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="58" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="74cdccb7-b221-405a-8fba-65f9a430e274" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="59" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Star Icon */}
          <SortableContainer dndKitId="6ee7687a-c64f-42c9-ae1f-127bfefa227c" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          scale: 0.8,
          rotate: -45
        }} whileInView={{
          opacity: 1,
          scale: 1,
          rotate: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.8,
          ease: "easeOut"
        }} className="flex justify-center mb-12" data-magicpath-id="60" data-magicpath-path="PortfolioHero.tsx">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500" data-magicpath-id="61" data-magicpath-path="PortfolioHero.tsx">
              <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="currentColor" data-magicpath-id="62" data-magicpath-path="PortfolioHero.tsx" />
            </svg>
          </SortableContainer>

          {/* Main Introduction Text */}
          <SortableContainer dndKitId="1a95a21d-ac9e-4d91-8a3f-925608bf3dc9" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="text-center mb-16" data-magicpath-id="63" data-magicpath-path="PortfolioHero.tsx">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light leading-relaxed text-white max-w-5xl mx-auto" style={{
            fontSize: "28px"
          }} data-magicpath-id="64" data-magicpath-path="PortfolioHero.tsx">I’m Glenn — a Product Designer specializing in elegant, intuitive, and performance-driven digital experiences.Currently based in the Philippines, partnering with visionary founders and global teams.<br data-magicpath-id="65" data-magicpath-path="PortfolioHero.tsx" /><br data-magicpath-id="66" data-magicpath-path="PortfolioHero.tsx" />My work blends strategy, aesthetics, and precision to create products that feel effortless to use and impossible to ignore.From early concepts to polished interfaces, I shape digital experiences that elevate brands and move businesses forward.</h2>
          </SortableContainer>

          {/* Traits List */}
          <motion.div data-magicpath-motion-tag="motion.div" initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6,
          delay: 0.4
        }} className="flex flex-wrap justify-center items-center gap-6 md:gap-8" data-magicpath-id="67" data-magicpath-path="PortfolioHero.tsx">
            {['Passionate', 'Problem Solver', 'Trendy', 'Designer'].map((trait, index) => <SortableContainer dndKitId="65c35826-fb68-480c-a032-a79263196730" containerType="regular" prevTag="motion.div" key={trait} initial={{
            opacity: 0,
            x: -20
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5,
            delay: 0.5 + index * 0.1
          }} className="flex items-center gap-3" data-magicpath-id="68" data-magicpath-path="PortfolioHero.tsx">
                <div className="w-2 h-2 bg-neutral-600 rounded-sm" data-magicpath-id="69" data-magicpath-path="PortfolioHero.tsx" />
                <span className="text-neutral-400 text-lg md:text-xl font-light tracking-wide" data-magicpath-id="70" data-magicpath-path="PortfolioHero.tsx">
                  {trait}
                </span>
              </SortableContainer>)}
          </motion.div>

        </SortableContainer>
      </SortableContainer>

      {/* Portfolio Section */}
      <SortableContainer dndKitId="45bea8d1-c71b-45e3-a5e1-c1c3abcc20e6" containerType="regular" prevTag="section" className="w-full relative z-10 bg-gradient-to-b from-transparent to-black/50 py-24" data-magicpath-id="71" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="daa56587-aa06-44b1-bd9e-05e40e26ed6a" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="72" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Section Header */}
          <SortableContainer dndKitId="67702737-3144-4f3e-a8e5-0943a74b2982" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="mb-16" data-magicpath-id="73" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="f06d16c9-22ec-4973-b086-2ddc9a7d3228" containerType="regular" prevTag="div" className="flex items-center gap-3 mb-6" data-magicpath-id="74" data-magicpath-path="PortfolioHero.tsx">
              <div className="h-[1px] w-12 bg-orange-500" data-magicpath-id="75" data-magicpath-path="PortfolioHero.tsx" />
              <span className="text-orange-500 text-sm uppercase tracking-widest" data-magicpath-id="76" data-magicpath-path="PortfolioHero.tsx">Selected Work</span>
            </SortableContainer>
            <h2 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6" data-magicpath-id="77" data-magicpath-path="PortfolioHero.tsx">
              Featured <span className="text-neutral-500" data-magicpath-id="78" data-magicpath-path="PortfolioHero.tsx">Projects</span>
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl" data-magicpath-id="79" data-magicpath-path="PortfolioHero.tsx">
              Explore a curated selection of my recent design work, from web applications to brand experiences.
            </p>
          </SortableContainer>

          {/* Projects Grid */}
          <SortableContainer dndKitId="2cbe1742-4f76-44a5-a461-b1a8cde98f96" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: 40
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-magicpath-id="80" data-magicpath-path="PortfolioHero.tsx">
            <ProjectCard title="E-Commerce Platform" category="Web Design" imageUrl="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" data-magicpath-id="81" data-magicpath-path="PortfolioHero.tsx" />
            <ProjectCard title="Mobile Banking App" category="UI/UX Design" imageUrl="https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2074&auto=format&fit=crop" data-magicpath-id="82" data-magicpath-path="PortfolioHero.tsx" />
            <ProjectCard title="Brand Identity System" category="Branding" imageUrl="https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop" data-magicpath-id="83" data-magicpath-path="PortfolioHero.tsx" />
            <ProjectCard title="SaaS Dashboard" category="Product Design" imageUrl="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" data-magicpath-id="84" data-magicpath-path="PortfolioHero.tsx" />
            <ProjectCard title="Wellness & Fitness App" category="Mobile Design" imageUrl="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" data-magicpath-id="85" data-magicpath-path="PortfolioHero.tsx" />
            <ProjectCard title="Creative Portfolio" category="Web Development" imageUrl="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2070&auto=format&fit=crop" data-magicpath-id="86" data-magicpath-path="PortfolioHero.tsx" />
          </SortableContainer>

          {/* View More Button */}
          <SortableContainer dndKitId="c4a95f7d-dc06-40bd-a4a4-736b4cccca55" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0
        }} whileInView={{
          opacity: 1
        }} viewport={{
          once: true
        }} transition={{
          delay: 0.4
        }} className="flex justify-center mt-16" data-magicpath-id="87" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="49347489-fb80-4a4f-8085-92f87f1d6372" containerType="regular" prevTag="motion.button" whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-orange-500/50 text-white px-8 py-4 rounded-full flex items-center gap-3 font-medium transition-all" data-magicpath-id="88" data-magicpath-path="PortfolioHero.tsx">
              View All Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" data-magicpath-id="89" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* About Section */}
      <SortableContainer dndKitId="15e21aa7-586e-432a-a785-23fccb0fa55b" containerType="regular" prevTag="section" className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="90" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="2cd93a73-506a-49d3-acbf-b4af5badbdee" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="91" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Star Icon */}
          <SortableContainer dndKitId="c6905920-9711-4cf8-bfb8-8812a663438d" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          scale: 0.8,
          rotate: -45
        }} whileInView={{
          opacity: 1,
          scale: 1,
          rotate: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.8,
          ease: "easeOut"
        }} className="flex justify-center mb-16" data-magicpath-id="92" data-magicpath-path="PortfolioHero.tsx">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500" data-magicpath-id="93" data-magicpath-path="PortfolioHero.tsx">
              <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="currentColor" data-magicpath-id="94" data-magicpath-path="PortfolioHero.tsx" />
            </svg>
          </SortableContainer>

          {/* Main Content Grid */}
          <SortableContainer dndKitId="0a8a9702-5ba7-43ed-9b24-b8385fb7eb82" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center" data-magicpath-id="95" data-magicpath-path="PortfolioHero.tsx">
            
            {/* Left Side - Text Content */}
            <SortableContainer dndKitId="66c51160-bd6f-4b49-83c0-5f3d3f3b5d0b" containerType="regular" prevTag="motion.div" initial={{
            opacity: 0,
            x: -40
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }} className="space-y-8" data-magicpath-id="96" data-magicpath-path="PortfolioHero.tsx">
              
              {/* Main Heading */}
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1]" data-magicpath-id="97" data-magicpath-path="PortfolioHero.tsx">
                <span className="text-white" data-magicpath-id="98" data-magicpath-path="PortfolioHero.tsx">ABOUT GLENN</span>
              </h2>

              {/* Description Text */}
              <SortableContainer dndKitId="f5ea2518-5867-47b7-a2ca-81114e298c49" containerType="regular" prevTag="div" className="space-y-6 text-neutral-300 text-base md:text-lg leading-relaxed" data-magicpath-id="99" data-magicpath-path="PortfolioHero.tsx">
                <p data-magicpath-id="100" data-magicpath-path="PortfolioHero.tsx">
                  I'm Glenn, a <span className="text-white font-medium" data-magicpath-id="101" data-magicpath-path="PortfolioHero.tsx">Product Designer</span> dedicated to crafting intuitive, beautifully engineered digital experiences.
                </p>
                <p data-magicpath-id="102" data-magicpath-path="PortfolioHero.tsx">
                  Based in the Philippines, I blend strategy, aesthetics, and usability to design products that don't just look exceptional — they work flawlessly.
                </p>
                <p className="mt-8" data-magicpath-id="103" data-magicpath-path="PortfolioHero.tsx">
                  With a focus on clarity, precision, and meaningful interaction, I create interfaces that feel effortless to use and unforgettable to experience.
                </p>
              </SortableContainer>

              {/* About Us CTA */}
              <SortableContainer dndKitId="1f76f2e5-a7cf-4916-b935-b5c4d729b049" containerType="regular" prevTag="motion.button" whileHover={{
              x: 10
            }} transition={{
              duration: 0.3
            }} className="group flex items-center gap-3 text-orange-500 text-lg font-medium mt-8" data-magicpath-id="104" data-magicpath-path="PortfolioHero.tsx">
                <span data-magicpath-id="105" data-magicpath-path="PortfolioHero.tsx">About Us</span>
                <SortableContainer dndKitId="8654dc7d-f6d0-46d6-9c7b-57835b56bfc3" containerType="regular" prevTag="div" className="flex items-center gap-1" data-magicpath-id="106" data-magicpath-path="PortfolioHero.tsx">
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" data-magicpath-id="107" data-magicpath-path="PortfolioHero.tsx" />
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform delay-75" data-magicpath-id="108" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
              </SortableContainer>
            </SortableContainer>

            {/* Right Side - Profile Image */}
            <SortableContainer dndKitId="b2d802c1-021d-4239-a95a-a79e3c25fb73" containerType="regular" prevTag="motion.div" initial={{
            opacity: 0,
            x: 40
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }} className="relative h-[600px] lg:h-[700px]" data-magicpath-id="109" data-magicpath-path="PortfolioHero.tsx">
              <SortableContainer dndKitId="e0dcd79a-4ad7-40da-9b96-0a2ac69d9f85" containerType="regular" prevTag="div" className="relative w-full h-full rounded-3xl overflow-hidden" data-magicpath-id="110" data-magicpath-path="PortfolioHero.tsx">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" data-magicpath-id="111" data-magicpath-path="PortfolioHero.tsx" />
                
                {/* Profile Image */}
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1287&auto=format&fit=crop" alt="Nina Patel - UI/UX Designer" className="w-full h-full object-cover object-center" data-magicpath-id="112" data-magicpath-path="PortfolioHero.tsx" />

                {/* Subtle Border Glow */}
                <div className="absolute inset-0 rounded-3xl border border-white/10" data-magicpath-id="113" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>
            </SortableContainer>

          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Social Media Marquee Section */}
      <SortableContainer dndKitId="6aa3f774-7214-4b55-aa80-e9a8a674ef1b" containerType="regular" prevTag="section" className="w-full relative z-10 py-24 overflow-hidden border-y border-white/10" data-magicpath-id="114" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="eff9e0c1-f17d-49b0-b40c-dc42c08d921e" containerType="regular" prevTag="div" className="relative" data-magicpath-id="115" data-magicpath-path="PortfolioHero.tsx">
          {/* Marquee Container */}
          <SortableContainer dndKitId="3d211375-66f5-4a22-9dbc-74ee29e576b8" containerType="regular" prevTag="div" className="flex" data-magicpath-id="116" data-magicpath-path="PortfolioHero.tsx">
            {/* First Marquee Track */}
            <SortableContainer dndKitId="20c92578-7234-4942-a888-ac538804acb2" containerType="regular" prevTag="motion.div" initial={{
            x: 0
          }} animate={{
            x: "-100%"
          }} transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }} className="flex items-center gap-24 pr-24 shrink-0" data-magicpath-id="117" data-magicpath-path="PortfolioHero.tsx">
              {/* Facebook */}
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer" data-magicpath-id="118" data-magicpath-path="PortfolioHero.tsx">
                <SortableContainer dndKitId="8db5e767-38ae-4911-b721-45473b16b967" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="119" data-magicpath-path="PortfolioHero.tsx">
                  <Facebook className="w-8 h-8 text-black fill-black" data-magicpath-id="120" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
                <span className="text-6xl font-bold text-neutral-600 tracking-tight" data-magicpath-id="121" data-magicpath-path="PortfolioHero.tsx">Facebook</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="122" data-magicpath-path="PortfolioHero.tsx" />
              
              {/* LinkedIn */}
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer" data-magicpath-id="123" data-magicpath-path="PortfolioHero.tsx">
                <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="124" data-magicpath-path="PortfolioHero.tsx">LinkedIn</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="125" data-magicpath-path="PortfolioHero.tsx" />
              
              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer" data-magicpath-id="126" data-magicpath-path="PortfolioHero.tsx">
                <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="127" data-magicpath-path="PortfolioHero.tsx">Instagram</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="128" data-magicpath-path="PortfolioHero.tsx" />
              
              {/* Facebook (repeat) */}
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer" data-magicpath-id="129" data-magicpath-path="PortfolioHero.tsx">
                <SortableContainer dndKitId="719b5d35-b50a-41dc-acab-e219bbd274be" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="130" data-magicpath-path="PortfolioHero.tsx">
                  <Facebook className="w-8 h-8 text-black fill-black" data-magicpath-id="131" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
                <span className="text-6xl font-bold text-neutral-600 tracking-tight" data-magicpath-id="132" data-magicpath-path="PortfolioHero.tsx">Facebook</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="133" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>

            {/* Second Marquee Track (duplicate for seamless loop) */}
            <SortableContainer dndKitId="717a4c07-cb88-445f-84bb-9bf4f5552e42" containerType="regular" prevTag="motion.div" initial={{
            x: 0
          }} animate={{
            x: "-100%"
          }} transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }} className="flex items-center gap-24 pr-24 shrink-0" data-magicpath-id="134" data-magicpath-path="PortfolioHero.tsx">
              {/* Facebook */}
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer" data-magicpath-id="135" data-magicpath-path="PortfolioHero.tsx">
                <SortableContainer dndKitId="3778639b-965a-4f36-af26-66be0cc55763" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="136" data-magicpath-path="PortfolioHero.tsx">
                  <Facebook className="w-8 h-8 text-black fill-black" data-magicpath-id="137" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
                <span className="text-6xl font-bold text-neutral-600 tracking-tight" data-magicpath-id="138" data-magicpath-path="PortfolioHero.tsx">Facebook</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="139" data-magicpath-path="PortfolioHero.tsx" />
              
              {/* LinkedIn */}
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer" data-magicpath-id="140" data-magicpath-path="PortfolioHero.tsx">
                <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="141" data-magicpath-path="PortfolioHero.tsx">LinkedIn</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="142" data-magicpath-path="PortfolioHero.tsx" />
              
              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer" data-magicpath-id="143" data-magicpath-path="PortfolioHero.tsx">
                <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="144" data-magicpath-path="PortfolioHero.tsx">Instagram</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="145" data-magicpath-path="PortfolioHero.tsx" />
              
              {/* Facebook (repeat) */}
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer" data-magicpath-id="146" data-magicpath-path="PortfolioHero.tsx">
                <SortableContainer dndKitId="55f4b4f3-5433-42b6-8a6d-2c47bdf6650c" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="147" data-magicpath-path="PortfolioHero.tsx">
                  <Facebook className="w-8 h-8 text-black fill-black" data-magicpath-id="148" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
                <span className="text-6xl font-bold text-neutral-600 tracking-tight" data-magicpath-id="149" data-magicpath-path="PortfolioHero.tsx">Facebook</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="150" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Decorative vertical lines */}
      <SortableContainer dndKitId="d6289791-77f2-4ea6-b6ab-75001f549b53" containerType="regular" prevTag="div" className="absolute inset-0 pointer-events-none flex justify-center w-full max-w-[1400px] mx-auto opacity-10" data-magicpath-id="151" data-magicpath-path="PortfolioHero.tsx">
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-1/4" data-magicpath-id="152" data-magicpath-path="PortfolioHero.tsx" />
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-3/4" data-magicpath-id="153" data-magicpath-path="PortfolioHero.tsx" />
      </SortableContainer>

    </SortableContainer>;
};