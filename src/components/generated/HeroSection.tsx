import React, { useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Facebook, Linkedin, Instagram, MessageCircle, Phone } from "lucide-react";
import { SocialIcon } from "./SocialIcon";
import { BrandCard } from "./BrandCard";
interface Brand {
  name: string;
  isActive: boolean;
}
const brands: Brand[] = [{
  name: 'FIGMA',
  isActive: false
}, {
  name: 'MAGICPATH',
  isActive: false
}, {
  name: 'v0',
  isActive: false
}, {
  name: 'magicpatterns',
  isActive: false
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
  return <main className="flex-1 flex flex-col justify-center relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full min-h-[600px]">
        
        {/* Left Text */}
        <motion.div initial={{
        opacity: 0,
        x: -50
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        duration: 0.8,
        delay: 0.2
      }} className="lg:col-span-3 order-2 lg:order-1 relative z-20">
          <div>
            <h1 className="text-2xl lg:text-3xl font-light leading-snug text-neutral-200 max-w-xs">
              Product Designer shaping <span className="text-white font-medium">digital experiences</span> that users love
            </h1>
          </div>
        </motion.div>

        {/* Center Image */}
        <motion.div initial={{
        opacity: 0,
        scale: 0.9
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 0.8,
        delay: 0.1
      }} className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center items-center h-[500px] lg:h-[700px]">
          <div className="relative z-10 w-full h-full max-w-md mx-auto">
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-20" />
            <img src="https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?q=80&w=1364&auto=format&fit=crop" alt="Portrait of Glenn, Product Designer" className="w-full h-full object-cover object-top rounded-t-full opacity-90" style={{
            maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'
          }} loading="eager" />
          </div>

          <h2 className="absolute bottom-20 lg:bottom-1/4 left-1/2 -translate-x-1/2 text-[18vw] lg:text-[12rem] font-bold tracking-tighter text-white leading-none z-20 mix-blend-overlay opacity-90 select-none pointer-events-none" aria-hidden="true">
            Glenn
          </h2>
        </motion.div>

        {/* Right CTA */}
        <motion.nav initial={{
        opacity: 0,
        x: 50
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        duration: 0.8,
        delay: 0.2
      }} className="lg:col-span-3 order-3 lg:order-3 flex flex-col items-end gap-12 relative z-20">
          <button onClick={handleCollaborateClick} className="group bg-orange-500 hover:bg-orange-400 text-white px-6 py-3 rounded-full flex items-center gap-3 font-medium transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" aria-label="Contact for collaboration">
            <div className="bg-black/10 rounded-full p-1 group-hover:bg-black/20 transition-colors">
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </div>
            Let's Collaborate
          </button>

          <div className="flex flex-col gap-4" role="navigation" aria-label="Social media links">
            <SocialIcon Icon={Facebook} href="https://www.facebook.com/glenn.zaballero.2025" label="Facebook profile" />
            <SocialIcon Icon={Linkedin} href="https://www.linkedin.com/in/glenn-zaballero/" label="LinkedIn profile" />
            <SocialIcon Icon={Instagram} href="https://www.instagram.com/zaballero_glenn/" label="Instagram profile" />
            <SocialIcon Icon={MessageCircle} href="https://wa.me/639151324807" label="WhatsApp contact" />
            <SocialIcon Icon={Phone} href="https://t.me/+639151324807" label="Telegram contact" />
          </div>
        </motion.nav>
      </div>

      {/* Bottom Section */}
      <motion.div initial={{
      opacity: 0,
      y: 30
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      duration: 0.8,
      delay: 0.4
    }} className="w-full pb-12 mt-auto relative z-20">
        <p className="text-center text-neutral-500 mb-8 font-light">
          Tools I use to craft exceptional digital experiences
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 w-full max-w-5xl mx-auto">
          {brands.map(brand => <BrandCard key={brand.name} name={brand.name} isActive={brand.isActive} />)}
        </div>
      </motion.div>
    </main>;
};