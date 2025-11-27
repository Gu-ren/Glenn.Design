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
  mpid: "8ad13b97-d3cf-4951-a491-16c74e06829c"
}, {
  name: 'MAGICPATH',
  isActive: false,
  mpid: "3e5a3f4b-2f7c-46b6-8227-c7553f25fc84"
}, {
  name: 'v0',
  isActive: false,
  mpid: "c072598d-a6f3-4936-a017-677a76eb082c"
}, {
  name: 'magicpatterns',
  isActive: false,
  mpid: "5469b767-e865-4103-8f5c-512e241e4e95"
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
  return <SortableContainer dndKitId="a0a6f44b-fdb8-4954-bdbb-b6bca15c164b" containerType="regular" prevTag="main" className="flex-1 flex flex-col justify-center relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12" data-magicpath-id="0" data-magicpath-path="HeroSection.tsx">
      <SortableContainer dndKitId="a3629668-7a92-4f90-a289-27a54681c031" containerType="regular" prevTag="div" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full min-h-[600px]" data-magicpath-id="1" data-magicpath-path="HeroSection.tsx">
        
        {/* Left Text */}
        <SortableContainer dndKitId="c1e51187-37f4-4639-864a-888691f0b0ce" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0,
        x: -50
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        duration: 0.8,
        delay: 0.2
      }} className="lg:col-span-3 order-2 lg:order-1 relative z-20" data-magicpath-id="2" data-magicpath-path="HeroSection.tsx">
          <SortableContainer dndKitId="7be498ee-e756-4d81-b5aa-49e0d76bc1fb" containerType="regular" prevTag="div" data-magicpath-id="3" data-magicpath-path="HeroSection.tsx">
            <h1 className="text-2xl lg:text-3xl font-light leading-snug text-neutral-200 max-w-xs" data-magicpath-id="4" data-magicpath-path="HeroSection.tsx">
              Product Designer shaping <span className="text-white font-medium" data-magicpath-id="5" data-magicpath-path="HeroSection.tsx">digital experiences</span> that users love
            </h1>
          </SortableContainer>
        </SortableContainer>

        {/* Center Image */}
        <SortableContainer dndKitId="ef2c5525-3af5-4a70-9f1e-602d0ce228f3" containerType="regular" prevTag="motion.div" initial={{
        opacity: 0,
        scale: 0.9
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 0.8,
        delay: 0.1
      }} className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center items-center h-[500px] lg:h-[700px]" data-magicpath-id="6" data-magicpath-path="HeroSection.tsx">
          <SortableContainer dndKitId="8b4ed083-6fe6-41bf-b65b-1bc76e51c4b8" containerType="regular" prevTag="div" className="relative z-10 w-full h-full max-w-md mx-auto" data-magicpath-id="7" data-magicpath-path="HeroSection.tsx">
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
        <SortableContainer dndKitId="6b3b0978-445c-4f0a-b4be-f1315fee1b92" containerType="regular" prevTag="motion.nav" initial={{
        opacity: 0,
        x: 50
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        duration: 0.8,
        delay: 0.2
      }} className="lg:col-span-3 order-3 lg:order-3 flex flex-col items-end gap-12 relative z-20" data-magicpath-id="11" data-magicpath-path="HeroSection.tsx">
          <SortableContainer dndKitId="392ee397-84c4-4db0-a0b1-9612427478b0" containerType="regular" prevTag="button" onClick={handleCollaborateClick} className="group bg-orange-500 hover:bg-orange-400 text-white px-6 py-3 rounded-full flex items-center gap-3 font-medium transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" aria-label="Contact for collaboration" data-magicpath-id="12" data-magicpath-path="HeroSection.tsx">
            <SortableContainer dndKitId="e891740e-7ed5-4d32-9f6f-42776eecbcfe" containerType="regular" prevTag="div" className="bg-black/10 rounded-full p-1 group-hover:bg-black/20 transition-colors" data-magicpath-id="13" data-magicpath-path="HeroSection.tsx">
              <ArrowRight className="w-4 h-4" aria-hidden="true" data-magicpath-id="14" data-magicpath-path="HeroSection.tsx" />
            </SortableContainer>
            Let's Collaborate
          </SortableContainer>

          <SortableContainer dndKitId="50d99f9d-7a96-41f9-a995-e2794c0f3183" containerType="regular" prevTag="div" className="flex flex-col gap-4" role="navigation" aria-label="Social media links" data-magicpath-id="15" data-magicpath-path="HeroSection.tsx">
            <SocialIcon Icon={Facebook} href="https://www.facebook.com/glenn.zaballero.2025" label="Facebook profile" data-magicpath-id="16" data-magicpath-path="HeroSection.tsx" />
            <SocialIcon Icon={Linkedin} href="https://www.linkedin.com/in/glenn-zaballero/" label="LinkedIn profile" data-magicpath-id="17" data-magicpath-path="HeroSection.tsx" />
            <SocialIcon Icon={Instagram} href="https://www.instagram.com/zaballero_glenn/" label="Instagram profile" data-magicpath-id="18" data-magicpath-path="HeroSection.tsx" />
            <SocialIcon Icon={MessageCircle} href="https://wa.me/639151324807" label="WhatsApp contact" data-magicpath-id="19" data-magicpath-path="HeroSection.tsx" />
            <SocialIcon Icon={Phone} href="https://t.me/+639151324807" label="Telegram contact" data-magicpath-id="20" data-magicpath-path="HeroSection.tsx" />
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      {/* Bottom Section */}
      <SortableContainer dndKitId="56c1136a-6e3b-43f3-a0f1-c613cd690451" containerType="regular" prevTag="motion.div" initial={{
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
        
        <SortableContainer dndKitId="26afe206-3220-41a7-ba0e-9ef1618f8937" containerType="collection" prevTag="div" className="grid grid-cols-2 md:grid-cols-4 w-full max-w-5xl mx-auto" data-magicpath-id="23" data-magicpath-path="HeroSection.tsx">
          {brands.map(brand => <BrandCard key={brand.name} name={brand.name} isActive={brand.isActive} data-magicpath-uuid={(brand as any)["mpid"] ?? "unsafe"} data-magicpath-id="24" data-magicpath-path="HeroSection.tsx" />)}
        </SortableContainer>
      </SortableContainer>
    </SortableContainer>;
};