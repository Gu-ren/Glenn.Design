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
}) => <SortableContainer dndKitId="6c765800-df62-457a-b3b1-9a375543ec2d" containerType="regular" prevTag="div" className={`
      h-32 border border-white/10 flex items-center justify-center relative group overflow-hidden transition-all duration-300
      ${isActive ? 'border-orange-500/50' : 'hover:border-white/20'}
    `} data-magicpath-id="2" data-magicpath-path="PortfolioHero.tsx">
    <div className="absolute inset-0 bg-gradient-to-b from-orange-500/20 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" data-magicpath-id="3" data-magicpath-path="PortfolioHero.tsx" />
    <SortableContainer dndKitId="ff9b49dc-710d-419b-b2d5-bdf4ceb5f01e" containerType="regular" prevTag="div" className="flex items-center gap-2 z-10" data-magicpath-id="4" data-magicpath-path="PortfolioHero.tsx">
      {isActive && <SortableContainer dndKitId="4eae1bc8-90d7-4504-b26f-9a3f93f8b5f5" containerType="regular" prevTag="div" className="bg-white text-black p-0.5 rounded-sm" data-magicpath-id="5" data-magicpath-path="PortfolioHero.tsx">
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
}) => <SortableContainer dndKitId="19336a7b-bfb0-42b9-91f5-7ed21dcdfa41" containerType="regular" prevTag="motion.article" initial={{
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
    <SortableContainer dndKitId="b751f18c-a2a4-4184-88e7-701222669e52" containerType="regular" prevTag="div" className="aspect-[4/3] overflow-hidden" data-magicpath-id="9" data-magicpath-path="PortfolioHero.tsx">
      <img src={imageUrl} alt={title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-magicpath-id="10" data-magicpath-path="PortfolioHero.tsx" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" data-magicpath-id="11" data-magicpath-path="PortfolioHero.tsx" />
    </SortableContainer>
    <SortableContainer dndKitId="0c91ff51-44a2-4c88-9286-adb408e103d1" containerType="regular" prevTag="div" className="absolute bottom-0 left-0 right-0 p-6 z-10" data-magicpath-id="12" data-magicpath-path="PortfolioHero.tsx">
      <SortableContainer dndKitId="e467f609-6c23-4147-b2a9-6b5248f6dfa8" containerType="regular" prevTag="div" className="flex items-start justify-between" data-magicpath-id="13" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="44e4840f-3d2f-4825-b696-24fb44a8a6a9" containerType="regular" prevTag="div" data-magicpath-id="14" data-magicpath-path="PortfolioHero.tsx">
          <p className="text-orange-500 text-xs uppercase tracking-wider mb-2" data-magicpath-id="15" data-magicpath-path="PortfolioHero.tsx">{category}</p>
          <h3 className="text-white text-xl font-semibold" data-magicpath-id="16" data-magicpath-path="PortfolioHero.tsx">{title}</h3>
        </SortableContainer>
        <SortableContainer dndKitId="a8970956-6a13-4f04-8335-e587f5ac0663" containerType="regular" prevTag="div" className="bg-white/10 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" data-magicpath-id="17" data-magicpath-path="PortfolioHero.tsx">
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
    mpid: "648f803c-1549-45db-8a92-09d7290d72b7"
  }, {
    title: "Mobile Banking App",
    category: "UI/UX Design",
    imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2074&auto=format&fit=crop",
    mpid: "ae6b5d37-47e5-42fe-9609-bab2a0446fdc"
  }, {
    title: "Brand Identity System",
    category: "Branding",
    imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop",
    mpid: "e1fc2671-6459-4f0a-b09d-41bc559e4c1f"
  }, {
    title: "SaaS Dashboard",
    category: "Product Design",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    mpid: "23d5d6f6-78bf-44aa-87a7-123e535363c7"
  }, {
    title: "Wellness & Fitness App",
    category: "Mobile Design",
    imageUrl: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
    mpid: "e8a362c6-4dac-407e-afad-acbc4955aeb0"
  }, {
    title: "Creative Portfolio",
    category: "Web Development",
    imageUrl: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2070&auto=format&fit=crop",
    mpid: "b2a8d6e9-f6a4-4c0f-a16d-51c003c9117f"
  }] as any[];
  const traits = ['Passionate', 'Problem Solver', 'Trendy', 'Designer'];
  const brands = [{
    name: 'FIGMA',
    isActive: false,
    mpid: "d916c83f-91b0-42d7-8868-9891d11d3758"
  }, {
    name: 'MAGICPATH',
    isActive: false,
    mpid: "b96e9591-c808-469f-b2d3-7b3a39aaf8a2"
  }, {
    name: 'v0',
    isActive: false,
    mpid: "1bf43c05-caaf-4979-8050-a5569f9fcca8"
  }, {
    name: 'magicpatterns',
    isActive: false,
    mpid: "1317d46f-68eb-4e1e-9c3c-d235f834b411"
  }] as any[];
  return <SortableContainer dndKitId="971112da-6dac-4b27-a5a7-6b3c1836022b" containerType="regular" prevTag="div" className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500 selection:text-white overflow-hidden flex flex-col relative" data-magicpath-id="23" data-magicpath-path="PortfolioHero.tsx">
      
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
      <SortableContainer dndKitId="94bb28ed-5c9c-4c06-86da-5657c3047dd4" containerType="regular" prevTag="motion.header" initial={{
      opacity: 0,
      y: -20
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      duration: 0.6
    }} className="w-full p-8 flex justify-between items-start z-50 relative" data-magicpath-id="35" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="8b6c6c69-f649-405a-83d1-677c7b8d734e" containerType="regular" prevTag="div" className="flex flex-col gap-8" data-magicpath-id="36" data-magicpath-path="PortfolioHero.tsx">
          <SortableContainer dndKitId="447e0632-d4ae-4b0f-bcca-41d70c8749bd" containerType="regular" prevTag="div" className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5" data-magicpath-id="37" data-magicpath-path="PortfolioHero.tsx">
            <Zap className="w-5 h-5 text-orange-500 fill-orange-500" aria-hidden="true" data-magicpath-id="38" data-magicpath-path="PortfolioHero.tsx" />
            <span className="font-medium text-sm" data-magicpath-id="39" data-magicpath-path="PortfolioHero.tsx">Glenn.Design</span>
          </SortableContainer>

          <SortableContainer dndKitId="6d28df17-dfd8-4775-965a-9c78408e1b8a" containerType="regular" prevTag="div" className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full w-fit border border-white/5" role="status" data-magicpath-id="40" data-magicpath-path="PortfolioHero.tsx">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true" data-magicpath-id="41" data-magicpath-path="PortfolioHero.tsx" />
            <span className="text-xs text-neutral-300 uppercase tracking-wide" data-magicpath-id="42" data-magicpath-path="PortfolioHero.tsx">Available for work</span>
          </SortableContainer>
        </SortableContainer>

        <SortableContainer dndKitId="9dd7b993-cdac-4d9f-90dd-78eb7bb61123" containerType="regular" prevTag="div" className="hidden lg:flex flex-col items-center gap-4 fixed right-8 top-8 z-50" data-magicpath-id="43" data-magicpath-path="PortfolioHero.tsx">
          <div className="h-24 w-[1px] bg-gradient-to-b from-transparent to-white/20" aria-hidden="true" data-magicpath-id="44" data-magicpath-path="PortfolioHero.tsx" />
          <a href="tel:+442079460958" className="writing-vertical-rl text-neutral-500 text-xs tracking-widest rotate-180 hover:text-orange-500 transition-colors" style={{
          writingMode: 'vertical-rl'
        }} data-magicpath-id="45" data-magicpath-path="PortfolioHero.tsx">+63 915 132 4807</a>
        </SortableContainer>
      </SortableContainer>

      {/* Main Hero Content */}
      <SortableContainer dndKitId="4950531c-729e-48f5-87e3-959baad4cca9" containerType="regular" prevTag="main" className="flex-1 flex flex-col justify-center relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="46" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="105666f8-5ec5-4879-a84d-6dd429e98101" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full min-h-[600px]" data-magicpath-id="47" data-magicpath-path="PortfolioHero.tsx">
          
          {/* Left Text */}
          <SortableContainer dndKitId="9eb23d0b-5d44-4ac0-96ee-b7219268fb90" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          x: -50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="lg:col-span-3 order-2 lg:order-1 relative z-20" data-magicpath-id="48" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="a4860c61-6ff4-4ffa-b86a-9dac07c38fd2" containerType="regular" prevTag="div" data-magicpath-id="49" data-magicpath-path="PortfolioHero.tsx">
              <h1 className="text-2xl lg:text-3xl font-light leading-snug text-neutral-200 max-w-xs" data-magicpath-id="50" data-magicpath-path="PortfolioHero.tsx">
                Product Designer shaping <span className="text-white font-medium" data-magicpath-id="51" data-magicpath-path="PortfolioHero.tsx">digital experiences</span> that users love
              </h1>
            </SortableContainer>
          </SortableContainer>

          {/* Center Image */}
          <SortableContainer dndKitId="88209543-0930-4c0e-a8ec-fecc1f467a72" containerType="regular" prevTag="motion.div" initial={{
          opacity: 0,
          scale: 0.9
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          duration: 0.8,
          delay: 0.1
        }} className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center items-center h-[500px] lg:h-[700px]" data-magicpath-id="52" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="b8d3a5d3-d6e2-4b7c-8b2b-00cdc26480c6" containerType="regular" prevTag="div" className="relative z-10 w-full h-full max-w-md mx-auto" data-magicpath-id="53" data-magicpath-path="PortfolioHero.tsx">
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
          <SortableContainer dndKitId="80816f69-4aeb-44b8-ab60-91ef09b8d92b" containerType="regular" prevTag="motion.nav" initial={{
          opacity: 0,
          x: 50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="lg:col-span-3 order-3 lg:order-3 flex flex-col items-end gap-12 relative z-20" data-magicpath-id="57" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="4cda5651-de9f-4ab8-bdfd-8b94217683a0" containerType="regular" prevTag="button" onClick={handleCollaborateClick} className="group bg-orange-500 hover:bg-orange-400 text-white px-6 py-3 rounded-full flex items-center gap-3 font-medium transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" aria-label="Contact for collaboration" data-magicpath-id="58" data-magicpath-path="PortfolioHero.tsx">
              <SortableContainer dndKitId="40df375b-47fc-41ce-b6e3-e9443b9b133e" containerType="regular" prevTag="div" className="bg-black/10 rounded-full p-1 group-hover:bg-black/20 transition-colors" data-magicpath-id="59" data-magicpath-path="PortfolioHero.tsx">
                <ArrowRight className="w-4 h-4" aria-hidden="true" data-magicpath-id="60" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>
              Let's Collaborate
            </SortableContainer>

            <SortableContainer dndKitId="67984fad-717a-4a6e-b636-fd898528aca8" containerType="regular" prevTag="div" className="flex flex-col gap-4" role="navigation" aria-label="Social media links" data-magicpath-id="61" data-magicpath-path="PortfolioHero.tsx">
              <SocialIcon Icon={Facebook} href="https://www.facebook.com/glenn.zaballero.2025" label="Facebook profile" data-magicpath-id="62" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Linkedin} href="https://www.linkedin.com/in/glenn-zaballero/" label="LinkedIn profile" data-magicpath-id="63" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Instagram} href="https://www.instagram.com/zaballero_glenn/" label="Instagram profile" data-magicpath-id="64" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={MessageCircle} href="https://wa.me/639151324807" label="WhatsApp contact" data-magicpath-id="65" data-magicpath-path="PortfolioHero.tsx" />
              <SocialIcon Icon={Phone} href="https://t.me/+639151324807" label="Telegram contact" data-magicpath-id="66" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>
        </SortableContainer>

        {/* Bottom Section */}
        <SortableContainer dndKitId="1262079e-5148-45b7-98ab-893f01c3c61b" containerType="regular" prevTag="motion.div" initial={{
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
          
          <SortableContainer dndKitId="dcdefe04-ce57-4e8c-810e-b3300ca7967b" containerType="collection" prevTag="div" className="grid grid-cols-2 md:grid-cols-4 w-full max-w-5xl mx-auto" data-magicpath-id="69" data-magicpath-path="PortfolioHero.tsx">
            {brands.map(brand => <BrandCard key={brand.name} name={brand.name} isActive={brand.isActive} data-magicpath-uuid={(brand as any)["mpid"] ?? "unsafe"} data-magicpath-id="70" data-magicpath-path="PortfolioHero.tsx" />)}
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Introduction Section */}
      <SortableContainer dndKitId="99aaf294-e150-4b39-8325-db117e557ae3" containerType="regular" prevTag="motion.section" initial={{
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
        <SortableContainer dndKitId="c9cfd079-7a5b-485a-8c3d-2c115023f01b" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="72" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="9f2a54e9-f31d-41f6-83ad-f1223cb4c5f0" containerType="regular" prevTag="div" className="flex justify-center mb-12" data-magicpath-id="73" data-magicpath-path="PortfolioHero.tsx">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500" aria-hidden="true" data-magicpath-id="74" data-magicpath-path="PortfolioHero.tsx">
              <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="currentColor" data-magicpath-id="75" data-magicpath-path="PortfolioHero.tsx" />
            </svg>
          </SortableContainer>

          <SortableContainer dndKitId="c451e130-cad1-431b-bf2e-8025b3b24299" containerType="regular" prevTag="div" className="text-center mb-16" data-magicpath-id="76" data-magicpath-path="PortfolioHero.tsx">
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-neutral-300 max-w-5xl mx-auto" data-magicpath-id="77" data-magicpath-path="PortfolioHero.tsx">
              I'm Glenn — a Product Designer specializing in elegant, intuitive, and performance-driven digital experiences.
              Currently based in the Philippines, partnering with visionary founders and global teams.
            </p>
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-neutral-300 max-w-5xl mx-auto mt-8" data-magicpath-id="78" data-magicpath-path="PortfolioHero.tsx">
              My work blends strategy, aesthetics, and precision to create products that feel effortless to use and impossible to ignore.
              From early concepts to polished interfaces, I shape digital experiences that elevate brands and move businesses forward.
            </p>
          </SortableContainer>

          <SortableContainer dndKitId="b4bd3d6d-5f5f-4f5f-a3c9-456273c90a03" containerType="collection" prevTag="div" className="flex flex-wrap justify-center items-center gap-6 md:gap-8" data-magicpath-id="79" data-magicpath-path="PortfolioHero.tsx">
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
      <SortableContainer dndKitId="9021b8b3-c98e-4624-b1af-668ce063d118" containerType="regular" prevTag="motion.section" initial={{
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
        <SortableContainer dndKitId="d7ddf491-61c0-4386-89bb-f4de299edfbe" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="84" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="6c510548-5680-4f7f-842f-170655237189" containerType="regular" prevTag="div" className="mb-16" data-magicpath-id="85" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="d9836edb-e309-4852-8cb6-ca46b77b14e6" containerType="regular" prevTag="div" className="flex items-center gap-3 mb-6" data-magicpath-id="86" data-magicpath-path="PortfolioHero.tsx">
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

          <SortableContainer dndKitId="67c72aff-d0db-4b31-b45d-4c84bb80ef1e" containerType="collection" prevTag="div" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-magicpath-id="92" data-magicpath-path="PortfolioHero.tsx">
            {projects.map(project => <ProjectCard key={project.title} {...project} data-magicpath-uuid={(project as any)["mpid"] ?? "unsafe"} data-magicpath-id="93" data-magicpath-path="PortfolioHero.tsx" />)}
          </SortableContainer>

          <SortableContainer dndKitId="bd01a481-6a99-43aa-92e1-6c0eb9cf6af2" containerType="regular" prevTag="div" className="flex justify-center mt-16" data-magicpath-id="94" data-magicpath-path="PortfolioHero.tsx">
            <SortableContainer dndKitId="58ab8966-302a-4ea7-89a8-00cab24d93cb" containerType="regular" prevTag="button" className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-orange-500/50 text-white px-8 py-4 rounded-full flex items-center gap-3 font-medium transition-all focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" style={{
            display: "none"
          }} data-magicpath-id="95" data-magicpath-path="PortfolioHero.tsx">
              View All Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" data-magicpath-id="96" data-magicpath-path="PortfolioHero.tsx" />
            </SortableContainer>
          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* About Section */}
      <SortableContainer dndKitId="5096698d-03a4-4171-88e0-6a7ee14bd08b" containerType="regular" prevTag="motion.section" initial={{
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
        <SortableContainer dndKitId="2481a8c7-02d9-4611-932b-17cbb27d8c0e" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="98" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="b440235d-dd27-411d-ae31-5d0c97365af0" containerType="regular" prevTag="div" className="flex justify-center mb-16" data-magicpath-id="99" data-magicpath-path="PortfolioHero.tsx">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-orange-500" aria-hidden="true" data-magicpath-id="100" data-magicpath-path="PortfolioHero.tsx">
              <path d="M30 0L32.5 27.5L60 30L32.5 32.5L30 60L27.5 32.5L0 30L27.5 27.5L30 0Z" fill="currentColor" data-magicpath-id="101" data-magicpath-path="PortfolioHero.tsx" />
            </svg>
          </SortableContainer>

          <SortableContainer dndKitId="297f60f4-f4b5-4eb2-a9f0-3e9f8693e3e7" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center" data-magicpath-id="102" data-magicpath-path="PortfolioHero.tsx">
            
            <SortableContainer dndKitId="69efb12e-2a7f-4998-99e7-5363dde52c94" containerType="regular" prevTag="div" className="space-y-8" data-magicpath-id="103" data-magicpath-path="PortfolioHero.tsx">
              
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1]" data-magicpath-id="104" data-magicpath-path="PortfolioHero.tsx">
                <span className="text-white" data-magicpath-id="105" data-magicpath-path="PortfolioHero.tsx">ABOUT GLENN</span>
              </h2>

              <SortableContainer dndKitId="cf16b85e-4b32-417d-a238-0ce0da287408" containerType="regular" prevTag="div" className="space-y-6 text-neutral-300 text-base md:text-lg leading-relaxed" data-magicpath-id="106" data-magicpath-path="PortfolioHero.tsx">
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

              <SortableContainer dndKitId="4daae1f6-bf70-4863-bca0-b1b462c41ec2" containerType="regular" prevTag="button" className="group flex items-center gap-3 text-orange-500 text-lg font-medium mt-8 hover:translate-x-2 transition-transform focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="111" data-magicpath-path="PortfolioHero.tsx">
                <span data-magicpath-id="112" data-magicpath-path="PortfolioHero.tsx">About Us</span>
                <SortableContainer dndKitId="f164fbed-7a0a-4357-a553-1b86c1414438" containerType="regular" prevTag="div" className="flex items-center gap-1" data-magicpath-id="113" data-magicpath-path="PortfolioHero.tsx">
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" data-magicpath-id="114" data-magicpath-path="PortfolioHero.tsx" />
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform delay-75" aria-hidden="true" data-magicpath-id="115" data-magicpath-path="PortfolioHero.tsx" />
                </SortableContainer>
              </SortableContainer>
            </SortableContainer>

            <SortableContainer dndKitId="ea1f6c96-713b-420d-913f-7c64df9afaf1" containerType="regular" prevTag="div" className="relative h-[600px] lg:h-[700px]" data-magicpath-id="116" data-magicpath-path="PortfolioHero.tsx">
              <SortableContainer dndKitId="8b44b83b-41ca-46e9-9bbc-4530958b8be6" containerType="regular" prevTag="div" className="relative w-full h-full rounded-3xl overflow-hidden" data-magicpath-id="117" data-magicpath-path="PortfolioHero.tsx">
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" data-magicpath-id="118" data-magicpath-path="PortfolioHero.tsx" />
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1287&auto=format&fit=crop" alt="Glenn - Product Designer" className="w-full h-full object-cover object-center" loading="lazy" data-magicpath-id="119" data-magicpath-path="PortfolioHero.tsx" />
                <div className="absolute inset-0 rounded-3xl border border-white/10" data-magicpath-id="120" data-magicpath-path="PortfolioHero.tsx" />
              </SortableContainer>
            </SortableContainer>

          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Social Media Marquee Section */}
      <SortableContainer dndKitId="f31e4508-6729-462c-95e3-5bb15e137c15" containerType="regular" prevTag="motion.section" initial={{
      opacity: 0
    }} whileInView={{
      opacity: 1
    }} viewport={{
      once: true,
      amount: 0.5
    }} transition={{
      duration: 0.8
    }} className="w-full relative z-10 py-24 overflow-hidden border-y border-white/10" aria-label="Social media links" data-magicpath-id="121" data-magicpath-path="PortfolioHero.tsx">
        <SortableContainer dndKitId="e528f931-d0cf-4954-b060-ecb19ac6a06b" containerType="regular" prevTag="div" className="relative" data-magicpath-id="122" data-magicpath-path="PortfolioHero.tsx">
          <div className="flex animate-marquee" data-magicpath-id="123" data-magicpath-path="PortfolioHero.tsx">
            {[...Array(2)].map((_, groupIndex) => <SortableContainer dndKitId="9b5112c2-df3a-4ebe-b774-1e0c510c2633" containerType="regular" prevTag="div" key={groupIndex} className="flex items-center gap-24 pr-24 shrink-0" data-magicpath-id="124" data-magicpath-path="PortfolioHero.tsx">
                <a href="https://www.facebook.com/glenn.zaballero.2025" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="125" data-magicpath-path="PortfolioHero.tsx">
                  <SortableContainer dndKitId="07bf367e-3f8e-45a7-bdce-871fbb3aa2a4" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="126" data-magicpath-path="PortfolioHero.tsx">
                    <Facebook className="w-8 h-8 text-black fill-black" data-magicpath-id="127" data-magicpath-path="PortfolioHero.tsx" />
                  </SortableContainer>
                  <span className="text-6xl font-bold text-neutral-600 tracking-tight" data-magicpath-id="128" data-magicpath-path="PortfolioHero.tsx">Facebook</span>
                </a>
                <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" data-magicpath-id="129" data-magicpath-path="PortfolioHero.tsx" />
                
                <a href="https://www.linkedin.com/in/glenn-zaballero/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="130" data-magicpath-path="PortfolioHero.tsx">
                  <SortableContainer dndKitId="5d09ef81-d7f3-401f-a227-1cae69bbe871" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="131" data-magicpath-path="PortfolioHero.tsx">
                    <Linkedin className="w-8 h-8 text-black fill-black" data-magicpath-id="132" data-magicpath-path="PortfolioHero.tsx" />
                  </SortableContainer>
                  <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="133" data-magicpath-path="PortfolioHero.tsx">LinkedIn</span>
                </a>
                <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" data-magicpath-id="134" data-magicpath-path="PortfolioHero.tsx" />
                
                <a href="https://www.instagram.com/zaballero_glenn/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="135" data-magicpath-path="PortfolioHero.tsx">
                  <SortableContainer dndKitId="8279d9d5-c276-453a-8ef6-94545ca7332e" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="136" data-magicpath-path="PortfolioHero.tsx">
                    <Instagram className="w-8 h-8 text-black fill-black" data-magicpath-id="137" data-magicpath-path="PortfolioHero.tsx" />
                  </SortableContainer>
                  <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="138" data-magicpath-path="PortfolioHero.tsx">Instagram</span>
                </a>
                <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" data-magicpath-id="139" data-magicpath-path="PortfolioHero.tsx" />
                
                <a href="https://wa.me/639151324807" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="140" data-magicpath-path="PortfolioHero.tsx">
                  <SortableContainer dndKitId="bd7b322b-0267-4d0c-b52e-cb4cd8a35e56" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="141" data-magicpath-path="PortfolioHero.tsx">
                    <MessageCircle className="w-8 h-8 text-black fill-black" data-magicpath-id="142" data-magicpath-path="PortfolioHero.tsx" />
                  </SortableContainer>
                  <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-id="143" data-magicpath-path="PortfolioHero.tsx">WhatsApp</span>
                </a>
                <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" data-magicpath-id="144" data-magicpath-path="PortfolioHero.tsx" />
                
                <a href="https://t.me/+639151324807" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-id="145" data-magicpath-path="PortfolioHero.tsx">
                  <SortableContainer dndKitId="a5b88d4c-6cf4-48c5-af32-5cd6f1eaddc4" containerType="regular" prevTag="div" className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-id="146" data-magicpath-path="PortfolioHero.tsx">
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
      <SortableContainer dndKitId="258753de-4ba3-4388-a8e5-72708f4cf78d" containerType="regular" prevTag="motion.section" initial={{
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
        <SortableContainer dndKitId="16da5e41-e6dd-44e3-a7c3-7afd6f54bf6c" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="151" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="cb6d3922-571a-4b5b-917f-6d71a0ecd802" containerType="regular" prevTag="div" className="relative rounded-[40px] border-2 border-orange-500/50 bg-gradient-to-br from-neutral-900/50 to-black/50 backdrop-blur-sm p-16 md:p-24 overflow-hidden" data-magicpath-id="152" data-magicpath-path="PortfolioHero.tsx">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/10 blur-[150px] rounded-full pointer-events-none" data-magicpath-id="153" data-magicpath-path="PortfolioHero.tsx" />
            
            <SortableContainer dndKitId="9be8fc09-bccd-441a-b4c2-a30a91352d24" containerType="regular" prevTag="div" className="relative z-10 text-center space-y-8" data-magicpath-id="154" data-magicpath-path="PortfolioHero.tsx">
              
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight" data-magicpath-id="155" data-magicpath-path="PortfolioHero.tsx">
                Let's work together!
              </h2>

              <SortableContainer dndKitId="fd90a39c-8d1c-48e4-b6cf-d55fdd1cf941" containerType="regular" prevTag="div" className="inline-flex items-center gap-3 mt-12 relative" data-magicpath-id="156" data-magicpath-path="PortfolioHero.tsx">
                <button onClick={handleEmailClick} className="text-2xl md:text-3xl lg:text-4xl text-neutral-300 hover:text-orange-500 transition-colors duration-300 font-light tracking-wide focus:outline-none focus:ring-2 focus:ring-orange-500 rounded px-4 py-2" aria-label="Copy email address" data-magicpath-id="157" data-magicpath-path="PortfolioHero.tsx">
                  zaballeroglenn052901@gmail.com
                </button>
                {emailCopied && <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-green-500 transition-opacity duration-300" data-magicpath-id="158" data-magicpath-path="PortfolioHero.tsx">
                    Email copied!
                  </span>}
              </SortableContainer>

              <div className="w-full max-w-md mx-auto h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent mt-12" data-magicpath-id="159" data-magicpath-path="PortfolioHero.tsx" />

            </SortableContainer>
          </SortableContainer>

        </SortableContainer>
      </SortableContainer>

      {/* Footer */}
      <SortableContainer dndKitId="b9eb6b6d-eb90-45e9-92a2-77d6acba75e2" containerType="regular" prevTag="motion.footer" initial={{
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
        <SortableContainer dndKitId="4f7eedd1-2249-4bb4-9682-be7711bcbd0e" containerType="regular" prevTag="div" className="w-full max-w-[1400px] mx-auto" data-magicpath-id="161" data-magicpath-path="PortfolioHero.tsx">
          
          <SortableContainer dndKitId="13cbab9f-57c4-4afc-9b1f-50103c563488" containerType="regular" prevTag="div" className="flex flex-col md:flex-row justify-between items-center gap-8" data-magicpath-id="162" data-magicpath-path="PortfolioHero.tsx">
            
            <SortableContainer dndKitId="54d0b978-9ea6-47fa-b470-95149cea57bf" containerType="regular" prevTag="div" className="flex items-center gap-3" data-magicpath-id="163" data-magicpath-path="PortfolioHero.tsx">
              <Zap className="w-5 h-5 text-orange-500 fill-orange-500" aria-hidden="true" data-magicpath-id="164" data-magicpath-path="PortfolioHero.tsx" />
              <span className="text-white font-medium text-lg" data-magicpath-id="165" data-magicpath-path="PortfolioHero.tsx">Glenn.Design</span>
            </SortableContainer>

            <div className="text-neutral-500 text-sm" data-magicpath-id="166" data-magicpath-path="PortfolioHero.tsx">
              © 2025 Glenn. All rights reserved.
            </div>

            <SortableContainer dndKitId="6a709956-2c88-444b-884c-f036a07678b0" containerType="regular" prevTag="nav" className="flex items-center gap-4" aria-label="Footer social links" data-magicpath-id="167" data-magicpath-path="PortfolioHero.tsx">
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
      <SortableContainer dndKitId="da8fcf8a-81bf-40d4-b411-137a05c1ba16" containerType="regular" prevTag="div" className="absolute inset-0 pointer-events-none flex justify-center w-full max-w-[1400px] mx-auto opacity-10" aria-hidden="true" data-magicpath-id="174" data-magicpath-path="PortfolioHero.tsx">
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-1/4" data-magicpath-id="175" data-magicpath-path="PortfolioHero.tsx" />
        <div className="w-[1px] h-full bg-white/20 hidden md:block absolute left-3/4" data-magicpath-id="176" data-magicpath-path="PortfolioHero.tsx" />
      </SortableContainer>

    </SortableContainer>;
};