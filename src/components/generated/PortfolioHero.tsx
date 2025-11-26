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
}) => <SortableContainer dndKitId="ac159198-a060-446f-9c75-935d15154135" containerType="regular" prevTag="div" className={`
      h-32 border border-white/10 flex items-center justify-center relative group overflow-hidden transition-all duration-300
      ${isActive ? 'border-orange-500/50' : 'hover:border-white/20'}
    `} data-magicpath-id="2" data-magicpath-path="PortfolioHero.tsx">
    {isActive && <div className="absolute inset-0 bg-gradient-to-b from-orange-500/20 to-transparent pointer-events-none" data-magicpath-id="3" data-magicpath-path="PortfolioHero.tsx" />}
    <SortableContainer dndKitId="94e50ac4-0f8c-468d-a62a-a56cfc9f74bd" containerType="regular" prevTag="div" className="flex items-center gap-2 z-10" data-magicpath-id="4" data-magicpath-path="PortfolioHero.tsx">
      {isActive && <SortableContainer dndKitId="6f00ac76-068b-456a-aa60-5e76eb838069" containerType="regular" prevTag="div" className="bg-white text-black p-0.5 rounded-sm" data-magicpath-id="5" data-magicpath-path="PortfolioHero.tsx"><Check className="w-3 h-3" data-magicpath-id="6" data-magicpath-path="PortfolioHero.tsx" /></SortableContainer>}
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
}) => <SortableContainer dndKitId="c977d529-c3ab-493e-bcee-2be3dbf07409" containerType="regular" prevTag="motion.div" whileHover={{
  y: -8
}} className="group relative overflow-hidden cursor-pointer bg-white/5 backdrop-blur-sm border border-white/10 hover:border-orange-500/50 transition-all duration-300" data-magicpath-id="8" data-magicpath-path="PortfolioHero.tsx">
    <SortableContainer dndKitId="1bbb564a-2f03-41ac-a213-b3ec6f8863b4" containerType="regular" prevTag="div" className="aspect-[4/3] overflow-hidden" data-magicpath-id="9" data-magicpath-path="PortfolioHero.tsx">
      <img src={imageUrl} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-magicpath-id="10" data-magicpath-path="PortfolioHero.tsx" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" data-magicpath-id="11" data-magicpath-path="PortfolioHero.tsx" />
    </SortableContainer>
    <SortableContainer dndKitId="4fb6434f-d402-4271-90c6-b5757890d171" containerType="regular" prevTag="div" className="absolute bottom-0 left-0 right-0 p-6 z-10" data-magicpath-id="12" data-magicpath-path="PortfolioHero.tsx">
      <SortableContainer dndKitId="05f33d51-257d-4d06-9d5b-a108f6cd73ea" containerType="regular" prevTag="div" className="flex items-start justify-between" data-magicpath-id="13" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="f7a09484-ea6f-4797-bfd0-378458d2eb38" containerType="regular" prevTag="div" data-magicpath-id="14" data-magicpath-path="PortfolioHero.tsx">
          <p className="text-orange-500 text-xs uppercase tracking-wider mb-2" data-magicpath-id="15" data-magicpath-path="PortfolioHero.tsx">{category}</p>
          <h3 className="text-white text-xl font-semibold" data-magicpath-id="16" data-magicpath-path="PortfolioHero.tsx">{title}</h3>
        </SortableContainer>
        <SortableContainer dndKitId="393fd56a-1bcb-4844-83b1-6d1e51376e4d" containerType="regular" prevTag="div" className="bg-white/10 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" data-magicpath-id="17" data-magicpath-path="PortfolioHero.tsx">
          <ExternalLink className="w-4 h-4 text-white" data-magicpath-id="18" data-magicpath-path="PortfolioHero.tsx" />
        </SortableContainer>
      </SortableContainer>
    </SortableContainer>
  </SortableContainer>;

// @component: PortfolioHero
export const PortfolioHero = () => {
  const [isHovered, setIsHovered] = useState(false);

  // @return
  return <SortableContainer dndKitId="92ea3f2d-5be9-43aa-9baf-e23695624420" containerType="regular" prevTag="div" className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500 selection:text-white overflow-hidden flex flex-col relative" data-magicpath-id="19" data-magicpath-path="PortfolioHero.tsx">
      
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-red-900/20 blur-[120px] rounded-full pointer-events-none" data-magicpath-id="20" data-magicpath-path="PortfolioHero.tsx" />
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-orange-500/10 blur-[150px] rounded-full pointer-events-none" data-magicpath-id="21" data-magicpath-path="PortfolioHero.tsx" />
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-purple-900/15 blur-[120px] rounded-full pointer-events-none" data-magicpath-id="22" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Animated Grid Pattern */}
      <motion.div data-magicpath-motion-tag="motion.div" className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
      backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
      backgroundSize: '100px 100px'
    }} animate={{
      backgroundPosition: ['0px 0px', '100px 100px']
    }} transition={{
      duration: 20,
      repeat: Infinity,
      ease: "linear"
    }} data-magicpath-id="23" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Floating Geometric Shapes */}
      <motion.div data-magicpath-motion-tag="motion.div" className="absolute top-1/3 left-10 w-20 h-20 border border-orange-500/20 rounded-lg pointer-events-none" animate={{
      y: [0, -30, 0],
      rotate: [0, 90, 0],
      opacity: [0.2, 0.5, 0.2]
    }} transition={{
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut"
    }} data-magicpath-id="24" data-magicpath-path="PortfolioHero.tsx" />
      
      <motion.div data-magicpath-motion-tag="motion.div" className="absolute top-1/2 right-20 w-16 h-16 border border-orange-500/30 pointer-events-none" style={{
      borderRadius: '30%'
    }} animate={{
      y: [0, 40, 0],
      rotate: [0, -90, 0],
      opacity: [0.3, 0.6, 0.3]
    }} transition={{
      duration: 10,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 1
    }} data-magicpath-id="25" data-magicpath-path="PortfolioHero.tsx" />
      
      <motion.div data-magicpath-motion-tag="motion.div" className="absolute bottom-1/3 right-1/4 w-12 h-12 bg-gradient-to-br from-orange-500/20 to-transparent rounded-full pointer-events-none blur-sm" animate={{
      scale: [1, 1.5, 1],
      opacity: [0.3, 0.6, 0.3]
    }} transition={{
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 2
    }} data-magicpath-id="26" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Floating Dots */}
      {[...Array(8)].map((_, i) => <motion.div data-magicpath-motion-tag="motion.div" key={i} className="absolute w-2 h-2 bg-orange-500/30 rounded-full pointer-events-none" style={{
      left: `${15 + i * 12}%`,
      top: `${20 + i % 3 * 30}%`
    }} animate={{
      y: [0, -20, 0],
      opacity: [0.2, 0.6, 0.2]
    }} transition={{
      duration: 4 + i * 0.5,
      repeat: Infinity,
      ease: "easeInOut",
      delay: i * 0.3
    }} data-magicpath-id="27" data-magicpath-path="PortfolioHero.tsx" />)}
      
      {/* Header */}
      <SortableContainer dndKitId="ab9c47f3-0d68-4b54-84a8-af7a8b5bce68" containerType="regular" prevTag="header" className="w-full p-8 flex justify-between items-start z-50 relative" data-magicpath-id="28" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="183186ec-d48a-4d6e-a6a7-4b80f518adb7" containerType="regular" prevTag="div" className="flex flex-col gap-8" data-magicpath-id="29" data-magicpath-path="PortfolioHero.tsx">
          {/* Logo Pill */}
          <SortableContainer dndKitId="b80e5275-e00a-4dac-87c6-ee75f80c3a16" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: -20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5" data-magicpath-id="30" data-magicpath-path="PortfolioHero.tsx">
            <Zap className="w-5 h-5 text-orange-500 fill-orange-500" data-magicpath-id="31" data-magicpath-path="PortfolioHero.tsx" />
            <span className="font-medium text-sm" data-magicpath-id="32" data-magicpath-path="PortfolioHero.tsx">Glenn.Design</span>
          </SortableContainer>

          {/* Available Badge */}
          <SortableContainer dndKitId="5db96f1d-cba8-46a2-a525-7099c2993a31" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          x: -20
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          delay: 0.2,
          duration: 0.6
        }} className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5" data-magicpath-id="33" data-magicpath-path="PortfolioHero.tsx">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" data-magicpath-id="34" data-magicpath-path="PortfolioHero.tsx" />
            <span className="text-xs text-neutral-300 uppercase tracking-wide" data-magicpath-id="35" data-magicpath-path="PortfolioHero.tsx">Available for work</span>
          </SortableContainer>
        </SortableContainer>

        {/* Vertical Phone Number */}
        <SortableContainer dndKitId="d9b203a4-9fe8-43dd-869e-6daf9e8318a8" containerType="regular" prevTag="div" className="hidden lg:flex flex-col items-center gap-4 fixed right-8 top-8 z-50" data-magicpath-id="36" data-magicpath-path="PortfolioHero.tsx">
           <div className="h-24 w-[1px] bg-gradient-to-b from-transparent to-white/20" data-magicpath-id="37" data-magicpath-path="PortfolioHero.tsx" />
           <span className="writing-vertical-rl text-neutral-500 text-xs tracking-widest rotate-180" style={{
          writingMode: 'vertical-rl'
        }} data-magicpath-id="38" data-magicpath-path="PortfolioHero.tsx">
             +44 20 7946 0958
           </span>
        </SortableContainer>
      </SortableContainer>

      {/* Main Hero Content */}
      <SortableContainer dndKitId="411cd62c-49ab-4e28-be27-69ce1006923e" containerType="regular" prevTag="main" className="flex-1 flex flex-col justify-center relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="39" data-magicpath-path="PortfolioHero.tsx">
        
        <SortableContainer dndKitId="4a17315e-790d-473f-8efa-893104fd637a" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full min-h-[600px]" data-magicpath-id="40" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Left Text */}
          <SortableContainer dndKitId="8206beb0-55fa-492f-8e3c-fee4711c22ca" containerType="regular" prevTag="div" className="lg:col-span-3 order-2 lg:order-1 relative z-20" data-magicpath-id="41" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="805a1add-c706-40d7-aecb-d3a88f6c4ffd" containerType="regular" prevTag="motion.div" initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.4,
            duration: 0.6
          }} data-magicpath-id="42" data-magicpath-path="PortfolioHero.tsx">
              <h1 className="text-2xl lg:text-3xl font-light leading-snug text-neutral-200 max-w-xs" data-magicpath-id="43" data-magicpath-path="PortfolioHero.tsx">
                Product Designer shaping <span className="text-white font-medium" data-magicpath-id="44" data-magicpath-path="PortfolioHero.tsx">digital experiences</span> that users love
              </h1>
            </SortableContainer>
          </SortableContainer>

          {/* Center Image */}
          <SortableContainer dndKitId="b931ba43-d2bb-4494-8db0-5010b062e7cc" containerType="regular" prevTag="div" className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center items-center h-[500px] lg:h-[700px]" data-magicpath-id="45" data-magicpath-path="PortfolioHero.tsx">
            {/* The Person Image */}
            <SortableContainer dndKitId="6d9a9491-4e07-4268-9ccd-3c32d50a75da" containerType="regular" prevTag="motion.div" initial={{
            opacity: 0,
            scale: 0.95
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            duration: 0.8,
            ease: "easeOut"
          }} className="relative z-10 w-full h-full max-w-md mx-auto" data-magicpath-id="46" data-magicpath-path="PortfolioHero.tsx">
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-20" data-magicpath-id="47" data-magicpath-path="PortfolioHero.tsx" />
              <img src="https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?q=80&w=1364&auto=format&fit=crop" alt="Portrait of Designer" className="w-full h-full object-cover object-top rounded-t-full opacity-90 mask-image-b" style={{
              maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'
            }} data-magicpath-id="48" data-magicpath-path="PortfolioHero.tsx" />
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
          }} className="absolute bottom-20 lg:bottom-1/4 left-1/2 -translate-x-1/2 text-[18vw] lg:text-[12rem] font-bold tracking-tighter text-white leading-none z-20 mix-blend-overlay opacity-90 select-none pointer-events-none" data-magicpath-id="49" data-magicpath-path="PortfolioHero.tsx">
              Glenn
            </motion.h2>
          </SortableContainer>

          {/* Right CTA */}
          <SortableContainer dndKitId="4bdb2973-03ee-4763-b596-e063adf311c1" containerType="regular" prevTag="div" className="lg:col-span-3 order-3 lg:order-3 flex flex-col items-end gap-12 relative z-20" data-magicpath-id="50" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="f5099eb9-4013-4bbe-aa72-c2eaff32f1d6" containerType="regular" prevTag="motion.button" whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} className="group bg-orange-500 hover:bg-orange-400 text-black px-6 py-3 rounded-full flex items-center gap-3 font-medium transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)]" style={{
            color: "#ffffff"
          }} data-magicpath-id="51" data-magicpath-path="PortfolioHero.tsx">
              <SortableContainer dndKitId="2cbcbae2-84cd-4b0d-9f3f-f5482ce62e85" containerType="regular" prevTag="div" className="bg-black/10 rounded-full p-1 group-hover:bg-black/20 transition-colors" data-magicpath-id="52" data-magicpath-path="PortfolioHero.tsx">
                <ArrowRight className="w-4 h-4" data-magicpath-id="53" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>
              Let's Collaborate
            </SortableContainer>

            <SortableContainer dndKitId="1412fcd0-cc60-413a-bc1a-0c5292de8de2" containerType="regular" prevTag="div" className="flex flex-col gap-4" data-magicpath-id="54" data-magicpath-path="PortfolioHero.tsx">
              <SocialIcon Icon={Facebook} data-magicpath-id="55" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Linkedin} data-magicpath-id="56" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Instagram} data-magicpath-id="57" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>

        {/* Bottom Section */}
        <SortableContainer dndKitId="dcc80c90-afb5-46f7-a872-858954f4f887" containerType="regular" prevTag="div" className="w-full pb-12 mt-auto relative z-20" data-magicpath-id="58" data-magicpath-path="PortfolioHero.tsx">
          <motion.p data-magicpath-motion-tag="motion.p" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 0.8
        }} className="text-center text-neutral-500 mb-8 font-light" data-magicpath-id="59" data-magicpath-path="PortfolioHero.tsx">
            Tools I use to craft exceptional digital experiences
          </motion.p>
          
          <SortableContainer dndKitId="89e825a7-3410-425c-bcbe-60b5149fb1ee" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 1,
          duration: 0.6
        }} className="grid grid-cols-2 md:grid-cols-4 w-full max-w-5xl mx-auto" data-magicpath-id="60" data-magicpath-path="PortfolioHero.tsx">
            <BrandCard name="FIGMA" data-magicpath-id="61" data-magicpath-path="PortfolioHero.tsx" />
            <BrandCard name="MAGICPATH" data-magicpath-id="62" data-magicpath-path="PortfolioHero.tsx" />
            <BrandCard name="v0" isActive={true} data-magicpath-id="63" data-magicpath-path="PortfolioHero.tsx" />
            <BrandCard name="magicpatterns" data-magicpath-id="64" data-magicpath-path="PortfolioHero.tsx" />
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Introduction Section */}
      <SortableContainer dndKitId="ca033426-10b8-41e7-a060-d82f75691dba" containerType="regular" prevTag="section" className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="65" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="ff9bd481-ddce-46e8-a65a-1c5f9d62df16" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="66" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Star Icon */}
          <SortableContainer dndKitId="d3f8ac0d-8d35-4c32-9b0d-859f0846eff3" containerType="regular" prevTag="motion.div" initial={{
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
        }} className="flex justify-center mb-12" data-magicpath-id="67" data-magicpath-path="PortfolioHero.tsx">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500" data-magicpath-id="68" data-magicpath-path="PortfolioHero.tsx">
              <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="currentColor" data-magicpath-id="69" data-magicpath-path="PortfolioHero.tsx" />
            </svg>
          </SortableContainer>

          {/* Main Introduction Text */}
          <SortableContainer dndKitId="65929bd0-0b62-4470-a934-850c295937f4" containerType="regular" prevTag="motion.div" initial={{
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
        }} className="text-center mb-16" data-magicpath-id="70" data-magicpath-path="PortfolioHero.tsx">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light leading-relaxed text-white max-w-5xl mx-auto" style={{
            fontSize: "28px"
          }} data-magicpath-id="71" data-magicpath-path="PortfolioHero.tsx">I’m Glenn — a Product Designer specializing in elegant, intuitive, and performance-driven digital experiences.Currently based in the Philippines, partnering with visionary founders and global teams.<br data-magicpath-id="72" data-magicpath-path="PortfolioHero.tsx" /><br data-magicpath-id="73" data-magicpath-path="PortfolioHero.tsx" />My work blends strategy, aesthetics, and precision to create products that feel effortless to use and impossible to ignore.From early concepts to polished interfaces, I shape digital experiences that elevate brands and move businesses forward.</h2>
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
        }} className="flex flex-wrap justify-center items-center gap-6 md:gap-8" data-magicpath-id="74" data-magicpath-path="PortfolioHero.tsx">
            {['Passionate', 'Problem Solver', 'Trendy', 'Designer'].map((trait, index) => <SortableContainer dndKitId="82385d2b-6ba2-4fca-b107-2e0656ba3b4a" containerType="regular" prevTag="motion.div" key={trait} initial={{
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
          }} className="flex items-center gap-3" data-magicpath-id="75" data-magicpath-path="PortfolioHero.tsx">
                <div className="w-2 h-2 bg-neutral-600 rounded-sm" data-magicpath-id="76" data-magicpath-path="PortfolioHero.tsx" />
                <span className="text-neutral-400 text-lg md:text-xl font-light tracking-wide" data-magicpath-id="77" data-magicpath-path="PortfolioHero.tsx">
                  {trait}
                </span>
              </SortableContainer>)}
          </motion.div>

        </SortableContainer>
      </SortableContainer>

      {/* Portfolio Section */}
      <SortableContainer dndKitId="449a9a7d-090e-4dbc-81a3-6192128fb892" containerType="regular" prevTag="section" className="w-full relative z-10 bg-gradient-to-b from-transparent to-black/50 py-24" data-magicpath-id="78" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="b03b1a86-6e1e-49d9-87d4-35331427d11f" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="79" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Section Header */}
          <SortableContainer dndKitId="e3b49b2f-88bb-474e-82a7-3f326c692634" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="mb-16" data-magicpath-id="80" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="949555d1-b9dd-4238-9b59-e50ac17a3937" containerType="regular" prevTag="div" className="flex items-center gap-3 mb-6" data-magicpath-id="81" data-magicpath-path="PortfolioHero.tsx">
              <div className="h-[1px] w-12 bg-orange-500" data-magicpath-id="82" data-magicpath-path="PortfolioHero.tsx" />
              <span className="text-orange-500 text-sm uppercase tracking-widest" data-magicpath-id="83" data-magicpath-path="PortfolioHero.tsx">Selected Work</span>
            </SortableContainer>
            <h2 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6" data-magicpath-id="84" data-magicpath-path="PortfolioHero.tsx">
              Featured <span className="text-neutral-500" data-magicpath-id="85" data-magicpath-path="PortfolioHero.tsx">Projects</span>
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl" data-magicpath-id="86" data-magicpath-path="PortfolioHero.tsx">
              Explore a curated selection of my recent design work, from web applications to brand experiences.
            </p>
          </SortableContainer>

          {/* Projects Grid */}
          <SortableContainer dndKitId="e7ba94eb-ca7e-46ef-82f9-a89465531452" containerType="regular" prevTag="motion.div" initial={{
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
        }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-magicpath-id="87" data-magicpath-path="PortfolioHero.tsx">
            <ProjectCard title="E-Commerce Platform" category="Web Design" imageUrl="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" data-magicpath-id="88" data-magicpath-path="PortfolioHero.tsx" />
            <ProjectCard title="Mobile Banking App" category="UI/UX Design" imageUrl="https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2074&auto=format&fit=crop" data-magicpath-id="89" data-magicpath-path="PortfolioHero.tsx" />
            <ProjectCard title="Brand Identity System" category="Branding" imageUrl="https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop" data-magicpath-id="90" data-magicpath-path="PortfolioHero.tsx" />
            <ProjectCard title="SaaS Dashboard" category="Product Design" imageUrl="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" data-magicpath-id="91" data-magicpath-path="PortfolioHero.tsx" />
            <ProjectCard title="Wellness & Fitness App" category="Mobile Design" imageUrl="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" data-magicpath-id="92" data-magicpath-path="PortfolioHero.tsx" />
            <ProjectCard title="Creative Portfolio" category="Web Development" imageUrl="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2070&auto=format&fit=crop" data-magicpath-id="93" data-magicpath-path="PortfolioHero.tsx" />
          </SortableContainer>

          {/* View More Button */}
          <SortableContainer dndKitId="af34d6ac-a48a-4a99-a404-1f61c0e47224" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0
        }} whileInView={{
          opacity: 1
        }} viewport={{
          once: true
        }} transition={{
          delay: 0.4
        }} className="flex justify-center mt-16" data-magicpath-id="94" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="45b38a63-caf5-411b-9284-8d05ee3233aa" containerType="regular" prevTag="motion.button" whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-orange-500/50 text-white px-8 py-4 rounded-full flex items-center gap-3 font-medium transition-all" data-magicpath-id="95" data-magicpath-path="PortfolioHero.tsx">
              View All Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" data-magicpath-id="96" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* About Section */}
      <SortableContainer dndKitId="3fb5549c-0674-4728-b923-ef395adf0e4c" containerType="regular" prevTag="section" className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="97" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="e983b5af-5cd4-49fb-b782-56b990558b62" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="98" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Star Icon */}
          <SortableContainer dndKitId="b5619c67-f9c1-462c-8ac5-bf1fbc104ce4" containerType="regular" prevTag="motion.div" initial={{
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
        }} className="flex justify-center mb-16" data-magicpath-id="99" data-magicpath-path="PortfolioHero.tsx">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500" data-magicpath-id="100" data-magicpath-path="PortfolioHero.tsx">
              <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="currentColor" data-magicpath-id="101" data-magicpath-path="PortfolioHero.tsx" />
            </svg>
          </SortableContainer>

          {/* Main Content Grid */}
          <SortableContainer dndKitId="7ec81a0f-4c31-4973-adce-6c0d9bbba65c" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center" data-magicpath-id="102" data-magicpath-path="PortfolioHero.tsx">
            
            {/* Left Side - Text Content */}
            <SortableContainer dndKitId="c765ad92-197e-4299-9106-8112e5fa6e65" containerType="regular" prevTag="motion.div" initial={{
            opacity: 0,
            x: -40
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }} className="space-y-8" data-magicpath-id="103" data-magicpath-path="PortfolioHero.tsx">
              
              {/* Main Heading */}
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1]" data-magicpath-id="104" data-magicpath-path="PortfolioHero.tsx">
                <span className="text-white" data-magicpath-id="105" data-magicpath-path="PortfolioHero.tsx">ABOUT GLENN</span>
              </h2>

              {/* Description Text */}
              <SortableContainer dndKitId="cd5ea418-bc36-41e6-afb0-f72d3cd0f4d7" containerType="regular" prevTag="div" className="space-y-6 text-neutral-300 text-base md:text-lg leading-relaxed" data-magicpath-id="106" data-magicpath-path="PortfolioHero.tsx">
                <p data-magicpath-id="107" data-magicpath-path="PortfolioHero.tsx">
                  I'm Glenn, a <span className="text-white font-medium" data-magicpath-id="108" data-magicpath-path="PortfolioHero.tsx">Product Designer</span> dedicated to crafting intuitive, beautifully engineered digital experiences.
                </p>
                <p data-magicpath-id="109" data-magicpath-path="PortfolioHero.tsx">
                  Based in the Philippines, I blend strategy, aesthetics, and usability to design products that don't just look exceptional — they work flawlessly.
                </p>
                <p className="mt-8" data-magicpath-id="110" data-magicpath-path="PortfolioHero.tsx">
                  With a focus on clarity, precision, and meaningful interaction, I create interfaces that feel effortless to use and unforgettable to experience.
                </p>
              </SortableContainer>

              {/* About Us CTA */}
              <SortableContainer dndKitId="c70b2aa6-7a8e-441f-a52e-34d79499a039" containerType="regular" prevTag="motion.button" whileHover={{
              x: 10
            }} transition={{
              duration: 0.3
            }} className="group flex items-center gap-3 text-orange-500 text-lg font-medium mt-8" data-magicpath-id="111" data-magicpath-path="PortfolioHero.tsx">
                <span data-magicpath-id="112" data-magicpath-path="PortfolioHero.tsx">About Us</span>
                <SortableContainer dndKitId="3d603149-9b68-4e0d-bb77-f569c6289c59" containerType="regular" prevTag="div" className="flex items-center gap-1" data-magicpath-id="113" data-magicpath-path="PortfolioHero.tsx">
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" data-magicpath-id="114" data-magicpath-path="PortfolioHero.tsx" />
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform delay-75" data-magicpath-id="115" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
              </SortableContainer>
            </SortableContainer>

            {/* Right Side - Profile Image */}
            <SortableContainer dndKitId="3993cc42-1a54-448d-9dc2-2c8c1daffcae" containerType="regular" prevTag="motion.div" initial={{
            opacity: 0,
            x: 40
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }} className="relative h-[600px] lg:h-[700px]" data-magicpath-id="116" data-magicpath-path="PortfolioHero.tsx">
              <SortableContainer dndKitId="eec76ac8-9c51-4088-9dc1-0d788a7c3631" containerType="regular" prevTag="div" className="relative w-full h-full rounded-3xl overflow-hidden" data-magicpath-id="117" data-magicpath-path="PortfolioHero.tsx">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" data-magicpath-id="118" data-magicpath-path="PortfolioHero.tsx" />
                
                {/* Profile Image */}
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1287&auto=format&fit=crop" alt="Nina Patel - UI/UX Designer" className="w-full h-full object-cover object-center" data-magicpath-id="119" data-magicpath-path="PortfolioHero.tsx" />

                {/* Subtle Border Glow */}
                <div className="absolute inset-0 rounded-3xl border border-white/10" data-magicpath-id="120" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>
            </SortableContainer>

          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Social Media Marquee Section */}
      <SortableContainer dndKitId="d3eeb1f9-b005-4b6d-bd5d-42be2f1673e8" containerType="regular" prevTag="section" className="w-full relative z-10 py-24 overflow-hidden border-y border-white/10" data-magicpath-id="121" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="14956b1d-1227-4ec6-9748-0864736f6eae" containerType="regular" prevTag="div" className="relative" data-magicpath-id="122" data-magicpath-path="PortfolioHero.tsx">
          {/* Marquee Container */}
          <SortableContainer dndKitId="3f476650-1b2a-4deb-bfbf-e197f12bd4ca" containerType="regular" prevTag="div" className="flex" data-magicpath-id="123" data-magicpath-path="PortfolioHero.tsx">
            {/* First Marquee Track */}
            <SortableContainer dndKitId="d51c7a29-bdb1-46f8-9218-409318e49592" containerType="regular" prevTag="motion.div" initial={{
            x: 0
          }} animate={{
            x: "-100%"
          }} transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }} className="flex items-center gap-24 pr-24 shrink-0" data-magicpath-id="124" data-magicpath-path="PortfolioHero.tsx">
              {/* Facebook */}
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer" data-magicpath-id="125" data-magicpath-path="PortfolioHero.tsx">
                <SortableContainer dndKitId="27999e2a-6d6f-459d-9ffb-53a8449426db" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="126" data-magicpath-path="PortfolioHero.tsx">
                  <Facebook className="w-8 h-8 text-black fill-black" data-magicpath-id="127" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
                <span className="text-6xl font-bold text-neutral-600 tracking-tight" data-magicpath-id="128" data-magicpath-path="PortfolioHero.tsx">Facebook</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="129" data-magicpath-path="PortfolioHero.tsx" />
              
              {/* LinkedIn */}
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer" data-magicpath-id="130" data-magicpath-path="PortfolioHero.tsx">
                <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="131" data-magicpath-path="PortfolioHero.tsx">LinkedIn</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="132" data-magicpath-path="PortfolioHero.tsx" />
              
              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer" data-magicpath-id="133" data-magicpath-path="PortfolioHero.tsx">
                <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="134" data-magicpath-path="PortfolioHero.tsx">Instagram</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="135" data-magicpath-path="PortfolioHero.tsx" />
              
              {/* Facebook (repeat) */}
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer" data-magicpath-id="136" data-magicpath-path="PortfolioHero.tsx">
                <SortableContainer dndKitId="445f3483-c0a7-4179-93d0-c0f16815265b" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="137" data-magicpath-path="PortfolioHero.tsx">
                  <Facebook className="w-8 h-8 text-black fill-black" data-magicpath-id="138" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
                <span className="text-6xl font-bold text-neutral-600 tracking-tight" data-magicpath-id="139" data-magicpath-path="PortfolioHero.tsx">Facebook</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="140" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>

            {/* Second Marquee Track (duplicate for seamless loop) */}
            <SortableContainer dndKitId="749365a6-d777-4f86-b428-fdd1ccbde901" containerType="regular" prevTag="motion.div" initial={{
            x: 0
          }} animate={{
            x: "-100%"
          }} transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }} className="flex items-center gap-24 pr-24 shrink-0" data-magicpath-id="141" data-magicpath-path="PortfolioHero.tsx">
              {/* Facebook */}
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer" data-magicpath-id="142" data-magicpath-path="PortfolioHero.tsx">
                <SortableContainer dndKitId="8c90bdba-0d2c-47ad-85d8-312a328385d8" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="143" data-magicpath-path="PortfolioHero.tsx">
                  <Facebook className="w-8 h-8 text-black fill-black" data-magicpath-id="144" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
                <span className="text-6xl font-bold text-neutral-600 tracking-tight" data-magicpath-id="145" data-magicpath-path="PortfolioHero.tsx">Facebook</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="146" data-magicpath-path="PortfolioHero.tsx" />
              
              {/* LinkedIn */}
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer" data-magicpath-id="147" data-magicpath-path="PortfolioHero.tsx">
                <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="148" data-magicpath-path="PortfolioHero.tsx">LinkedIn</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="149" data-magicpath-path="PortfolioHero.tsx" />
              
              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer" data-magicpath-id="150" data-magicpath-path="PortfolioHero.tsx">
                <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="151" data-magicpath-path="PortfolioHero.tsx">Instagram</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="152" data-magicpath-path="PortfolioHero.tsx" />
              
              {/* Facebook (repeat) */}
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer" data-magicpath-id="153" data-magicpath-path="PortfolioHero.tsx">
                <SortableContainer dndKitId="8e41b064-c529-4747-8457-dc84537a08b5" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="154" data-magicpath-path="PortfolioHero.tsx">
                  <Facebook className="w-8 h-8 text-black fill-black" data-magicpath-id="155" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
                <span className="text-6xl font-bold text-neutral-600 tracking-tight" data-magicpath-id="156" data-magicpath-path="PortfolioHero.tsx">Facebook</span>
              </a>
              <div className="w-3 h-3 bg-neutral-700 rounded-sm" data-magicpath-id="157" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Contact Section */}
      <SortableContainer dndKitId="7e5acd96-a62d-47e0-9f15-95750b6c7341" containerType="regular" prevTag="section" className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="158" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="cd98746f-b6c9-499b-b3e4-d9139ebfef3b" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="159" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="9c5b3680-84a5-4c25-a5de-f1eacb036a98" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: 40
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.8
        }} className="relative rounded-[40px] border-2 border-orange-500/50 bg-gradient-to-br from-neutral-900/50 to-black/50 backdrop-blur-sm p-16 md:p-24 overflow-hidden" data-magicpath-id="160" data-magicpath-path="PortfolioHero.tsx">
            {/* Background Gradient Effect */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/10 blur-[150px] rounded-full pointer-events-none" data-magicpath-id="161" data-magicpath-path="PortfolioHero.tsx" />
            
            {/* Content */}
            <SortableContainer dndKitId="8cfceef7-7d34-477d-8c5c-66635aef7b62" containerType="regular" prevTag="div" className="relative z-10 text-center space-y-8" data-magicpath-id="162" data-magicpath-path="PortfolioHero.tsx">
              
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
            }} className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight" data-magicpath-id="163" data-magicpath-path="PortfolioHero.tsx">
                Let's work together!
              </motion.h2>

              {/* Email Display */}
              <SortableContainer dndKitId="76b97ce8-0be4-4180-b0c3-f966db4457d5" containerType="regular" prevTag="motion.div" initial={{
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
            }} className="inline-flex items-center gap-3 mt-12" data-magicpath-id="164" data-magicpath-path="PortfolioHero.tsx">
                <a href="mailto:zaballeroglenn052901@gmail.com" className="text-2xl md:text-3xl lg:text-4xl text-neutral-300 hover:text-orange-500 transition-colors duration-300 font-light tracking-wide" data-magicpath-id="165" data-magicpath-path="PortfolioHero.tsx">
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
            }} className="w-full max-w-md mx-auto h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent mt-12" data-magicpath-id="166" data-magicpath-path="PortfolioHero.tsx" />

            </SortableContainer>
          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Footer */}
      <SortableContainer dndKitId="6d0987d6-db26-4529-880a-353cb4b3c5c8" containerType="regular" prevTag="footer" className="w-full relative z-10 border-t border-white/10 py-12 px-6 lg:px-12 bg-black/50" data-magicpath-id="167" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="92958ffc-5d07-464e-be16-390a74925c2a" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="168" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="5211b76a-150a-4427-a4f4-741429e9a9c4" containerType="regular" prevTag="div" className="flex flex-col md:flex-row justify-between items-center gap-8" data-magicpath-id="169" data-magicpath-path="PortfolioHero.tsx">
            
            {/* Left - Logo/Name */}
            <SortableContainer dndKitId="0f51bcf1-cb38-4fe9-b3bb-42901e22be6d" containerType="regular" prevTag="div" className="flex items-center gap-3" data-magicpath-id="170" data-magicpath-path="PortfolioHero.tsx">
              <Zap className="w-5 h-5 text-orange-500 fill-orange-500" data-magicpath-id="171" data-magicpath-path="PortfolioHero.tsx" />
              <span className="text-white font-medium text-lg" data-magicpath-id="172" data-magicpath-path="PortfolioHero.tsx">Glenn.Design</span>
            </SortableContainer>

            {/* Center - Copyright */}
            <div className="text-neutral-500 text-sm" data-magicpath-id="173" data-magicpath-path="PortfolioHero.tsx">
              © 2025 Glenn. All rights reserved.
            </div>

            {/* Right - Social Links */}
            <SortableContainer dndKitId="c4899630-3dbd-4092-b725-b0f92e15fece" containerType="regular" prevTag="div" className="flex items-center gap-4" data-magicpath-id="174" data-magicpath-path="PortfolioHero.tsx">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors" data-magicpath-id="175" data-magicpath-path="PortfolioHero.tsx">
                <Facebook className="w-5 h-5" data-magicpath-id="176" data-magicpath-path="PortfolioHero.tsx" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors" data-magicpath-id="177" data-magicpath-path="PortfolioHero.tsx">
                <Linkedin className="w-5 h-5" data-magicpath-id="178" data-magicpath-path="PortfolioHero.tsx" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors" data-magicpath-id="179" data-magicpath-path="PortfolioHero.tsx">
                <Instagram className="w-5 h-5" data-magicpath-id="180" data-magicpath-path="PortfolioHero.tsx" />
              </a>
            </SortableContainer>

          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Decorative vertical lines */}
      <SortableContainer dndKitId="910def04-1d04-4350-848b-9ddfd00dca8c" containerType="regular" prevTag="div" className="absolute inset-0 pointer-events-none flex justify-center w-full max-w-[1400px] mx-auto opacity-10" data-magicpath-id="181" data-magicpath-path="PortfolioHero.tsx">
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-1/4" data-magicpath-id="182" data-magicpath-path="PortfolioHero.tsx" />
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-3/4" data-magicpath-id="183" data-magicpath-path="PortfolioHero.tsx" />
      </SortableContainer>

    </SortableContainer>;
};