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
}) => <SortableContainer dndKitId="6ba85da5-19ac-4d18-8735-3e5d729353d6" containerType="regular" prevTag="div" className={`
      h-32 border border-white/10 flex items-center justify-center relative group overflow-hidden transition-all duration-300
      ${isActive ? 'border-orange-500/50' : 'hover:border-white/20'}
    `} data-magicpath-id="2" data-magicpath-path="PortfolioHero.tsx">
    {isActive && <div className="absolute inset-0 bg-gradient-to-b from-orange-500/20 to-transparent pointer-events-none" data-magicpath-id="3" data-magicpath-path="PortfolioHero.tsx" />}
    <SortableContainer dndKitId="2010292f-f619-45ad-8da9-99547826fe3c" containerType="regular" prevTag="div" className="flex items-center gap-2 z-10" data-magicpath-id="4" data-magicpath-path="PortfolioHero.tsx">
      {isActive && <SortableContainer dndKitId="0f584871-7dbb-4c1f-a268-b3046916e76a" containerType="regular" prevTag="div" className="bg-white text-black p-0.5 rounded-sm" data-magicpath-id="5" data-magicpath-path="PortfolioHero.tsx"><Check className="w-3 h-3" data-magicpath-id="6" data-magicpath-path="PortfolioHero.tsx" /></SortableContainer>}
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
}) => <SortableContainer dndKitId="cca667bd-1015-4242-a7ac-3cfefa4c9415" containerType="regular" prevTag="motion.div" whileHover={{
  y: -8
}} className="group relative overflow-hidden cursor-pointer bg-white/5 backdrop-blur-sm border border-white/10 hover:border-orange-500/50 transition-all duration-300" data-magicpath-id="8" data-magicpath-path="PortfolioHero.tsx">
    <SortableContainer dndKitId="c2cfc0d5-377e-4d08-b5ff-7030b63ce027" containerType="regular" prevTag="div" className="aspect-[4/3] overflow-hidden" data-magicpath-id="9" data-magicpath-path="PortfolioHero.tsx">
      <img src={imageUrl} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-magicpath-id="10" data-magicpath-path="PortfolioHero.tsx" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" data-magicpath-id="11" data-magicpath-path="PortfolioHero.tsx" />
    </SortableContainer>
    <SortableContainer dndKitId="db4da78c-8e3c-4893-aaee-6f6c11985ad7" containerType="regular" prevTag="div" className="absolute bottom-0 left-0 right-0 p-6 z-10" data-magicpath-id="12" data-magicpath-path="PortfolioHero.tsx">
      <SortableContainer dndKitId="d7db5d62-52ac-4549-9a64-ffe1a75bf4d2" containerType="regular" prevTag="div" className="flex items-start justify-between" data-magicpath-id="13" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="93e73a13-e948-48c1-959a-0a897dae5d8a" containerType="regular" prevTag="div" data-magicpath-id="14" data-magicpath-path="PortfolioHero.tsx">
          <p className="text-orange-500 text-xs uppercase tracking-wider mb-2" data-magicpath-id="15" data-magicpath-path="PortfolioHero.tsx">{category}</p>
          <h3 className="text-white text-xl font-semibold" data-magicpath-id="16" data-magicpath-path="PortfolioHero.tsx">{title}</h3>
        </SortableContainer>
        <SortableContainer dndKitId="20a1165a-1a58-4016-9bac-be75c24efaf4" containerType="regular" prevTag="div" className="bg-white/10 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" data-magicpath-id="17" data-magicpath-path="PortfolioHero.tsx">
          <ExternalLink className="w-4 h-4 text-white" data-magicpath-id="18" data-magicpath-path="PortfolioHero.tsx" />
        </SortableContainer>
      </SortableContainer>
    </SortableContainer>
  </SortableContainer>;

// @component: PortfolioHero
export const PortfolioHero = () => {
  const [isHovered, setIsHovered] = useState(false);

  // @return
  return <SortableContainer dndKitId="dd27d877-dca8-4e4e-8360-ec49bb27a34a" containerType="regular" prevTag="div" className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500 selection:text-white overflow-hidden flex flex-col relative" data-magicpath-id="19" data-magicpath-path="PortfolioHero.tsx">
      
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-red-900/20 blur-[120px] rounded-full pointer-events-none" data-magicpath-id="20" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Header */}
      <SortableContainer dndKitId="e43c0e79-85b9-427d-9963-8d8b5f2f6268" containerType="regular" prevTag="header" className="w-full p-8 flex justify-between items-start z-50 relative" data-magicpath-id="21" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="a865eacc-95a2-4c83-a426-c50a3c590e32" containerType="regular" prevTag="div" className="flex flex-col gap-8" data-magicpath-id="22" data-magicpath-path="PortfolioHero.tsx">
          {/* Logo Pill */}
          <SortableContainer dndKitId="aa7a99a0-4d63-4338-a35f-bd08f4350870" containerType="regular" prevTag="motion.div" initial={{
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
          <SortableContainer dndKitId="faa06c85-5b12-4282-8c62-762038077c01" containerType="regular" prevTag="motion.div" initial={{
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
        <SortableContainer dndKitId="7ba7d9dd-d436-465d-96fe-d97ffa00282c" containerType="regular" prevTag="div" className="hidden lg:flex flex-col items-center gap-4 fixed right-8 top-8 z-50" data-magicpath-id="29" data-magicpath-path="PortfolioHero.tsx">
           <div className="h-24 w-[1px] bg-gradient-to-b from-transparent to-white/20" data-magicpath-id="30" data-magicpath-path="PortfolioHero.tsx" />
           <span className="writing-vertical-rl text-neutral-500 text-xs tracking-widest rotate-180" style={{
          writingMode: 'vertical-rl'
        }} data-magicpath-id="31" data-magicpath-path="PortfolioHero.tsx">
             +44 20 7946 0958
           </span>
        </SortableContainer>
      </SortableContainer>

      {/* Main Hero Content */}
      <SortableContainer dndKitId="4cb2524c-2dde-405a-83ca-5c20afa41191" containerType="regular" prevTag="main" className="flex-1 flex flex-col justify-center relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="32" data-magicpath-path="PortfolioHero.tsx">
        
        <SortableContainer dndKitId="15250e0c-086c-4f6d-aca1-71f5256ee99b" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full min-h-[600px]" data-magicpath-id="33" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Left Text */}
          <SortableContainer dndKitId="7f521d7a-9513-4a28-a2b2-c2a1ec387c60" containerType="regular" prevTag="div" className="lg:col-span-3 order-2 lg:order-1 relative z-20" data-magicpath-id="34" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="486fc9a9-a6c9-4dc1-9e2e-fb9610c7cb6c" containerType="regular" prevTag="motion.div" initial={{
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
          <SortableContainer dndKitId="093a6516-24c1-4229-a7d4-7952030d57cc" containerType="regular" prevTag="div" className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center items-center h-[500px] lg:h-[700px]" data-magicpath-id="38" data-magicpath-path="PortfolioHero.tsx">
            {/* The Person Image */}
            <SortableContainer dndKitId="471cb05c-cfb3-4999-9d3f-1318370efeb6" containerType="regular" prevTag="motion.div" initial={{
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
          <SortableContainer dndKitId="6b8a8dd4-f92c-4ce4-9290-8d375a9ae72e" containerType="regular" prevTag="div" className="lg:col-span-3 order-3 lg:order-3 flex flex-col items-end gap-12 relative z-20" data-magicpath-id="43" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="2525cbca-3734-49bc-a897-0b6d3e780ffe" containerType="regular" prevTag="motion.button" whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} className="group bg-orange-500 hover:bg-orange-400 text-black px-6 py-3 rounded-full flex items-center gap-3 font-medium transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)]" style={{
            color: "#ffffff"
          }} data-magicpath-id="44" data-magicpath-path="PortfolioHero.tsx">
              <SortableContainer dndKitId="1e6b84ba-51f5-4b95-8473-6fdf01b6a97a" containerType="regular" prevTag="div" className="bg-black/10 rounded-full p-1 group-hover:bg-black/20 transition-colors" data-magicpath-id="45" data-magicpath-path="PortfolioHero.tsx">
                <ArrowRight className="w-4 h-4" data-magicpath-id="46" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>
              Let's Collaborate
            </SortableContainer>

            <SortableContainer dndKitId="a4a94b7f-9e1b-49bf-b79c-ef658db4250f" containerType="regular" prevTag="div" className="flex flex-col gap-4" data-magicpath-id="47" data-magicpath-path="PortfolioHero.tsx">
              <SocialIcon Icon={Facebook} data-magicpath-id="48" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Linkedin} data-magicpath-id="49" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Instagram} data-magicpath-id="50" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>

        {/* Bottom Section */}
        <SortableContainer dndKitId="8af4982b-2801-437e-8347-d26821cdf2e5" containerType="regular" prevTag="div" className="w-full pb-12 mt-auto relative z-20" data-magicpath-id="51" data-magicpath-path="PortfolioHero.tsx">
          <motion.p data-magicpath-motion-tag="motion.p" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 0.8
        }} className="text-center text-neutral-500 mb-8 font-light" data-magicpath-id="52" data-magicpath-path="PortfolioHero.tsx">
            Tools I use to craft exceptional digital experiences
          </motion.p>
          
          <SortableContainer dndKitId="56234b4d-14a3-4ed7-b4e7-515de4f562f0" containerType="regular" prevTag="motion.div" initial={{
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
      <SortableContainer dndKitId="cb5ec612-225f-4c30-9f97-13742d905322" containerType="regular" prevTag="section" className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="58" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="4d15b8d3-7c50-445c-8c2e-f658720842c6" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="59" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Star Icon */}
          <SortableContainer dndKitId="9174ce55-8d6c-42f8-a516-9ded147507cf" containerType="regular" prevTag="motion.div" initial={{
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
          <SortableContainer dndKitId="c85de527-f32e-4cd1-9ba4-a3c0c28251b0" containerType="regular" prevTag="motion.div" initial={{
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
            {['Passionate', 'Problem Solver', 'Trendy', 'Designer'].map((trait, index) => <SortableContainer dndKitId="79b2a2a6-3e4b-4e31-9858-eb5b4eba74b4" containerType="regular" prevTag="motion.div" key={trait} initial={{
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
      <SortableContainer dndKitId="c312bf16-c2b4-430a-af18-0ccb8071e485" containerType="regular" prevTag="section" className="w-full relative z-10 bg-gradient-to-b from-transparent to-black/50 py-24" data-magicpath-id="71" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="420b9f72-6386-410f-999e-3ec4866b98d2" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="72" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Section Header */}
          <SortableContainer dndKitId="479e7e65-6072-46ac-b826-2a832466b113" containerType="regular" prevTag="motion.div" initial={{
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
            <SortableContainer dndKitId="8cfe6ebe-e097-4b5a-a075-4779602c98ec" containerType="regular" prevTag="div" className="flex items-center gap-3 mb-6" data-magicpath-id="74" data-magicpath-path="PortfolioHero.tsx">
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
          <SortableContainer dndKitId="505a9b46-6c93-4200-9d34-c8cbfc662764" containerType="regular" prevTag="motion.div" initial={{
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
          <SortableContainer dndKitId="7430cb8e-2420-41e4-864f-072e196b31bd" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0
        }} whileInView={{
          opacity: 1
        }} viewport={{
          once: true
        }} transition={{
          delay: 0.4
        }} className="flex justify-center mt-16" data-magicpath-id="87" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="4686731b-453d-4204-a428-58e8b484ab40" containerType="regular" prevTag="motion.button" whileHover={{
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
      <SortableContainer dndKitId="d6ac41f9-be54-49a0-a0cf-6024e526abeb" containerType="regular" prevTag="section" className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="90" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="fd4c29fd-4f9d-4cf6-a77d-f8565156b5a2" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="91" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Star Icon */}
          <SortableContainer dndKitId="04243b14-79af-4b85-ba5a-324f51f25616" containerType="regular" prevTag="motion.div" initial={{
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
          <SortableContainer dndKitId="8140d977-cac7-4309-87eb-13864aa48ca5" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center" data-magicpath-id="95" data-magicpath-path="PortfolioHero.tsx">
            
            {/* Left Side - Text Content */}
            <SortableContainer dndKitId="a35d413a-2993-4725-aa92-b19dd4b5a254" containerType="regular" prevTag="motion.div" initial={{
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
              <SortableContainer dndKitId="eb764991-3179-4cba-955b-5c1651283b15" containerType="regular" prevTag="div" className="space-y-6 text-neutral-300 text-base md:text-lg leading-relaxed" data-magicpath-id="99" data-magicpath-path="PortfolioHero.tsx">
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
              <SortableContainer dndKitId="b6810434-e26c-4c76-8139-5057e68dfb1d" containerType="regular" prevTag="motion.button" whileHover={{
              x: 10
            }} transition={{
              duration: 0.3
            }} className="group flex items-center gap-3 text-orange-500 text-lg font-medium mt-8" data-magicpath-id="104" data-magicpath-path="PortfolioHero.tsx">
                <span data-magicpath-id="105" data-magicpath-path="PortfolioHero.tsx">About Us</span>
                <SortableContainer dndKitId="ed47031e-4096-4f0d-a34d-701188843d52" containerType="regular" prevTag="div" className="flex items-center gap-1" data-magicpath-id="106" data-magicpath-path="PortfolioHero.tsx">
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" data-magicpath-id="107" data-magicpath-path="PortfolioHero.tsx" />
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform delay-75" data-magicpath-id="108" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
              </SortableContainer>
            </SortableContainer>

            {/* Right Side - Profile Image */}
            <SortableContainer dndKitId="bd3a9e65-899a-451b-a7a3-7805d75bb037" containerType="regular" prevTag="motion.div" initial={{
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
              <SortableContainer dndKitId="51ad27d3-1b95-47e0-bd9a-c15d485c5d43" containerType="regular" prevTag="div" className="relative w-full h-full rounded-3xl overflow-hidden" data-magicpath-id="110" data-magicpath-path="PortfolioHero.tsx">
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
      <SortableContainer dndKitId="2bfad989-f69f-4e53-aef5-10d5ae453282" containerType="regular" prevTag="section" className="w-full relative z-10 py-24 overflow-hidden border-y border-white/10" data-magicpath-id="114" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="f294ca51-7989-4724-b47a-b7ec16798280" containerType="regular" prevTag="div" className="relative" data-magicpath-id="115" data-magicpath-path="PortfolioHero.tsx">
          {/* Marquee Container */}
          <SortableContainer dndKitId="a5c69829-35e3-4493-b70d-ed8c60620aeb" containerType="regular" prevTag="div" className="flex" data-magicpath-id="116" data-magicpath-path="PortfolioHero.tsx">
            {/* First Marquee Track */}
            <SortableContainer dndKitId="e80dddb8-08a8-478b-9db6-19b0d9dc4a93" containerType="regular" prevTag="motion.div" initial={{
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
                <SortableContainer dndKitId="1ba55911-5b5b-43f5-8476-7da5bcfc4d2e" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="119" data-magicpath-path="PortfolioHero.tsx">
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
                <SortableContainer dndKitId="46b54c5f-0326-4939-832f-9341ba8d9561" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="130" data-magicpath-path="PortfolioHero.tsx">
                  <Facebook className="w-8 h-8 text-black fill-black" data-magicpath-id="131" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
                <span className="text-6xl font-bold text-neutral-600 tracking-tight" data-magicpath-id="132" data-magicpath-path="PortfolioHero.tsx">Facebook</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="133" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>

            {/* Second Marquee Track (duplicate for seamless loop) */}
            <SortableContainer dndKitId="c674b863-f0ff-495c-a4de-b8b1f5369e52" containerType="regular" prevTag="motion.div" initial={{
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
                <SortableContainer dndKitId="db25770c-eb35-472e-8b06-b386294614fb" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="136" data-magicpath-path="PortfolioHero.tsx">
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
                <SortableContainer dndKitId="fdebac00-090c-4a67-8634-8cd1a55275c6" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="147" data-magicpath-path="PortfolioHero.tsx">
                  <Facebook className="w-8 h-8 text-black fill-black" data-magicpath-id="148" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
                <span className="text-6xl font-bold text-neutral-600 tracking-tight" data-magicpath-id="149" data-magicpath-path="PortfolioHero.tsx">Facebook</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="150" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Contact Section */}
      <SortableContainer dndKitId="dd7d86e6-3bcb-4172-8ca3-397bdf6a0ef9" containerType="regular" prevTag="section" className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="151" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="e054404d-22aa-42e5-9266-d5d430e26181" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="152" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="f44f59ab-5572-4c26-9dc2-dd6f38a39faa" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: 40
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.8
        }} className="relative rounded-[40px] border-2 border-orange-500/50 bg-gradient-to-br from-neutral-900/50 to-black/50 backdrop-blur-sm p-16 md:p-24 overflow-hidden" data-magicpath-id="153" data-magicpath-path="PortfolioHero.tsx">
            {/* Background Gradient Effect */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/10 blur-[150px] rounded-full pointer-events-none" data-magicpath-id="154" data-magicpath-path="PortfolioHero.tsx" />
            
            {/* Content */}
            <SortableContainer dndKitId="660cbbd6-5230-4994-8487-abda3545acda" containerType="regular" prevTag="div" className="relative z-10 text-center space-y-8" data-magicpath-id="155" data-magicpath-path="PortfolioHero.tsx">
              
              {/* Main Heading */}
              <motion.h2 data-magicpath-motion-tag="motion.h2" initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6,
              delay: 0.2
            }} className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight" data-magicpath-id="156" data-magicpath-path="PortfolioHero.tsx">
                Let's work together!
              </motion.h2>

              {/* Email Display */}
              <SortableContainer dndKitId="bc08cc67-636a-4a02-ac2f-bdf35144c35c" containerType="regular" prevTag="motion.div" initial={{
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
            }} className="inline-flex items-center gap-3 mt-12" data-magicpath-id="157" data-magicpath-path="PortfolioHero.tsx">
                <a href="mailto:zaballeroglenn052901@gmail.com" className="text-2xl md:text-3xl lg:text-4xl text-neutral-300 hover:text-orange-500 transition-colors duration-300 font-light tracking-wide" data-magicpath-id="158" data-magicpath-path="PortfolioHero.tsx">
                  zaballeroglenn052901@gmail.com
                </a>
              </SortableContainer>

              {/* Optional decorative line */}
              <motion.div data-magicpath-motion-tag="motion.div" initial={{
              scaleX: 0
            }} whileInView={{
              scaleX: 1
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.8,
              delay: 0.6
            }} className="w-full max-w-md mx-auto h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent mt-12" data-magicpath-id="159" data-magicpath-path="PortfolioHero.tsx" />

            </SortableContainer>
          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Footer */}
      <SortableContainer dndKitId="bf33244d-d1f5-4bbd-a394-b04d7e03e549" containerType="regular" prevTag="footer" className="w-full relative z-10 border-t border-white/10 py-12 px-6 lg:px-12 bg-black/50" data-magicpath-id="160" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="15872f73-5872-4d25-9d0a-c4b059ec7e99" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="161" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="9d29489d-52fc-4457-9570-40f02dfa57a8" containerType="regular" prevTag="div" className="flex flex-col md:flex-row justify-between items-center gap-8" data-magicpath-id="162" data-magicpath-path="PortfolioHero.tsx">
            
            {/* Left - Logo/Name */}
            <SortableContainer dndKitId="f8633c07-1f88-44b5-903d-79efae49f77d" containerType="regular" prevTag="div" className="flex items-center gap-3" data-magicpath-id="163" data-magicpath-path="PortfolioHero.tsx">
              <Zap className="w-5 h-5 text-orange-500 fill-orange-500" data-magicpath-id="164" data-magicpath-path="PortfolioHero.tsx" />
              <span className="text-white font-medium text-lg" data-magicpath-id="165" data-magicpath-path="PortfolioHero.tsx">Glenn.Design</span>
            </SortableContainer>

            {/* Center - Copyright */}
            <div className="text-neutral-500 text-sm" data-magicpath-id="166" data-magicpath-path="PortfolioHero.tsx">
              © 2025 Glenn. All rights reserved.
            </div>

            {/* Right - Social Links */}
            <SortableContainer dndKitId="cc3b5c13-2545-451d-8d02-976ae9b308d0" containerType="regular" prevTag="div" className="flex items-center gap-4" data-magicpath-id="167" data-magicpath-path="PortfolioHero.tsx">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors" data-magicpath-id="168" data-magicpath-path="PortfolioHero.tsx">
                <Facebook className="w-5 h-5" data-magicpath-id="169" data-magicpath-path="PortfolioHero.tsx" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors" data-magicpath-id="170" data-magicpath-path="PortfolioHero.tsx">
                <Linkedin className="w-5 h-5" data-magicpath-id="171" data-magicpath-path="PortfolioHero.tsx" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors" data-magicpath-id="172" data-magicpath-path="PortfolioHero.tsx">
                <Instagram className="w-5 h-5" data-magicpath-id="173" data-magicpath-path="PortfolioHero.tsx" />
              </a>
            </SortableContainer>

          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Decorative vertical lines */}
      <SortableContainer dndKitId="4e3cfc90-a3eb-4e1d-8af1-931493136652" containerType="regular" prevTag="div" className="absolute inset-0 pointer-events-none flex justify-center w-full max-w-[1400px] mx-auto opacity-10" data-magicpath-id="174" data-magicpath-path="PortfolioHero.tsx">
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-1/4" data-magicpath-id="175" data-magicpath-path="PortfolioHero.tsx" />
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-3/4" data-magicpath-id="176" data-magicpath-path="PortfolioHero.tsx" />
      </SortableContainer>

    </SortableContainer>;
};