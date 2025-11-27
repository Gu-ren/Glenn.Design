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
  mpid: "d847d31d-b96b-4388-bd71-4c400d558313"
}, {
  Icon: Linkedin,
  href: "https://www.linkedin.com/in/glenn-zaballero/",
  label: "LinkedIn",
  mpid: "92e0fe8b-149f-4038-8729-ca38674a4dbd"
}, {
  Icon: Instagram,
  href: "https://www.instagram.com/zaballero_glenn/",
  label: "Instagram",
  mpid: "ac36e100-ef6a-4a99-88f2-5aed0e305edb"
}, {
  Icon: MessageCircle,
  href: "https://wa.me/639151324807",
  label: "WhatsApp",
  mpid: "59b72a0e-410c-45c0-95e8-d56e17b1b73e"
}, {
  Icon: Phone,
  href: "https://t.me/+639151324807",
  label: "Telegram",
  mpid: "36d569dd-4c66-49a7-824f-bfe1dcda62d6"
}];
export const SocialMarquee = () => {
  return <SortableContainer dndKitId="2d93bf15-880f-4579-acb8-826e16f90a62" containerType="regular" prevTag="motion.section" initial={{
    opacity: 0
  }} whileInView={{
    opacity: 1
  }} viewport={{
    once: true,
    amount: 0.5
  }} transition={{
    duration: 0.8
  }} className="w-full relative z-10 py-24 overflow-hidden border-y border-white/10" aria-label="Social media links" data-magicpath-id="0" data-magicpath-path="SocialMarquee.tsx">
      <SortableContainer dndKitId="c7a82626-149f-46f2-9e17-250f56dffae3" containerType="regular" prevTag="div" className="relative" data-magicpath-id="1" data-magicpath-path="SocialMarquee.tsx">
        <div className="flex animate-marquee" data-magicpath-id="2" data-magicpath-path="SocialMarquee.tsx">
          {[...Array(2)].map((_, groupIndex) => <SortableContainer dndKitId="537622cc-b4f7-4b78-92c8-6476d7e42f79" containerType="collection" prevTag="div" key={groupIndex} className="flex items-center gap-24 pr-24 shrink-0" data-magicpath-id="3" data-magicpath-path="SocialMarquee.tsx">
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