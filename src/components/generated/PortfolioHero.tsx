import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React, { useState, memo, useCallback } from "react";
import { ArrowRight, Facebook, Linkedin, Instagram, Check, Zap, ExternalLink, MessageCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";

// Memoized Helper Components
const SocialIcon = memo(({
  Icon,
  href,
  label
}: {
  Icon: React.ElementType;
  href: string;
  label: string;
}) => <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" data-magicpath-id="0" data-magicpath-path="PortfolioHero.tsx">
    <Icon className="w-4 h-4 text-white" data-magicpath-id="1" data-magicpath-path="PortfolioHero.tsx" />
  </a>);
SocialIcon.displayName = "SocialIcon";
const BrandCard = memo(({
  name,
  isActive = false
}: {
  name: string;
  isActive?: boolean;
}) => <SortableContainer dndKitId="25bac288-ddf9-466e-8c70-57965e5dd8c9" containerType="regular" prevTag="div" className={`
      h-32 border border-white/10 flex items-center justify-center relative group overflow-hidden transition-all duration-300
      ${isActive ? 'border-orange-500/50' : 'hover:border-white/20'}
    `} data-magicpath-id="2" data-magicpath-path="PortfolioHero.tsx">
    <div className="absolute inset-0 bg-gradient-to-b from-orange-500/20 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" data-magicpath-id="3" data-magicpath-path="PortfolioHero.tsx" />
    <SortableContainer dndKitId="9a84da79-7949-4d47-8770-e1d11aac4ebe" containerType="regular" prevTag="div" className="flex items-center gap-2 z-10" data-magicpath-id="4" data-magicpath-path="PortfolioHero.tsx">
      {isActive && <SortableContainer dndKitId="cf5416f0-8487-47dc-b797-31639c5cdc77" containerType="regular" prevTag="div" className="bg-white text-black p-0.5 rounded-sm" data-magicpath-id="5" data-magicpath-path="PortfolioHero.tsx">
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
}) => <SortableContainer dndKitId="9c099344-0702-4c59-b83c-68c5a298e159" containerType="regular" prevTag="motion.article" initial={{
  opacity: 0,
  y: 30
}} whileInView={{
  opacity: 1,
  y: 0
}} viewport={{
  once: true,
  amount: 0.3
}} transition={{
  duration: 0.6
}} className="group relative overflow-hidden cursor-pointer bg-white/5 backdrop-blur-sm border border-white/10 hover:border-orange-500/50 transition-all duration-300 focus-within:ring-2 focus-within:ring-orange-500" data-magicpath-id="8" data-magicpath-path="PortfolioHero.tsx">
    <SortableContainer dndKitId="e71b3d84-c0da-4738-9c92-5cc8ceb183c3" containerType="regular" prevTag="div" className="aspect-[4/3] overflow-hidden" data-magicpath-id="9" data-magicpath-path="PortfolioHero.tsx">
      <img src={imageUrl} alt={title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-magicpath-id="10" data-magicpath-path="PortfolioHero.tsx" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" data-magicpath-id="11" data-magicpath-path="PortfolioHero.tsx" />
    </SortableContainer>
    <SortableContainer dndKitId="73737862-8fc5-428a-baed-1dbe1ddb6d4f" containerType="regular" prevTag="div" className="absolute bottom-0 left-0 right-0 p-6 z-10" data-magicpath-id="12" data-magicpath-path="PortfolioHero.tsx">
      <SortableContainer dndKitId="f524070b-307a-44b3-8bca-f51ee1cdd894" containerType="regular" prevTag="div" className="flex items-start justify-between" data-magicpath-id="13" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="ce34504d-d414-4ffa-9131-0e2c4bbcd630" containerType="regular" prevTag="div" data-magicpath-id="14" data-magicpath-path="PortfolioHero.tsx">
          <p className="text-orange-500 text-xs uppercase tracking-wider mb-2" data-magicpath-id="15" data-magicpath-path="PortfolioHero.tsx">{category}</p>
          <h3 className="text-white text-xl font-semibold" data-magicpath-id="16" data-magicpath-path="PortfolioHero.tsx">{title}</h3>
        </SortableContainer>
        <SortableContainer dndKitId="fadc4c53-0c36-4edb-8838-080ab7058e33" containerType="regular" prevTag="div" className="bg-white/10 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" data-magicpath-id="17" data-magicpath-path="PortfolioHero.tsx">
          <ExternalLink className="w-4 h-4 text-white" aria-hidden="true" data-magicpath-id="18" data-magicpath-path="PortfolioHero.tsx" />
        </SortableContainer>
      </SortableContainer>
    </SortableContainer>
  </SortableContainer>) as any;
ProjectCard.displayName = "ProjectCard";

// Static Background Components
const StaticOrbs = memo(() => {
  return <>
      {/* Main center glow - more vibrant */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full pointer-events-none blur-[140px] opacity-40" style={{
      background: 'radial-gradient(circle, rgba(249, 115, 22, 0.4) 0%, rgba(239, 68, 68, 0.25) 40%, transparent 70%)'
    }} data-magicpath-id="19" data-magicpath-path="PortfolioHero.tsx" />
      {/* Right side glow - enhanced */}
      <div className="absolute top-1/3 right-0 w-[700px] h-[700px] rounded-full pointer-events-none blur-[160px] opacity-35" style={{
      background: 'radial-gradient(circle, rgba(249, 115, 22, 0.35) 0%, rgba(251, 146, 60, 0.2) 50%, transparent 80%)'
    }} data-magicpath-id="20" data-magicpath-path="PortfolioHero.tsx" />
      {/* Additional purple glow - left */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] rounded-full pointer-events-none blur-[150px] opacity-25" style={{
      background: 'radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, rgba(139, 92, 246, 0.15) 50%, transparent 80%)'
    }} data-magicpath-id="21" data-magicpath-path="PortfolioHero.tsx" />
      {/* Bottom center glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full pointer-events-none blur-[140px] opacity-30" style={{
      background: 'radial-gradient(ellipse at center, rgba(251, 146, 60, 0.3) 0%, rgba(249, 115, 22, 0.2) 40%, transparent 70%)'
    }} data-magicpath-id="22" data-magicpath-path="PortfolioHero.tsx" />
    </>;
});
StaticOrbs.displayName = "StaticOrbs";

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
    mpid: "9011e06b-5db2-44dc-8935-59193a4b190c"
  }, {
    title: "Mobile Banking App",
    category: "UI/UX Design",
    imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2074&auto=format&fit=crop",
    mpid: "d52d505a-e8fe-4fac-95a2-b2e0f52df765"
  }, {
    title: "Brand Identity System",
    category: "Branding",
    imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
    mpid: "01abc350-0ff5-45bb-933b-53e69a2db053"
  }, {
    title: "SaaS Dashboard",
    category: "Product Design",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    mpid: "d1aa69c4-3e83-4da3-b308-7c9a69dcbe8e"
  }, {
    title: "Wellness & Fitness App",
    category: "Mobile Design",
    imageUrl: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
    mpid: "f957b398-395a-4af3-840c-ce1161087ee2"
  }, {
    title: "Creative Portfolio",
    category: "Web Development",
    imageUrl: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2070&auto=format&fit=crop",
    mpid: "5ed805db-aba2-43f2-b989-20e6a5adf6e2"
  }] as any[];
  const traits = ['Passionate', 'Problem Solver', 'Trendy', 'Designer'];
  const brands = [{
    name: 'FIGMA',
    isActive: false,
    mpid: "7e8a330c-3df7-40c1-bce9-1882c36803d4"
  }, {
    name: 'MAGICPATH',
    isActive: false,
    mpid: "6a6af93e-8d47-4efa-b067-0f8050dbc5d7"
  }, {
    name: 'v0',
    isActive: false,
    mpid: "2e36e415-5af3-48f4-a86a-d1ef6970f882"
  }, {
    name: 'magicpatterns',
    isActive: false,
    mpid: "5d2ae2c5-c767-45e4-abeb-36919f648a46"
  }] as any[];
  return <SortableContainer dndKitId="4b2ab815-a5b5-4ba1-a82a-8152ee246d81" containerType="regular" prevTag="div" className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500 selection:text-white overflow-hidden flex flex-col relative" data-magicpath-id="23" data-magicpath-path="PortfolioHero.tsx">
      
      {/* Dotted Pattern Background */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none" style={{
      backgroundImage: `radial-gradient(circle, rgba(249, 115, 22, 0.4) 1px, transparent 1px)`,
      backgroundSize: '24px 24px'
    }} data-magicpath-id="24" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Enhanced Background System */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
      backgroundRepeat: 'repeat'
    }} data-magicpath-id="25" data-magicpath-path="PortfolioHero.tsx" />
      
      <StaticOrbs data-magicpath-id="26" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Localized Gradient Accents - Top Hero Area */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none" style={{
      background: 'radial-gradient(ellipse at center, rgba(249, 115, 22, 0.18) 0%, transparent 70%)'
    }} data-magicpath-id="27" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Localized Gradient Accents - Left Side */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[500px] pointer-events-none" style={{
      background: 'radial-gradient(ellipse at left, rgba(168, 85, 247, 0.15) 0%, transparent 60%)'
    }} data-magicpath-id="28" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Localized Gradient Accents - Right Side */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[500px] pointer-events-none" style={{
      background: 'radial-gradient(ellipse at right, rgba(239, 68, 68, 0.15) 0%, transparent 60%)'
    }} data-magicpath-id="29" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Localized Gradient Accents - Bottom Portfolio Section */}
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[400px] pointer-events-none" style={{
      background: 'radial-gradient(circle at center, rgba(251, 146, 60, 0.12) 0%, transparent 65%)'
    }} data-magicpath-id="30" data-magicpath-path="PortfolioHero.tsx" />

      {/* New: Animated pulse glow in center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none blur-[120px] opacity-20 animate-pulse" style={{
      background: 'radial-gradient(circle, rgba(249, 115, 22, 0.4) 0%, rgba(251, 146, 60, 0.2) 40%, transparent 70%)',
      animationDuration: '4s'
    }} data-magicpath-id="31" data-magicpath-path="PortfolioHero.tsx" />

      {/* New: Bottom right accent glow */}
      <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] rounded-full pointer-events-none blur-[130px] opacity-20" style={{
      background: 'radial-gradient(circle, rgba(236, 72, 153, 0.25) 0%, rgba(249, 115, 22, 0.15) 50%, transparent 75%)'
    }} data-magicpath-id="32" data-magicpath-path="PortfolioHero.tsx" />

      {/* New: Grid pattern overlay with gradient */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
      backgroundImage: `
        linear-gradient(rgba(249, 115, 22, 0.3) 1px, transparent 1px),
        linear-gradient(90deg, rgba(249, 115, 22, 0.3) 1px, transparent 1px)
      `,
      backgroundSize: '100px 100px'
    }} data-magicpath-id="33" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Vignette Effect */}
      <div className="absolute inset-0 pointer-events-none" style={{
      background: 'radial-gradient(ellipse at center, transparent 0%, rgba(5, 5, 5, 0.4) 100%)'
    }} data-magicpath-id="34" data-magicpath-path="PortfolioHero.tsx" />
      
      {/* Header */}
      <SortableContainer dndKitId="255da134-40f3-4fc8-a504-254a65d4e71d" containerType="regular" prevTag="motion.header" initial={{
      opacity: 0,
      y: -20
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      duration: 0.6
    }} className="w-full p-8 flex justify-between items-start z-50 relative" data-magicpath-id="35" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="cfde354f-61c2-4677-984e-7cdfcb5e46b5" containerType="regular" prevTag="div" className="flex flex-col gap-8" data-magicpath-id="36" data-magicpath-path="PortfolioHero.tsx">
          <SortableContainer dndKitId="e9c87e98-f74f-49c5-906c-7b08eaa9a7e4" containerType="regular" prevTag="div" className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5" data-magicpath-id="37" data-magicpath-path="PortfolioHero.tsx">
            <Zap className="w-5 h-5 text-orange-500 fill-orange-500" aria-hidden="true" data-magicpath-id="38" data-magicpath-path="PortfolioHero.tsx" />
            <span className="font-medium text-sm" data-magicpath-id="39" data-magicpath-path="PortfolioHero.tsx">Glenn.Design</span>
          </SortableContainer>

          <SortableContainer dndKitId="1d4f0583-1602-45a7-8b52-19a14128b473" containerType="regular" prevTag="div" className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5" role="status" data-magicpath-id="40" data-magicpath-path="PortfolioHero.tsx">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true" data-magicpath-id="41" data-magicpath-path="PortfolioHero.tsx" />
            <span className="text-xs text-neutral-300 uppercase tracking-wide" data-magicpath-id="42" data-magicpath-path="PortfolioHero.tsx">Available for work</span>
          </SortableContainer>
        </SortableContainer>

        <SortableContainer dndKitId="6bd7beae-f1f1-41b0-a1cd-0ac1448761be" containerType="regular" prevTag="div" className="hidden lg:flex flex-col items-center gap-4 fixed right-8 top-8 z-50" data-magicpath-id="43" data-magicpath-path="PortfolioHero.tsx">
          <div className="h-24 w-[1px] bg-gradient-to-b from-transparent to-white/20" aria-hidden="true" data-magicpath-id="44" data-magicpath-path="PortfolioHero.tsx" />
          <a href="tel:+442079460958" className="writing-vertical-rl text-neutral-500 text-xs tracking-widest rotate-180 hover:text-orange-500 transition-colors" style={{
          writingMode: 'vertical-rl'
        }} data-magicpath-id="45" data-magicpath-path="PortfolioHero.tsx">+63 915 132 4807</a>
        </SortableContainer>
      </SortableContainer>

      {/* Main Hero Content */}
      <SortableContainer dndKitId="8a0639fa-500a-4ccf-95ea-37d299c01c38" containerType="regular" prevTag="main" className="flex-1 flex flex-col justify-center relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="46" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="54976a4b-8210-47fd-aa20-e4b6c70ec4ed" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full min-h-[600px]" data-magicpath-id="47" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Left Text */}
          <SortableContainer dndKitId="05067191-c034-4e68-9835-b40916009bd6" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          x: -50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="lg:col-span-3 order-2 lg:order-1 relative z-20" data-magicpath-id="48" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="c1092e2d-4f5d-4f39-adc4-968723ed1e9a" containerType="regular" prevTag="div" data-magicpath-id="49" data-magicpath-path="PortfolioHero.tsx">
              <h1 className="text-2xl lg:text-3xl font-light leading-snug text-neutral-200 max-w-xs" data-magicpath-id="50" data-magicpath-path="PortfolioHero.tsx">
                Product Designer shaping <span className="text-white font-medium" data-magicpath-id="51" data-magicpath-path="PortfolioHero.tsx">digital experiences</span> that users love
              </h1>
            </SortableContainer>
          </SortableContainer>

          {/* Center Image */}
          <SortableContainer dndKitId="c4341a65-cc7c-4030-ae81-df6876b3d9af" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          scale: 0.9
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          duration: 0.8,
          delay: 0.1
        }} className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center items-center h-[500px] lg:h-[700px]" data-magicpath-id="52" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="9cb2f791-824c-47a2-af88-8dd3c45c72f5" containerType="regular" prevTag="div" className="relative z-10 w-full h-full max-w-md mx-auto" data-magicpath-id="53" data-magicpath-path="PortfolioHero.tsx">
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-20" data-magicpath-id="54" data-magicpath-path="PortfolioHero.tsx" />
              <img src="https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?q=80&w=1364&auto=format&fit=crop" alt="Portrait of Glenn, Product Designer" className="w-full h-full object-cover object-top rounded-t-full opacity-90" style={{
              maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'
            }} loading="eager" data-magicpath-id="55" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>

            <h2 className="absolute bottom-20 lg:bottom-1/4 left-1/2 -translate-x-1/2 text-[18vw] lg:text-[12rem] font-bold tracking-tighter text-white leading-none z-20 mix-blend-overlay opacity-90 select-none pointer-events-none" aria-hidden="true" data-magicpath-id="56" data-magicpath-path="PortfolioHero.tsx">
              Glenn
            </h2>
          </SortableContainer>

          {/* Right CTA */}
          <SortableContainer dndKitId="71cec2b7-fa4b-465f-80a4-6f7af92d36cb" containerType="regular" prevTag="motion.nav" initial={{
          opacity: 0,
          x: 50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="lg:col-span-3 order-3 lg:order-3 flex flex-col items-end gap-12 relative z-20" data-magicpath-id="57" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="2d13c3f4-b7b3-46a1-81cf-db75023d92d7" containerType="regular" prevTag="button" onClick={handleCollaborateClick} className="group bg-orange-500 hover:bg-orange-400 text-white px-6 py-3 rounded-full flex items-center gap-3 font-medium transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" aria-label="Contact for collaboration" data-magicpath-id="58" data-magicpath-path="PortfolioHero.tsx">
              <SortableContainer dndKitId="1098b4a9-206c-4134-9043-663b78e24f86" containerType="regular" prevTag="div" className="bg-black/10 rounded-full p-1 group-hover:bg-black/20 transition-colors" data-magicpath-id="59" data-magicpath-path="PortfolioHero.tsx">
                <ArrowRight className="w-4 h-4" aria-hidden="true" data-magicpath-id="60" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>
              Let's Collaborate
            </SortableContainer>

            <SortableContainer dndKitId="aa00c2b4-fcc9-4cbc-8bf5-0cca23742b37" containerType="regular" prevTag="div" className="flex flex-col gap-4" role="navigation" aria-label="Social media links" data-magicpath-id="61" data-magicpath-path="PortfolioHero.tsx">
              <SocialIcon Icon={Facebook} href="https://www.facebook.com/glenn.zaballero.2025" label="Facebook profile" data-magicpath-id="62" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Linkedin} href="https://www.linkedin.com/in/glenn-zaballero/" label="LinkedIn profile" data-magicpath-id="63" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Instagram} href="https://www.instagram.com/zaballero_glenn/" label="Instagram profile" data-magicpath-id="64" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={MessageCircle} href="https://wa.me/639151324807" label="WhatsApp contact" data-magicpath-id="65" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Phone} href="https://t.me/+639151324807" label="Telegram contact" data-magicpath-id="66" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>

        {/* Bottom Section */}
        <SortableContainer dndKitId="0afbba29-3e0b-4c47-a32d-f7f6c370776a" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.4
      }} className="w-full pb-12 mt-auto relative z-20" data-magicpath-id="67" data-magicpath-path="PortfolioHero.tsx">
          <p className="text-center text-neutral-500 mb-8 font-light" data-magicpath-id="68" data-magicpath-path="PortfolioHero.tsx">
            Tools I use to craft exceptional digital experiences
          </p>
          
          <SortableContainer dndKitId="7df4f9cc-a1c3-44ce-b4ee-836315831b34" containerType="collection" prevTag="div" className="grid grid-cols-2 md:grid-cols-4 w-full max-w-5xl mx-auto" data-magicpath-id="69" data-magicpath-path="PortfolioHero.tsx">
            {brands.map(brand => <BrandCard key={brand.name} name={brand.name} isActive={brand.isActive} data-magicpath-uuid={(brand as any)["mpid"] ?? "unsafe"} data-magicpath-id="70" data-magicpath-path="PortfolioHero.tsx" />)}
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Introduction Section */}
      <SortableContainer dndKitId="358f2711-5f3a-495a-af51-0cd08fd84ef0" containerType="regular" prevTag="motion.section" initial={{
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
    }} className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="71" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="9215624f-3d49-4029-9326-46d87dc0921b" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="72" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="0d0cb953-2182-4434-9102-16b941a39aca" containerType="regular" prevTag="div" className="flex justify-center mb-12" data-magicpath-id="73" data-magicpath-path="PortfolioHero.tsx">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500" aria-hidden="true" data-magicpath-id="74" data-magicpath-path="PortfolioHero.tsx">
              <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="currentColor" data-magicpath-id="75" data-magicpath-path="PortfolioHero.tsx" />
            </svg>
          </SortableContainer>

          <SortableContainer dndKitId="32b37e05-01bc-4cb4-900f-3e3badc552e2" containerType="regular" prevTag="div" className="text-center mb-16" data-magicpath-id="76" data-magicpath-path="PortfolioHero.tsx">
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-neutral-300 max-w-5xl mx-auto" data-magicpath-id="77" data-magicpath-path="PortfolioHero.tsx">
              I'm Glenn — a Product Designer specializing in elegant, intuitive, and performance-driven digital experiences.
              Currently based in the Philippines, partnering with visionary founders and global teams.
            </p>
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-neutral-300 max-w-5xl mx-auto mt-8" data-magicpath-id="78" data-magicpath-path="PortfolioHero.tsx">
              My work blends strategy, aesthetics, and precision to create products that feel effortless to use and impossible to ignore.
              From early concepts to polished interfaces, I shape digital experiences that elevate brands and move businesses forward.
            </p>
          </SortableContainer>

          <SortableContainer dndKitId="d4a4dcd8-ad4c-4fb6-a844-d08c00aea598" containerType="collection" prevTag="div" className="flex flex-wrap justify-center items-center gap-6 md:gap-8" data-magicpath-id="79" data-magicpath-path="PortfolioHero.tsx">
            {traits.map(trait => <div key={trait} className="flex items-center gap-3" data-magicpath-uuid={(trait as any)["mpid"] ?? "unsafe"} data-magicpath-id="80" data-magicpath-path="PortfolioHero.tsx">
                <div className="w-2 h-2 bg-neutral-600 rounded-sm" aria-hidden="true" data-magicpath-uuid={(trait as any)["mpid"] ?? "unsafe"} data-magicpath-id="81" data-magicpath-path="PortfolioHero.tsx" />
                <span className="text-neutral-400 text-lg md:text-xl font-light tracking-wide" data-magicpath-uuid={(trait as any)["mpid"] ?? "unsafe"} data-magicpath-id="82" data-magicpath-path="PortfolioHero.tsx">
                  {trait}
                </span>
              </div>)}
          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Portfolio Section */}
      <SortableContainer dndKitId="ef9f9828-d094-40fb-8c5c-01f5833f8563" containerType="regular" prevTag="motion.section" initial={{
      opacity: 0,
      y: 60
    }} whileInView={{
      opacity: 1,
      y: 0
    }} viewport={{
      once: true,
      amount: 0.2
    }} transition={{
      duration: 0.8
    }} className="w-full relative z-10 bg-gradient-to-b from-transparent to-black/50 py-24" data-magicpath-id="83" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="2011af36-c391-416e-bc0c-2c4cd8bc5707" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="84" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="b3c7261e-4443-43b4-a025-a5d545e49be8" containerType="regular" prevTag="div" className="mb-16" data-magicpath-id="85" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="142a55e5-bf00-4573-aae9-0ca493044503" containerType="regular" prevTag="div" className="flex items-center gap-3 mb-6" data-magicpath-id="86" data-magicpath-path="PortfolioHero.tsx">
              <div className="h-[1px] w-12 bg-orange-500" aria-hidden="true" data-magicpath-id="87" data-magicpath-path="PortfolioHero.tsx" />
              <span className="text-orange-500 text-sm uppercase tracking-widest" data-magicpath-id="88" data-magicpath-path="PortfolioHero.tsx">Selected Work</span>
            </SortableContainer>
            <h2 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6" data-magicpath-id="89" data-magicpath-path="PortfolioHero.tsx">
              Featured <span className="text-neutral-500" data-magicpath-id="90" data-magicpath-path="PortfolioHero.tsx">Projects</span>
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl" data-magicpath-id="91" data-magicpath-path="PortfolioHero.tsx">
              Explore a curated selection of my recent design work, from web applications to brand experiences.
            </p>
          </SortableContainer>

          <SortableContainer dndKitId="a611cffa-c80b-4d4e-b118-3204a358119f" containerType="collection" prevTag="div" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-magicpath-id="92" data-magicpath-path="PortfolioHero.tsx">
            {projects.map(project => <ProjectCard key={project.title} {...project} data-magicpath-uuid={(project as any)["mpid"] ?? "unsafe"} data-magicpath-id="93" data-magicpath-path="PortfolioHero.tsx" />)}
          </SortableContainer>

          <SortableContainer dndKitId="2aa17b9d-36c3-4591-ad2b-c4de77918eba" containerType="regular" prevTag="div" className="flex justify-center mt-16" data-magicpath-id="94" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="723ae8b2-69f7-43d0-b432-244949dfe37b" containerType="regular" prevTag="button" className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-orange-500/50 text-white px-8 py-4 rounded-full flex items-center gap-3 font-medium transition-all focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" style={{
            display: "none"
          }} data-magicpath-id="95" data-magicpath-path="PortfolioHero.tsx">
              View All Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" data-magicpath-id="96" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* About Section */}
      <SortableContainer dndKitId="694de216-e322-4570-b2e4-a6fe82e4d5fc" containerType="regular" prevTag="motion.section" initial={{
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
    }} className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="97" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="5898151d-9652-4f1a-9ce1-ccd25b44d23b" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="98" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="e00fa3aa-659d-4ae3-b904-51ae5488f251" containerType="regular" prevTag="div" className="flex justify-center mb-16" data-magicpath-id="99" data-magicpath-path="PortfolioHero.tsx">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500" aria-hidden="true" data-magicpath-id="100" data-magicpath-path="PortfolioHero.tsx">
              <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="currentColor" data-magicpath-id="101" data-magicpath-path="PortfolioHero.tsx" />
            </svg>
          </SortableContainer>

          <SortableContainer dndKitId="f143ebb3-d747-4a60-a965-ed3a5b72907c" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center" data-magicpath-id="102" data-magicpath-path="PortfolioHero.tsx">
            
            <SortableContainer dndKitId="ede3a769-04bc-4099-a9d3-aa7cb3fbf14b" containerType="regular" prevTag="div" className="space-y-8" data-magicpath-id="103" data-magicpath-path="PortfolioHero.tsx">
              
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1]" data-magicpath-id="104" data-magicpath-path="PortfolioHero.tsx">
                <span className="text-white" data-magicpath-id="105" data-magicpath-path="PortfolioHero.tsx">ABOUT GLENN</span>
              </h2>

              <SortableContainer dndKitId="cd060501-03db-41e1-b66d-9fa364a1a3ca" containerType="regular" prevTag="div" className="space-y-6 text-neutral-300 text-base md:text-lg leading-relaxed" data-magicpath-id="106" data-magicpath-path="PortfolioHero.tsx">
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

              <SortableContainer dndKitId="301d37af-7bb6-4d7a-ae12-d5f67c6c1d87" containerType="regular" prevTag="button" className="group flex items-center gap-3 text-orange-500 text-lg font-medium mt-8 hover:translate-x-2 transition-transform focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="111" data-magicpath-path="PortfolioHero.tsx">
                <span data-magicpath-id="112" data-magicpath-path="PortfolioHero.tsx">About Us</span>
                <SortableContainer dndKitId="a82c8f01-3e12-4ade-83a2-6a02e937cbbf" containerType="regular" prevTag="div" className="flex items-center gap-1" data-magicpath-id="113" data-magicpath-path="PortfolioHero.tsx">
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" data-magicpath-id="114" data-magicpath-path="PortfolioHero.tsx" />
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform delay-75" aria-hidden="true" data-magicpath-id="115" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
              </SortableContainer>
            </SortableContainer>

            <SortableContainer dndKitId="f88e7e7a-00ea-49ff-8d76-272a6c3bf590" containerType="regular" prevTag="div" className="relative h-[600px] lg:h-[700px]" data-magicpath-id="116" data-magicpath-path="PortfolioHero.tsx">
              <SortableContainer dndKitId="52a2d976-6127-4ddf-a0a4-13a24d1226ed" containerType="regular" prevTag="div" className="relative w-full h-full rounded-3xl overflow-hidden" data-magicpath-id="117" data-magicpath-path="PortfolioHero.tsx">
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" data-magicpath-id="118" data-magicpath-path="PortfolioHero.tsx" />
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1287&auto=format&fit=crop" alt="Glenn - Product Designer" className="w-full h-full object-cover object-center" loading="lazy" data-magicpath-id="119" data-magicpath-path="PortfolioHero.tsx" />
                <div className="absolute inset-0 rounded-3xl border border-white/10" data-magicpath-id="120" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>
            </SortableContainer>

          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Social Media Marquee Section */}
      <SortableContainer dndKitId="9b9e2e9a-5e3e-4f58-aa97-e464dd017ba9" containerType="regular" prevTag="motion.section" initial={{
      opacity: 0
    }} whileInView={{
      opacity: 1
    }} viewport={{
      once: true,
      amount: 0.5
    }} transition={{
      duration: 0.8
    }} className="w-full relative z-10 py-24 overflow-hidden border-y border-white/10" aria-label="Social media links" data-magicpath-id="121" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="c8e5f990-145f-4af1-9870-bcf6738b22a5" containerType="regular" prevTag="div" className="relative" data-magicpath-id="122" data-magicpath-path="PortfolioHero.tsx">
          <div className="flex animate-marquee" data-magicpath-id="123" data-magicpath-path="PortfolioHero.tsx">
            {[...Array(2)].map((_, groupIndex) => <SortableContainer dndKitId="4ee3467c-d876-49ac-84d1-29392ff5d1d5" containerType="regular" prevTag="div" key={groupIndex} className="flex items-center gap-24 pr-24 shrink-0" data-magicpath-id="124" data-magicpath-path="PortfolioHero.tsx">
                <a href="https://www.facebook.com/glenn.zaballero.2025" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="125" data-magicpath-path="PortfolioHero.tsx">
                  <SortableContainer dndKitId="363b4c8e-2e82-42dd-9d28-8e1118647240" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="126" data-magicpath-path="PortfolioHero.tsx">
                    <Facebook className="w-8 h-8 text-black fill-black" data-magicpath-id="127" data-magicpath-path="PortfolioHero.tsx" />
                  </SortableContainer>
                  <span className="text-6xl font-bold text-neutral-600 tracking-tight" data-magicpath-id="128" data-magicpath-path="PortfolioHero.tsx">Facebook</span>
                </a>
                <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" data-magicpath-id="129" data-magicpath-path="PortfolioHero.tsx" />
                
                <a href="https://www.linkedin.com/in/glenn-zaballero/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="130" data-magicpath-path="PortfolioHero.tsx">
                  <SortableContainer dndKitId="05f50ffb-3233-463a-8fc3-4b4d1f5137b5" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="131" data-magicpath-path="PortfolioHero.tsx">
                    <Linkedin className="w-8 h-8 text-black fill-black" data-magicpath-id="132" data-magicpath-path="PortfolioHero.tsx" />
                  </SortableContainer>
                  <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="133" data-magicpath-path="PortfolioHero.tsx">LinkedIn</span>
                </a>
                <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" data-magicpath-id="134" data-magicpath-path="PortfolioHero.tsx" />
                
                <a href="https://www.instagram.com/zaballero_glenn/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="135" data-magicpath-path="PortfolioHero.tsx">
                  <SortableContainer dndKitId="599f6ed2-a8a3-4cb1-b6f1-3cdf86dee444" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="136" data-magicpath-path="PortfolioHero.tsx">
                    <Instagram className="w-8 h-8 text-black fill-black" data-magicpath-id="137" data-magicpath-path="PortfolioHero.tsx" />
                  </SortableContainer>
                  <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="138" data-magicpath-path="PortfolioHero.tsx">Instagram</span>
                </a>
                <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" data-magicpath-id="139" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>)}
          </div>
        </SortableContainer>
      </SortableContainer>

      {/* Contact Section */}
      <SortableContainer dndKitId="27465ded-5ac6-457f-9974-46b353bdaaf0" containerType="regular" prevTag="motion.section" initial={{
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
    }} id="contact-section" className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="140" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="358cb0f9-6a9a-4383-8e1f-e90d8d55259d" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="141" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="311b8846-8f24-4eb9-bdfa-55316ea837f5" containerType="regular" prevTag="div" className="relative rounded-[40px] border-2 border-orange-500/50 bg-gradient-to-br from-neutral-900/50 to-black/50 backdrop-blur-sm p-16 md:p-24 overflow-hidden" data-magicpath-id="142" data-magicpath-path="PortfolioHero.tsx">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/10 blur-[150px] rounded-full pointer-events-none" data-magicpath-id="143" data-magicpath-path="PortfolioHero.tsx" />
            
            <SortableContainer dndKitId="4b1b5052-1a49-4b34-967e-c69b05b2cdbd" containerType="regular" prevTag="div" className="relative z-10 text-center space-y-8" data-magicpath-id="144" data-magicpath-path="PortfolioHero.tsx">
              
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight" data-magicpath-id="145" data-magicpath-path="PortfolioHero.tsx">
                Let's work together!
              </h2>

              <SortableContainer dndKitId="17cb0381-be9b-45c7-ae22-0b5c66a32eb1" containerType="regular" prevTag="div" className="inline-flex items-center gap-3 mt-12 relative" data-magicpath-id="146" data-magicpath-path="PortfolioHero.tsx">
                <button onClick={handleEmailClick} className="text-2xl md:text-3xl lg:text-4xl text-neutral-300 hover:text-orange-500 transition-colors duration-300 font-light tracking-wide focus:outline-none focus:ring-2 focus:ring-orange-500 rounded px-4 py-2" aria-label="Copy email address" data-magicpath-id="147" data-magicpath-path="PortfolioHero.tsx">
                  zaballeroglenn052901@gmail.com
                </button>
                {emailCopied && <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-green-500 transition-opacity duration-300" data-magicpath-id="148" data-magicpath-path="PortfolioHero.tsx">
                    Email copied!
                  </span>}
              </SortableContainer>

              <div className="w-full max-w-md mx-auto h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent mt-12" data-magicpath-id="149" data-magicpath-path="PortfolioHero.tsx" />

            </SortableContainer>
          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Footer */}
      <SortableContainer dndKitId="2b36b297-5b9e-40ca-8cfb-560ba41e7806" containerType="regular" prevTag="motion.footer" initial={{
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
    }} className="w-full relative z-10 border-t border-white/10 py-12 px-6 lg:px-12 bg-black/50" data-magicpath-id="150" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="ea74d1fc-3f1a-478a-ba70-444ada61e8d8" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="151" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="b413bb3c-fbd3-46c7-b848-cafee0dcbcd6" containerType="regular" prevTag="div" className="flex flex-col md:flex-row justify-between items-center gap-8" data-magicpath-id="152" data-magicpath-path="PortfolioHero.tsx">
            
            <SortableContainer dndKitId="ddbc4b3d-60c1-4a52-923a-2889aa76db64" containerType="regular" prevTag="div" className="flex items-center gap-3" data-magicpath-id="153" data-magicpath-path="PortfolioHero.tsx">
              <Zap className="w-5 h-5 text-orange-500 fill-orange-500" aria-hidden="true" data-magicpath-id="154" data-magicpath-path="PortfolioHero.tsx" />
              <span className="text-white font-medium text-lg" data-magicpath-id="155" data-magicpath-path="PortfolioHero.tsx">Glenn.Design</span>
            </SortableContainer>

            <div className="text-neutral-500 text-sm" data-magicpath-id="156" data-magicpath-path="PortfolioHero.tsx">
              © 2025 Glenn. All rights reserved.
            </div>

            <SortableContainer dndKitId="a0743b73-e244-45cc-b2b3-7de113ffda7c" containerType="regular" prevTag="nav" className="flex items-center gap-4" aria-label="Footer social links" data-magicpath-id="157" data-magicpath-path="PortfolioHero.tsx">
              <a href="https://www.facebook.com/glenn.zaballero.2025" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 rounded p-1" aria-label="Facebook" data-magicpath-id="158" data-magicpath-path="PortfolioHero.tsx">
                <Facebook className="w-5 h-5" data-magicpath-id="159" data-magicpath-path="PortfolioHero.tsx" />
              </a>
              <a href="https://www.linkedin.com/in/glenn-zaballero/" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 rounded p-1" aria-label="LinkedIn" data-magicpath-id="160" data-magicpath-path="PortfolioHero.tsx">
                <Linkedin className="w-5 h-5" data-magicpath-id="161" data-magicpath-path="PortfolioHero.tsx" />
              </a>
              <a href="https://www.instagram.com/zaballero_glenn/" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 rounded p-1" aria-label="Instagram" data-magicpath-id="162" data-magicpath-path="PortfolioHero.tsx">
                <Instagram className="w-5 h-5" data-magicpath-id="163" data-magicpath-path="PortfolioHero.tsx" />
              </a>
            </SortableContainer>

          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Decorative vertical lines */}
      <SortableContainer dndKitId="4f235541-7c56-4846-bdfc-09e7f01af8e6" containerType="regular" prevTag="div" className="absolute inset-0 pointer-events-none flex justify-center w-full max-w-[1400px] mx-auto opacity-10" aria-hidden="true" data-magicpath-id="164" data-magicpath-path="PortfolioHero.tsx">
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-1/4" data-magicpath-id="165" data-magicpath-path="PortfolioHero.tsx" />
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-3/4" data-magicpath-id="166" data-magicpath-path="PortfolioHero.tsx" />
      </SortableContainer>

    </SortableContainer>;
};