import React from "react";
import { motion } from "framer-motion";
import { Facebook, Linkedin, Instagram, MessageCircle, Phone } from "lucide-react";
interface SocialLink {
  Icon: React.ElementType;
  href: string;
  label: string;
}
const socialLinks: SocialLink[] = [{
  Icon: Facebook,
  href: "https://www.facebook.com/glenn.zaballero.2025",
  label: "Facebook"
}, {
  Icon: Linkedin,
  href: "https://www.linkedin.com/in/glenn-zaballero/",
  label: "LinkedIn"
}, {
  Icon: Instagram,
  href: "https://www.instagram.com/zaballero_glenn/",
  label: "Instagram"
}, {
  Icon: MessageCircle,
  href: "https://wa.me/639151324807",
  label: "WhatsApp"
}, {
  Icon: Phone,
  href: "https://t.me/+639151324807",
  label: "Telegram"
}];
export const SocialMarquee = () => {
  return <motion.section initial={{
    opacity: 0
  }} whileInView={{
    opacity: 1
  }} viewport={{
    once: true,
    amount: 0.5
  }} transition={{
    duration: 0.8
  }} className="w-full relative z-10 py-24 overflow-hidden border-y border-white/10" aria-label="Social media links">
      <div className="relative">
        <div className="flex animate-marquee">
          {[...Array(2)].map((_, groupIndex) => <div key={groupIndex} className="flex items-center gap-24 pr-24 shrink-0">
              {socialLinks.map(social => <React.Fragment key={`${groupIndex}-${social.label}`}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded">
                    <div className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center">
                      <social.Icon className="w-8 h-8 text-black fill-black" />
                    </div>
                    <span className="text-6xl font-light text-neutral-600 tracking-tight">
                      {social.label}
                    </span>
                  </a>
                  <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" />
                </React.Fragment>)}
            </div>)}
        </div>
      </div>
    </motion.section>;
};