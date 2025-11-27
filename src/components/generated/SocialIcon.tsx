import { SortableContainer } from "@/dnd-kit/SortableContainer";
import React, { memo } from "react";
interface SocialIconProps {
  Icon: React.ElementType;
  href: string;
  label: string;
  mpid?: string;
}
export const SocialIcon = memo(({
  Icon,
  href,
  label
}: SocialIconProps) => <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#050505]" data-magicpath-id="0" data-magicpath-path="SocialIcon.tsx">
    <Icon className="w-4 h-4 text-white" data-magicpath-id="1" data-magicpath-path="SocialIcon.tsx" />
  </a>);
SocialIcon.displayName = "SocialIcon";