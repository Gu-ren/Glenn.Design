import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React, { useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Facebook, Linkedin, Instagram, MessageCircle, Phone } from "lucide-react";
import { SocialIcon } from "./SocialIcon";
import { BrandCard } from "./BrandCard";
interface Brand {
  name: string;
  isActive: boolean;
  mpid?: string;
}
const brands: Brand[] = [{
  name: 'FIGMA',
  isActive: false,
  mpid: "da97e34f-e63a-4410-9460-007fd9c0d313"
}, {
  name: 'MAGICPATH',
  isActive: false,
  mpid: "6f43f8fb-52ad-4cf0-ac4e-bde142672b22"
}, {
  name: 'v0',
  isActive: false,
  mpid: "f8d058af-8694-4068-87b1-f772cf27190e"
}, {
  name: 'magicpatterns',
  isActive: false,
  mpid: "face84c4-4982-47a3-8842-e5a3bf15552b"
}];
export const HeroSection = () => {
  const handleCollaborateClick = useCallback(() => {
    const contactSection = document.getElementById('contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }, []);
  return <SortableContainer dndKitId="a50cb87a-c468-4a9a-92a7-8536a49504df" containerType="regular" prevTag="main" className="flex-1 flex flex-col justify-center relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="0" data-magicpath-path="HeroSection.tsx">
      <SortableContainer dndKitId="ed88f3cf-28b1-4c3b-b2ce-da6cf36f74ec" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full min-h-[600px]" data-magicpath-id="1" data-magicpath-path="HeroSection.tsx">
        
        {/* Left Text */}
        <SortableContainer dndKitId="a775d4e9-6300-457d-ab56-3af9b5779ffb" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0,
        x: -50
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        duration: 0.8,
        delay: 0.2
      }} className="lg:col-span-3 order-2 lg:order-1 relative z-20" data-magicpath-id="2" data-magicpath-path="HeroSection.tsx">
          <SortableContainer dndKitId="42617246-0cfb-4e77-b6c7-b2d3ccbf14dc" containerType="regular" prevTag="div" data-magicpath-id="3" data-magicpath-path="HeroSection.tsx">
            <h1 className="text-2xl lg:text-3xl font-light leading-snug text-neutral-200 max-w-xs" data-magicpath-id="4" data-magicpath-path="HeroSection.tsx">
              Product Designer shaping <span className="text-white font-medium" data-magicpath-id="5" data-magicpath-path="HeroSection.tsx">digital experiences</span> that users love
            </h1>
          </SortableContainer>
        </SortableContainer>

        {/* Center Image */}
        <SortableContainer dndKitId="ebb8939f-595f-40b8-91ff-f71d47da90e6" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0,
        scale: 0.9
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 0.8,
        delay: 0.1
      }} className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center items-center h-[500px] lg:h-[700px]" data-magicpath-id="6" data-magicpath-path="HeroSection.tsx">
          <SortableContainer dndKitId="5d3c8b9f-f8b2-4b95-b905-4da41efcd34a" containerType="regular" prevTag="div" className="relative z-10 w-full h-full max-w-md mx-auto" data-magicpath-id="7" data-magicpath-path="HeroSection.tsx">
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-20" data-magicpath-id="8" data-magicpath-path="HeroSection.tsx" />
            <img src="https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?q=80&w=1364&auto=format&fit=crop" alt="Portrait of Glenn, Product Designer" className="w-full h-full object-cover object-top rounded-t-full opacity-90" style={{
            maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'
          }} loading="eager" data-magicpath-id="9" data-magicpath-path="HeroSection.tsx" />
          </SortableContainer>

          <h2 className="absolute bottom-20 lg:bottom-1/4 left-1/2 -translate-x-1/2 text-[18vw] lg:text-[12rem] font-bold tracking-tighter text-white leading-none z-20 mix-blend-overlay opacity-90 select-none pointer-events-none" aria-hidden="true" data-magicpath-id="10" data-magicpath-path="HeroSection.tsx">
            Glenn
          </h2>
        </SortableContainer>

        {/* Right CTA */}
        <SortableContainer dndKitId="a6b1021f-4619-44dc-ab57-dbbfd4823eea" containerType="regular" prevTag="motion.nav" initial={{
        opacity: 0,
        x: 50
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        duration: 0.8,
        delay: 0.2
      }} className="lg:col-span-3 order-3 lg:order-3 flex flex-col items-end gap-12 relative z-20" data-magicpath-id="11" data-magicpath-path="HeroSection.tsx">
          <SortableContainer dndKitId="17718036-823a-48dc-a1dd-8056f11011ae" containerType="regular" prevTag="button" onClick={handleCollaborateClick} className="group bg-orange-500 hover:bg-orange-400 text-white px-6 py-3 rounded-full flex items-center gap-3 font-medium transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" aria-label="Contact for collaboration" data-magicpath-id="12" data-magicpath-path="HeroSection.tsx">
            <SortableContainer dndKitId="55a37b56-2a32-49f2-ace8-010ac8b5dd81" containerType="regular" prevTag="div" className="bg-black/10 rounded-full p-1 group-hover:bg-black/20 transition-colors" data-magicpath-id="13" data-magicpath-path="HeroSection.tsx">
              <ArrowRight className="w-4 h-4" aria-hidden="true" data-magicpath-id="14" data-magicpath-path="HeroSection.tsx" />
            </SortableContainer>
            Let's Collaborate
          </SortableContainer>

          <SortableContainer dndKitId="e3fc067a-9320-4bd0-90b6-26574cc76e2f" containerType="regular" prevTag="div" className="flex flex-col gap-4" role="navigation" aria-label="Social media links" data-magicpath-id="15" data-magicpath-path="HeroSection.tsx">
            <SocialIcon Icon={Facebook} href="https://www.facebook.com/glenn.zaballero.2025" label="Facebook profile" data-magicpath-id="16" data-magicpath-path="HeroSection.tsx" />
            <SocialIcon Icon={Linkedin} href="https://www.linkedin.com/in/glenn-zaballero/" label="LinkedIn profile" data-magicpath-id="17" data-magicpath-path="HeroSection.tsx" />
            <SocialIcon Icon={Instagram} href="https://www.instagram.com/zaballero_glenn/" label="Instagram profile" data-magicpath-id="18" data-magicpath-path="HeroSection.tsx" />
            <SocialIcon Icon={MessageCircle} href="https://wa.me/639151324807" label="WhatsApp contact" data-magicpath-id="19" data-magicpath-path="HeroSection.tsx" />
            <SocialIcon Icon={Phone} href="https://t.me/+639151324807" label="Telegram contact" data-magicpath-id="20" data-magicpath-path="HeroSection.tsx" />
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Bottom Section */}
      <SortableContainer dndKitId="8b9b0842-13ed-4a8f-8e5a-1bf0a7c5175e" containerType="regular" prevTag="motion.div" initial={{
      opacity: 0,
      y: 30
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      duration: 0.8,
      delay: 0.4
    }} className="w-full pb-12 mt-auto relative z-20" data-magicpath-id="21" data-magicpath-path="HeroSection.tsx">
        <p className="text-center text-neutral-500 mb-8 font-light" data-magicpath-id="22" data-magicpath-path="HeroSection.tsx">
          Tools I use to craft exceptional digital experiences
        </p>
        
        <SortableContainer dndKitId="aedb5a81-2f1d-4bcf-9b98-46f43a96ee39" containerType="collection" prevTag="div" className="grid grid-cols-2 md:grid-cols-4 w-full max-w-5xl mx-auto" data-magicpath-id="23" data-magicpath-path="HeroSection.tsx">
          {brands.map(brand => <BrandCard key={brand.name} name={brand.name} isActive={brand.isActive} data-magicpath-uuid={(brand as any)["mpid"] ?? "unsafe"} data-magicpath-id="24" data-magicpath-path="HeroSection.tsx" />)}
        </SortableContainer>
      </SortableContainer>
    </SortableContainer>;
};