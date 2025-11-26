import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React, { useState, memo, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Facebook, Linkedin, Instagram, Check, Zap, ExternalLink } from "lucide-react";

// Memoized Helper Components
const SocialIcon = memo(({
  Icon,
  href,
  label
}: {
  Icon: React.ElementType;
  href: string;
  label: string;
}) => <motion.a data-magicpath-motion-tag="motion.a" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" whileHover={{
  scale: 1.1
}} whileTap={{
  scale: 0.95
}} data-magicpath-id="0" data-magicpath-path="PortfolioHero.tsx">
    <Icon className="w-4 h-4 text-white" data-magicpath-id="1" data-magicpath-path="PortfolioHero.tsx" />
  </motion.a>);
SocialIcon.displayName = "SocialIcon";
const BrandCard = memo(({
  name,
  isActive = false
}: {
  name: string;
  isActive?: boolean;
}) => <SortableContainer dndKitId="cbaa5550-725e-4e53-b3ea-bd5d6f9de4a1" containerType="regular" prevTag="motion.div" whileHover={{
  scale: 1.02
}} className={`
      h-32 border border-white/10 flex items-center justify-center relative group overflow-hidden transition-all duration-300
      ${isActive ? 'border-orange-500/50' : 'hover:border-white/20'}
    `} data-magicpath-id="2" data-magicpath-path="PortfolioHero.tsx">
    {isActive && <motion.div data-magicpath-motion-tag="motion.div" initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} className="absolute inset-0 bg-gradient-to-b from-orange-500/20 to-transparent pointer-events-none" data-magicpath-id="3" data-magicpath-path="PortfolioHero.tsx" />}
    <SortableContainer dndKitId="f48654c6-a681-4624-ad1c-c3914c0cca64" containerType="regular" prevTag="div" className="flex items-center gap-2 z-10" data-magicpath-id="4" data-magicpath-path="PortfolioHero.tsx">
      {isActive && <SortableContainer dndKitId="9741a86e-256a-4e66-9830-ae318b7e4cd1" containerType="regular" prevTag="motion.div" initial={{
      scale: 0
    }} animate={{
      scale: 1
    }} className="bg-white text-black p-0.5 rounded-sm" data-magicpath-id="5" data-magicpath-path="PortfolioHero.tsx">
          <Check className="w-3 h-3" data-magicpath-id="6" data-magicpath-path="PortfolioHero.tsx" />
        </SortableContainer>}
      <span className={`text-2xl font-bold tracking-tight transition-colors ${isActive ? 'text-white' : 'text-neutral-500 group-hover:text-neutral-300'}`} data-magicpath-id="7" data-magicpath-path="PortfolioHero.tsx">
        {name}
      </span>
    </SortableContainer>
  </SortableContainer>);
BrandCard.displayName = "BrandCard";
const ProjectCard = memo(({
  title,
  category,
  imageUrl
}: {
  title: string;
  category: string;
  imageUrl: string;
}) => <SortableContainer dndKitId="6b5b7612-b692-47df-859e-e33f0b8ce2b9" containerType="regular" prevTag="motion.article" initial={{
  opacity: 0,
  y: 20
}} whileInView={{
  opacity: 1,
  y: 0
}} viewport={{
  once: true,
  margin: "-50px"
}} whileHover={{
  y: -8
}} transition={{
  duration: 0.3
}} className="group relative overflow-hidden cursor-pointer bg-white/5 backdrop-blur-sm border border-white/10 hover:border-orange-500/50 transition-all duration-300 focus-within:ring-2 focus-within:ring-orange-500" data-magicpath-id="8" data-magicpath-path="PortfolioHero.tsx">
    <SortableContainer dndKitId="c700f9af-2dcc-463a-946f-f1131a5287a0" containerType="regular" prevTag="div" className="aspect-[4/3] overflow-hidden" data-magicpath-id="9" data-magicpath-path="PortfolioHero.tsx">
      <img src={imageUrl} alt={title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-magicpath-id="10" data-magicpath-path="PortfolioHero.tsx" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" data-magicpath-id="11" data-magicpath-path="PortfolioHero.tsx" />
    </SortableContainer>
    <SortableContainer dndKitId="4b688ddd-7ea1-4304-abd6-755b3c44b8ee" containerType="regular" prevTag="div" className="absolute bottom-0 left-0 right-0 p-6 z-10" data-magicpath-id="12" data-magicpath-path="PortfolioHero.tsx">
      <SortableContainer dndKitId="aecca4ed-fbd1-4023-8d0b-3ae89c5b4d6a" containerType="regular" prevTag="div" className="flex items-start justify-between" data-magicpath-id="13" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="9afaa0d7-72a7-41f9-b42b-83bfeec46c41" containerType="regular" prevTag="div" data-magicpath-id="14" data-magicpath-path="PortfolioHero.tsx">
          <p className="text-orange-500 text-xs uppercase tracking-wider mb-2" data-magicpath-id="15" data-magicpath-path="PortfolioHero.tsx">{category}</p>
          <h3 className="text-white text-xl font-semibold" data-magicpath-id="16" data-magicpath-path="PortfolioHero.tsx">{title}</h3>
        </SortableContainer>
        <SortableContainer dndKitId="ff1fbeb3-873c-4cd1-816b-7a56ffcb025f" containerType="regular" prevTag="div" className="bg-white/10 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" data-magicpath-id="17" data-magicpath-path="PortfolioHero.tsx">
          <ExternalLink className="w-4 h-4 text-white" aria-hidden="true" data-magicpath-id="18" data-magicpath-path="PortfolioHero.tsx" />
        </SortableContainer>
      </SortableContainer>
    </SortableContainer>
  </SortableContainer>);
ProjectCard.displayName = "ProjectCard";

// Animated Background Components
const AnimatedOrbs = memo(() => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) {
    return <>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full pointer-events-none blur-[140px] opacity-30" style={{
        background: 'radial-gradient(circle, rgba(239, 68, 68, 0.25) 0%, rgba(249, 115, 22, 0.15) 40%, transparent 70%)'
      }} data-magicpath-id="19" data-magicpath-path="PortfolioHero.tsx" />
        <div className="absolute top-1/3 right-0 w-[700px] h-[700px] rounded-full pointer-events-none blur-[160px] opacity-25" style={{
        background: 'radial-gradient(circle, rgba(249, 115, 22, 0.2) 0%, rgba(251, 146, 60, 0.1) 50%, transparent 80%)'
      }} data-magicpath-id="20" data-magicpath-path="PortfolioHero.tsx" />
      </>;
  }
  return <>
      <motion.div data-magicpath-motion-tag="motion.div" className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full pointer-events-none blur-[140px]" style={{
      background: 'radial-gradient(circle, rgba(239, 68, 68, 0.25) 0%, rgba(249, 115, 22, 0.15) 40%, transparent 70%)'
    }} animate={{
      scale: [1, 1.2, 1],
      opacity: [0.3, 0.5, 0.3],
      x: ['-50%', '-45%', '-50%']
    }} transition={{
      duration: 12,
      repeat: Infinity,
      ease: "easeInOut"
    }} data-magicpath-id="21" data-magicpath-path="PortfolioHero.tsx" />
      <motion.div data-magicpath-motion-tag="motion.div" className="absolute top-1/3 right-0 w-[700px] h-[700px] rounded-full pointer-events-none blur-[160px]" style={{
      background: 'radial-gradient(circle, rgba(249, 115, 22, 0.2) 0%, rgba(251, 146, 60, 0.1) 50%, transparent 80%)'
    }} animate={{
      scale: [1, 1.15, 1],
      opacity: [0.25, 0.45, 0.25],
      y: [0, 50, 0]
    }} transition={{
      duration: 15,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 2
    }} data-magicpath-id="22" data-magicpath-path="PortfolioHero.tsx" />
      <motion.div data-magicpath-motion-tag="motion.div" className="absolute bottom-1/4 left-0 w-[600px] h-[600px] rounded-full pointer-events-none blur-[140px]" style={{
      background: 'radial-gradient(circle, rgba(147, 51, 234, 0.18) 0%, rgba(168, 85, 247, 0.1) 50%, transparent 75%)'
    }} animate={{
      scale: [1, 1.25, 1],
      opacity: [0.2, 0.4, 0.2],
      x: [0, 80, 0]
    }} transition={{
      duration: 18,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 4
    }} data-magicpath-id="23" data-magicpath-path="PortfolioHero.tsx" />
      <motion.div data-magicpath-motion-tag="motion.div" className="absolute top-2/3 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none blur-[120px]" style={{
      background: 'radial-gradient(circle, rgba(251, 113, 133, 0.15) 0%, rgba(244, 63, 94, 0.08) 60%, transparent 80%)'
    }} animate={{
      scale: [1, 1.3, 1],
      opacity: [0.2, 0.35, 0.2],
      rotate: [0, 90, 0]
    }} transition={{
      duration: 20,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 6
    }} data-magicpath-id="24" data-magicpath-path="PortfolioHero.tsx" />
    </>;
});
AnimatedOrbs.displayName = "AnimatedOrbs";

// Main Component
export const PortfolioHero = () => {
  const [emailCopied, setEmailCopied] = useState(false);
  const handleEmailClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText("zaballeroglenn052901@gmail.com");
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  }, []);
  const handleCollaborateClick = useCallback(() => {
    const contactSection = document.getElementById('contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }, []);
  const projects = [{
    title: "E-Commerce Platform",
    category: "Web Design",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
    mpid: "c30e09fa-d37f-4930-aa4a-d48f41f2bf31"
  }, {
    title: "Mobile Banking App",
    category: "UI/UX Design",
    imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2074&auto=format&fit=crop",
    mpid: "f2f45ff1-a546-4951-9ae5-c3d90cd1e332"
  }, {
    title: "Brand Identity System",
    category: "Branding",
    imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
    mpid: "7262d352-285a-4616-a0b0-cbba5ea5c071"
  }, {
    title: "SaaS Dashboard",
    category: "Product Design",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    mpid: "b6352f85-6159-42ba-baa2-583e72b6bf0f"
  }, {
    title: "Wellness & Fitness App",
    category: "Mobile Design",
    imageUrl: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
    mpid: "98f1a8bf-e0b5-40e1-b47b-1aa964252ffd"
  }, {
    title: "Creative Portfolio",
    category: "Web Development",
    imageUrl: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2070&auto=format&fit=crop",
    mpid: "fd6f52ac-0f58-40c9-850f-60baf9bd2c5e"
  }] as any[];
  const traits = ['Passionate', 'Problem Solver', 'Trendy', 'Designer'];
  const brands = [{
    name: 'FIGMA',
    isActive: false,
    mpid: "5b3ee2a7-7134-45b6-ab6f-ea38cf4f63ea"
  }, {
    name: 'MAGICPATH',
    isActive: false,
    mpid: "12cb28f7-68c2-4db5-87d8-b289820fb6e9"
  }, {
    name: 'v0',
    isActive: true,
    mpid: "f9b8aa19-e0ae-480e-bd05-ecd863bb3e50"
  }, {
    name: 'magicpatterns',
    isActive: false,
    mpid: "dcc42e37-d4db-4b6a-99cc-594fee4e24d2"
  }] as any[];
  return <SortableContainer dndKitId="6f2d7fe6-6cc7-49af-b6d3-1ada0c02403c" containerType="regular" prevTag="div" className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500 selection:text-white overflow-hidden flex flex-col relative" data-magicpath-id="25" data-magicpath-path="PortfolioHero.tsx">
      
      {/* Dotted Pattern Background */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none" style={{
      backgroundImage: `radial-gradient(circle, rgba(249, 115, 22, 0.4) 1px, transparent 1px)`,
      backgroundSize: '24px 24px'
    }} data-magicpath-id="26" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Enhanced Background System */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
      backgroundRepeat: 'repeat'
    }} data-magicpath-id="27" data-magicpath-path="PortfolioHero.tsx" />
      
      <AnimatedOrbs data-magicpath-id="28" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Localized Gradient Accents - Top Hero Area */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none" style={{
      background: 'radial-gradient(ellipse at center, rgba(249, 115, 22, 0.12) 0%, transparent 70%)'
    }} data-magicpath-id="29" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Localized Gradient Accents - Left Side */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[500px] pointer-events-none" style={{
      background: 'radial-gradient(ellipse at left, rgba(168, 85, 247, 0.08) 0%, transparent 60%)'
    }} data-magicpath-id="30" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Localized Gradient Accents - Right Side */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[500px] pointer-events-none" style={{
      background: 'radial-gradient(ellipse at right, rgba(239, 68, 68, 0.08) 0%, transparent 60%)'
    }} data-magicpath-id="31" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Localized Gradient Accents - Bottom Portfolio Section */}
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[400px] pointer-events-none" style={{
      background: 'radial-gradient(circle at center, rgba(251, 146, 60, 0.06) 0%, transparent 65%)'
    }} data-magicpath-id="32" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Animated Mesh Grid */}
      <motion.div data-magicpath-motion-tag="motion.div" className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{
      backgroundImage: `linear-gradient(rgba(249, 115, 22, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(249, 115, 22, 0.3) 1px, transparent 1px)`,
      backgroundSize: '120px 120px'
    }} animate={{
      backgroundPosition: ['0px 0px', '120px 120px']
    }} transition={{
      duration: 25,
      repeat: Infinity,
      ease: "linear"
    }} data-magicpath-id="33" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Vignette Effect */}
      <div className="absolute inset-0 pointer-events-none" style={{
      background: 'radial-gradient(ellipse at center, transparent 0%, rgba(5, 5, 5, 0.4) 100%)'
    }} data-magicpath-id="34" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Header */}
      <SortableContainer dndKitId="3bb88603-6093-4dd3-baba-e661e54874e5" containerType="regular" prevTag="header" className="w-full p-8 flex justify-between items-start z-50 relative" data-magicpath-id="35" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="73996e42-4109-41af-bd3a-72f7615e2b5f" containerType="regular" prevTag="div" className="flex flex-col gap-8" data-magicpath-id="36" data-magicpath-path="PortfolioHero.tsx">
          <SortableContainer dndKitId="be2a4b7b-5d60-4a72-b00d-ca5e1828133d" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: -20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5" data-magicpath-id="37" data-magicpath-path="PortfolioHero.tsx">
            <Zap className="w-5 h-5 text-orange-500 fill-orange-500" aria-hidden="true" data-magicpath-id="38" data-magicpath-path="PortfolioHero.tsx" />
            <span className="font-medium text-sm" data-magicpath-id="39" data-magicpath-path="PortfolioHero.tsx">Glenn.Design</span>
          </SortableContainer>

          <SortableContainer dndKitId="89005b27-231b-4731-980e-6e0a5422eb63" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          x: -20
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          delay: 0.2,
          duration: 0.6
        }} className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5" role="status" data-magicpath-id="40" data-magicpath-path="PortfolioHero.tsx">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true" data-magicpath-id="41" data-magicpath-path="PortfolioHero.tsx" />
            <span className="text-xs text-neutral-300 uppercase tracking-wide" data-magicpath-id="42" data-magicpath-path="PortfolioHero.tsx">Available for work</span>
          </SortableContainer>
        </SortableContainer>

        <SortableContainer dndKitId="43659f5d-9241-4868-b5bf-6b09fc01a2b6" containerType="regular" prevTag="div" className="hidden lg:flex flex-col items-center gap-4 fixed right-8 top-8 z-50" data-magicpath-id="43" data-magicpath-path="PortfolioHero.tsx">
          <div className="h-24 w-[1px] bg-gradient-to-b from-transparent to-white/20" aria-hidden="true" data-magicpath-id="44" data-magicpath-path="PortfolioHero.tsx" />
          <a href="tel:+442079460958" className="writing-vertical-rl text-neutral-500 text-xs tracking-widest rotate-180 hover:text-orange-500 transition-colors" style={{
          writingMode: 'vertical-rl'
        }} data-magicpath-id="45" data-magicpath-path="PortfolioHero.tsx">+63 915 132 4807</a>
        </SortableContainer>
      </SortableContainer>

      {/* Main Hero Content */}
      <SortableContainer dndKitId="9db9661a-ebee-4737-b639-6e3b26df5b71" containerType="regular" prevTag="main" className="flex-1 flex flex-col justify-center relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="46" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="09e889b6-4b15-4122-bf4f-64486c6d1a7e" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full min-h-[600px]" data-magicpath-id="47" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Left Text */}
          <SortableContainer dndKitId="546accd0-923d-4a6d-831e-aa2d3e2d619f" containerType="regular" prevTag="div" className="lg:col-span-3 order-2 lg:order-1 relative z-20" data-magicpath-id="48" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="938320c0-2bc3-4301-aca5-75dfbd1f6ee3" containerType="regular" prevTag="motion.div" initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.4,
            duration: 0.6
          }} data-magicpath-id="49" data-magicpath-path="PortfolioHero.tsx">
              <h1 className="text-2xl lg:text-3xl font-light leading-snug text-neutral-200 max-w-xs" data-magicpath-id="50" data-magicpath-path="PortfolioHero.tsx">
                Product Designer shaping <span className="text-white font-medium" data-magicpath-id="51" data-magicpath-path="PortfolioHero.tsx">digital experiences</span> that users love
              </h1>
            </SortableContainer>
          </SortableContainer>

          {/* Center Image */}
          <SortableContainer dndKitId="59d84c12-c19f-45e8-8b48-034e308f786d" containerType="regular" prevTag="div" className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center items-center h-[500px] lg:h-[700px]" data-magicpath-id="52" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="35132fca-c666-4e73-821d-f1d628dc3244" containerType="regular" prevTag="motion.div" initial={{
            opacity: 0,
            scale: 0.95
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            duration: 0.8,
            ease: "easeOut"
          }} className="relative z-10 w-full h-full max-w-md mx-auto" data-magicpath-id="53" data-magicpath-path="PortfolioHero.tsx">
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-20" data-magicpath-id="54" data-magicpath-path="PortfolioHero.tsx" />
              <img src="https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?q=80&w=1364&auto=format&fit=crop" alt="Portrait of Glenn, Product Designer" className="w-full h-full object-cover object-top rounded-t-full opacity-90" style={{
              maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'
            }} loading="eager" data-magicpath-id="55" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>

            <motion.h2 data-magicpath-motion-tag="motion.h2" initial={{
            opacity: 0,
            y: 40
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.3,
            duration: 0.8
          }} className="absolute bottom-20 lg:bottom-1/4 left-1/2 -translate-x-1/2 text-[18vw] lg:text-[12rem] font-bold tracking-tighter text-white leading-none z-20 mix-blend-overlay opacity-90 select-none pointer-events-none" aria-hidden="true" data-magicpath-id="56" data-magicpath-path="PortfolioHero.tsx">
              Glenn
            </motion.h2>
          </SortableContainer>

          {/* Right CTA */}
          <SortableContainer dndKitId="9d18c11e-4c3b-4a0c-b242-1d759a2453bc" containerType="regular" prevTag="nav" className="lg:col-span-3 order-3 lg:order-3 flex flex-col items-end gap-12 relative z-20" data-magicpath-id="57" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="94d8a69c-21c2-4555-a47e-067d9d2c3fb4" containerType="regular" prevTag="motion.button" onClick={handleCollaborateClick} whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} className="group bg-orange-500 hover:bg-orange-400 text-white px-6 py-3 rounded-full flex items-center gap-3 font-medium transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" aria-label="Contact for collaboration" data-magicpath-id="58" data-magicpath-path="PortfolioHero.tsx">
              <SortableContainer dndKitId="833ca76b-bb74-4323-ac31-e936325523ac" containerType="regular" prevTag="div" className="bg-black/10 rounded-full p-1 group-hover:bg-black/20 transition-colors" data-magicpath-id="59" data-magicpath-path="PortfolioHero.tsx">
                <ArrowRight className="w-4 h-4" aria-hidden="true" data-magicpath-id="60" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>
              Let's Collaborate
            </SortableContainer>

            <SortableContainer dndKitId="697709f1-ffbf-47f4-b3fb-e6fb168b581a" containerType="regular" prevTag="div" className="flex flex-col gap-4" role="navigation" aria-label="Social media links" data-magicpath-id="61" data-magicpath-path="PortfolioHero.tsx">
              <SocialIcon Icon={Facebook} href="https://facebook.com" label="Facebook profile" data-magicpath-id="62" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Linkedin} href="https://linkedin.com" label="LinkedIn profile" data-magicpath-id="63" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Instagram} href="https://instagram.com" label="Instagram profile" data-magicpath-id="64" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>

        {/* Bottom Section */}
        <SortableContainer dndKitId="d57b9c93-c28b-4612-be2e-c75d5f401889" containerType="regular" prevTag="div" className="w-full pb-12 mt-auto relative z-20" data-magicpath-id="65" data-magicpath-path="PortfolioHero.tsx">
          <motion.p data-magicpath-motion-tag="motion.p" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 0.8
        }} className="text-center text-neutral-500 mb-8 font-light" data-magicpath-id="66" data-magicpath-path="PortfolioHero.tsx">
            Tools I use to craft exceptional digital experiences
          </motion.p>
          
          <SortableContainer dndKitId="ad45804c-701f-4d36-8843-318431a13a38" containerType="collection" prevTag="motion.div" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 1,
          duration: 0.6
        }} className="grid grid-cols-2 md:grid-cols-4 w-full max-w-5xl mx-auto" data-magicpath-id="67" data-magicpath-path="PortfolioHero.tsx">
            {brands.map(brand => <BrandCard key={brand.name} name={brand.name} isActive={brand.isActive} data-magicpath-uuid={(brand as any)["mpid"] ?? "unsafe"} data-magicpath-id="68" data-magicpath-path="PortfolioHero.tsx" />)}
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Introduction Section */}
      <SortableContainer dndKitId="573d1705-6c62-4e96-bb2c-1c4aee1d137d" containerType="regular" prevTag="section" className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="69" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="53bea7e6-a515-4f8f-acd5-ead59dc50a76" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="70" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="e3fd32ee-5ea2-45bc-b797-9a1b79c129b1" containerType="regular" prevTag="motion.div" initial={{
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
        }} className="flex justify-center mb-12" data-magicpath-id="71" data-magicpath-path="PortfolioHero.tsx">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500" aria-hidden="true" data-magicpath-id="72" data-magicpath-path="PortfolioHero.tsx">
              <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="currentColor" data-magicpath-id="73" data-magicpath-path="PortfolioHero.tsx" />
            </svg>
          </SortableContainer>

          <SortableContainer dndKitId="a73f4b1d-b315-41c9-83a9-6ea7d4d16043" containerType="regular" prevTag="motion.div" initial={{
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
        }} className="text-center mb-16" data-magicpath-id="74" data-magicpath-path="PortfolioHero.tsx">
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-neutral-300 max-w-5xl mx-auto" data-magicpath-id="75" data-magicpath-path="PortfolioHero.tsx">
              I'm Glenn — a Product Designer specializing in elegant, intuitive, and performance-driven digital experiences.
              Currently based in the Philippines, partnering with visionary founders and global teams.
            </p>
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-neutral-300 max-w-5xl mx-auto mt-8" data-magicpath-id="76" data-magicpath-path="PortfolioHero.tsx">
              My work blends strategy, aesthetics, and precision to create products that feel effortless to use and impossible to ignore.
              From early concepts to polished interfaces, I shape digital experiences that elevate brands and move businesses forward.
            </p>
          </SortableContainer>

          <SortableContainer dndKitId="fba0c6f4-dda3-4219-bd0d-855d869bcdb1" containerType="collection" prevTag="motion.div" initial={{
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
        }} className="flex flex-wrap justify-center items-center gap-6 md:gap-8" data-magicpath-id="77" data-magicpath-path="PortfolioHero.tsx">
            {traits.map((trait, index) => <motion.div data-magicpath-motion-tag="motion.div" key={trait} initial={{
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
          }} className="flex items-center gap-3" data-magicpath-uuid={(trait as any)["mpid"] ?? "unsafe"} data-magicpath-id="78" data-magicpath-path="PortfolioHero.tsx">
                <div className="w-2 h-2 bg-neutral-600 rounded-sm" aria-hidden="true" data-magicpath-uuid={(trait as any)["mpid"] ?? "unsafe"} data-magicpath-id="79" data-magicpath-path="PortfolioHero.tsx" />
                <span className="text-neutral-400 text-lg md:text-xl font-light tracking-wide" data-magicpath-uuid={(trait as any)["mpid"] ?? "unsafe"} data-magicpath-id="80" data-magicpath-path="PortfolioHero.tsx">
                  {trait}
                </span>
              </motion.div>)}
          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Portfolio Section */}
      <SortableContainer dndKitId="d5dbbcfd-055e-441a-baf7-f5608a3721c5" containerType="regular" prevTag="section" className="w-full relative z-10 bg-gradient-to-b from-transparent to-black/50 py-24" data-magicpath-id="81" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="5d430be3-9505-4dd0-bd82-8964749915e2" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="82" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="22b91273-c3c3-461c-8dc2-de5237cbdb6b" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="mb-16" data-magicpath-id="83" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="475e33bc-6aba-4c75-88b9-0e2630829341" containerType="regular" prevTag="div" className="flex items-center gap-3 mb-6" data-magicpath-id="84" data-magicpath-path="PortfolioHero.tsx">
              <div className="h-[1px] w-12 bg-orange-500" aria-hidden="true" data-magicpath-id="85" data-magicpath-path="PortfolioHero.tsx" />
              <span className="text-orange-500 text-sm uppercase tracking-widest" data-magicpath-id="86" data-magicpath-path="PortfolioHero.tsx">Selected Work</span>
            </SortableContainer>
            <h2 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6" data-magicpath-id="87" data-magicpath-path="PortfolioHero.tsx">
              Featured <span className="text-neutral-500" data-magicpath-id="88" data-magicpath-path="PortfolioHero.tsx">Projects</span>
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl" data-magicpath-id="89" data-magicpath-path="PortfolioHero.tsx">
              Explore a curated selection of my recent design work, from web applications to brand experiences.
            </p>
          </SortableContainer>

          <SortableContainer dndKitId="1f189743-37d6-4f9f-9554-7c7eb0b8bc1e" containerType="collection" prevTag="div" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-magicpath-id="90" data-magicpath-path="PortfolioHero.tsx">
            {projects.map(project => <ProjectCard key={project.title} {...project} data-magicpath-uuid={(project as any)["mpid"] ?? "unsafe"} data-magicpath-id="91" data-magicpath-path="PortfolioHero.tsx" />)}
          </SortableContainer>

          <SortableContainer dndKitId="1a2944b2-008c-461e-937d-b2f223415ab0" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0
        }} whileInView={{
          opacity: 1
        }} viewport={{
          once: true
        }} transition={{
          delay: 0.4
        }} className="flex justify-center mt-16" data-magicpath-id="92" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="2e8b4dad-5386-4bd3-a865-ce1c4ac622a0" containerType="regular" prevTag="motion.button" whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-orange-500/50 text-white px-8 py-4 rounded-full flex items-center gap-3 font-medium transition-all focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" data-magicpath-id="93" data-magicpath-path="PortfolioHero.tsx" style={{
            display: "none"
          }}>
              View All Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" data-magicpath-id="94" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* About Section */}
      <SortableContainer dndKitId="d58a6428-664a-485d-89d8-1782ae68c616" containerType="regular" prevTag="section" className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="95" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="ab4baa2c-10cf-45fd-b610-d0bf23802aee" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="96" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="8ff8fa03-ff9f-4fe2-bf28-f54379854c07" containerType="regular" prevTag="motion.div" initial={{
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
        }} className="flex justify-center mb-16" data-magicpath-id="97" data-magicpath-path="PortfolioHero.tsx">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500" aria-hidden="true" data-magicpath-id="98" data-magicpath-path="PortfolioHero.tsx">
              <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="currentColor" data-magicpath-id="99" data-magicpath-path="PortfolioHero.tsx" />
            </svg>
          </SortableContainer>

          <SortableContainer dndKitId="49a54d7a-96a5-48da-80fa-0a851ce45593" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center" data-magicpath-id="100" data-magicpath-path="PortfolioHero.tsx">
            
            <SortableContainer dndKitId="44c088f7-fb24-47e5-9d64-34fc58a23b21" containerType="regular" prevTag="motion.div" initial={{
            opacity: 0,
            x: -40
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }} className="space-y-8" data-magicpath-id="101" data-magicpath-path="PortfolioHero.tsx">
              
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1]" data-magicpath-id="102" data-magicpath-path="PortfolioHero.tsx">
                <span className="text-white" data-magicpath-id="103" data-magicpath-path="PortfolioHero.tsx">ABOUT GLENN</span>
              </h2>

              <SortableContainer dndKitId="cd004cc4-908e-4370-bac8-26ffe92146aa" containerType="regular" prevTag="div" className="space-y-6 text-neutral-300 text-base md:text-lg leading-relaxed" data-magicpath-id="104" data-magicpath-path="PortfolioHero.tsx">
                <p data-magicpath-id="105" data-magicpath-path="PortfolioHero.tsx">
                  I'm Glenn, a <span className="text-white font-medium" data-magicpath-id="106" data-magicpath-path="PortfolioHero.tsx">Product Designer</span> dedicated to crafting intuitive, beautifully engineered digital experiences.
                </p>
                <p data-magicpath-id="107" data-magicpath-path="PortfolioHero.tsx">
                  Based in the Philippines, I blend strategy, aesthetics, and usability to design products that don't just look exceptional — they work flawlessly.
                </p>
                <p className="mt-8" data-magicpath-id="108" data-magicpath-path="PortfolioHero.tsx">
                  With a focus on clarity, precision, and meaningful interaction, I create interfaces that feel effortless to use and unforgettable to experience.
                </p>
              </SortableContainer>

              <SortableContainer dndKitId="8475492d-0fc9-4882-a17e-1034d33e8fa7" containerType="regular" prevTag="motion.button" whileHover={{
              x: 10
            }} transition={{
              duration: 0.3
            }} className="group flex items-center gap-3 text-orange-500 text-lg font-medium mt-8 focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="109" data-magicpath-path="PortfolioHero.tsx">
                <span data-magicpath-id="110" data-magicpath-path="PortfolioHero.tsx">About Us</span>
                <SortableContainer dndKitId="1ba9527c-3b4b-4d6c-962d-ce966253a80b" containerType="regular" prevTag="div" className="flex items-center gap-1" data-magicpath-id="111" data-magicpath-path="PortfolioHero.tsx">
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" data-magicpath-id="112" data-magicpath-path="PortfolioHero.tsx" />
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform delay-75" aria-hidden="true" data-magicpath-id="113" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
              </SortableContainer>
            </SortableContainer>

            <SortableContainer dndKitId="c9e90950-8ebd-469b-9834-67d85bceab1e" containerType="regular" prevTag="motion.div" initial={{
            opacity: 0,
            x: 40
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }} className="relative h-[600px] lg:h-[700px]" data-magicpath-id="114" data-magicpath-path="PortfolioHero.tsx">
              <SortableContainer dndKitId="004991aa-24e9-4864-85d5-184d83650617" containerType="regular" prevTag="div" className="relative w-full h-full rounded-3xl overflow-hidden" data-magicpath-id="115" data-magicpath-path="PortfolioHero.tsx">
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" data-magicpath-id="116" data-magicpath-path="PortfolioHero.tsx" />
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1287&auto=format&fit=crop" alt="Glenn - Product Designer" className="w-full h-full object-cover object-center" loading="lazy" data-magicpath-id="117" data-magicpath-path="PortfolioHero.tsx" />
                <div className="absolute inset-0 rounded-3xl border border-white/10" data-magicpath-id="118" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>
            </SortableContainer>

          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Social Media Marquee Section */}
      <SortableContainer dndKitId="cc283a2d-a03e-4fe5-8cd8-80b2a7e8960f" containerType="regular" prevTag="section" className="w-full relative z-10 py-24 overflow-hidden border-y border-white/10" aria-label="Social media links" data-magicpath-id="119" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="1fe92de2-1755-4096-81b3-0e24837fbe30" containerType="regular" prevTag="div" className="relative" data-magicpath-id="120" data-magicpath-path="PortfolioHero.tsx">
          <div className="flex" data-magicpath-id="121" data-magicpath-path="PortfolioHero.tsx">
            {[...Array(2)].map((_, groupIndex) => <SortableContainer dndKitId="cb540de6-82a4-4292-9d7e-0f6aeb1972ac" containerType="regular" prevTag="motion.div" key={groupIndex} initial={{
            x: 0
          }} animate={{
            x: "-100%"
          }} transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }} className="flex items-center gap-24 pr-24 shrink-0" data-magicpath-id="122" data-magicpath-path="PortfolioHero.tsx">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="123" data-magicpath-path="PortfolioHero.tsx">
                  <SortableContainer dndKitId="7bce33dd-7df0-4083-a11f-5a77f29b4e59" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="124" data-magicpath-path="PortfolioHero.tsx">
                    <Facebook className="w-8 h-8 text-black fill-black" data-magicpath-id="125" data-magicpath-path="PortfolioHero.tsx" />
                  </SortableContainer>
                  <span className="text-6xl font-bold text-neutral-600 tracking-tight" data-magicpath-id="126" data-magicpath-path="PortfolioHero.tsx">Facebook</span>
                </a>
                <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" data-magicpath-id="127" data-magicpath-path="PortfolioHero.tsx" />
                
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="128" data-magicpath-path="PortfolioHero.tsx">
                  <SortableContainer dndKitId="b7221f3b-24fd-4ccb-bf7e-7650ff4f9e72" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="129" data-magicpath-path="PortfolioHero.tsx">
                    <Linkedin className="w-8 h-8 text-black fill-black" data-magicpath-id="130" data-magicpath-path="PortfolioHero.tsx" />
                  </SortableContainer>
                  <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="131" data-magicpath-path="PortfolioHero.tsx">LinkedIn</span>
                </a>
                <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" data-magicpath-id="132" data-magicpath-path="PortfolioHero.tsx" />
                
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="133" data-magicpath-path="PortfolioHero.tsx">
                  <SortableContainer dndKitId="bb834745-0087-4a27-ac0c-4f32fc308b5e" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="134" data-magicpath-path="PortfolioHero.tsx">
                    <Instagram className="w-8 h-8 text-black fill-black" data-magicpath-id="135" data-magicpath-path="PortfolioHero.tsx" />
                  </SortableContainer>
                  <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="136" data-magicpath-path="PortfolioHero.tsx">Instagram</span>
                </a>
                <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" data-magicpath-id="137" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>)}
          </div>
        </SortableContainer>
      </SortableContainer>

      {/* Contact Section */}
      <SortableContainer dndKitId="109da45d-ab5e-48cb-837f-b7fa68497cb7" containerType="regular" prevTag="section" id="contact-section" className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="138" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="e48a48e1-6a88-48d6-9d2b-d675d342c4f5" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="139" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="8bca3bd6-fdad-4722-9698-98fbaf888ea7" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          y: 40
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.8
        }} className="relative rounded-[40px] border-2 border-orange-500/50 bg-gradient-to-br from-neutral-900/50 to-black/50 backdrop-blur-sm p-16 md:p-24 overflow-hidden" data-magicpath-id="140" data-magicpath-path="PortfolioHero.tsx">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/10 blur-[150px] rounded-full pointer-events-none" data-magicpath-id="141" data-magicpath-path="PortfolioHero.tsx" />
            
            <SortableContainer dndKitId="5379c406-8487-4d29-b915-ea11bb8618d3" containerType="regular" prevTag="div" className="relative z-10 text-center space-y-8" data-magicpath-id="142" data-magicpath-path="PortfolioHero.tsx">
              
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
            }} className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight" data-magicpath-id="143" data-magicpath-path="PortfolioHero.tsx">
                Let's work together!
              </motion.h2>

              <SortableContainer dndKitId="5cd16b10-9b67-4c8a-9d67-bb77d7d6bfdc" containerType="regular" prevTag="motion.div" initial={{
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
            }} className="inline-flex items-center gap-3 mt-12 relative" data-magicpath-id="144" data-magicpath-path="PortfolioHero.tsx">
                <button onClick={handleEmailClick} className="text-2xl md:text-3xl lg:text-4xl text-neutral-300 hover:text-orange-500 transition-colors duration-300 font-light tracking-wide focus:outline-none focus:ring-2 focus:ring-orange-500 rounded px-4 py-2" aria-label="Copy email address" data-magicpath-id="145" data-magicpath-path="PortfolioHero.tsx">
                  zaballeroglenn052901@gmail.com
                </button>
                {emailCopied && <motion.span data-magicpath-motion-tag="motion.span" initial={{
                opacity: 0,
                y: 10
              }} animate={{
                opacity: 1,
                y: 0
              }} exit={{
                opacity: 0
              }} className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-green-500" data-magicpath-id="146" data-magicpath-path="PortfolioHero.tsx">
                    Email copied!
                  </motion.span>}
              </SortableContainer>

              <motion.div data-magicpath-motion-tag="motion.div" initial={{
              scaleX: 0
            }} whileInView={{
              scaleX: 1
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.8,
              delay: 0.6
            }} className="w-full max-w-md mx-auto h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent mt-12" data-magicpath-id="147" data-magicpath-path="PortfolioHero.tsx" />

            </SortableContainer>
          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Footer */}
      <SortableContainer dndKitId="cd1e81c8-0bd5-4e22-8b6a-9f42f92899d2" containerType="regular" prevTag="footer" className="w-full relative z-10 border-t border-white/10 py-12 px-6 lg:px-12 bg-black/50" data-magicpath-id="148" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="422983e7-12b1-4a89-a827-8d012b6b2cc5" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="149" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="0a1f0fc5-12d1-491a-9a65-aaa389302827" containerType="regular" prevTag="div" className="flex flex-col md:flex-row justify-between items-center gap-8" data-magicpath-id="150" data-magicpath-path="PortfolioHero.tsx">
            
            <SortableContainer dndKitId="21f36d0b-f77d-4449-90d3-3313223f0c78" containerType="regular" prevTag="div" className="flex items-center gap-3" data-magicpath-id="151" data-magicpath-path="PortfolioHero.tsx">
              <Zap className="w-5 h-5 text-orange-500 fill-orange-500" aria-hidden="true" data-magicpath-id="152" data-magicpath-path="PortfolioHero.tsx" />
              <span className="text-white font-medium text-lg" data-magicpath-id="153" data-magicpath-path="PortfolioHero.tsx">Glenn.Design</span>
            </SortableContainer>

            <div className="text-neutral-500 text-sm" data-magicpath-id="154" data-magicpath-path="PortfolioHero.tsx">
              © 2025 Glenn. All rights reserved.
            </div>

            <SortableContainer dndKitId="88f1bdb5-463c-4732-b1a6-667b721d413a" containerType="regular" prevTag="nav" className="flex items-center gap-4" aria-label="Footer social links" data-magicpath-id="155" data-magicpath-path="PortfolioHero.tsx">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 rounded p-1" aria-label="Facebook" data-magicpath-id="156" data-magicpath-path="PortfolioHero.tsx">
                <Facebook className="w-5 h-5" data-magicpath-id="157" data-magicpath-path="PortfolioHero.tsx" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 rounded p-1" aria-label="LinkedIn" data-magicpath-id="158" data-magicpath-path="PortfolioHero.tsx">
                <Linkedin className="w-5 h-5" data-magicpath-id="159" data-magicpath-path="PortfolioHero.tsx" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 rounded p-1" aria-label="Instagram" data-magicpath-id="160" data-magicpath-path="PortfolioHero.tsx">
                <Instagram className="w-5 h-5" data-magicpath-id="161" data-magicpath-path="PortfolioHero.tsx" />
              </a>
            </SortableContainer>

          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Decorative vertical lines */}
      <SortableContainer dndKitId="a1563d35-0c90-48dc-8929-a51e20c0503b" containerType="regular" prevTag="div" className="absolute inset-0 pointer-events-none flex justify-center w-full max-w-[1400px] mx-auto opacity-10" aria-hidden="true" data-magicpath-id="162" data-magicpath-path="PortfolioHero.tsx">
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-1/4" data-magicpath-id="163" data-magicpath-path="PortfolioHero.tsx" />
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-3/4" data-magicpath-id="164" data-magicpath-path="PortfolioHero.tsx" />
      </SortableContainer>

    </SortableContainer>;
};