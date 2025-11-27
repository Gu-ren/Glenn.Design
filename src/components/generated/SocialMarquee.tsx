import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React from "react";
import { motion } from "framer-motion";
import { Facebook, Linkedin, Instagram, MessageCircle, Phone } from "lucide-react";
interface SocialLink {
  Icon: React.ElementType;
  href: string;
  label: string;
  mpid?: string;
}
const socialLinks: SocialLink[] = [{
  Icon: Facebook,
  href: "https://www.facebook.com/glenn.zaballero.2025",
  label: "Facebook",
  mpid: "24d48f44-ea6a-456e-9eab-18b8f8b1b115"
}, {
  Icon: Linkedin,
  href: "https://www.linkedin.com/in/glenn-zaballero/",
  label: "LinkedIn",
  mpid: "0eaa09f6-b3e8-4d89-83b1-73714b509e8a"
}, {
  Icon: Instagram,
  href: "https://www.instagram.com/zaballero_glenn/",
  label: "Instagram",
  mpid: "1af579e5-b485-46d4-998e-1df49e60f9e8"
}, {
  Icon: MessageCircle,
  href: "https://wa.me/639151324807",
  label: "WhatsApp",
  mpid: "19c7a7ce-8efd-4bbc-871e-9c1f2a1db11b"
}, {
  Icon: Phone,
  href: "https://t.me/+639151324807",
  label: "Telegram",
  mpid: "3e93a495-b836-4b01-81f0-ab1e65f18d4d"
}];
export const SocialMarquee = () => {
  return <SortableContainer dndKitId="63b0bdc5-865b-49d8-938e-54d2442c5cae" containerType="regular" prevTag="motion.section" initial={{
    opacity: 0
  }} whileInView={{
    opacity: 1
  }} viewport={{
    once: true,
    amount: 0.5
  }} transition={{
    duration: 0.8
  }} className="w-full relative z-10 py-24 overflow-hidden border-y border-white/10" aria-label="Social media links" data-magicpath-id="0" data-magicpath-path="SocialMarquee.tsx">
      <SortableContainer dndKitId="ec3aa2df-810f-4169-ad5d-a8719d92faa3" containerType="regular" prevTag="div" className="relative" data-magicpath-id="1" data-magicpath-path="SocialMarquee.tsx">
        <div className="flex animate-marquee" data-magicpath-id="2" data-magicpath-path="SocialMarquee.tsx">
          {[...Array(2)].map((_, groupIndex) => <SortableContainer dndKitId="40f0a4bb-81bd-4e61-b09f-56c9131ef942" containerType="collection" prevTag="div" key={groupIndex} className="flex items-center gap-24 pr-24 shrink-0" data-magicpath-id="3" data-magicpath-path="SocialMarquee.tsx">
              {socialLinks.map(social => <React.Fragment key={`${groupIndex}-${social.label}`} data-magicpath-uuid={(social as any)["mpid"] ?? "unsafe"} data-magicpath-id="4" data-magicpath-path="SocialMarquee.tsx">
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 hover:opacity-70 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 rounded" data-magicpath-uuid={(social as any)["mpid"] ?? "unsafe"} data-magicpath-id="5" data-magicpath-path="SocialMarquee.tsx">
                    <div className="w-16 h-16 bg-orange-500 rounded flex items-center justify-center" data-magicpath-uuid={(social as any)["mpid"] ?? "unsafe"} data-magicpath-id="6" data-magicpath-path="SocialMarquee.tsx">
                      <social.Icon className="w-8 h-8 text-black fill-black" data-magicpath-uuid={(social as any)["mpid"] ?? "unsafe"} data-magicpath-id="7" data-magicpath-path="SocialMarquee.tsx" />
                    </div>
                    <span className="text-6xl font-light text-neutral-600 tracking-tight" data-magicpath-uuid={(social as any)["mpid"] ?? "unsafe"} data-magicpath-field="label:string" data-magicpath-id="8" data-magicpath-path="SocialMarquee.tsx">
                      {social.label}
                    </span>
                  </a>
                  <div className="w-3 h-3 bg-neutral-700 rounded-sm" aria-hidden="true" data-magicpath-uuid={(social as any)["mpid"] ?? "unsafe"} data-magicpath-id="9" data-magicpath-path="SocialMarquee.tsx" />
                </React.Fragment>)}
            </SortableContainer>)}
        </div>
      </SortableContainer>
    </SortableContainer>;
};