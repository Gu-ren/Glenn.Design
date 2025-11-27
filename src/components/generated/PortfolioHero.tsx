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
}) => <SortableContainer dndKitId="49ce7eae-6d6c-4d23-a42e-4a118817ec50" containerType="regular" prevTag="div" className={`
      h-32 border border-white/10 flex items-center justify-center relative group overflow-hidden transition-all duration-300
      ${isActive ? 'border-orange-500/50' : 'hover:border-white/20'}
    `} data-magicpath-id="2" data-magicpath-path="PortfolioHero.tsx">
    <div className="absolute inset-0 bg-gradient-to-b from-orange-500/20 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" data-magicpath-id="3" data-magicpath-path="PortfolioHero.tsx" />
    <SortableContainer dndKitId="6baadb88-f412-4a5b-acf6-4c03db03b93f" containerType="regular" prevTag="div" className="flex items-center gap-2 z-10" data-magicpath-id="4" data-magicpath-path="PortfolioHero.tsx">
      {isActive && <SortableContainer dndKitId="6fbda814-8f7c-479d-9d68-bb0b2e3f6f1d" containerType="regular" prevTag="div" className="bg-white text-black p-0.5 rounded-sm" data-magicpath-id="5" data-magicpath-path="PortfolioHero.tsx">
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
}) => <SortableContainer dndKitId="cf6159f8-66ab-4129-be30-451f84659a86" containerType="regular" prevTag="motion.article" initial={{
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
    <SortableContainer dndKitId="cb5957d7-4833-4e86-a4c1-e46681461756" containerType="regular" prevTag="div" className="aspect-[4/3] overflow-hidden" data-magicpath-id="9" data-magicpath-path="PortfolioHero.tsx">
      <img src={imageUrl} alt={title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-magicpath-id="10" data-magicpath-path="PortfolioHero.tsx" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" data-magicpath-id="11" data-magicpath-path="PortfolioHero.tsx" />
    </SortableContainer>
    <SortableContainer dndKitId="e878f30d-a4d4-4ba3-85ba-c2690098bac6" containerType="regular" prevTag="div" className="absolute bottom-0 left-0 right-0 p-6 z-10" data-magicpath-id="12" data-magicpath-path="PortfolioHero.tsx">
      <SortableContainer dndKitId="7c0fc6fb-ea4b-4b19-b67d-d934350f2465" containerType="regular" prevTag="div" className="flex items-start justify-between" data-magicpath-id="13" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="85499711-49bd-4407-901e-4583881a202f" containerType="regular" prevTag="div" data-magicpath-id="14" data-magicpath-path="PortfolioHero.tsx">
          <p className="text-orange-500 text-xs uppercase tracking-wider mb-2" data-magicpath-id="15" data-magicpath-path="PortfolioHero.tsx">{category}</p>
          <h3 className="text-white text-xl font-semibold" data-magicpath-id="16" data-magicpath-path="PortfolioHero.tsx">{title}</h3>
        </SortableContainer>
        <SortableContainer dndKitId="3cce0c7c-29c2-407c-8a68-496ca7302e23" containerType="regular" prevTag="div" className="bg-white/10 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" data-magicpath-id="17" data-magicpath-path="PortfolioHero.tsx">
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
    mpid: "b564289c-66f5-4b56-b77d-1943e40ba63f"
  }, {
    title: "Mobile Banking App",
    category: "UI/UX Design",
    imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2074&auto=format&fit=crop",
    mpid: "26553fe9-bc8e-47b3-8165-e544dbc138d9"
  }, {
    title: "Brand Identity System",
    category: "Branding",
    imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
    mpid: "29e7e442-1fa7-4058-9f51-f52dc87bf23d"
  }, {
    title: "SaaS Dashboard",
    category: "Product Design",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    mpid: "fda806c9-9c5b-4b99-819b-0cf2e8c1d51a"
  }, {
    title: "Wellness & Fitness App",
    category: "Mobile Design",
    imageUrl: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
    mpid: "5331562f-71c6-4524-afab-a1667e306fd4"
  }, {
    title: "Creative Portfolio",
    category: "Web Development",
    imageUrl: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2070&auto=format&fit=crop",
    mpid: "955d1c6b-06f5-4789-a18c-afa77f95181e"
  }] as any[];
  const traits = ['Passionate', 'Problem Solver', 'Trendy', 'Designer'];
  const brands = [{
    name: 'FIGMA',
    isActive: false,
    mpid: "2e6b34bc-dfef-4bd8-8729-50a7f9e38dfa"
  }, {
    name: 'MAGICPATH',
    isActive: false,
    mpid: "8fa0a870-52b9-417b-aa28-679a58eee688"
  }, {
    name: 'v0',
    isActive: false,
    mpid: "0a217a09-888d-495b-a4e8-ef983014c67e"
  }, {
    name: 'magicpatterns',
    isActive: false,
    mpid: "91b1f220-f808-48de-a082-b512b0a19a77"
  }] as any[];
  return <SortableContainer dndKitId="a22476f7-9995-4104-95df-61ea24c89eb5" containerType="regular" prevTag="div" className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500 selection:text-white overflow-hidden flex flex-col relative" data-magicpath-id="23" data-magicpath-path="PortfolioHero.tsx">
      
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
      <SortableContainer dndKitId="196c0dc8-48aa-4246-b214-cafad96d7973" containerType="regular" prevTag="motion.header" initial={{
      opacity: 0,
      y: -20
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      duration: 0.6
    }} className="w-full p-8 flex justify-between items-start z-50 relative" data-magicpath-id="35" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="707d9f2a-ae3e-48b6-b375-c10897fdd6ff" containerType="regular" prevTag="div" className="flex flex-col gap-8" data-magicpath-id="36" data-magicpath-path="PortfolioHero.tsx">
          <SortableContainer dndKitId="a184ea37-e215-4737-9bcf-0ce7ba94771b" containerType="regular" prevTag="div" className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5" data-magicpath-id="37" data-magicpath-path="PortfolioHero.tsx">
            <Zap className="w-5 h-5 text-orange-500 fill-orange-500" aria-hidden="true" data-magicpath-id="38" data-magicpath-path="PortfolioHero.tsx" />
            <span className="font-medium text-sm" data-magicpath-id="39" data-magicpath-path="PortfolioHero.tsx">Glenn.Design</span>
          </SortableContainer>

          <SortableContainer dndKitId="d5972b4e-2c3c-4701-a385-1292d2a3d35f" containerType="regular" prevTag="div" className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5" role="status" data-magicpath-id="40" data-magicpath-path="PortfolioHero.tsx">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true" data-magicpath-id="41" data-magicpath-path="PortfolioHero.tsx" />
            <span className="text-xs text-neutral-300 uppercase tracking-wide" data-magicpath-id="42" data-magicpath-path="PortfolioHero.tsx">Available for work</span>
          </SortableContainer>
        </SortableContainer>

        <SortableContainer dndKitId="77f6b6a3-c375-4c0c-af21-baed57c4296d" containerType="regular" prevTag="div" className="hidden lg:flex flex-col items-center gap-4 fixed right-8 top-8 z-50" data-magicpath-id="43" data-magicpath-path="PortfolioHero.tsx">
          <div className="h-24 w-[1px] bg-gradient-to-b from-transparent to-white/20" aria-hidden="true" data-magicpath-id="44" data-magicpath-path="PortfolioHero.tsx" />
          <a href="tel:+442079460958" className="writing-vertical-rl text-neutral-500 text-xs tracking-widest rotate-180 hover:text-orange-500 transition-colors" style={{
          writingMode: 'vertical-rl'
        }} data-magicpath-id="45" data-magicpath-path="PortfolioHero.tsx">+63 915 132 4807</a>
        </SortableContainer>
      </SortableContainer>

      {/* Main Hero Content */}
      <SortableContainer dndKitId="bafea6d1-7c49-47a0-94f5-701519b3842b" containerType="regular" prevTag="main" className="flex-1 flex flex-col justify-center relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="46" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="a6c5e6a5-5d7a-4a93-a626-6a10c10b68bb" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full min-h-[600px]" data-magicpath-id="47" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Left Text */}
          <SortableContainer dndKitId="a76e110c-88db-43e1-92a4-b125b75efd32" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          x: -50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="lg:col-span-3 order-2 lg:order-1 relative z-20" data-magicpath-id="48" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="7ab08afe-c2c6-4c4a-a104-227550176bfa" containerType="regular" prevTag="div" data-magicpath-id="49" data-magicpath-path="PortfolioHero.tsx">
              <h1 className="text-2xl lg:text-3xl font-light leading-snug text-neutral-200 max-w-xs" data-magicpath-id="50" data-magicpath-path="PortfolioHero.tsx">
                Product Designer shaping <span className="text-white font-medium" data-magicpath-id="51" data-magicpath-path="PortfolioHero.tsx">digital experiences</span> that users love
              </h1>
            </SortableContainer>
          </SortableContainer>

          {/* Center Image */}
          <SortableContainer dndKitId="48cbc88d-74f9-45fc-885b-7e310780694e" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          scale: 0.9
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          duration: 0.8,
          delay: 0.1
        }} className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center items-center h-[500px] lg:h-[700px]" data-magicpath-id="52" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="0a7a44e3-24f7-41db-a208-6db2ef034cf8" containerType="regular" prevTag="div" className="relative z-10 w-full h-full max-w-md mx-auto" data-magicpath-id="53" data-magicpath-path="PortfolioHero.tsx">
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
          <SortableContainer dndKitId="bbf2fc52-9559-479b-b566-9a9e8c9d761a" containerType="regular" prevTag="motion.nav" initial={{
          opacity: 0,
          x: 50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="lg:col-span-3 order-3 lg:order-3 flex flex-col items-end gap-12 relative z-20" data-magicpath-id="57" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="27cc4763-48f9-48d1-810b-171fbe77d6d1" containerType="regular" prevTag="button" onClick={handleCollaborateClick} className="group bg-orange-500 hover:bg-orange-400 text-white px-6 py-3 rounded-full flex items-center gap-3 font-medium transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" aria-label="Contact for collaboration" data-magicpath-id="58" data-magicpath-path="PortfolioHero.tsx">
              <SortableContainer dndKitId="13fdf15f-3041-4326-aa22-a4aa29727dbc" containerType="regular" prevTag="div" className="bg-black/10 rounded-full p-1 group-hover:bg-black/20 transition-colors" data-magicpath-id="59" data-magicpath-path="PortfolioHero.tsx">
                <ArrowRight className="w-4 h-4" aria-hidden="true" data-magicpath-id="60" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>
              Let's Collaborate
            </SortableContainer>

            <SortableContainer dndKitId="d185d058-296b-42db-8f3b-1a151e44602c" containerType="regular" prevTag="div" className="flex flex-col gap-4" role="navigation" aria-label="Social media links" data-magicpath-id="61" data-magicpath-path="PortfolioHero.tsx">
              <SocialIcon Icon={Facebook} href="https://www.facebook.com/glenn.zaballero.2025" label="Facebook profile" data-magicpath-id="62" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Linkedin} href="https://www.linkedin.com/in/glenn-zaballero/" label="LinkedIn profile" data-magicpath-id="63" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Instagram} href="https://www.instagram.com/zaballero_glenn/" label="Instagram profile" data-magicpath-id="64" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={MessageCircle} href="https://wa.me/639151324807" label="WhatsApp contact" data-magicpath-id="65" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Phone} href="https://t.me/+639151324807" label="Telegram contact" data-magicpath-id="66" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>

        {/* Bottom Section */}
        <SortableContainer dndKitId="879b1465-1d90-4818-b8f4-cf66a950ace7" containerType="regular" prevTag="motion.div" initial={{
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
          
          <SortableContainer dndKitId="703c4e26-5240-48ce-a042-3affbeddbf43" containerType="collection" prevTag="div" className="grid grid-cols-2 md:grid-cols-4 w-full max-w-5xl mx-auto" data-magicpath-id="69" data-magicpath-path="PortfolioHero.tsx">
            {brands.map(brand => <BrandCard key={brand.name} name={brand.name} isActive={brand.isActive} data-magicpath-uuid={(brand as any)["mpid"] ?? "unsafe"} data-magicpath-id="70" data-magicpath-path="PortfolioHero.tsx" />)}
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Introduction Section */}
      <SortableContainer dndKitId="8443c550-5e41-4a27-8568-7ae3a4789322" containerType="regular" prevTag="motion.section" initial={{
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
        <SortableContainer dndKitId="6230e287-14cc-4c01-b0b1-2dfeb4123d3e" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="72" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="5077d534-2862-4b0f-9f91-ef4f4275ca1f" containerType="regular" prevTag="div" className="flex justify-center mb-12" data-magicpath-id="73" data-magicpath-path="PortfolioHero.tsx">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500" aria-hidden="true" data-magicpath-id="74" data-magicpath-path="PortfolioHero.tsx">
              <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="currentColor" data-magicpath-id="75" data-magicpath-path="PortfolioHero.tsx" />
            </svg>
          </SortableContainer>

          <SortableContainer dndKitId="cb11b777-1f04-425d-837c-68bc18535d20" containerType="regular" prevTag="div" className="text-center mb-16" data-magicpath-id="76" data-magicpath-path="PortfolioHero.tsx">
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-neutral-300 max-w-5xl mx-auto" data-magicpath-id="77" data-magicpath-path="PortfolioHero.tsx">
              I'm Glenn — a Product Designer specializing in elegant, intuitive, and performance-driven digital experiences.
              Currently based in the Philippines, partnering with visionary founders and global teams.
            </p>
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-neutral-300 max-w-5xl mx-auto mt-8" data-magicpath-id="78" data-magicpath-path="PortfolioHero.tsx">
              My work blends strategy, aesthetics, and precision to create products that feel effortless to use and impossible to ignore.
              From early concepts to polished interfaces, I shape digital experiences that elevate brands and move businesses forward.
            </p>
          </SortableContainer>

          <SortableContainer dndKitId="046f84de-8b33-4d27-853d-3ca969385502" containerType="collection" prevTag="div" className="flex flex-wrap justify-center items-center gap-6 md:gap-8" data-magicpath-id="79" data-magicpath-path="PortfolioHero.tsx">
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
      <SortableContainer dndKitId="7fa4cd10-8541-4842-b5d5-d272884cbdbf" containerType="regular" prevTag="motion.section" initial={{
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
        <SortableContainer dndKitId="f8b0a9af-1dc9-443e-84b0-a79d986d02a5" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="84" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="dcabed43-5d6d-4f25-8aaa-ad48844a97fa" containerType="regular" prevTag="div" className="mb-16" data-magicpath-id="85" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="d2db11b1-8826-42ed-ae8b-107ca5e6fef0" containerType="regular" prevTag="div" className="flex items-center gap-3 mb-6" data-magicpath-id="86" data-magicpath-path="PortfolioHero.tsx">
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

          <SortableContainer dndKitId="aba46b89-de70-4669-9d66-76c5ccbd34a8" containerType="collection" prevTag="div" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-magicpath-id="92" data-magicpath-path="PortfolioHero.tsx">
            {projects.map(project => <ProjectCard key={project.title} {...project} data-magicpath-uuid={(project as any)["mpid"] ?? "unsafe"} data-magicpath-id="93" data-magicpath-path="PortfolioHero.tsx" />)}
          </SortableContainer>

          <SortableContainer dndKitId="78a937d5-b581-4aee-b854-2951da772147" containerType="regular" prevTag="div" className="flex justify-center mt-16" data-magicpath-id="94" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="4f78d201-924f-43d5-9b00-f6f1e0024d3c" containerType="regular" prevTag="button" className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-orange-500/50 text-white px-8 py-4 rounded-full flex items-center gap-3 font-medium transition-all focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" style={{
            display: "none"
          }} data-magicpath-id="95" data-magicpath-path="PortfolioHero.tsx">
              View All Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" data-magicpath-id="96" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* About Section */}
      <SortableContainer dndKitId="b6097c2f-6adb-4000-ac61-ca77e924d24c" containerType="regular" prevTag="motion.section" initial={{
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
        <SortableContainer dndKitId="b18a40dd-cc72-4e35-bcd2-5a03d6db5450" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="98" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="5771b09a-1989-404c-85f4-c7cc7e4d2d2e" containerType="regular" prevTag="div" className="flex justify-center mb-16" data-magicpath-id="99" data-magicpath-path="PortfolioHero.tsx">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500" aria-hidden="true" data-magicpath-id="100" data-magicpath-path="PortfolioHero.tsx">
              <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="currentColor" data-magicpath-id="101" data-magicpath-path="PortfolioHero.tsx" />
            </svg>
          </SortableContainer>

          <SortableContainer dndKitId="28b66e84-ff61-49e7-b2d2-23098bc317c0" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center" data-magicpath-id="102" data-magicpath-path="PortfolioHero.tsx">
            
            <SortableContainer dndKitId="e3ea26c5-a182-4bda-a045-7d8bcf31f4de" containerType="regular" prevTag="div" className="space-y-8" data-magicpath-id="103" data-magicpath-path="PortfolioHero.tsx">
              
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1]" data-magicpath-id="104" data-magicpath-path="PortfolioHero.tsx">
                <span className="text-white" data-magicpath-id="105" data-magicpath-path="PortfolioHero.tsx">ABOUT GLENN</span>
              </h2>

              <SortableContainer dndKitId="cb1330d4-ea66-4899-8ae5-29054eaf616e" containerType="regular" prevTag="div" className="space-y-6 text-neutral-300 text-base md:text-lg leading-relaxed" data-magicpath-id="106" data-magicpath-path="PortfolioHero.tsx">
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

              <SortableContainer dndKitId="4937fa2b-60ad-4e52-a6fc-d7807be76762" containerType="regular" prevTag="button" className="group flex items-center gap-3 text-orange-500 text-lg font-medium mt-8 hover:translate-x-2 transition-transform focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="111" data-magicpath-path="PortfolioHero.tsx">
                <span data-magicpath-id="112" data-magicpath-path="PortfolioHero.tsx">About Us</span>
                <SortableContainer dndKitId="af63aba4-0a36-40dd-9c99-f558d65fece7" containerType="regular" prevTag="div" className="flex items-center gap-1" data-magicpath-id="113" data-magicpath-path="PortfolioHero.tsx">
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" data-magicpath-id="114" data-magicpath-path="PortfolioHero.tsx" />
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform delay-75" aria-hidden="true" data-magicpath-id="115" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
              </SortableContainer>
            </SortableContainer>

            <SortableContainer dndKitId="b2a4feaf-a227-4351-a390-328b6e81560b" containerType="regular" prevTag="div" className="relative h-[600px] lg:h-[700px]" data-magicpath-id="116" data-magicpath-path="PortfolioHero.tsx">
              <SortableContainer dndKitId="91304900-c392-4386-9ecd-f510c5139055" containerType="regular" prevTag="div" className="relative w-full h-full rounded-3xl overflow-hidden" data-magicpath-id="117" data-magicpath-path="PortfolioHero.tsx">
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" data-magicpath-id="118" data-magicpath-path="PortfolioHero.tsx" />
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1287&auto=format&fit=crop" alt="Glenn - Product Designer" className="w-full h-full object-cover object-center" loading="lazy" data-magicpath-id="119" data-magicpath-path="PortfolioHero.tsx" />
                <div className="absolute inset-0 rounded-3xl border border-white/10" data-magicpath-id="120" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>
            </SortableContainer>

          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Social Media Marquee Section */}
      <SortableContainer dndKitId="1a85335b-e015-4de6-a692-ba92ab765583" containerType="regular" prevTag="motion.section" initial={{
      opacity: 0
    }} whileInView={{
      opacity: 1
    }} viewport={{
      once: true,
      amount: 0.5
    }} transition={{
      duration: 0.8
    }} className="w-full relative z-10 py-24 overflow-hidden border-y border-white/10" aria-label="Social media links" data-magicpath-id="121" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="1b6f380d-a29a-4a1e-9ff6-000978f3db5a" containerType="regular" prevTag="div" className="relative" data-magicpath-id="122" data-magicpath-path="PortfolioHero.tsx">
          <div className="flex animate-marquee" data-magicpath-id="123" data-magicpath-path="PortfolioHero.tsx">
            {[...Array(2)].map((_, groupIndex) => <SortableContainer dndKitId="53499d94-b4f8-40c8-896e-e1812fca6395" containerType="regular" prevTag="div" key={groupIndex} className="flex items-center gap-24 pr-24 shrink-0" data-magicpath-id="124" data-magicpath-path="PortfolioHero.tsx">
                <a href="https://www.facebook.com/glenn.zaballero.2025" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="125" data-magicpath-path="PortfolioHero.tsx">
                  <SortableContainer dndKitId="52483feb-7e2e-4e06-b65a-013148ede0db" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="126" data-magicpath-path="PortfolioHero.tsx">
                    <Facebook className="w-8 h-8 text-black fill-black" data-magicpath-id="127" data-magicpath-path="PortfolioHero.tsx" />
                  </SortableContainer>
                  <span className="text-6xl font-bold text-neutral-600 tracking-tight" data-magicpath-id="128" data-magicpath-path="PortfolioHero.tsx">Facebook</span>
                </a>
                <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" data-magicpath-id="129" data-magicpath-path="PortfolioHero.tsx" />
                
                <a href="https://www.linkedin.com/in/glenn-zaballero/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="130" data-magicpath-path="PortfolioHero.tsx">
                  <SortableContainer dndKitId="4d0893b1-a57f-4078-803a-e003ad956755" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="131" data-magicpath-path="PortfolioHero.tsx">
                    <Linkedin className="w-8 h-8 text-black fill-black" data-magicpath-id="132" data-magicpath-path="PortfolioHero.tsx" />
                  </SortableContainer>
                  <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="133" data-magicpath-path="PortfolioHero.tsx">LinkedIn</span>
                </a>
                <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" data-magicpath-id="134" data-magicpath-path="PortfolioHero.tsx" />
                
                <a href="https://www.instagram.com/zaballero_glenn/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="135" data-magicpath-path="PortfolioHero.tsx">
                  <SortableContainer dndKitId="3c324ae2-bca1-45f3-a503-ce8267de6cbc" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="136" data-magicpath-path="PortfolioHero.tsx">
                    <Instagram className="w-8 h-8 text-black fill-black" data-magicpath-id="137" data-magicpath-path="PortfolioHero.tsx" />
                  </SortableContainer>
                  <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="138" data-magicpath-path="PortfolioHero.tsx">Instagram</span>
                </a>
                <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" data-magicpath-id="139" data-magicpath-path="PortfolioHero.tsx" />
                
                <a href="https://wa.me/639151324807" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="140" data-magicpath-path="PortfolioHero.tsx">
                  <SortableContainer dndKitId="2a6e858a-54f0-4575-a95d-aea7eb60c2c8" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="141" data-magicpath-path="PortfolioHero.tsx">
                    <MessageCircle className="w-8 h-8 text-black fill-black" data-magicpath-id="142" data-magicpath-path="PortfolioHero.tsx" />
                  </SortableContainer>
                  <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="143" data-magicpath-path="PortfolioHero.tsx">WhatsApp</span>
                </a>
                <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" data-magicpath-id="144" data-magicpath-path="PortfolioHero.tsx" />
                
                <a href="https://t.me/+639151324807" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="145" data-magicpath-path="PortfolioHero.tsx">
                  <SortableContainer dndKitId="0d18c4f9-3d1f-40b2-bc83-361fea6e7b13" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="146" data-magicpath-path="PortfolioHero.tsx">
                    <Phone className="w-8 h-8 text-black fill-black" data-magicpath-id="147" data-magicpath-path="PortfolioHero.tsx" />
                  </SortableContainer>
                  <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="148" data-magicpath-path="PortfolioHero.tsx">Telegram</span>
                </a>
                <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" data-magicpath-id="149" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>)}
          </div>
        </SortableContainer>
      </SortableContainer>

      {/* Contact Section */}
      <SortableContainer dndKitId="fe49038f-c9ed-4cfa-b87f-2dee947f608c" containerType="regular" prevTag="motion.section" initial={{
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
    }} id="contact-section" className="w-full relative z-10 py-32 px-6 lg:px-12" data-magicpath-id="150" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="ce4ffefd-19b8-41bb-9b64-98aa8c07b27a" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="151" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="1ec1512c-4676-4450-a1e8-6de13e51d4cc" containerType="regular" prevTag="div" className="relative rounded-[40px] border-2 border-orange-500/50 bg-gradient-to-br from-neutral-900/50 to-black/50 backdrop-blur-sm p-16 md:p-24 overflow-hidden" data-magicpath-id="152" data-magicpath-path="PortfolioHero.tsx">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/10 blur-[150px] rounded-full pointer-events-none" data-magicpath-id="153" data-magicpath-path="PortfolioHero.tsx" />
            
            <SortableContainer dndKitId="ebbcb1cb-0d4c-4d37-a01e-22e545b45a0b" containerType="regular" prevTag="div" className="relative z-10 text-center space-y-8" data-magicpath-id="154" data-magicpath-path="PortfolioHero.tsx">
              
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight" data-magicpath-id="155" data-magicpath-path="PortfolioHero.tsx">
                Let's work together!
              </h2>

              <SortableContainer dndKitId="48840b4b-e7ab-4d70-bbf4-24f6ddb11f0e" containerType="regular" prevTag="div" className="mt-12" data-magicpath-id="156" data-magicpath-path="PortfolioHero.tsx">
                <a href="mailto:zaballeroglenn052901@gmail.com" className="inline-flex items-center gap-3 px-8 py-4 bg-orange-500 hover:bg-orange-400 text-white rounded-full text-xl md:text-2xl font-medium transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-black" data-magicpath-id="157" data-magicpath-path="PortfolioHero.tsx">
                  zaballeroglenn052901@gmail.com
                  <ArrowRight className="w-5 h-5" aria-hidden="true" data-magicpath-id="158" data-magicpath-path="PortfolioHero.tsx" />
                </a>
              </SortableContainer>

              <div className="w-full max-w-md mx-auto h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent mt-12" data-magicpath-id="159" data-magicpath-path="PortfolioHero.tsx" />

            </SortableContainer>
          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Footer */}
      <SortableContainer dndKitId="74d9bc61-afe0-43c2-adc9-b9904bc28859" containerType="regular" prevTag="motion.footer" initial={{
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
    }} className="w-full relative z-10 border-t border-white/10 py-12 px-6 lg:px-12 bg-black/50" data-magicpath-id="160" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="a569caa9-9068-42fe-aaee-c08d2d884722" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="161" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="bfa0bf87-bf18-403f-a49b-4c9e3119435a" containerType="regular" prevTag="div" className="flex flex-col md:flex-row justify-between items-center gap-8" data-magicpath-id="162" data-magicpath-path="PortfolioHero.tsx">
            
            <SortableContainer dndKitId="f69ffaaf-ddc0-497e-ba2b-410c8184cfeb" containerType="regular" prevTag="div" className="flex items-center gap-3" data-magicpath-id="163" data-magicpath-path="PortfolioHero.tsx">
              <Zap className="w-5 h-5 text-orange-500 fill-orange-500" aria-hidden="true" data-magicpath-id="164" data-magicpath-path="PortfolioHero.tsx" />
              <span className="text-white font-medium text-lg" data-magicpath-id="165" data-magicpath-path="PortfolioHero.tsx">Glenn.Design</span>
            </SortableContainer>

            <div className="text-neutral-500 text-sm" data-magicpath-id="166" data-magicpath-path="PortfolioHero.tsx">
              © 2025 Glenn. All rights reserved.
            </div>

            <SortableContainer dndKitId="dfbf4ff1-5760-4201-9b80-1abf02541bc2" containerType="regular" prevTag="nav" className="flex items-center gap-4" aria-label="Footer social links" data-magicpath-id="167" data-magicpath-path="PortfolioHero.tsx">
              <a href="https://www.facebook.com/glenn.zaballero.2025" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 rounded p-1" aria-label="Facebook" data-magicpath-id="168" data-magicpath-path="PortfolioHero.tsx">
                <Facebook className="w-5 h-5" data-magicpath-id="169" data-magicpath-path="PortfolioHero.tsx" />
              </a>
              <a href="https://www.linkedin.com/in/glenn-zaballero/" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 rounded p-1" aria-label="LinkedIn" data-magicpath-id="170" data-magicpath-path="PortfolioHero.tsx">
                <Linkedin className="w-5 h-5" data-magicpath-id="171" data-magicpath-path="PortfolioHero.tsx" />
              </a>
              <a href="https://www.instagram.com/zaballero_glenn/" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-orange-500 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 rounded p-1" aria-label="Instagram" data-magicpath-id="172" data-magicpath-path="PortfolioHero.tsx">
                <Instagram className="w-5 h-5" data-magicpath-id="173" data-magicpath-path="PortfolioHero.tsx" />
              </a>
            </SortableContainer>

          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Decorative vertical lines */}
      <SortableContainer dndKitId="bdbd9214-4d72-459c-8b1f-580bdde8271e" containerType="regular" prevTag="div" className="absolute inset-0 pointer-events-none flex justify-center w-full max-w-[1400px] mx-auto opacity-10" aria-hidden="true" data-magicpath-id="174" data-magicpath-path="PortfolioHero.tsx">
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-1/4" data-magicpath-id="175" data-magicpath-path="PortfolioHero.tsx" />
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-3/4" data-magicpath-id="176" data-magicpath-path="PortfolioHero.tsx" />
      </SortableContainer>

    </SortableContainer>;
};